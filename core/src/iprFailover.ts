import { BaseError } from 'viem'
import { endpoints } from './leakGuard.js'
import {
  isolatedAttempt,
  type IprAttempt,
  type IprAttemptMetrics,
  type IprReply,
} from './iprTunnel.js'
import { encodeReads, type RpcRead } from './rpcRequest.js'
import { waitForJitterMeasured, type Jitter } from './trafficShaping.js'
import type { Network } from './nymTransport.js'

export type Health = 'healthy' | 'stale' | 'unhealthy'
export type IprOptions = {
  gateways: readonly string[]
  timeoutMs: number
  /** Caller-maintained snapshot. Unknown entries still require a ready tunnel. */
  health?: ReadonlyMap<string, Health>
  /** Optional pre-approved entry gateway host:port set for hardened socket classification. */
  allowedEntryGateways?: readonly string[]
  /** Optional bounded wait (ms) for aborted/timed-out attempt cleanup & partial metrics before rotation. */
  cleanupGraceMs?: number
}
export type Attempt = {
  gateway: string
  outcome: 'response' | 'timeout' | '5xx' | 'transport' | 'unhealthy'
  status: number | null
  elapsedMs: number
  requestedJitterMs?: number
  actualJitterMs?: number
  metrics?: IprAttemptMetrics
}
export type FailoverTelemetry = {
  attempts: Attempt[]
  skipped: { gateway: string; reason: Health }[]
  rotatedGateways: string[]
  /**
   * Policy invariant only: this router has no direct clearnet RPC code branch.
   * Actual worker LeakGuard/socket observations are recorded separately per attempt in `attempts[i].metrics`.
   */
  clearnetAttempts: 0
  elapsedMs: number
}
// viem passes BaseError through instead of wrapping it in UnknownRpcError.
export class FailClosedExhaustedError extends BaseError {
  constructor(readonly telemetry: FailoverTelemetry) {
    super('All Nym IPRs exhausted. Direct RPC is disabled.', { name: 'FailClosedExhaustedError' })
  }
}

// A Nym recipient, never a proxy URL. Cryptographic validation belongs to the SDK.
const key = '[1-9A-HJ-NP-Za-km-z]{32,44}'
const recipient = new RegExp('^' + key + '[.]' + key + '@' + key + '$')

export class IprFailoverRouter {
  private readonly gateways: string[]
  private readonly timeoutMs: number
  private readonly health?: ReadonlyMap<string, Health>
  private readonly allowedEntryGateways?: string[]
  private readonly cleanupGraceMs: number

  protected readonly send: IprAttempt = isolatedAttempt

  constructor(options: IprOptions) {
    const { gateways, timeoutMs, health, allowedEntryGateways, cleanupGraceMs } = options
    if (!Number.isInteger(timeoutMs) || timeoutMs <= 0 || timeoutMs > 2_147_483_647)
      throw new RangeError('Invalid IPR timeout')
    this.gateways = [...new Set(gateways)]
    if (this.gateways.some((g) => typeof g !== 'string' || !recipient.test(g)))
      throw new TypeError('Expected Nym IPR recipient addresses')
    this.timeoutMs = timeoutMs
    this.health = health
    this.allowedEntryGateways = allowedEntryGateways ? [...allowedEntryGateways] : undefined
    this.cleanupGraceMs =
      cleanupGraceMs !== undefined && Number.isInteger(cleanupGraceMs) && cleanupGraceMs > 0
        ? cleanupGraceMs
        : Math.min(Math.max(timeoutMs * 10, 500), 5000)
  }

  async route(
    network: Network,
    payload: RpcRead | RpcRead[],
    jitter?: Jitter,
    outerSignal?: AbortSignal,
  ) {
    if (!Object.hasOwn(endpoints, network)) throw Error('Unknown chain')
    outerSignal?.throwIfAborted()
    const body = encodeReads(payload)
    const start = performance.now()
    const telemetry: FailoverTelemetry = {
      attempts: [],
      skipped: [],
      rotatedGateways: [],
      clearnetAttempts: 0,
      elapsedMs: 0,
    }

    for (const [index, gateway] of this.gateways.entries()) {
      outerSignal?.throwIfAborted()
      const health = this.health?.get(gateway)
      if (health && health !== 'healthy') {
        telemetry.skipped.push({ gateway, reason: health })
        continue
      }
      const jitterObs = await waitForJitterMeasured(jitter, outerSignal)
      if (index > 0) telemetry.rotatedGateways.push(gateway)
      const attempt: Attempt = {
        gateway,
        outcome: 'transport',
        status: null,
        elapsedMs: 0,
        requestedJitterMs: jitterObs.requestedMs,
        actualJitterMs: jitterObs.actualMs,
      }
      telemetry.attempts.push(attempt)
      const begin = performance.now()
      const controller = new AbortController()
      let timedOut = false
      let abortedByCaller = false
      const onOuterAbort = () => {
        abortedByCaller = true
        controller.abort(outerSignal?.reason)
      }
      if (outerSignal) {
        if (outerSignal.aborted) {
          onOuterAbort()
        } else {
          outerSignal.addEventListener('abort', onOuterAbort, { once: true })
        }
      }
      let timer: NodeJS.Timeout
      const deadline = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          timedOut = true
          controller.abort(Error('IPR attempt timed out'))
          reject(controller.signal.reason)
        }, this.timeoutMs)
      })
      let reply: IprReply
      let capturedMetrics: IprAttemptMetrics | undefined
      const sendPromise = this.send(
        {
          gateway,
          network,
          body,
          timeoutMs: this.timeoutMs,
          attemptId: `attempt-${telemetry.attempts.length}`,
          routeAlias: `ipr-${String.fromCharCode(65 + index)}`,
          allowedEntryGateways: this.allowedEntryGateways,
        },
        controller.signal,
        {
          onMetrics(metrics) {
            capturedMetrics = metrics
          },
        },
      )
      // Prevent unhandled rejections if the deadline wins and sendPromise rejects during cleanup.
      void sendPromise.catch(() => {})

      const awaitSendCleanup = async () => {
        let graceTimer: NodeJS.Timeout | undefined
        try {
          await Promise.race([
            sendPromise.then(
              () => undefined,
              () => undefined,
            ),
            new Promise<void>((resolve) => {
              graceTimer = setTimeout(resolve, this.cleanupGraceMs)
            }),
          ])
        } finally {
          if (graceTimer) clearTimeout(graceTimer)
        }
      }

      try {
        reply = await Promise.race([sendPromise, deadline])
      } catch (err) {
        if (timedOut || abortedByCaller) {
          // Wait for aborted/timed-out worker cleanup and partial metrics BEFORE rotating or returning.
          await awaitSendCleanup()
        }
        if (capturedMetrics) attempt.metrics = capturedMetrics
        if (abortedByCaller) {
          attempt.outcome = 'transport'
          telemetry.elapsedMs = performance.now() - start
          throw err
        }
        attempt.outcome = timedOut || controller.signal.aborted ? 'timeout' : 'transport'
        continue
      } finally {
        clearTimeout(timer!)
        if (outerSignal) outerSignal.removeEventListener('abort', onOuterAbort)
        attempt.elapsedMs = performance.now() - begin
        if (capturedMetrics) attempt.metrics = capturedMetrics
      }
      if (!reply) {
        attempt.outcome = 'unhealthy'
        continue
      }
      attempt.status = reply.status
      if (reply.status >= 500 && reply.status <= 599) {
        attempt.outcome = '5xx'
        continue
      }
      // No retry of HTTP 400, HTTP 429, RPC errors, malformed JSON, or other non-5xx statuses.
      attempt.outcome = 'response'
      telemetry.elapsedMs = performance.now() - start
      return { reply, telemetry }
    }
    telemetry.elapsedMs = performance.now() - start
    throw new FailClosedExhaustedError(telemetry)
  }
}
