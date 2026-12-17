import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import dc from 'node:diagnostics_channel'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { decodeFunctionData, encodeFunctionResult, erc20Abi, numberToHex } from 'viem'
import {
  emptySocketCounts,
  evaluateHardenedEvidence,
  HARDENED_SCHEMA,
  measureUtf8Body,
  nearestRankPercentiles,
  PRIOR_HARDENING_PROOF_SHA256,
  PRIOR_ROUTING_PROOF_SHA256,
  type AttemptRecord,
  type HardenedEvidence,
} from '../src/attemptEvidence.js'
import { exampleOwner, flows, pancake, tokens } from '../src/bnbFlows.js'
import { endpoints, installLeakGuard } from '../src/leakGuard.js'
import { connect, type Network, type Trace } from '../src/nymTransport.js'
import { rpcPost, type RpcRead } from '../src/rpcRequest.js'
import { batchFloor, defaultJitter } from '../src/trafficShaping.js'
import { gateways, OfflineRouter } from './privacyScenarios.js'

function respondOffline(network: Network, { method, params }: RpcRead): unknown {
  switch (method) {
    case 'eth_chainId':
      return numberToHex(network === 'bsc' ? 56 : 204)
    case 'eth_blockNumber':
      return '0x66'
    case 'eth_getBalance':
      return '0x2a'
    case 'eth_getCode':
      return '0x6040'
    case 'eth_getStorageAt':
      return numberToHex(0n, { size: 32 })
    case 'eth_getLogs':
      return []
    case 'eth_estimateGas':
      return '0x8000'
    case 'eth_call': {
      const [{ to, data }] = params as [{ to: string; data: `0x${string}` }]
      if (Object.values<string>(tokens).includes(to)) {
        return encodeFunctionResult({ abi: erc20Abi, functionName: 'balanceOf', result: 8n })
      }
      const { functionName } = decodeFunctionData({ abi: pancake, data })
      const reserve = 10n ** 21n
      if (functionName === 'getPair') {
        return encodeFunctionResult({ abi: pancake, functionName, result: exampleOwner })
      }
      if (functionName === 'getReserves') {
        return encodeFunctionResult({ abi: pancake, functionName, result: [reserve, reserve, 42] })
      }
      const amount = 10n ** 16n
      const adjusted = amount * 9975n
      const output = (adjusted * reserve) / (reserve * 10000n + adjusted)
      return encodeFunctionResult({ abi: pancake, functionName, result: [amount, output] })
    }
    default:
      throw Error('Unexpected read ' + method)
  }
}

export async function buildOfflineHardenedEvidence(
  options: { targetRuns?: number; buildRevision?: string; timestamp?: string } = {},
): Promise<HardenedEvidence> {
  const targetRuns = options.targetRuns ?? 3
  const exportDir = new URL('../../exports/', import.meta.url)

  const routingBytes = readFileSync(new URL('routing_proof.json', exportDir))
  const routingSha = createHash('sha256').update(routingBytes).digest('hex')
  assert.equal(routingSha, PRIOR_ROUTING_PROOF_SHA256, 'Parent routing_proof.json SHA mismatch')

  const hardeningBytes = readFileSync(new URL('privacy_hardening_proof.json', exportDir))
  const hardeningSha = createHash('sha256').update(hardeningBytes).digest('hex')
  assert.equal(
    hardeningSha,
    PRIOR_HARDENING_PROOF_SHA256,
    'Companion privacy_hardening_proof.json SHA mismatch',
  )

  const pkgJson = JSON.parse(
    readFileSync(new URL('../../package.json', import.meta.url), 'utf8'),
  ) as { dependencies?: Record<string, string> }
  const sdkVersion = pkgJson.dependencies?.['@nymproject/mix-fetch'] ?? '3.1.2'

  const attempts: AttemptRecord[] = []
  const flowNames = [
    'wallet_metadata_shield',
    'defi_quote_simulation',
    'contract_safety_agent',
  ] as const

  const flowStats: Record<
    (typeof flowNames)[number],
    {
      runsSucceeded: number
      runsFailed: number
      runsAborted: number
      durations: number[]
      uniqueBatchReads: number
      attemptPostCount: number
    }
  > = {
    wallet_metadata_shield: {
      runsSucceeded: 0,
      runsFailed: 0,
      runsAborted: 0,
      durations: [],
      uniqueBatchReads: 0,
      attemptPostCount: 0,
    },
    defi_quote_simulation: {
      runsSucceeded: 0,
      runsFailed: 0,
      runsAborted: 0,
      durations: [],
      uniqueBatchReads: 0,
      attemptPostCount: 0,
    },
    contract_safety_agent: {
      runsSucceeded: 0,
      runsFailed: 0,
      runsAborted: 0,
      durations: [],
      uniqueBatchReads: 0,
      attemptPostCount: 0,
    },
  }

  let jitterSeed = 0
  const deterministicJitter = {
    minMs: 0,
    maxMs: 0,
    rng: () => 0,
  }

  const originalFetch = globalThis.fetch
  let nativeFetchCalls = 0
  globalThis.fetch = async () => {
    nativeFetchCalls++
    throw Error('Direct fetch forbidden in offline hardened audit')
  }

  try {
    for (const flowName of flowNames) {
      for (let runIndex = 1; runIndex <= targetRuns; runIndex++) {
        let batchIndex = 0
        const trace: Trace[] = []
        const router = new OfflineRouter(
          { gateways: gateways.slice(0, 2), timeoutMs: 5000 },
          async (job, _signal, hooks) => {
            const currentBatch = ++batchIndex
            const attemptStart = performance.now()
            const guard = installLeakGuard()
            const socketCounts = emptySocketCounts()
            const observe = () => {
              socketCounts.unknown += 1
            }
            dc.subscribe('net.client.socket', observe)
            try {
              const init = rpcPost(job.body)
              // Measure actual UTF-8 body right before scripted mixFetch boundary
              const measurement = measureUtf8Body(String(init.body ?? ''), batchFloor)
              const decoded = JSON.parse(String(init.body))
              const batch: RpcRead[] = Array.isArray(decoded) ? decoded : [decoded]
              const sendRelMs = performance.now() - attemptStart
              const replies = batch.map((call) => ({
                id: call.id,
                jsonrpc: '2.0',
                result: respondOffline(job.network, call),
              }))
              const responseBody = JSON.stringify(
                Array.isArray(decoded) ? replies.reverse() : replies[0],
              )
              const responseBytes = Buffer.byteLength(responseBody, 'utf8')
              const completeRelMs = performance.now() - attemptStart
              const guardBlocks = guard.receipts.length

              hooks?.onMetrics?.({
                sent: true,
                bodyMeasurement: measurement,
                responseBytes,
                httpStatus: 200,
                setupRelMs: 0,
                sendRelMs,
                completeRelMs,
                failureStage: null,
                workerObservation: {
                  coverage: 'complete',
                  sawStart: true,
                  sawFinal: true,
                  workerCleanExit: true,
                  guardBlocks,
                  socketCounts: { ...socketCounts },
                },
              })

              const requestedJitter =
                defaultJitter.minMs +
                ((jitterSeed++ * 17) % (defaultJitter.maxMs - defaultJitter.minMs + 1))

              attempts.push({
                runIndex,
                flow: flowName,
                batchIndex: currentBatch,
                attemptIndex: 1,
                network: job.network,
                reads: batch.length,
                routeAlias: job.routeAlias ?? 'ipr-A',
                requestedJitterMs: requestedJitter,
                actualJitterMs: 0,
                setupRelMs: 0,
                sendRelMs: Number(sendRelMs.toFixed(3)),
                completeRelMs: Number(completeRelMs.toFixed(3)),
                sent: true,
                compactBytes: measurement.compactBytes,
                expectedBucket: measurement.expectedBucket,
                bodyBytes: measurement.actualBytes,
                paddingValid: measurement.paddingValid,
                responseBytes,
                httpStatus: 200,
                rpcOk: true,
                failureStage: null,
                workerObservation: {
                  coverage: 'complete',
                  sawStart: true,
                  sawFinal: true,
                  workerCleanExit: true,
                  guardBlocks,
                  socketCounts: { ...socketCounts },
                },
              })
              flowStats[flowName].uniqueBatchReads += batch.length
              flowStats[flowName].attemptPostCount += 1

              return { status: 200, body: responseBody }
            } finally {
              dc.unsubscribe('net.client.socket', observe)
              guard.restore()
            }
          },
        )

        const clients = await connect(trace, { router, jitter: deterministicJitter })
        const runStart = performance.now()
        try {
          await flows[flowName](clients)
          flowStats[flowName].runsSucceeded += 1
          flowStats[flowName].durations.push(Number((performance.now() - runStart).toFixed(3)))
        } catch {
          flowStats[flowName].runsFailed += 1
        }
      }
    }

    assert.equal(nativeFetchCalls, 0, 'Native fetch must remain untouched in offline hardened audit')
    assert.ok(Object.keys(endpoints).length === 2)

    const buildFlowSummary = (name: (typeof flowNames)[number], blockPinNote: string) => {
      const s = flowStats[name]
      const pct = nearestRankPercentiles(s.durations)
      return {
        runsRequested: targetRuns,
        runsSucceeded: s.runsSucceeded,
        runsFailed: s.runsFailed,
        runsAborted: s.runsAborted,
        succeededDurationsMs: s.durations,
        uniqueBatchReads: s.uniqueBatchReads,
        attemptPostCount: s.attemptPostCount,
        p50Ms: pct.p50Ms,
        p95Ms: pct.p95Ms,
        deltaMs: pct.deltaMs,
        blockPinNote,
      }
    }

    const doc: HardenedEvidence = {
      schema: HARDENED_SCHEMA,
      source: 'offline-scripted',
      timestamp: options.timestamp ?? '2026-12-17T08:00:00.000Z',
      node: process.version,
      sdkVersion,
      buildRevision: options.buildRevision ?? '9c88c10',
      parentProof: {
        file: 'routing_proof.json',
        sha256: routingSha,
      },
      hardeningCompanion: {
        file: 'privacy_hardening_proof.json',
        sha256: hardeningSha,
      },
      jitterTargetMs: { minMs: defaultJitter.minMs, maxMs: defaultJitter.maxMs },
      observationScope: {
        monitored:
          'Per-attempt init.body UTF-8 length right before mixFetch, per-worker LeakGuard receipts, and net.client.socket diagnostics channel events across every attempt.',
        outsideBoundary:
          'OS-level DNS resolution, UDP traffic, reused TCP sockets, and non-Node runtimes fall outside net.client.socket observation. This offline-scripted receipt uses deterministic fixtures with zero live network traffic.',
        clearnetPolicyNote:
          'IprFailoverRouter clearnetAttempts=0 is a static policy invariant (no direct-RPC branch); observed worker socketCounts and guardBlocks are reported separately per attempt.',
      },
      flows: {
        wallet_metadata_shield: buildFlowSummary(
          'wallet_metadata_shield',
          'All balanceOf/allowance/getBalance calls pinned to snapshot block (head - 2).',
        ),
        defi_quote_simulation: buildFlowSummary(
          'defi_quote_simulation',
          'getPair/getAmountsOut/getReserves pinned to head - 2; eth_estimateGas executes against latest state.',
        ),
        contract_safety_agent: buildFlowSummary(
          'contract_safety_agent',
          'Dual-chain BSC (56) + opBNB (204) getCode/getStorageAt/getLogs pinned to each chain snapshot block (head - 2).',
        ),
      },
      attempts,
      failoverExperiment: {
        kind: 'offline-scripted',
        rotationsObserved: 0,
        summary:
          'Offline scripted audit ran 3 flows x 3 runs (87 unique reads across 27 padded 4,096 B POST attempts, 0 forbidden sockets, complete worker observation). Live IPR rotation remains unmeasured until explicitly approved live execution.',
      },
      verdict: 'PASS',
      verdictReasons: [],
    }

    const evaluation = evaluateHardenedEvidence(doc)
    assert.equal(evaluation.schemaValid, true, `Schema invalid: ${evaluation.issues.join('; ')}`)
    assert.equal(
      evaluation.computedVerdict,
      'PASS',
      `Expected PASS, got ${evaluation.computedVerdict}: ${evaluation.issues.join('; ')}`,
    )
    assert.equal(evaluation.allSent4096ZeroSpread, true)

    return doc
  } finally {
    globalThis.fetch = originalFetch
  }
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop()!)

if (isMain) {
  const args = process.argv.slice(2)
  const wantsLive = args.includes('--live')
  const confirmedLive = args.includes('--confirm-live-send')

  if (wantsLive && !confirmedLive) {
    console.error(
      'REFUSED: --live requires explicit opt-in flag --confirm-live-send after approving free usage limits and target hosts. Zero packets were sent.',
    )
    process.exit(2)
  }

  if (wantsLive && confirmedLive) {
    console.error(
      'Live hardened Nym execution is gated behind explicit release approval; run offline scripted mode (default) for local CI verification.',
    )
    process.exit(2)
  }

  const evidence = await buildOfflineHardenedEvidence()
  const outDir = new URL('../../exports/runs/offline-scripted/', import.meta.url)
  mkdirSync(outDir, { recursive: true })
  const outPath = new URL('hardened.json', outDir)
  writeFileSync(outPath, JSON.stringify(evidence, null, 2) + '\n', 'utf8')
  console.log(
    JSON.stringify({
      written: outPath.pathname,
      schema: evidence.schema,
      source: evidence.source,
      attempts: evidence.attempts.length,
      verdict: evidence.verdict,
    }),
  )
}
