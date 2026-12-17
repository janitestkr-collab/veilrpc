import { mixFetch, setupMixTunnel } from '@nymproject/mix-fetch'
import { createPublicClient, custom, type PublicClient } from 'viem'
import { bsc, opBNB } from 'viem/chains'
import { endpoints } from './leakGuard.js'
import {
  FailClosedExhaustedError,
  type IprFailoverRouter,
  type FailoverTelemetry,
} from './iprFailover.js'
import { encodeReads, isRead, rpcPost, validateReadParams, type RpcRead } from './rpcRequest.js'
import { waitForJitterMeasured, type Jitter } from './trafficShaping.js'
import { measureUtf8Body, type BodyMeasurement, type FailureStage } from './attemptEvidence.js'

export type Network = keyof typeof endpoints
export type Trace = {
  network: Network
  methods: string[]
  elapsedMs: number
  status: number | null
  ok: boolean
  failover?: FailoverTelemetry
  bodyMeasurement?: BodyMeasurement
  requestedJitterMs?: number
  actualJitterMs?: number
  responseBytes?: number | null
  failureStage?: FailureStage | null
}

export type AutoSendAdapter = (url: string, init: RequestInit) => Promise<Response>

export type TransportOptions = {
  router?: IprFailoverRouter
  jitter?: Jitter
  /** Optional strict validation of method parameters before queueing (enabled by createVeilReader). */
  validateParams?: boolean
  /**
   * Internal offline test double for auto-mode mixFetch only (never exposed as HTTP bypass).
   * Production code always uses @nymproject/mix-fetch.
   */
  autoFetch?: AutoSendAdapter
  onBatchComplete?: (info: {
    batchIndex: number
    network: Network
    reads: number
    entry: Trace
  }) => void
}

export type Query = { method: string; params?: unknown }
type Pending = { query: Query; resolve: (value: unknown) => void; reject: (error: unknown) => void }

export class VeilReaderClosedError extends Error {
  constructor(message = 'VeilRPC reader session is closed') {
    super(message)
    this.name = 'VeilReaderClosedError'
  }
}

export function validateJsonRpcReplies(
  network: Network,
  payload: readonly RpcRead[],
  json: unknown,
): unknown[] {
  const isBatchRequest = payload.length > 1
  if (isBatchRequest && !Array.isArray(json)) {
    throw Error(network + ' malformed or unmatched JSON-RPC batch')
  }
  if (!isBatchRequest && Array.isArray(json)) {
    throw Error(network + ' malformed or unmatched JSON-RPC batch')
  }

  const replies: unknown[] = Array.isArray(json) ? json : [json]
  if (replies.length !== payload.length) {
    throw Error(network + ' malformed or unmatched JSON-RPC batch')
  }

  const byId = new Map<number, Record<string, unknown>>()
  for (const raw of replies) {
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
      throw Error(network + ' malformed or unmatched JSON-RPC batch')
    }
    const reply = raw as Record<string, unknown>
    // Strict number check prevents string "1" vs number 1 ID confusion.
    if (reply.jsonrpc !== '2.0' || typeof reply.id !== 'number' || !Number.isSafeInteger(reply.id)) {
      throw Error(network + ' malformed or unmatched JSON-RPC batch')
    }
    if (byId.has(reply.id)) {
      throw Error(network + ' duplicate JSON-RPC response ID')
    }
    const hasError = Object.hasOwn(reply, 'error') && reply.error !== undefined && reply.error !== null
    const hasResult = Object.hasOwn(reply, 'result') && reply.result !== undefined
    if (hasError && hasResult) {
      throw Error(network + ' JSON-RPC response contains both result and error')
    }
    byId.set(reply.id, reply)
  }

  const ordered: Record<string, unknown>[] = []
  for (const req of payload) {
    const matched = byId.get(req.id)
    if (!matched) {
      throw Error(network + ' malformed or unmatched JSON-RPC batch')
    }
    ordered.push(matched)
  }

  const results: unknown[] = []
  for (const reply of ordered) {
    if (Object.hasOwn(reply, 'error') && reply.error !== undefined && reply.error !== null) {
      const errObj = reply.error as { code?: unknown; message?: unknown }
      throw Error(
        network + ' RPC ' + errObj.code + ' ' + String(errObj.message ?? '').slice(0, 180),
      )
    }
    if (!Object.hasOwn(reply, 'result') || reply.result === null || reply.result === undefined) {
      throw Error(network + ' missing RPC result')
    }
    results.push(reply.result)
  }
  return results
}

export type NymRequestEngine = {
  request: (query: Query) => Promise<unknown>
  close: () => Promise<void>
  isClosed: () => boolean
}

/**
 * Single shared queue, read-only allowlist, UTF-8 body padding, jitter, failover,
 * and JSON-RPC response matching engine used by both nymTransport and createVeilReader.
 */
export function createNymRequestEngine(
  network: Network,
  trace: Trace[] = [],
  options: TransportOptions = {},
): NymRequestEngine {
  if (!Object.hasOwn(endpoints, network)) throw Error('Unknown chain')
  const url = endpoints[network]
  const { router, jitter, validateParams = false, autoFetch, onBatchComplete } = options
  const sendMixFetch: AutoSendAdapter = autoFetch ?? ((u, init) => mixFetch(u, init))

  let queue: Pending[] = []
  let sequence = 0
  let batchCounter = 0
  let closed = false
  const activeControllers = new Set<AbortController>()
  const inFlightBatches = new Set<Promise<void>>()

  function flush() {
    if (closed) {
      const stale = queue
      queue = []
      const err = new VeilReaderClosedError()
      stale.forEach((q) => q.reject(err))
      return
    }

    const batch = queue
    queue = []
    if (!batch.length) return

    const batchIndex = ++batchCounter
    const payload: RpcRead[] = batch.map(({ query }) => ({
      id: ++sequence,
      jsonrpc: '2.0',
      method: query.method,
      params: query.params ?? [],
    }))
    const start = performance.now()
    const entry: Trace = {
      network,
      methods: payload.map((q) => q.method),
      elapsedMs: 0,
      status: null,
      ok: false,
      failureStage: null,
    }
    trace.push(entry)

    const controller = new AbortController()
    activeControllers.add(controller)

    const settleReject = (error: unknown) => {
      batch.forEach((q) => q.reject(error))
    }

    const run = (async () => {
      try {
        const envelope = payload.length === 1 ? payload[0] : payload
        let json: unknown
        if (router) {
          const { reply, telemetry } = await router.route(
            network,
            envelope,
            jitter,
            controller.signal,
          )
          entry.failover = telemetry
          if (!reply) {
            entry.failureStage = 'ready'
            throw Error(network + ' tunnel not ready')
          }
          entry.status = reply.status
          const lastAttempt = telemetry.attempts.at(-1)
          entry.responseBytes =
            reply.status >= 200 && reply.status < 300
              ? Buffer.byteLength(reply.body, 'utf8')
              : (lastAttempt?.metrics?.responseBytes ?? null)
          if (lastAttempt?.metrics?.bodyMeasurement) {
            entry.bodyMeasurement = lastAttempt.metrics.bodyMeasurement
          }
          if (lastAttempt?.requestedJitterMs !== undefined) {
            entry.requestedJitterMs = lastAttempt.requestedJitterMs
            entry.actualJitterMs = lastAttempt.actualJitterMs
          }
          if (reply.status < 200 || reply.status >= 300) {
            entry.failureStage = 'http'
            throw Error(network + ' HTTP ' + reply.status)
          }
          try {
            json = JSON.parse(reply.body)
          } catch {
            entry.failureStage = 'jsonrpc'
            throw Error(network + ' invalid JSON response')
          }
        } else {
          const body = encodeReads(envelope)
          const jitterObs = await waitForJitterMeasured(jitter, controller.signal)
          entry.requestedJitterMs = jitterObs.requestedMs
          entry.actualJitterMs = jitterObs.actualMs
          if (closed || controller.signal.aborted) {
            entry.failureStage = 'aborted'
            throw new VeilReaderClosedError()
          }
          const combinedSignal = AbortSignal.any([controller.signal, AbortSignal.timeout(35000)])
          const init = rpcPost(body, combinedSignal)
          // Measure actual UTF-8 length of init.body right before mixFetch.
          entry.bodyMeasurement = measureUtf8Body(String(init.body ?? ''))
          let response: Response
          try {
            response = await sendMixFetch(url, init)
          } catch (err) {
            entry.failureStage = closed || controller.signal.aborted ? 'aborted' : 'send'
            throw err
          }
          entry.status = response.status
          if (!response.ok) {
            entry.responseBytes = null
            entry.failureStage = 'http'
            throw Error(network + ' HTTP ' + response.status)
          }
          let text: string
          try {
            text = await response.text()
          } catch (err) {
            entry.responseBytes = null
            entry.failureStage = 'http'
            throw err
          }
          entry.responseBytes = Buffer.byteLength(text, 'utf8')
          try {
            json = JSON.parse(text)
          } catch {
            entry.failureStage = 'jsonrpc'
            throw Error(network + ' invalid JSON response')
          }
        }

        if (closed || controller.signal.aborted) {
          entry.failureStage = 'aborted'
          // Discard late responses once close() has started.
          settleReject(new VeilReaderClosedError())
          return
        }

        let results: unknown[]
        try {
          results = validateJsonRpcReplies(network, payload, json)
        } catch (err) {
          entry.failureStage = 'jsonrpc'
          throw err
        }

        if (closed) {
          entry.failureStage = 'aborted'
          settleReject(new VeilReaderClosedError())
          return
        }

        entry.ok = true
        batch.forEach((q, i) => q.resolve(results[i]))
      } catch (error) {
        if (error instanceof FailClosedExhaustedError) entry.failover = error.telemetry
        if (!entry.failureStage) {
          entry.failureStage = closed ? 'aborted' : 'send'
        }
        settleReject(closed ? new VeilReaderClosedError() : error)
      } finally {
        activeControllers.delete(controller)
        entry.elapsedMs = performance.now() - start
        onBatchComplete?.({ batchIndex, network, reads: payload.length, entry })
      }
    })()

    inFlightBatches.add(run)
    void run.finally(() => {
      inFlightBatches.delete(run)
    })
  }

  return {
    request(query: Query) {
      if (closed) return Promise.reject(new VeilReaderClosedError())
      if (!isRead(query.method)) return Promise.reject(Error('Read-only method refused'))
      if (validateParams) {
        try {
          validateReadParams(query.method, query.params)
        } catch (err) {
          return Promise.reject(err)
        }
      }
      return new Promise<unknown>((resolve, reject) => {
        queue.push({ query, resolve, reject })
        if (queue.length === 1) queueMicrotask(flush)
      })
    },
    async close() {
      if (closed) {
        await Promise.allSettled([...inFlightBatches])
        return
      }
      closed = true
      const queued = queue
      queue = []
      const closedErr = new VeilReaderClosedError()
      queued.forEach((q) => q.reject(closedErr))
      for (const controller of activeControllers) {
        controller.abort(closedErr)
      }
      await Promise.allSettled([...inFlightBatches])
    },
    isClosed() {
      return closed
    },
  }
}

// Batch only same-turn reads on the same client. Each response must match an ID.
export function nymTransport(
  network: Network,
  trace: Trace[] = [],
  options: TransportOptions = {},
) {
  const engine = createNymRequestEngine(network, trace, options)
  return custom(
    {
      request(query: Query) {
        return engine.request(query)
      },
    },
    { key: 'nym-' + network, name: 'Nym mixFetch', retryCount: 0 },
  )
}

export async function connect(
  trace: Trace[] = [],
  options: TransportOptions = {},
): Promise<Clients> {
  if (!options.router && !options.autoFetch) await setupMixTunnel()
  return {
    bsc: createPublicClient({
      chain: bsc,
      cacheTime: 0,
      transport: nymTransport('bsc', trace, options),
    }),
    opbnb: createPublicClient({
      chain: opBNB,
      cacheTime: 0,
      transport: nymTransport('opbnb', trace, options),
    }),
  }
}

export type Clients = Record<Network, PublicClient>
