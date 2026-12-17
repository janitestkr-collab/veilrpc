import { Worker } from 'node:worker_threads'
import * as nym from '@nymproject/mix-fetch'
import { endpoints, installLeakGuard } from './leakGuard.js'
import { rpcPost } from './rpcRequest.js'
import type { Network } from './nymTransport.js'
import {
  emptySocketCounts,
  measureUtf8Body,
  type BodyMeasurement,
  type FailureStage,
  type SocketCounts,
  type WorkerIpcMessage,
  type WorkerObservation,
} from './attemptEvidence.js'

export type IprJob = {
  gateway: string
  network: Network
  body: string
  timeoutMs: number
  attemptId?: string
  routeAlias?: string
  allowedEntryGateways?: string[]
  /** Internal test/offline option only; never used for live SDK traffic. */
  testBehavior?: 'missing-final' | 'forbidden-socket'
}

export type IprReply = { status: number; body: string } | null

export type IprAttemptMetrics = {
  sent: boolean
  bodyMeasurement: BodyMeasurement | null
  responseBytes: number | null
  httpStatus: number | null
  setupRelMs: number | null
  sendRelMs: number | null
  completeRelMs: number
  failureStage: FailureStage | null
  workerObservation: WorkerObservation
}

export type IprAttemptHooks = {
  onMetrics?: (metrics: IprAttemptMetrics) => void
  onIpcMessage?: (message: WorkerIpcMessage) => void
}

export type IprAttempt = (
  job: IprJob,
  signal: AbortSignal,
  hooks?: IprAttemptHooks,
) => Promise<IprReply>

type Tunnel = Pick<typeof nym, 'setupMixTunnel' | 'getTunnelState' | 'mixFetch'>

// Run only in a fresh Node isolate. The SDK caches a single WASM tunnel per isolate.
export async function pinnedRequest(
  job: IprJob,
  sdk: Tunnel = nym,
  hooks?: {
    onAttemptMeasured?: (info: {
      sent: boolean
      bodyMeasurement: BodyMeasurement | null
      responseBytes: number | null
      httpStatus: number | null
      setupRelMs: number | null
      sendRelMs: number | null
      completeRelMs: number
      failureStage: FailureStage | null
    }) => void
    onGuardFinish?: (guardBlocks: number) => void
  },
): Promise<IprReply> {
  const start = performance.now()
  const guard = installLeakGuard()
  let setupRelMs: number | null = null
  let sendRelMs: number | null = null
  let sent = false
  let bodyMeasurement: BodyMeasurement | null = null
  let responseBytes: number | null = null
  let httpStatus: number | null = null
  let failureStage: FailureStage | null = null

  try {
    if (!Object.hasOwn(endpoints, job.network)) {
      failureStage = 'setup'
      throw Error('Unknown chain')
    }
    try {
      await sdk.setupMixTunnel({
        preferredIpr: job.gateway,
        iprMaxAttempts: 1,
        iprAttemptTimeoutMs: job.timeoutMs,
        connectTimeoutMs: job.timeoutMs,
      })
      setupRelMs = performance.now() - start
    } catch (err) {
      failureStage = 'setup'
      throw err
    }

    if ((await sdk.getTunnelState()).state !== 'ready') {
      failureStage = 'ready'
      return null
    }

    const init = rpcPost(job.body)
    // Measure actual UTF-8 bytes of init.body immediately before mixFetch.
    bodyMeasurement = measureUtf8Body(String(init.body ?? ''))
    sendRelMs = performance.now() - start
    sent = true
    let response: Response
    try {
      response = await sdk.mixFetch(endpoints[job.network], init)
    } catch (err) {
      failureStage = 'send'
      throw err
    }
    httpStatus = response.status
    const text = response.ok ? await response.text() : ''
    responseBytes = Buffer.byteLength(text, 'utf8')
    if (!response.ok) {
      failureStage = 'http'
    }
    return { status: response.status, body: text }
  } finally {
    const completeRelMs = performance.now() - start
    hooks?.onAttemptMeasured?.({
      sent,
      bodyMeasurement,
      responseBytes,
      httpStatus,
      setupRelMs,
      sendRelMs,
      completeRelMs,
      failureStage,
    })
    const guardBlocks = guard.receipts.length
    guard.restore()
    hooks?.onGuardFinish?.(guardBlocks)
  }
}

function isWorkerIpcMessage(value: unknown): value is WorkerIpcMessage {
  return (
    typeof value === 'object' &&
    value !== null &&
    'type' in value &&
    typeof (value as { type: unknown }).type === 'string' &&
    ['start', 'socketClass', 'attempt', 'final', 'reply'].includes(
      (value as { type: string }).type,
    )
  )
}

// SDK abort alone does not stop an in-flight request. Dispose of the entire
// isolated tunnel on timeout or completion, awaiting worker exit before rotation.
export const isolatedAttempt: IprAttempt = async (job, signal, hooks) => {
  signal.throwIfAborted()
  const worker = new Worker(new URL('./iprWorker.js', import.meta.url), { workerData: job })
  const start = performance.now()
  let sawStart = false
  let sawFinal = false
  let workerCleanExit = false
  let guardBlocks = 0
  let socketCounts: SocketCounts = emptySocketCounts()
  let sent = false
  let bodyMeasurement: BodyMeasurement | null = null
  let responseBytes: number | null = null
  let httpStatus: number | null = null
  let setupRelMs: number | null = null
  let sendRelMs: number | null = null
  let completeRelMs = 0
  let failureStage: FailureStage | null = null

  let abort: () => void
  try {
    return await new Promise<IprReply>((resolve, reject) => {
      let settled = false
      const doneResolve = (reply: IprReply) => {
        if (settled) return
        settled = true
        resolve(reply)
      }
      const doneReject = (err: unknown) => {
        if (settled) return
        settled = true
        reject(err)
      }

      abort = () => {
        failureStage = 'aborted'
        doneReject(signal.reason)
      }
      signal.addEventListener('abort', abort, { once: true })

      worker.on('message', (msg: unknown) => {
        if (!isWorkerIpcMessage(msg)) return
        hooks?.onIpcMessage?.(msg)
        switch (msg.type) {
          case 'start':
            sawStart = true
            break
          case 'socketClass':
            socketCounts[msg.kind] = (socketCounts[msg.kind] ?? 0) + 1
            break
          case 'attempt':
            sent = msg.sent
            if (
              msg.bodyBytes !== null &&
              msg.compactBytes !== null &&
              msg.expectedBucket !== null &&
              msg.paddingValid !== null
            ) {
              bodyMeasurement = {
                compactBytes: msg.compactBytes,
                expectedBucket: msg.expectedBucket,
                actualBytes: msg.bodyBytes,
                whitespaceOnly: msg.paddingValid,
                jsonEquivalent: msg.paddingValid,
                paddingValid: msg.paddingValid,
              }
            }
            responseBytes = msg.responseBytes
            httpStatus = msg.httpStatus
            setupRelMs = msg.setupRelMs
            sendRelMs = msg.sendRelMs
            completeRelMs = msg.completeRelMs
            failureStage = msg.failureStage
            break
          case 'final':
            sawFinal = true
            workerCleanExit = msg.workerCleanExit
            guardBlocks = msg.guardBlocks
            socketCounts = { ...msg.socketCounts }
            break
          case 'reply':
            if (msg.errorMessage) {
              failureStage = msg.errorCode ?? failureStage ?? 'send'
              doneReject(new Error(msg.errorMessage))
            } else {
              doneResolve(msg.reply)
            }
            break
        }
      })

      worker.once('error', (err) => {
        failureStage = failureStage ?? 'worker-exit'
        doneReject(err)
      })
      worker.once('exit', (code) => {
        if (!settled) {
          failureStage = failureStage ?? 'worker-exit'
          doneReject(Error(`IPR worker exited without a reply (code ${code})`))
        }
      })
    })
  } finally {
    signal.removeEventListener('abort', abort!)
    await worker.terminate()
    const coverage = sawStart && sawFinal && workerCleanExit ? 'complete' : 'partial'
    hooks?.onMetrics?.({
      sent,
      bodyMeasurement,
      responseBytes,
      httpStatus,
      setupRelMs,
      sendRelMs,
      completeRelMs: completeRelMs || performance.now() - start,
      failureStage,
      workerObservation: {
        coverage,
        sawStart,
        sawFinal,
        workerCleanExit,
        guardBlocks,
        socketCounts,
      },
    })
  }
}
