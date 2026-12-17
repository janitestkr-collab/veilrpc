import { randomInt } from 'node:crypto'
import { setTimeout as sleep } from 'node:timers/promises'

export type Jitter = {
  minMs: number
  maxMs: number
  /** Same half-open interval as crypto.randomInt. For deterministic tests. */
  rng?: (min: number, exclusiveMax: number) => number
}

export const defaultJitter = Object.freeze({ minMs: 20, maxMs: 120 })
export const batchFloor = 4096

// JSON-text = ws value ws (RFC 8259 §2). ASCII spaces add exactly one byte.
// Grow by powers of two beyond the floor. Never truncate or send a raw overflow.
export function padJsonRpc(payload: object, floor = 512): string {
  if (!Number.isSafeInteger(floor) || floor < 512 || !Number.isInteger(Math.log2(floor)))
    throw new RangeError('Expected a power-of-two bucket floor of at least 512 bytes')
  const json = JSON.stringify(payload)
  const bytes = Buffer.byteLength(json, 'utf8')
  let bucket = floor
  while (bucket < bytes) bucket *= 2
  return json + ' '.repeat(bucket - bytes)
}

export function sampleJitter({ minMs, maxMs, rng = randomInt }: Jitter = defaultJitter): number {
  if (
    !Number.isInteger(minMs) ||
    !Number.isInteger(maxMs) ||
    minMs < 0 ||
    maxMs < minMs ||
    maxMs > 2_147_483_647
  )
    throw new RangeError('Invalid jitter interval')
  const delay = rng(minMs, maxMs + 1)
  if (!Number.isInteger(delay) || delay < minMs || delay > maxMs)
    throw new RangeError('Jitter sample outside interval')
  return delay
}

export async function waitForJitter(options?: Jitter, signal?: AbortSignal) {
  const delay = sampleJitter(options)
  if (delay > 0) await sleep(delay, undefined, signal ? { signal } : undefined)
}

export async function waitForJitterMeasured(
  options?: Jitter,
  signal?: AbortSignal,
): Promise<{ requestedMs: number; actualMs: number }> {
  const requestedMs = sampleJitter(options)
  const start = performance.now()
  if (requestedMs > 0) await sleep(requestedMs, undefined, signal ? { signal } : undefined)
  return { requestedMs, actualMs: performance.now() - start }
}
