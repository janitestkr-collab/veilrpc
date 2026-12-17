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
import { isolatedAttempt, type IprAttemptMetrics, type IprJob } from '../src/iprTunnel.js'
import { buildOfflineHardenedEvidence } from '../scripts/run-hardened-audit.js'
import { blockRead, gateways } from '../scripts/privacyScenarios.js'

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

test('B3 verifier enforces UNKNOWN on missing final / missing body / gaps / zero samples, and FAIL on forbidden socket / bad padding / masked retry', async () => {
  const base = await buildOfflineHardenedEvidence()
  const baseEval = evaluateHardenedEvidence(base)
  assert.equal(baseEval.schemaValid, true)
  assert.equal(baseEval.computedVerdict, 'PASS')
  assert.equal(baseEval.consistentWithClaim, true)
  assert.equal(baseEval.allSent4096ZeroSpread, true)

  // 1. Missing worker final -> UNKNOWN (even when stored verdict says PASS!)
  {
    const doc: HardenedEvidence = structuredClone(base)
    doc.attempts[0].workerObservation.sawFinal = false
    doc.attempts[0].workerObservation.coverage = 'partial'
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.partialCoverageCount, 1)
  }

  // 2. Missing body measurement on sent=true -> UNKNOWN
  {
    const doc: HardenedEvidence = structuredClone(base)
    doc.attempts[0].bodyBytes = null
    doc.attempts[0].paddingValid = null
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.allSent4096ZeroSpread, false)
  }

  // 3. Attempt sequence gap (attemptIndex 1 -> 3) -> UNKNOWN
  {
    const doc: HardenedEvidence = structuredClone(base)
    const clone = structuredClone(doc.attempts[0])
    clone.attemptIndex = 3
    doc.attempts.push(clone)
    doc.flows.wallet_metadata_shield.attemptPostCount += 1
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
  }

  // 4. Forbidden socket (bypass or unknown) -> FAIL, even if followed by a passing retry!
  {
    const doc: HardenedEvidence = structuredClone(base)
    const failedAttempt = structuredClone(doc.attempts[0])
    failedAttempt.attemptIndex = 1
    failedAttempt.rpcOk = false
    failedAttempt.failureStage = 'send'
    failedAttempt.workerObservation.socketCounts.bypass = 1
    const retryAttempt = structuredClone(doc.attempts[0])
    retryAttempt.attemptIndex = 2
    retryAttempt.rpcOk = true
    retryAttempt.workerObservation.socketCounts.bypass = 0
    doc.attempts.splice(0, 1, failedAttempt, retryAttempt)
    doc.flows.wallet_metadata_shield.attemptPostCount += 1
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 1)
    assert.ok(res.priorFailureCount >= 1)
  }

  // 5. Invalid padding -> FAIL
  {
    const doc: HardenedEvidence = structuredClone(base)
    doc.attempts[0].paddingValid = false
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.allSent4096ZeroSpread, false)
  }

  // 6. Zero sent samples -> UNKNOWN (never claims 4,096 B, 0 spread)
  {
    const doc: HardenedEvidence = structuredClone(base)
    doc.attempts = []
    for (const k of ['wallet_metadata_shield', 'defi_quote_simulation', 'contract_safety_agent'] as const) {
      doc.flows[k].uniqueBatchReads = 0
      doc.flows[k].attemptPostCount = 0
    }
    const res = evaluateHardenedEvidence(doc)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.allSent4096ZeroSpread, false)
  }

  // 7. Saved offline-scripted receipt matches schema & evaluates PASS
  const savedPath = new URL('../../exports/runs/offline-scripted/hardened.json', import.meta.url)
  const saved = JSON.parse(readFileSync(savedPath, 'utf8'))
  const savedEval = evaluateHardenedEvidence(saved)
  assert.equal(savedEval.schemaValid, true)
  assert.equal(savedEval.computedVerdict, 'PASS')
  assert.equal(savedEval.consistentWithClaim, true)
  assert.equal(savedEval.totalUniqueBatchReads, 87)
  assert.equal(savedEval.totalAttemptPosts, 27)
  assert.equal(savedEval.allSent4096ZeroSpread, true)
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
