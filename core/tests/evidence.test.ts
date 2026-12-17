import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import {
  batchFloor,
  classifyHardenedSocket,
  computeDistinguishability,
  directory,
  endpoints,
  evaluateHardenedEvidence,
  measureUtf8Body,
  nearestRankPercentiles,
  padJsonRpc,
  type HardenedEvidence,
} from '../src/index.js'
import { isolatedAttempt, pinnedRequest, type IprAttemptMetrics, type IprJob } from '../src/iprTunnel.js'
import { buildOfflineHardenedEvidence } from '../scripts/run-hardened-audit.js'
import { blockRead, gateways, noWait, OfflineRouter } from '../scripts/privacyScenarios.js'

test('B3 body-byte boundaries: 4095B -> 4096B, 4096B -> 4096B, 4097B -> 8192B and multibyte UTF-8', () => {
  for (const [targetCompactBytes, expectedBucket] of [
    [4095, 4096],
    [4096, 4096],
    [4097, 8192],
  ] as const) {
    const req = { ...blockRead, params: [''] }
    const overhead = Buffer.byteLength(JSON.stringify(req), 'utf8')
    req.params[0] = 'a'.repeat(targetCompactBytes - overhead)
    const padded = padJsonRpc(req, batchFloor)
    const m = measureUtf8Body(padded, batchFloor)
    assert.equal(m.compactBytes, targetCompactBytes)
    assert.equal(m.expectedBucket, expectedBucket)
    assert.equal(m.actualBytes, expectedBucket)
    assert.equal(m.whitespaceOnly, true)
    assert.equal(m.jsonEquivalent, true)
    assert.equal(m.paddingValid, true)
  }

  // Multibyte UTF-8 characters (4-byte emoji + 3-byte Hangul = 10 UTF-8 bytes per repeat)
  const multi = { ...blockRead, params: ['한글🚀'.repeat(400)] }
  const compactMultiBytes = Buffer.byteLength(JSON.stringify(multi), 'utf8')
  assert.ok(compactMultiBytes < 4096)
  const paddedMulti = padJsonRpc(multi, batchFloor)
  assert.notEqual(paddedMulti.length, 4096)
  const mMulti = measureUtf8Body(paddedMulti, batchFloor)
  assert.equal(mMulti.actualBytes, 4096)
  assert.equal(mMulti.expectedBucket, 4096)
  assert.equal(mMulti.paddingValid, true)

  const multiOver = { ...blockRead, params: ['한글🚀'.repeat(415)] }
  assert.ok(Buffer.byteLength(JSON.stringify(multiOver), 'utf8') > 4096)
  const paddedOver = padJsonRpc(multiOver, batchFloor)
  const mOver = measureUtf8Body(paddedOver, batchFloor)
  assert.equal(mOver.expectedBucket, 8192)
  assert.equal(mOver.actualBytes, 8192)
  assert.equal(mOver.paddingValid, true)
})

test('B3 hardened socket classifier never trusts port 9001 alone', () => {
  assert.equal(classifyHardenedSocket(directory, 443, 'setup'), 'directory')
  assert.equal(classifyHardenedSocket('random.gateway.example', 9001, 'setup'), 'unknown')
  assert.equal(
    classifyHardenedSocket(
      'approved.gateway.example',
      9001,
      'setup',
      new Set([directory]),
      new Set(['approved.gateway.example:9001']),
    ),
    'gateway',
  )
  assert.equal(classifyHardenedSocket(new URL(endpoints.bsc).hostname, 443, 'app'), 'bypass')
  assert.equal(classifyHardenedSocket('api.ipify.org', 443, 'baseline'), 'baseline')
  assert.equal(classifyHardenedSocket('api.ipify.org', 443, 'app'), 'unknown')
})

test('B3 finite-sample distinguishability computes 1/3 (body size only) vs 3/3 (with request count)', () => {
  const examples = [
    { flow: 'wallet_metadata_shield', bodyBytes: [4096, 4096] },
    { flow: 'defi_quote_simulation', bodyBytes: [4096, 4096, 4096] },
    { flow: 'contract_safety_agent', bodyBytes: [4096, 4096, 4096, 4096] },
  ]
  const sizeOnly = computeDistinguishability(examples, 'body-size-only')
  assert.equal(sizeOnly.numerator, 1)
  assert.equal(sizeOnly.denominator, 3)
  assert.equal(sizeOnly.label, '1/3')

  const withCount = computeDistinguishability(examples, 'with-request-count')
  assert.equal(withCount.numerator, 3)
  assert.equal(withCount.denominator, 3)
  assert.equal(withCount.label, '3/3')

  // Nearest-rank percentiles check: n=0 -> null, n=3 -> p95 equals max
  assert.deepEqual(nearestRankPercentiles([]), { p50Ms: null, p95Ms: null, deltaMs: null })
  assert.deepEqual(nearestRankPercentiles([30, 10, 20]), { p50Ms: 20, p95Ms: 30, deltaMs: 10 })
})

test('B3 structured worker IPC detects missing final (coverage=partial) and forbidden socket', async () => {
  // Missing final in real worker_thread -> coverage=partial
  {
    let captured: IprAttemptMetrics | undefined
    const job = {
      gateway: gateways[0],
      network: 'unknown',
      body: '',
      timeoutMs: 100,
      testBehavior: 'missing-final',
    } as unknown as IprJob
    await assert.rejects(
      isolatedAttempt(job, new AbortController().signal, {
        onMetrics(m) {
          captured = m
        },
      }),
      /Unknown chain/,
    )
    assert.ok(captured)
    assert.equal(captured!.workerObservation.sawStart, true)
    assert.equal(captured!.workerObservation.sawFinal, false)
    assert.equal(captured!.workerObservation.coverage, 'partial')
  }

  // Forbidden socket emitted inside real worker_thread -> recorded in socketCounts.bypass
  {
    let captured: IprAttemptMetrics | undefined
    const job = {
      gateway: gateways[0],
      network: 'unknown',
      body: '',
      timeoutMs: 100,
      testBehavior: 'forbidden-socket',
    } as unknown as IprJob
    await assert.rejects(
      isolatedAttempt(job, new AbortController().signal, {
        onMetrics(m) {
          captured = m
        },
      }),
      /Unknown chain/,
    )
    assert.ok(captured)
    assert.equal(captured!.workerObservation.sawStart, true)
    assert.equal(captured!.workerObservation.sawFinal, true)
    assert.equal(captured!.workerObservation.coverage, 'complete')
    assert.equal(captured!.workerObservation.socketCounts.bypass, 1)
  }
})

test('B3 P1-1 timeout awaits worker cleanup and captures partial metrics before rotating to backup B', async () => {
  const events: string[] = []
  const router = new OfflineRouter(
    { gateways: gateways.slice(0, 2), timeoutMs: 20, cleanupGraceMs: 500 },
    async (job, signal, hooks) => {
      if (job.gateway === gateways[0]) {
        events.push('A-start')
        return await new Promise((resolve) => {
          signal.addEventListener(
            'abort',
            () => {
              events.push('A-abort')
              setTimeout(() => {
                events.push('A-cleanup')
                hooks?.onMetrics?.({
                  sent: true,
                  bodyMeasurement: null,
                  responseBytes: null,
                  httpStatus: null,
                  setupRelMs: 1,
                  sendRelMs: 2,
                  completeRelMs: 80,
                  failureStage: 'timeout',
                  workerObservation: {
                    coverage: 'partial',
                    sawStart: true,
                    sawFinal: false,
                    workerCleanExit: false,
                    workerThreadId: 101,
                    guardBlocks: 0,
                    socketCounts: { directory: 0, gateway: 0, baseline: 0, bypass: 0, unknown: 0 },
                  },
                })
                resolve({ status: 200, body: JSON.stringify({ id: 1, jsonrpc: '2.0', result: '0xbad' }) })
              }, 60)
            },
            { once: true },
          )
        })
      }
      events.push('B-start')
      const reply = { status: 200, body: JSON.stringify({ id: 1, jsonrpc: '2.0', result: '0x66' }) }
      events.push('B-reply')
      return reply
    },
  )

  const { reply, telemetry } = await router.route('bsc', blockRead, noWait)
  assert.equal(reply?.status, 200)
  assert.equal(JSON.parse(reply!.body).result, '0x66')
  assert.deepEqual(events, ['A-start', 'A-abort', 'A-cleanup', 'B-start', 'B-reply'])
  assert.equal(telemetry.attempts.length, 2)
  assert.equal(telemetry.attempts[0].outcome, 'timeout')
  assert.ok(telemetry.attempts[0].metrics, 'A partial metrics must be preserved after timeout cleanup')
  assert.equal(telemetry.attempts[0].metrics!.sent, true)
  assert.equal(telemetry.attempts[0].metrics!.workerObservation.coverage, 'partial')
  assert.equal(telemetry.attempts[0].metrics!.workerObservation.workerCleanExit, false)
})

test('B3 P1-1 real worker emits pre-send event before mixFetch, parent detects forced termination, and non-2xx responseBytes is null', async () => {
  // 1. Pre-send IPC event + parent-determined unclean exit on abort mid-send
  {
    const controller = new AbortController()
    let captured: IprAttemptMetrics | undefined
    const ipcTypes: string[] = []
    const job: IprJob = {
      gateway: gateways[0],
      network: 'bsc',
      body: padJsonRpc(blockRead, batchFloor),
      timeoutMs: 2000,
      testBehavior: 'hang-after-send',
    }
    await assert.rejects(
      isolatedAttempt(job, controller.signal, {
        onIpcMessage(msg) {
          ipcTypes.push(msg.type)
          if (msg.type === 'send') {
            controller.abort(new Error('IPR attempt timed out'))
          }
        },
        onMetrics(m) {
          captured = m
        },
      }),
      /timed out/,
    )
    assert.ok(ipcTypes.includes('start'))
    assert.ok(ipcTypes.includes('send'))
    assert.ok(!ipcTypes.includes('final'))
    assert.ok(captured)
    assert.equal(captured!.sent, true)
    assert.equal(captured!.bodyMeasurement?.actualBytes, batchFloor)
    assert.equal(captured!.workerObservation.sawStart, true)
    assert.equal(captured!.workerObservation.sawFinal, false)
    assert.equal(captured!.workerObservation.workerCleanExit, false)
    assert.equal(captured!.workerObservation.coverage, 'partial')
    assert.ok((captured!.workerObservation.workerThreadId ?? 0) >= 1)
  }

  // 2. Non-2xx HTTP response leaves responseBytes as null (unmeasured), never 0
  {
    let measuredBytes: number | null | undefined = 0
    let measuredStage: string | null | undefined
    const job: IprJob = {
      gateway: gateways[0],
      network: 'bsc',
      body: padJsonRpc(blockRead, batchFloor),
      timeoutMs: 1000,
    }
    const reply = await pinnedRequest(
      job,
      {
        async setupMixTunnel() {},
        async getTunnelState() {
          return { state: 'ready' }
        },
        async mixFetch() {
          return new Response('Bad Gateway', { status: 502 })
        },
      },
      {
        onAttemptMeasured(info) {
          measuredBytes = info.responseBytes
          measuredStage = info.failureStage
        },
      },
    )
    assert.equal(reply?.status, 502)
    assert.equal(measuredBytes, null)
    assert.equal(measuredStage, 'http')
  }
})

test('B3 verifier enforces all Audit Table rows (P0-1) WITHOUT forbidden sockets masking failures', async () => {
  // Verify real isolated worker generation in-memory (targetRuns: 1 for speed = 9 real workers)
  const freshOneRun = await buildOfflineHardenedEvidence({
    targetRuns: 1,
    jitter: { minMs: 20, maxMs: 25, rng: (min) => min },
  })
  const freshEval = evaluateHardenedEvidence(freshOneRun)
  assert.equal(freshEval.schemaValid, true)
  assert.equal(freshEval.computedVerdict, 'PASS')
  assert.equal(freshEval.consistentWithClaim, true)
  assert.equal(freshEval.allSent4096ZeroSpread, true)
  assert.ok(freshOneRun.attempts.every((a) => (a.workerObservation.workerThreadId ?? 0) >= 1))
  assert.ok(freshOneRun.attempts.every((a) => a.requestedJitterMs === 20 && a.actualJitterMs > 0))
  // P1-3 dynamic summary & concrete deterministic src-sha256 revision
  assert.match(freshOneRun.buildRevision, /^veilrpc-core@\d+\.\d+\.\d+\+src-sha256:[0-9a-f]{64}$/)
  assert.ok(
    freshOneRun.failoverExperiment.summary.includes('3 flows x 1 run across 9 real isolated Node worker_threads'),
    `Expected dynamic summary counts for targetRuns=1, got: ${freshOneRun.failoverExperiment.summary}`,
  )
  assert.ok(
    freshOneRun.failoverExperiment.summary.includes('29 unique reads across 9 padded 4,096 B POST attempts'),
    `Expected dynamic reads/posts for targetRuns=1, got: ${freshOneRun.failoverExperiment.summary}`,
  )
  assert.ok(
    freshOneRun.failoverExperiment.summary.includes('real 20-25 ms waitForJitterMeasured timers'),
    `Expected dynamic jitter range 20-25 ms, got: ${freshOneRun.failoverExperiment.summary}`,
  )

  // Load saved 27-attempt offline-scripted receipt (Row 1: Original -> PASS)
  const savedPath = new URL('../../exports/runs/offline-scripted/hardened.json', import.meta.url)
  const base = JSON.parse(readFileSync(savedPath, 'utf8')) as HardenedEvidence
  const baseEval = evaluateHardenedEvidence(base)
  assert.equal(baseEval.schemaValid, true)
  assert.equal(baseEval.computedVerdict, 'PASS')
  assert.equal(baseEval.consistentWithClaim, true)
  assert.equal(baseEval.totalUniqueBatchReads, 87)
  assert.equal(baseEval.totalAttemptPosts, 27)
  assert.equal(baseEval.allSent4096ZeroSpread, true)
  assert.equal(base.parentBaseCommit, '9c88c10')
  assert.notEqual(base.buildRevision, '9c88c10')
  assert.ok(base.attempts.every((a) => (a.workerObservation.workerThreadId ?? 0) >= 1))
  assert.ok(base.attempts.every((a) => a.requestedJitterMs >= 20 && a.actualJitterMs > 0))

  // Row 2a: sawFinal=false -> UNKNOWN
  {
    const doc = structuredClone(base)
    doc.attempts[0].workerObservation.sawFinal = false
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
  }

  // Row 2b: coverage='partial' -> UNKNOWN
  {
    const doc = structuredClone(base)
    doc.attempts[0].workerObservation.coverage = 'partial'
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
  }

  // Row 3a: bodyBytes=null -> UNKNOWN
  {
    const doc = structuredClone(base)
    doc.attempts[0].bodyBytes = null
    doc.attempts[0].paddingValid = null
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.allSent4096ZeroSpread, false)
  }

  // Row 3b: first attemptIndex=2 -> UNKNOWN
  {
    const doc = structuredClone(base)
    doc.attempts[0].attemptIndex = 2
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
  }

  // Row 4: 3 requested, 3 failed each, empty attempts/durations, sums 0, percentiles null -> UNKNOWN
  {
    const doc = structuredClone(base)
    doc.attempts = []
    for (const k of ['wallet_metadata_shield', 'defi_quote_simulation', 'contract_safety_agent'] as const) {
      doc.flows[k].runsRequested = 3
      doc.flows[k].runsSucceeded = 0
      doc.flows[k].runsFailed = 3
      doc.flows[k].runsAborted = 0
      doc.flows[k].succeededDurationsMs = []
      doc.flows[k].uniqueBatchReads = 0
      doc.flows[k].attemptPostCount = 0
      doc.flows[k].p50Ms = null
      doc.flows[k].p95Ms = null
      doc.flows[k].deltaMs = null
    }
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.allSent4096ZeroSpread, false)
  }

  // Row 5: socketCounts.bypass=1 -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].workerObservation.socketCounts.bypass = 1
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 1)
  }

  // Row 6a: Standalone rpcOk=false (ZERO forbidden sockets!) -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].rpcOk = false
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 0)
    assert.equal(res.priorFailureCount, 1)
  }

  // Row 6b: Standalone httpStatus=400 contradiction (ZERO forbidden sockets!) -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].httpStatus = 400
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 0)
  }

  // Row 6c: First attempt failureStage='jsonrpc', rpcOk=false followed by passing retry (ZERO forbidden sockets!) -> FAIL
  {
    const doc = structuredClone(base)
    const failedAttempt = structuredClone(doc.attempts[0])
    failedAttempt.attemptIndex = 1
    failedAttempt.rpcOk = false
    failedAttempt.failureStage = 'jsonrpc'
    const retryAttempt = structuredClone(doc.attempts[0])
    retryAttempt.attemptIndex = 2
    retryAttempt.rpcOk = true
    retryAttempt.failureStage = null
    doc.attempts.splice(0, 1, failedAttempt, retryAttempt)
    doc.flows.wallet_metadata_shield.attemptPostCount += 1
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 0)
    assert.equal(res.priorFailureCount, 1)
  }

  // Row 7a: sawStart=false while coverage='complete' -> FAIL (never PASS)
  {
    const doc = structuredClone(base)
    doc.attempts[0].workerObservation.sawStart = false
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Row 7b: workerCleanExit=false while coverage='complete' -> FAIL (never PASS)
  {
    const doc = structuredClone(base)
    doc.attempts[0].workerObservation.workerCleanExit = false
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Row 8: Missing socketCounts.bypass key -> FAIL (schemaValid=false)
  {
    const doc = structuredClone(base) as unknown as Record<string, unknown>
    const attempts = doc.attempts as Array<{ workerObservation: { socketCounts: Record<string, unknown> } }>
    delete attempts[0].workerObservation.socketCounts.bypass
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.schemaValid, false)
  }

  // Row 9: parentProof.sha256 replaced with 64 zeros -> FAIL
  {
    const doc = structuredClone(base)
    doc.parentProof.sha256 = '0'.repeat(64)
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Row 10: runsFailed incremented by 1 (arithmetic mismatch 3+1+0 != 3) -> FAIL
  {
    const doc = structuredClone(base)
    doc.flows.wallet_metadata_shield.runsFailed += 1
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Invalid padding -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].paddingValid = false
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.allSent4096ZeroSpread, false)
  }
})

test('B3 P0-1 Extension: core verifier rejects EVERY R2 Audit Table mutation (missing keys, invalid threadId, jitter bounds, batch continuity)', () => {
  const savedPath = new URL('../../exports/runs/offline-scripted/hardened.json', import.meta.url)
  const base = JSON.parse(readFileSync(savedPath, 'utf8')) as HardenedEvidence

  // R2 Row 1: deleting requestedJitterMs, actualJitterMs, or responseBytes individually -> FAIL (schemaValid=false)
  for (const key of ['requestedJitterMs', 'actualJitterMs', 'responseBytes'] as const) {
    const doc = structuredClone(base) as unknown as { attempts: Array<Record<string, unknown>> }
    delete doc.attempts[0][key]
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL', `Deleting ${key} must FAIL`)
    assert.equal(res.schemaValid, false, `Deleting ${key} must fail schema`)
    assert.equal(res.consistentWithClaim, false)
  }

  // Explicit responseBytes=null remains schema-valid (distinguished from missing key -> FAIL),
  // but produces UNKNOWN on a successful HTTP 200 complete attempt
  {
    const doc = structuredClone(base)
    doc.attempts[0].responseBytes = null
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.schemaValid, true, 'Explicit responseBytes=null must remain schema-valid')
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 2: workerThreadId=0 -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].workerObservation.workerThreadId = 0
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.schemaValid, false)
  }

  // R2 Row 3: coverage='complete' with workerThreadId=null (or omitted) -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].workerObservation.workerThreadId = null
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }
  {
    const doc = structuredClone(base)
    delete doc.attempts[0].workerObservation.workerThreadId
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 4: requestedJitterMs=20 with actualJitterMs=0 -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].requestedJitterMs = 20
    doc.attempts[0].actualJitterMs = 0
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 5: requestedJitterMs=999 (or 5) outside 20-120ms bounds -> FAIL
  for (const outOfRange of [999, 5]) {
    const doc = structuredClone(base)
    doc.attempts[0].requestedJitterMs = outOfRange
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL', `requestedJitterMs=${outOfRange} must FAIL`)
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 6: batchIndex=99 -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].batchIndex = 99
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 7: deleting first batch of wallet run 1 and adjusting POST 6->5, reads 33->31 -> FAIL
  {
    const doc = structuredClone(base)
    const removed = doc.attempts.shift()!
    doc.flows.wallet_metadata_shield.attemptPostCount -= 1
    doc.flows.wallet_metadata_shield.uniqueBatchReads -= removed.reads
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Bonus: deleting trailing batch (batchIndex=2) of wallet run 1 and adjusting totals -> FAIL
  {
    const doc = structuredClone(base)
    const [removed] = doc.attempts.splice(1, 1)
    doc.flows.wallet_metadata_shield.attemptPostCount -= 1
    doc.flows.wallet_metadata_shield.uniqueBatchReads -= removed.reads
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }
})

test('B3 R3-Fix: core verifier rejects duplicate workerThreadId (1 pair duplicate & all-1) under complete coverage', () => {
  const savedPath = new URL('../../exports/runs/offline-scripted/hardened.json', import.meta.url)
  const base = JSON.parse(readFileSync(savedPath, 'utf8')) as HardenedEvidence

  // 1 pair duplicate (26 unique IDs across 27 attempts) -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].workerObservation.workerThreadId =
      doc.attempts[1].workerObservation.workerThreadId
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.schemaValid, true)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.ok(
      res.failReasons.some((r) => r.includes('duplicate workerThreadId')),
      `Expected duplicate workerThreadId failReason, got: ${res.failReasons.join('; ')}`,
    )
  }

  // All-1 duplicates (1 unique ID across 27 attempts) -> FAIL
  {
    const doc = structuredClone(base)
    for (const a of doc.attempts) {
      a.workerObservation.workerThreadId = 1
    }
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.schemaValid, true)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.ok(
      res.failReasons.some((r) => r.includes('duplicate workerThreadId')),
      `Expected duplicate workerThreadId failReason, got: ${res.failReasons.join('; ')}`,
    )
  }
})

test('B3 R3-Fix: core verifier validates successful HTTP 200 responseBytes (0 -> FAIL, null -> UNKNOWN, failed attempt null preserved)', () => {
  const savedPath = new URL('../../exports/runs/offline-scripted/hardened.json', import.meta.url)
  const base = JSON.parse(readFileSync(savedPath, 'utf8')) as HardenedEvidence

  // responseBytes=0 on successful HTTP 200 complete attempt -> FAIL
  {
    const doc = structuredClone(base)
    doc.attempts[0].responseBytes = 0
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.schemaValid, true)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.ok(
      res.failReasons.some((r) => r.includes('responseBytes=0')),
      `Expected responseBytes=0 failReason, got: ${res.failReasons.join('; ')}`,
    )
  }

  // responseBytes=null on successful HTTP 200 complete attempt -> UNKNOWN
  {
    const doc = structuredClone(base)
    doc.attempts[0].responseBytes = null
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.schemaValid, true)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.failReasons.length, 0)
    assert.ok(
      res.unknownReasons.some((r) => r.includes('missing responseBytes')),
      `Expected missing responseBytes unknownReason, got: ${res.unknownReasons.join('; ')}`,
    )
  }

  // Failed/unreadable attempt with responseBytes=null preserves null cleanly (no spurious missing-responseBytes unknownReason)
  {
    const doc = structuredClone(base)
    doc.attempts[0].httpStatus = 502
    doc.attempts[0].rpcOk = false
    doc.attempts[0].failureStage = 'http'
    doc.attempts[0].responseBytes = null
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.schemaValid, true)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(
      res.unknownReasons.some((r) => r.includes('responseBytes')),
      false,
      `Failed attempt with responseBytes=null must not emit missing-responseBytes unknownReason: ${res.unknownReasons.join('; ')}`,
    )
  }
})

test('B3 P1-3 check-release enforces concrete src-sha256 generatedFromSource and rejects mutated source/version/provenance', async () => {
  const checkReleaseUrl = new URL('../../scripts/check-release.mjs', import.meta.url).href
  const { verifyReleaseState } = (await import(checkReleaseUrl)) as {
    verifyReleaseState: (opts?: {
      ledgerOverride?: Record<string, unknown>
      hardenedOverride?: Record<string, unknown>
      readmeOverride?: string
      hardeningReportOverride?: string
    }) => Promise<{ status: string; generatedFromSource: string }>
  }

  const passRes = await verifyReleaseState()
  assert.equal(passRes.status, 'PASS')
  assert.match(passRes.generatedFromSource, /^veilrpc-core@\d+\.\d+\.\d+\+src-sha256:[0-9a-f]{64}$/)

  const ledgerPath = new URL('../../../web/src/data/evidence.json', import.meta.url)
  const baseLedger = JSON.parse(readFileSync(ledgerPath, 'utf8')) as {
    generatedFromSource: string
    artifacts: Array<{ id: string; source: string; version: string }>
  }

  // R2 exact combined mutation: generatedFromSource=9c88c10, B3 source=live-node, version=invalid
  {
    const mutated = structuredClone(baseLedger)
    mutated.generatedFromSource = '9c88c10'
    const b3 = mutated.artifacts.find((a) => a.id === 'hardened-evidence-offline')!
    b3.source = 'live-node'
    b3.version = 'invalid'
    await assert.rejects(verifyReleaseState({ ledgerOverride: mutated }), /generatedFromSource/)
  }

  // Isolated B3 source mutation
  {
    const mutated = structuredClone(baseLedger)
    mutated.artifacts.find((a) => a.id === 'hardened-evidence-offline')!.source = 'live-node'
    await assert.rejects(verifyReleaseState({ ledgerOverride: mutated }), /source mismatch/)
  }

  // Isolated B3 version mutation
  {
    const mutated = structuredClone(baseLedger)
    mutated.artifacts.find((a) => a.id === 'hardened-evidence-offline')!.version = 'invalid'
    await assert.rejects(verifyReleaseState({ ledgerOverride: mutated }), /version mismatch/)
  }

  // Mutated buildRevision in hardened.json
  {
    const savedPath = new URL('../../exports/runs/offline-scripted/hardened.json', import.meta.url)
    const mutatedHardened = JSON.parse(readFileSync(savedPath, 'utf8')) as Record<string, unknown>
    mutatedHardened.buildRevision = 'veilrpc-core@0.1.0 (post-9c88c10)'
    await assert.rejects(
      verifyReleaseState({ hardenedOverride: mutatedHardened }),
      /buildRevision mismatch/,
    )
  }

  // Stale SHA or wrong byte size in README.md or PRIVACY_HARDENING_REPORT.md -> rejected
  const { PINNED_HARDENED_SHA256 } = (await import(checkReleaseUrl)) as {
    PINNED_HARDENED_SHA256: string
  }
  {
    const readme = readFileSync(new URL('../../../README.md', import.meta.url), 'utf8')
    const staleReadme = readme.replace(
      PINNED_HARDENED_SHA256,
      'e928ff9ccac0bee567075133f6c1b32a5decf1f9e931cf125102bde7686d3a5a',
    )
    await assert.rejects(verifyReleaseState({ readmeOverride: staleReadme }), /README\.md/)
    const wrongBytesReadme = readme.replace('28,942 B', '28,876 B')
    await assert.rejects(verifyReleaseState({ readmeOverride: wrongBytesReadme }), /README\.md/)
  }
  {
    const report = readFileSync(
      new URL('../../exports/PRIVACY_HARDENING_REPORT.md', import.meta.url),
      'utf8',
    )
    const staleReport = report.replace(
      PINNED_HARDENED_SHA256,
      'f2a9db4bf0b63d754acbfbe8754a578ae6a916c30ee39bfad4b2be5d69c72f03',
    )
    await assert.rejects(
      verifyReleaseState({ hardeningReportOverride: staleReport }),
      /PRIVACY_HARDENING_REPORT\.md/,
    )
    const wrongBytesReport = report.replace('28,942 B', '28,876 B')
    await assert.rejects(
      verifyReleaseState({ hardeningReportOverride: wrongBytesReport }),
      /PRIVACY_HARDENING_REPORT\.md/,
    )
  }
})

test('B3 run-hardened-audit refuses --live without explicit --confirm-live-send flag', () => {
  const scriptPath = new URL('../scripts/run-hardened-audit.js', import.meta.url)
  assert.throws(
    () =>
      execFileSync(process.execPath, [scriptPath.pathname.replace(/^\/([A-Za-z]:)/, '$1'), '--live'], {
        stdio: 'pipe',
      }),
    (err: unknown) => {
      const e = err as { status?: number; stderr?: Buffer }
      assert.equal(e.status, 2)
      assert.match(String(e.stderr), /REFUSED/)
      return true
    },
  )
})
