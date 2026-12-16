import { Worker } from 'node:worker_threads'
import * as nym from '@nymproject/mix-fetch'
import { endpoints, installLeakGuard } from './leakGuard.js'
import { rpcPost } from './rpcRequest.js'
import type { Network } from './nymTransport.js'

export type IprJob = { gateway: string; network: Network; body: string; timeoutMs: number }
export type IprReply = { status: number; body: string } | null
export type IprAttempt = (job: IprJob, signal: AbortSignal) => Promise<IprReply>
type Tunnel = Pick<typeof nym, 'setupMixTunnel' | 'getTunnelState' | 'mixFetch'>

// Run only in a fresh Node isolate. The SDK caches a single WASM tunnel per isolate.
export async function pinnedRequest(job: IprJob, sdk: Tunnel = nym): Promise<IprReply> {
  const guard = installLeakGuard()
  try {
    if (!Object.hasOwn(endpoints, job.network)) throw Error('Unknown chain')
    await sdk.setupMixTunnel({
      preferredIpr: job.gateway,
      iprMaxAttempts: 1,
      iprAttemptTimeoutMs: job.timeoutMs,
      connectTimeoutMs: job.timeoutMs,
    })
    if ((await sdk.getTunnelState()).state !== 'ready') return null
    const response = await sdk.mixFetch(endpoints[job.network], rpcPost(job.body))
    return { status: response.status, body: response.ok ? await response.text() : '' }
  } finally {
    guard.restore()
  }
}

// SDK abort alone does not stop an in-flight request. Dispose of the entire
// isolated tunnel on timeout or completion, including any outstanding WASM timers.
export const isolatedAttempt: IprAttempt = async (job, signal) => {
  signal.throwIfAborted()
  const worker = new Worker(new URL('./iprWorker.js', import.meta.url), { workerData: job })
  let abort: () => void
  try {
    return await new Promise<IprReply>((resolve, reject) => {
      abort = () => reject(signal.reason)
      signal.addEventListener('abort', abort, { once: true })
      worker.once('message', resolve)
      worker.once('error', reject)
      worker.once('exit', () => reject(Error('IPR worker exited without a reply')))
    })
  } finally {
    signal.removeEventListener('abort', abort!)
    void worker.terminate()
  }
}
