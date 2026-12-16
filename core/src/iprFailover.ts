import { BaseError } from 'viem'
import { endpoints } from './leakGuard.js'
import { isolatedAttempt, type IprAttempt, type IprReply } from './iprTunnel.js'
import { encodeReads, type RpcRead } from './rpcRequest.js'
import { waitForJitter, type Jitter } from './trafficShaping.js'
import type { Network } from './nymTransport.js'

export type Health = 'healthy' | 'stale' | 'unhealthy'
export type IprOptions = {
  gateways: readonly string[]
  timeoutMs: number
  /** Caller-maintained snapshot. Unknown entries still require a ready tunnel. */
  health?: ReadonlyMap<string, Health>
}
type Attempt = {
  gateway: string
  outcome: 'response' | 'timeout' | '5xx' | 'transport' | 'unhealthy'
  status: number | null
  elapsedMs: number
}
export type FailoverTelemetry = {
  attempts: Attempt[]
  skipped: { gateway: string; reason: Health }[]
  rotatedGateways: string[]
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

  protected readonly send: IprAttempt = isolatedAttempt

  constructor(options: IprOptions) {
    const { gateways, timeoutMs, health } = options
    if (!Number.isInteger(timeoutMs) || timeoutMs <= 0 || timeoutMs > 2_147_483_647)
      throw new RangeError('Invalid IPR timeout')
    this.gateways = [...new Set(gateways)]
    if (this.gateways.some((g) => typeof g !== 'string' || !recipient.test(g)))
      throw new TypeError('Expected Nym IPR recipient addresses')
    this.timeoutMs = timeoutMs
    this.health = health
  }

  async route(network: Network, payload: RpcRead | RpcRead[], jitter?: Jitter) {
    if (!Object.hasOwn(endpoints, network)) throw Error('Unknown chain')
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
      const health = this.health?.get(gateway)
      if (health && health !== 'healthy') {
        telemetry.skipped.push({ gateway, reason: health })
        continue
      }
      await waitForJitter(jitter)
      if (index > 0) telemetry.rotatedGateways.push(gateway)
      const attempt: Attempt = { gateway, outcome: 'transport', status: null, elapsedMs: 0 }
      telemetry.attempts.push(attempt)
      const begin = performance.now()
      const controller = new AbortController()
      let timer: NodeJS.Timeout
      const deadline = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          controller.abort()
          reject(controller.signal.reason)
        }, this.timeoutMs)
      })
      let reply: IprReply
      try {
        reply = await Promise.race([
          this.send({ gateway, network, body, timeoutMs: this.timeoutMs }, controller.signal),
          deadline,
        ])
      } catch {
        attempt.outcome = controller.signal.aborted ? 'timeout' : 'transport'
        continue
      } finally {
        clearTimeout(timer!)
        attempt.elapsedMs = performance.now() - begin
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
      // No retry of RPC errors, malformed JSON or non-retryable HTTP statuses.
      attempt.outcome = 'response'
      telemetry.elapsedMs = performance.now() - start
      return { reply, telemetry }
    }
    telemetry.elapsedMs = performance.now() - start
    throw new FailClosedExhaustedError(telemetry)
  }
}
