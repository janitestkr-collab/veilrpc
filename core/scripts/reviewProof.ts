import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import dc from 'node:diagnostics_channel'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { encodeFunctionResult, erc20Abi, numberToHex } from 'viem'
import { PRIOR_ROUTING_PROOF_SHA256 } from '../src/attemptEvidence.js'
import { exampleOwner, tokens, walletMetadataShield } from '../src/bnbFlows.js'
import { installLeakGuard } from '../src/leakGuard.js'
import {
  LOCAL_REVIEW_SYMBOLS,
  LOCAL_REVIEW_THRESHOLDS,
  LOCAL_REVIEW_TRADEOFF_NOTE,
  review,
} from '../src/localReview.js'
import { connect, type Trace } from '../src/nymTransport.js'
import type { RpcRead } from '../src/rpcRequest.js'
import { gateways, noWait, OfflineRouter } from './privacyScenarios.js'

export type LocalReviewProof = {
  schema: 'VeilRPC/LocalReview/1'
  source: 'offline-scripted'
  parentProof: {
    file: 'routing_proof.json'
    sha256: string
  }
  initialFetch: {
    reads: number
    batches: number
    identicalInitialBodiesAcrossRuns: boolean
  }
  combinationsEvaluated: number
  assetsCount: number
  thresholdsBps: readonly number[]
  postSelectionExtraRpcCalls: number
  postSelectionExtraAdapterSends: number
  postSelectionExtraNativeFetches: number
  postSelectionExtraSocketEvents: number
  positiveControl: {
    injectedReadsPerSelection: number
    observedExtraReads: number
    zeroEmissionCheckFailedAsExpected: boolean
  }
  tradeoffDisclosure: string
  scopeNote: string
}

async function runSingleWalletFetchAndReview(injectReadPerSelection: boolean) {
  const sentBodies: string[] = []
  let adapterSends = 0
  let rpcReads = 0
  let nativeFetchCalls = 0
  let socketEvents = 0

  const originalFetch = globalThis.fetch
  const observeSocket = () => {
    socketEvents++
  }
  dc.subscribe('net.client.socket', observeSocket)
  globalThis.fetch = async () => {
    nativeFetchCalls++
    throw Error('Direct fetch forbidden in offline local review proof')
  }
  const guard = installLeakGuard()

  try {
    const router = new OfflineRouter({ gateways: gateways.slice(0, 1), timeoutMs: 5000 }, async (job) => {
      adapterSends++
      sentBodies.push(job.body)
      const decoded = JSON.parse(job.body)
      const batch: RpcRead[] = Array.isArray(decoded) ? decoded : [decoded]
      rpcReads += batch.length
      const replies = batch.map((call) => {
        if (call.method === 'eth_chainId') return { id: call.id, jsonrpc: '2.0', result: numberToHex(56) }
        if (call.method === 'eth_blockNumber') return { id: call.id, jsonrpc: '2.0', result: '0x66' }
        if (call.method === 'eth_getBalance') return { id: call.id, jsonrpc: '2.0', result: '0x2a' }
        if (call.method === 'eth_call') {
          const [{ to }] = call.params as [{ to: string }]
          const val = to.toLowerCase() === tokens.CAKE.toLowerCase() ? 100n : 200n
          return {
            id: call.id,
            jsonrpc: '2.0',
            result: encodeFunctionResult({ abi: erc20Abi, functionName: 'balanceOf', result: val }),
          }
        }
        throw Error('Unexpected method ' + call.method)
      })
      return {
        status: 200,
        body: JSON.stringify(Array.isArray(decoded) ? replies : replies[0]),
      }
    })

    const trace: Trace[] = []
    const clients = await connect(trace, { router, jitter: noWait })
    const snapshot = await walletMetadataShield(clients, exampleOwner)

    const initialReads = rpcReads
    const initialBatches = adapterSends
    const beforeNative = nativeFetchCalls
    const beforeSockets = socketEvents

    let combinations = 0
    for (const symbol of LOCAL_REVIEW_SYMBOLS) {
      for (const thresholdBps of LOCAL_REVIEW_THRESHOLDS) {
        const res = review(snapshot, symbol, thresholdBps)
        assert.equal(res.symbol, symbol)
        assert.equal(res.thresholdBps, thresholdBps)
        combinations++
        if (injectReadPerSelection) {
          // Positive control: inject 1 adapter read per selection
          await clients.bsc.getBlockNumber({ cacheTime: 0 })
        }
      }
    }

    return {
      sentBodies,
      initialReads,
      initialBatches,
      combinations,
      extraRpcCalls: rpcReads - initialReads,
      extraAdapterSends: adapterSends - initialBatches,
      extraNativeFetches: nativeFetchCalls - beforeNative,
      extraSocketEvents: socketEvents - beforeSockets,
    }
  } finally {
    guard.restore()
    globalThis.fetch = originalFetch
    dc.unsubscribe('net.client.socket', observeSocket)
  }
}

export async function buildLocalReviewProof(): Promise<LocalReviewProof> {
  const exportDir = new URL('../../exports/', import.meta.url)
  const routingBytes = readFileSync(new URL('routing_proof.json', exportDir))
  const routingSha = createHash('sha256').update(routingBytes).digest('hex')
  assert.equal(routingSha, PRIOR_ROUTING_PROOF_SHA256)

  const runA = await runSingleWalletFetchAndReview(false)
  const runB = await runSingleWalletFetchAndReview(false)

  assert.equal(runA.initialReads, 11)
  assert.equal(runA.initialBatches, 2)
  assert.equal(runA.combinations, 12)
  assert.equal(runA.extraRpcCalls, 0)
  assert.equal(runA.extraAdapterSends, 0)
  assert.equal(runA.extraNativeFetches, 0)
  assert.equal(runA.extraSocketEvents, 0)

  const identicalInitialBodiesAcrossRuns =
    runA.sentBodies.length === runB.sentBodies.length &&
    runA.sentBodies.every((b, idx) => b === runB.sentBodies[idx])
  assert.equal(identicalInitialBodiesAcrossRuns, true)

  const control = await runSingleWalletFetchAndReview(true)
  const zeroEmissionCheckFailedAsExpected = control.extraRpcCalls > 0 && control.extraAdapterSends > 0
  assert.equal(zeroEmissionCheckFailedAsExpected, true)
  assert.equal(control.extraRpcCalls, 12)

  return {
    schema: 'VeilRPC/LocalReview/1',
    source: 'offline-scripted',
    parentProof: {
      file: 'routing_proof.json',
      sha256: routingSha,
    },
    initialFetch: {
      reads: runA.initialReads,
      batches: runA.initialBatches,
      identicalInitialBodiesAcrossRuns,
    },
    combinationsEvaluated: runA.combinations,
    assetsCount: LOCAL_REVIEW_SYMBOLS.length,
    thresholdsBps: [...LOCAL_REVIEW_THRESHOLDS],
    postSelectionExtraRpcCalls: runA.extraRpcCalls,
    postSelectionExtraAdapterSends: runA.extraAdapterSends,
    postSelectionExtraNativeFetches: runA.extraNativeFetches,
    postSelectionExtraSocketEvents: runA.extraSocketEvents,
    positiveControl: {
      injectedReadsPerSelection: 1,
      observedExtraReads: control.extraRpcCalls,
      zeroEmissionCheckFailedAsExpected,
    },
    tradeoffDisclosure: LOCAL_REVIEW_TRADEOFF_NOTE,
    scopeNote:
      'Zero post-selection emissions is verified within the instrumented Node offline adapter, global fetch trap, and net.client.socket boundary.',
  }
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop()!)

if (isMain) {
  const proof = await buildLocalReviewProof()
  const outDir = new URL('../../exports/', import.meta.url)
  mkdirSync(outDir, { recursive: true })
  const outPath = new URL('local_review.json', outDir)
  writeFileSync(outPath, JSON.stringify(proof, null, 2) + '\n', 'utf8')
  console.log(
    JSON.stringify({
      written: outPath.pathname,
      combinations: proof.combinationsEvaluated,
      postSelectionExtraRpcCalls: proof.postSelectionExtraRpcCalls,
      positiveControlCaught: proof.positiveControl.zeroEmissionCheckFailedAsExpected,
    }),
  )
}
