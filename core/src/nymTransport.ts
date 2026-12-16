import { mixFetch, setupMixTunnel } from '@nymproject/mix-fetch'
import { createPublicClient, custom, type PublicClient } from 'viem'
import { bsc, opBNB } from 'viem/chains'
import { endpoints } from './leakGuard.js'
import {
  FailClosedExhaustedError,
  type IprFailoverRouter,
  type FailoverTelemetry,
} from './iprFailover.js'
import { encodeReads, isRead, rpcPost, type RpcRead } from './rpcRequest.js'
import { waitForJitter, type Jitter } from './trafficShaping.js'

export type Network = keyof typeof endpoints
export type Trace = {
  network: Network
  methods: string[]
  elapsedMs: number
  status: number | null
  ok: boolean
  failover?: FailoverTelemetry
}
export type TransportOptions = { router?: IprFailoverRouter; jitter?: Jitter }
type Query = { method: string; params?: unknown }
type Pending = { query: Query; resolve: (value: unknown) => void; reject: (error: unknown) => void }

// Batch only same-turn reads on the same client. Each response must match an ID.
export function nymTransport(
  network: Network,
  trace: Trace[] = [],
  options: TransportOptions = {},
) {
  if (!Object.hasOwn(endpoints, network)) throw Error('Unknown chain')
  const url = endpoints[network]
  const { router, jitter } = options
  let queue: Pending[] = []
  let sequence = 0
  async function flush() {
    const batch = queue
    queue = []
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
    }
    trace.push(entry)
    try {
      const envelope = payload.length === 1 ? payload[0] : payload
      let json
      if (router) {
        const { reply, telemetry } = await router.route(network, envelope, jitter)
        entry.failover = telemetry
        entry.status = reply.status
        if (reply.status < 200 || reply.status >= 300)
          throw Error(network + ' HTTP ' + reply.status)
        json = JSON.parse(reply.body)
      } else {
        const body = encodeReads(envelope)
        await waitForJitter(jitter)
        const response = await mixFetch(url, rpcPost(body, AbortSignal.timeout(35000)))
        entry.status = response.status
        if (!response.ok) throw Error(network + ' HTTP ' + response.status)
        json = await response.json()
      }
      const replies = Array.isArray(json) ? json : [json]
      const ordered = payload.map((req) => replies.find((reply) => reply?.id === req.id))
      if (replies.length !== payload.length || ordered.some((r) => r?.jsonrpc !== '2.0'))
        throw Error(network + ' malformed or unmatched JSON-RPC batch')
      for (const reply of ordered) {
        if (reply.error)
          throw Error(
            network + ' RPC ' + reply.error.code + ' ' + String(reply.error.message).slice(0, 180),
          )
        if (reply.result == null) throw Error(network + ' missing RPC result')
      }
      entry.ok = true
      batch.forEach((q, i) => q.resolve(ordered[i].result))
    } catch (error) {
      if (error instanceof FailClosedExhaustedError) entry.failover = error.telemetry
      batch.forEach((q) => q.reject(error))
    } finally {
      entry.elapsedMs = performance.now() - start
    }
  }
  return custom(
    {
      request(query: Query) {
        if (!isRead(query.method)) return Promise.reject(Error('Read-only method refused'))
        return new Promise<unknown>((resolve, reject) => {
          queue.push({ query, resolve, reject })
          if (queue.length === 1) queueMicrotask(flush)
        })
      },
    },
    { key: 'nym-' + network, name: 'Nym mixFetch', retryCount: 0 },
  )
}
export async function connect(
  trace: Trace[] = [],
  options: TransportOptions = {},
): Promise<Clients> {
  if (!options.router) await setupMixTunnel()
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
