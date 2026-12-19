import dc from 'node:diagnostics_channel'
import type { Socket } from 'node:net'
import type { Address } from 'viem'
import { walletMetadataShield } from '../src/bnbFlows.js'
import { LOCAL_REVIEW_SYMBOLS, LOCAL_REVIEW_THRESHOLDS, review } from '../src/localReview.js'
import { createVeilReader, type VeilReader, type VeilRoute } from '../src/readProvider.js'

export async function lookup(
  owner: Address,
  route: Extract<VeilRoute, { mode: 'auto' | 'offline-auto' }>,
) {
  const start = performance.now()
  let sockets = 0
  const observe = (event: unknown) => {
    const { socket } = event as { socket: Socket }
    socket.once('connectionAttempt', () => {
      sockets++
    })
  }
  let reader: VeilReader | undefined
  let snapshot: Awaited<ReturnType<typeof walletMetadataShield>> | null = null
  let extraReads: number | null = null
  let failure: string | null = 'setup or chain check'
  dc.subscribe('net.client.socket', observe)
  try {
    reader = await createVeilReader({ network: 'bsc', route })
    failure = 'snapshot'
    const { client, receipt } = reader
    // The existing wallet flow only consumes the BSC client.
    const result = await walletMetadataShield(
      {
        bsc: client,
        get opbnb(): never {
          throw Error('BSC only')
        },
      },
      owner,
    )
    const reads = () => receipt.trace.reduce((sum, t) => sum + t.methods.length, 0)
    const before = reads()
    for (const symbol of LOCAL_REVIEW_SYMBOLS)
      for (const threshold of LOCAL_REVIEW_THRESHOLDS) review(result, symbol, threshold)
    extraReads = reads() - before
    snapshot = result
    failure = null
  } catch {
    failure = reader?.receipt.trace.find((t) => !t.ok)?.failureStage ?? failure
  } finally {
    dc.unsubscribe('net.client.socket', observe)
    await reader?.close()
  }
  // The provider cannot expose its trace if initialization failed.
  const sends = reader?.receipt.trace.filter((t) => t.bodyMeasurement)
  return {
    schema: 'VeilRPC/Lookup/1',
    route: route.mode,
    timestamp: new Date().toISOString(),
    chain: reader?.receipt.verifiedChainId ?? null,
    attempts: sends?.length ?? null,
    bytes: sends?.reduce((sum, t) => sum + t.bodyMeasurement!.actualBytes, 0) ?? null,
    latencyMs: Math.round(performance.now() - start),
    blocked: reader?.receipt.guardReceipts().length ?? null,
    sockets,
    failure,
    extraReads,
    snapshot,
  }
}
