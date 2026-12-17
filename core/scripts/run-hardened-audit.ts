import assert from 'node:assert/strict'
import { createHash, randomBytes } from 'node:crypto'
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import {
  emptySocketCounts,
  evaluateHardenedEvidence,
  HARDENED_SCHEMA,
  nearestRankPercentiles,
  PRIOR_HARDENING_PROOF_SHA256,
  PRIOR_ROUTING_PROOF_SHA256,
  type AttemptRecord,
  type HardenedEvidence,
} from '../src/attemptEvidence.js'
import { flows } from '../src/bnbFlows.js'
import { isolatedAttempt } from '../src/iprTunnel.js'
import { endpoints } from '../src/leakGuard.js'
import { connect, type Trace } from '../src/nymTransport.js'
import { type RpcRead } from '../src/rpcRequest.js'
import { defaultJitter, type Jitter } from '../src/trafficShaping.js'
import { gateways, OfflineRouter } from './privacyScenarios.js'

export const PARENT_BASE_COMMIT = '9c88c10' as const

export function computeCoreSourceRevision(coreRootUrl: URL = new URL('../../', import.meta.url)): string {
  const pkgJson = JSON.parse(readFileSync(new URL('package.json', coreRootUrl), 'utf8')) as {
    name?: string
    version?: string
  }
  const pkgLabel = `${pkgJson.name ?? 'veilrpc-core'}@${pkgJson.version ?? '0.1.0'}`
  const srcDirUrl = new URL('src/', coreRootUrl)
  const srcFiles = readdirSync(srcDirUrl)
    .filter((name) => name.endsWith('.ts'))
    .sort()
  const hash = createHash('sha256')
  hash.update(`schema:${HARDENED_SCHEMA}\0`, 'utf8')
  hash.update(`pkg:${pkgLabel}\0`, 'utf8')
  for (const file of srcFiles) {
    const content = readFileSync(new URL(file, srcDirUrl), 'utf8').replace(/\r\n/g, '\n')
    hash.update(`src/${file}\0`, 'utf8')
    hash.update(content, 'utf8')
    hash.update('\0', 'utf8')
  }
  return `${pkgLabel}+src-sha256:${hash.digest('hex')}`
}

export async function buildOfflineHardenedEvidence(
  options: {
    targetRuns?: number
    buildRevision?: string
    parentBaseCommit?: string
    timestamp?: string
    jitter?: Jitter
  } = {},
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
  ) as { name?: string; version?: string; dependencies?: Record<string, string> }
  const sdkVersion = pkgJson.dependencies?.['@nymproject/mix-fetch'] ?? '3.1.2'
  const parentBaseCommit = options.parentBaseCommit ?? PARENT_BASE_COMMIT
  const buildRevision =
    options.buildRevision ?? computeCoreSourceRevision(new URL('../../', import.meta.url))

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
  const activeJitter: Jitter = options.jitter ?? {
    minMs: defaultJitter.minMs,
    maxMs: defaultJitter.maxMs,
    rng: (min, exclusiveMax) => min + ((jitterSeed++ * 17) % (exclusiveMax - min)),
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
        const trace: Trace[] = []
        // Run every attempt inside a real isolated Node worker_thread using an offline scripted
        // responder (zero live network / zero live Nym WASM) so worker IPC, LeakGuard,
        // net.client.socket, and exit code are genuinely observed by the parent.
        const router = new OfflineRouter(
          { gateways: gateways.slice(0, 2), timeoutMs: 10_000 },
          (job, signal, hooks) =>
            isolatedAttempt({ ...job, testBehavior: 'offline-scripted' }, signal, hooks),
        )

        const clients = await connect(trace, { router, jitter: activeJitter })
        const runStart = performance.now()
        try {
          await flows[flowName](clients)
          flowStats[flowName].runsSucceeded += 1
          flowStats[flowName].durations.push(Number((performance.now() - runStart).toFixed(3)))
        } catch {
          flowStats[flowName].runsFailed += 1
        }

        // Convert real per-batch failover + worker IPC telemetry into AttemptRecord entries
        for (let bIdx = 0; bIdx < trace.length; bIdx++) {
          const entry = trace[bIdx]
          const batchIndex = bIdx + 1
          const reads = entry.methods.length
          const failoverAttempts = entry.failover?.attempts ?? []
          let recordedBatchReads = false

          for (let aIdx = 0; aIdx < failoverAttempts.length; aIdx++) {
            const fa = failoverAttempts[aIdx]
            const m = fa.metrics
            const obs = m?.workerObservation ?? {
              coverage: 'unobserved' as const,
              sawStart: false,
              sawFinal: false,
              workerCleanExit: false,
              workerThreadId: null,
              guardBlocks: 0,
              socketCounts: emptySocketCounts(),
            }
            const isLastAttempt = aIdx === failoverAttempts.length - 1
            const httpStatus = m?.httpStatus ?? fa.status
            const sent = m?.sent ?? false
            const failureStage =
              m?.failureStage ?? (isLastAttempt ? (entry.failureStage ?? null) : 'send')
            const rpcOk = sent
              ? isLastAttempt && entry.ok && failureStage === null && httpStatus === 200
                ? true
                : false
              : null

            attempts.push({
              runIndex,
              flow: flowName,
              batchIndex,
              attemptIndex: aIdx + 1,
              network: entry.network,
              reads,
              routeAlias: `ipr-${String.fromCharCode(65 + aIdx)}`,
              requestedJitterMs: fa.requestedJitterMs ?? 0,
              actualJitterMs: Number((fa.actualJitterMs ?? 0).toFixed(3)),
              setupRelMs:
                m?.setupRelMs !== null && m?.setupRelMs !== undefined
                  ? Number(m.setupRelMs.toFixed(3))
                  : null,
              sendRelMs:
                m?.sendRelMs !== null && m?.sendRelMs !== undefined
                  ? Number(m.sendRelMs.toFixed(3))
                  : null,
              completeRelMs: Number((m?.completeRelMs ?? fa.elapsedMs).toFixed(3)),
              sent,
              compactBytes: m?.bodyMeasurement?.compactBytes ?? null,
              expectedBucket: m?.bodyMeasurement?.expectedBucket ?? null,
              bodyBytes: m?.bodyMeasurement?.actualBytes ?? null,
              paddingValid: m?.bodyMeasurement?.paddingValid ?? null,
              responseBytes: m?.responseBytes ?? null,
              httpStatus,
              rpcOk,
              failureStage,
              workerObservation: {
                coverage: obs.coverage,
                sawStart: obs.sawStart,
                sawFinal: obs.sawFinal,
                workerCleanExit: obs.workerCleanExit,
                workerThreadId: obs.workerThreadId ?? null,
                guardBlocks: obs.guardBlocks,
                socketCounts: { ...obs.socketCounts },
              },
            })

            if (!recordedBatchReads) {
              flowStats[flowName].uniqueBatchReads += reads
              recordedBatchReads = true
            }
            if (sent) {
              flowStats[flowName].attemptPostCount += 1
            }
          }
        }
      }
    }

    assert.equal(nativeFetchCalls, 0, 'Native fetch must remain untouched in offline hardened audit')
    assert.ok(Object.keys(endpoints).length === 2)
    assert.ok(
      attempts.every((a) => (a.workerObservation.workerThreadId ?? 0) >= 1),
      'Every offline hardened attempt must execute in a real isolated worker_thread (threadId >= 1)',
    )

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

    const totalUniqueReads = Object.values(flowStats).reduce((sum, s) => sum + s.uniqueBatchReads, 0)
    const totalSentPosts = Object.values(flowStats).reduce((sum, s) => sum + s.attemptPostCount, 0)
    const totalForbiddenSockets = attempts.reduce(
      (sum, a) =>
        sum + a.workerObservation.socketCounts.bypass + a.workerObservation.socketCounts.unknown,
      0,
    )
    const uniqueWorkerCount = new Set(
      attempts
        .map((a) => a.workerObservation.workerThreadId)
        .filter((id): id is number => id !== null && id !== undefined),
    ).size
    const jitterRangeLabel =
      activeJitter.minMs === activeJitter.maxMs
        ? `${activeJitter.minMs} ms`
        : `${activeJitter.minMs}-${activeJitter.maxMs} ms`

    const doc: HardenedEvidence = {
      schema: HARDENED_SCHEMA,
      source: 'offline-scripted',
      timestamp: options.timestamp ?? new Date().toISOString(),
      node: process.version,
      sdkVersion,
      parentBaseCommit,
      buildRevision,
      parentProof: {
        file: 'routing_proof.json',
        sha256: routingSha,
      },
      hardeningCompanion: {
        file: 'privacy_hardening_proof.json',
        sha256: hardeningSha,
      },
      jitterTargetMs: { minMs: activeJitter.minMs, maxMs: activeJitter.maxMs },
      observationScope: {
        monitored:
          'Real isolated Node worker_threads (distinct workerThreadId >= 1 per attempt) with structured worker IPC (start/send/attempt/final/reply), parent-verified exit code 0, per-worker LeakGuard receipts, net.client.socket diagnostics inside each worker, real waitForJitterMeasured timer, and exact init.body UTF-8 length immediately before the offline scripted mixFetch adapter.',
        outsideBoundary:
          'Uses an offline scripted ABI responder inside each worker with zero live Nym WASM tunnel setup, zero live mixnet packets, and zero live RPC calls. OS-level DNS resolution, UDP traffic, reused TCP sockets, and non-Node runtimes also fall outside net.client.socket observation.',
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
        summary: `Offline scripted audit ran ${flowNames.length} flows x ${targetRuns} run${targetRuns === 1 ? '' : 's'} across ${uniqueWorkerCount} real isolated Node worker_threads (${totalUniqueReads} unique reads across ${totalSentPosts} padded 4,096 B POST attempts, real ${jitterRangeLabel} waitForJitterMeasured timers, ${totalForbiddenSockets} forbidden worker sockets, parent-verified exit code 0). Live Nym hardened execution and live IPR rotation remain unmeasured until explicitly approved live execution.`,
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

// Keep unused RpcRead type reference clean if needed by strict checks
export type _AuditReadType = RpcRead

const isMain =
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop()!)

if (isMain) {
  const args = process.argv.slice(2)
  const wantsLive = args.includes('--live')
  const confirmedLive = args.includes('--confirm-live-send')
  const writePinned = args.includes('--write-pinned')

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
  const payload = JSON.stringify(evidence, null, 2) + '\n'
  const sha256 = createHash('sha256').update(payload, 'utf8').digest('hex')

  if (writePinned) {
    const outDir = new URL('../../exports/runs/offline-scripted/', import.meta.url)
    mkdirSync(outDir, { recursive: true })
    const outPath = new URL('hardened.json', outDir)
    writeFileSync(outPath, payload, 'utf8')
    console.log(
      JSON.stringify({
        written: outPath.pathname,
        pinnedUpdate: true,
        bytes: Buffer.byteLength(payload, 'utf8'),
        sha256,
        schema: evidence.schema,
        source: evidence.source,
        attempts: evidence.attempts.length,
        verdict: evidence.verdict,
        note: 'Pinned hardened.json updated. Mirror verbatim to web/src/data/hardenedProof.json and update web/src/data/evidence.json + core/scripts/check-release.mjs.',
      }),
    )
  } else {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-')
    const runId = `offline-scripted-${stamp}-${randomBytes(4).toString('hex')}`
    const outDir = new URL(`../../exports/runs/${runId}/`, import.meta.url)
    mkdirSync(outDir, { recursive: true })
    const outPath = new URL('hardened.json', outDir)
    writeFileSync(outPath, payload, { encoding: 'utf8', flag: 'wx' })
    console.log(
      JSON.stringify({
        written: outPath.pathname,
        runId,
        pinnedUpdate: false,
        bytes: Buffer.byteLength(payload, 'utf8'),
        sha256,
        schema: evidence.schema,
        source: evidence.source,
        attempts: evidence.attempts.length,
        verdict: evidence.verdict,
        note: 'Wrote to unique non-overwriting run directory (wx) so pinned release evidence and check-release.mjs stay intact.',
      }),
    )
  }
}
