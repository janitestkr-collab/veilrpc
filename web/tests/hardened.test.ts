import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import {
  computeSampleDistinguishability,
  parseAndEvaluateHardenedJson,
  parseAndValidateLocalReviewJson,
  type HardenedEvidenceDoc,
} from '../src/engine/attempts.ts'
import {
  buildSavedSnapshot,
  formatAllowanceDisplay,
  LOCAL_REVIEW_SYMBOLS,
  LOCAL_REVIEW_THRESHOLDS,
  reviewSnapshotAsset,
  SYNTHETIC_UNLIMITED_EXAMPLE,
} from '../src/engine/review.ts'
import { computeSha256HexFromBytes, type RoutingProof } from '../src/engine/ssotFormatters.ts'

test('Web B1 reviewSnapshotAsset verifies all 5 branches, equality boundaries, and synthetic vs saved snapshots', () => {
  const proofRaw = readFileSync(resolve(process.cwd(), 'src/data/routingProof.json'), 'utf8')
  const proof = JSON.parse(proofRaw) as RoutingProof
  const savedWallet = proof.flows.wallet_metadata_shield.samples[0].result!
  const savedSnap = buildSavedSnapshot(savedWallet, proof.timestamp)

  // All 4 saved assets at all 3 thresholds have 0 allowance -> 'none'
  for (const sym of LOCAL_REVIEW_SYMBOLS) {
    for (const bps of LOCAL_REVIEW_THRESHOLDS) {
      const res = reviewSnapshotAsset(savedSnap, sym, bps)
      assert.equal(res.status, 'none')
      assert.equal(res.flagged, false)
    }
  }

  // Synthetic approval fixture covers all branches
  assert.equal(reviewSnapshotAsset(SYNTHETIC_UNLIMITED_EXAMPLE, 'WBNB', 0).status, 'none')
  assert.equal(
    reviewSnapshotAsset(SYNTHETIC_UNLIMITED_EXAMPLE, 'USDT', 10000).status,
    'zero-balance-exposure',
  )
  // USDC: balance=1000, allowance=500 -> equal at 5000 bps -> within-threshold; above at 0 bps
  assert.equal(
    reviewSnapshotAsset(SYNTHETIC_UNLIMITED_EXAMPLE, 'USDC', 5000).status,
    'within-threshold',
  )
  assert.equal(
    reviewSnapshotAsset(SYNTHETIC_UNLIMITED_EXAMPLE, 'USDC', 0).status,
    'above-threshold',
  )
  assert.equal(
    reviewSnapshotAsset(SYNTHETIC_UNLIMITED_EXAMPLE, 'USDC', 10000).status,
    'within-threshold',
  )
  assert.equal(reviewSnapshotAsset(SYNTHETIC_UNLIMITED_EXAMPLE, 'CAKE', 10000).status, 'unlimited')
  assert.equal(
    formatAllowanceDisplay(SYNTHETIC_UNLIMITED_EXAMPLE.assets[3].allowance),
    'uint256.max (unlimited)',
  )

  for (const bad of [-1, 10001, 2.5, Number.NaN]) {
    assert.throws(() => reviewSnapshotAsset(SYNTHETIC_UNLIMITED_EXAMPLE, 'WBNB', bad), RangeError)
  }

  // Validate bundled localReview.json schema and parent SHA check
  const localReviewRaw = readFileSync(resolve(process.cwd(), 'src/data/localReview.json'), 'utf8')
  const lrValid = parseAndValidateLocalReviewJson(localReviewRaw)
  assert.equal(lrValid.ok, true)
  assert.equal(lrValid.document?.combinationsEvaluated, 12)
  assert.equal(lrValid.document?.postSelectionExtraRpcCalls, 0)

  const tamperedLr = JSON.parse(localReviewRaw) as { parentProof: { sha256: string } }
  tamperedLr.parentProof.sha256 = '0'.repeat(64)
  assert.equal(parseAndValidateLocalReviewJson(JSON.stringify(tamperedLr)).ok, false)
})

test('Web B3 parseAndEvaluateHardenedJson enforces ALL 10 Audit Table rows (P0-1) and raw byte hashing (P1-2)', async () => {
  const rawBytes = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'))
  const raw = rawBytes.toString('utf8')
  const rawDigest = await computeSha256HexFromBytes(rawBytes)
  assert.equal(rawDigest.length, 64)

  // Row 1: Original -> PASS
  const evalPass = parseAndEvaluateHardenedJson(raw)
  assert.equal(evalPass.ok, true)
  assert.equal(evalPass.computedVerdict, 'PASS')
  assert.equal(evalPass.consistentWithClaim, true)
  assert.equal(evalPass.totalUniqueBatchReads, 87)
  assert.equal(evalPass.sentAttempts, 27)
  assert.equal(evalPass.allSent4096ZeroSpread, true)
  assert.equal(evalPass.forbiddenSocketCount, 0)

  // Distinguishability toggle: 1/3 (body size only) vs 3/3 (request count included), and 0/0 on empty
  const sizeOnly = computeSampleDistinguishability(
    evalPass.flowDistinguishabilityInputs,
    'body-size-only',
  )
  const withCount = computeSampleDistinguishability(
    evalPass.flowDistinguishabilityInputs,
    'with-request-count',
  )
  assert.equal(sizeOnly.label, '1/3')
  assert.equal(withCount.label, '3/3')
  assert.equal(computeSampleDistinguishability([], 'body-size-only').label, '0/0')
  assert.ok(sizeOnly.disclaimer.includes('not a real network classifier accuracy'))

  // Row 2a & 2b: sawFinal=false or coverage='partial' -> UNKNOWN
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.sawFinal = false
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
  }
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.coverage = 'partial'
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
  }

  // Row 3a & 3b: bodyBytes=null or first attemptIndex=2 -> UNKNOWN
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].bodyBytes = null
    doc.attempts[0].paddingValid = null
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.allSent4096ZeroSpread, false)
  }
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].attemptIndex = 2
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'UNKNOWN')
  }

  // Row 4: 3 requested, 3 failed each, empty attempts/durations, sums 0, percentiles null -> UNKNOWN
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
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
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.allSent4096ZeroSpread, false)
  }

  // Row 5: socketCounts.bypass=1 -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.socketCounts.bypass = 1
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.forbiddenSocketCount, 1)
  }

  // Row 6a: Standalone rpcOk=false (ZERO forbidden sockets) -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].rpcOk = false
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 0)
  }

  // Row 6b: Standalone httpStatus=400 contradiction (ZERO forbidden sockets) -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].httpStatus = 400
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 0)
  }

  // Row 6c: First attempt jsonrpc failure followed by passing retry (ZERO forbidden sockets) -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    const failTry = structuredClone(doc.attempts[0])
    failTry.attemptIndex = 1
    failTry.rpcOk = false
    failTry.failureStage = 'jsonrpc'
    const okTry = structuredClone(doc.attempts[0])
    okTry.attemptIndex = 2
    okTry.rpcOk = true
    okTry.failureStage = null
    doc.attempts.splice(0, 1, failTry, okTry)
    doc.flows.wallet_metadata_shield.attemptPostCount += 1
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 0)
  }

  // Row 7a & 7b: sawStart=false or workerCleanExit=false when coverage='complete' -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.sawStart = false
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
  }
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.workerCleanExit = false
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
  }

  // Row 8: Missing socketCounts.bypass key MUST NOT default to 0 -> FAIL
  {
    const doc = JSON.parse(raw) as Record<string, unknown>
    const attempts = doc.attempts as Array<{ workerObservation: { socketCounts: Record<string, unknown> } }>
    delete attempts[0].workerObservation.socketCounts.bypass
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Row 9: parentProof.sha256 replaced with 64 zeros -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.parentProof.sha256 = '0'.repeat(64)
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Row 10: runsFailed incremented by 1 -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.flows.wallet_metadata_shield.runsFailed += 1
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Malformed JSON -> ok: false, computedVerdict: FAIL
  assert.equal(parseAndEvaluateHardenedJson('{bad').ok, false)
})

test('Web B3 P0-1 Extension: enforces EVERY R2 Audit Table mutation (missing keys, threadId, jitter bounds, batch continuity)', () => {
  const raw = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'), 'utf8')

  // R2 Row 1: deleting requestedJitterMs, actualJitterMs, or responseBytes individually -> FAIL
  for (const key of ['requestedJitterMs', 'actualJitterMs', 'responseBytes'] as const) {
    const doc = JSON.parse(raw) as { attempts: Array<Record<string, unknown>> }
    delete doc.attempts[0][key]
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL', `Deleting ${key} must FAIL in web verifier`)
    assert.equal(res.consistentWithClaim, false)
  }

  // Explicit responseBytes=null is NOT treated as missing key (FAIL); on successful HTTP 200 complete attempt it yields UNKNOWN
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].responseBytes = null
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'UNKNOWN', 'Explicit responseBytes=null on successful attempt must yield UNKNOWN, not FAIL or PASS')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 2: workerThreadId=0 -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.workerThreadId = 0
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 3: coverage='complete' with workerThreadId=null (or omitted) -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.workerThreadId = null
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    delete doc.attempts[0].workerObservation.workerThreadId
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 4: requestedJitterMs=20 with actualJitterMs=0 -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].requestedJitterMs = 20
    doc.attempts[0].actualJitterMs = 0
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 5: requestedJitterMs=999 (or 5) outside 20-120ms bounds -> FAIL
  for (const outOfRange of [999, 5]) {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].requestedJitterMs = outOfRange
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL', `requestedJitterMs=${outOfRange} must FAIL in web verifier`)
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 6: batchIndex=99 -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].batchIndex = 99
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // R2 Row 7: deleting first batch of wallet run 1 and adjusting POST 6->5, reads 33->31 -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    const removed = doc.attempts.shift()!
    doc.flows.wallet_metadata_shield.attemptPostCount -= 1
    doc.flows.wallet_metadata_shield.uniqueBatchReads -= removed.reads
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }

  // Bonus: deleting trailing batch (batchIndex=2) of wallet run 1 and adjusting totals -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    const [removed] = doc.attempts.splice(1, 1)
    doc.flows.wallet_metadata_shield.attemptPostCount -= 1
    doc.flows.wallet_metadata_shield.uniqueBatchReads -= removed.reads
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
  }
})

test('Web B3 R3-Fix: rejects duplicate workerThreadId (1 pair duplicate & all-1) under complete coverage', () => {
  const raw = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'), 'utf8')

  // 1 pair duplicate (26 unique IDs across 27 attempts) -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.workerThreadId =
      doc.attempts[1].workerObservation.workerThreadId
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.ok, true)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.ok(
      res.issues.some((r) => r.includes('duplicate workerThreadId')),
      `Expected duplicate workerThreadId issue, got: ${res.issues.join('; ')}`,
    )
  }

  // All-1 duplicates (1 unique ID across 27 attempts) -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    for (const a of doc.attempts) {
      a.workerObservation.workerThreadId = 1
    }
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.ok, true)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.ok(
      res.issues.some((r) => r.includes('duplicate workerThreadId')),
      `Expected duplicate workerThreadId issue, got: ${res.issues.join('; ')}`,
    )
  }
})

test('Web B3 R3-Fix: validates successful HTTP 200 responseBytes (0 -> FAIL, null -> UNKNOWN, failed attempt null preserved)', () => {
  const raw = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'), 'utf8')

  // responseBytes=0 on successful HTTP 200 complete attempt -> FAIL
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].responseBytes = 0
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.ok, true)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.ok(
      res.issues.some((r) => r.includes('responseBytes=0')),
      `Expected responseBytes=0 issue, got: ${res.issues.join('; ')}`,
    )
  }

  // responseBytes=null on successful HTTP 200 complete attempt -> UNKNOWN
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].responseBytes = null
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.ok, true)
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
    assert.ok(
      res.issues.some((r) => r.includes('missing responseBytes')),
      `Expected missing responseBytes issue, got: ${res.issues.join('; ')}`,
    )
  }

  // Failed/unreadable attempt with responseBytes=null preserves null cleanly
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].httpStatus = 502
    doc.attempts[0].rpcOk = false
    doc.attempts[0].failureStage = 'http'
    doc.attempts[0].responseBytes = null
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.ok, true)
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(
      res.issues.some((r) => r.includes('responseBytes')),
      false,
      `Failed attempt with responseBytes=null must not emit missing-responseBytes issue: ${res.issues.join('; ')}`,
    )
  }
})

test('Web B1 LocalReview and B3 RoutingReportDialog render cleanly via Vite SSR', async () => {
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { createServer } = await import('vite')

  const server = await createServer({
    root: process.cwd(),
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })

  try {
    const [{ LocalReview }, { RoutingReportDialog }, { App }] = await Promise.all([
      server.ssrLoadModule('/src/components/LocalReview.tsx'),
      server.ssrLoadModule('/src/components/RoutingReportDialog.tsx'),
      server.ssrLoadModule('/src/App.tsx'),
    ])
    const proofRaw = readFileSync(resolve(process.cwd(), 'src/data/routingProof.json'), 'utf8')
    const proof = JSON.parse(proofRaw) as RoutingProof
    const hardenedRaw = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'), 'utf8')

    const localHtml = renderToStaticMarkup(
      createElement(LocalReview, {
        wallet: proof.flows.wallet_metadata_shield.samples[0].result!,
        timestamp: proof.timestamp,
      }),
    )
    assert.ok(localHtml.includes('Offline Asset Review'))
    assert.ok(localHtml.includes('Saved Node proof: 0 post-fetch RPCs across 12 combinations'))
    assert.ok(localHtml.includes('Current browser session: 0 local switches, 0 browser-guard RPC blocks'))
    assert.ok(localHtml.includes('WBNB'))
    assert.ok(localHtml.includes('CAKE'))
    assert.ok(localHtml.includes('exposes the 4-token bundle up front'))

    // P1-2: RoutingReportDialog explicitly gates/distinguishes SHA checking, mismatch, and verified states
    const checkingDialogHtml = renderToStaticMarkup(
      createElement(RoutingReportDialog, {
        open: true,
        onClose: () => {},
        proof,
        rawProofJson: proofRaw,
        rawHardenedJson: hardenedRaw,
        browserReceipts: [],
        sha256Hex: '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5',
        shaStatus: 'verified',
        hardenedShaVerification: {
          status: 'checking',
          digest: null,
          expected: 'e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f',
          error: null,
        },
      }),
    )
    assert.ok(checkingDialogHtml.includes('Hardened Evidence'))
    assert.ok(checkingDialogHtml.includes('2026-12-16 Pre-Hardening Live Node Run'))
    assert.ok(checkingDialogHtml.includes('Body Size Only (1/3)'))
    assert.ok(checkingDialogHtml.includes('Request Count Included (3/3)'))
    assert.ok(checkingDialogHtml.includes('Export Hardened JSON'))
    assert.ok(checkingDialogHtml.includes('Bundled Hardened SHA-256'))
    assert.ok(checkingDialogHtml.includes('Bundled Local Review SHA-256'))
    assert.ok(checkingDialogHtml.includes('4,096 B with 0 B spread'))
    assert.ok(checkingDialogHtml.includes('Internal PASS — verifying bundled SHA-256'))
    assert.ok(!checkingDialogHtml.includes('Verified PASS'))
    assert.match(checkingDialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Hardened JSON/)

    const mismatchDialogHtml = renderToStaticMarkup(
      createElement(RoutingReportDialog, {
        open: true,
        onClose: () => {},
        proof,
        rawProofJson: proofRaw,
        rawHardenedJson: hardenedRaw,
        browserReceipts: [],
        sha256Hex: '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5',
        shaStatus: 'verified',
        hardenedShaVerification: {
          status: 'mismatch',
          digest: '0'.repeat(64),
          expected: 'e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f',
          error: 'mismatch',
        },
      }),
    )
    assert.ok(mismatchDialogHtml.includes('UNVERIFIED — bundled SHA-256 MISMATCH'))
    assert.ok(!mismatchDialogHtml.includes('Verified PASS'))
    assert.match(mismatchDialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Hardened JSON/)

    const verifiedDialogHtml = renderToStaticMarkup(
      createElement(RoutingReportDialog, {
        open: true,
        onClose: () => {},
        proof,
        rawProofJson: proofRaw,
        rawHardenedJson: hardenedRaw,
        browserReceipts: [],
        sha256Hex: '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5',
        shaStatus: 'verified',
        hardenedShaVerification: {
          status: 'verified',
          digest: 'e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f',
          expected: 'e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f',
          error: null,
        },
      }),
    )
    assert.ok(verifiedDialogHtml.includes('Verified PASS (offline-scripted)'))
    assert.doesNotMatch(verifiedDialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Hardened JSON/)

    // P1-2: App refuses divergent rawProofJson vs proofInput fail-closed
    const tamperedProof = structuredClone(proof)
    tamperedProof.flows.wallet_metadata_shield.samples[2].result!.nativeWei = '9999999999999999999'
    const divergentHtml1 = renderToStaticMarkup(
      createElement(App, {
        rawProofJson: proofRaw,
        proofInput: tamperedProof,
      }),
    )
    assert.ok(
      divergentHtml1.includes('Saved Node Proof Rejected') &&
        divergentHtml1.includes('Conflicting proofInput and rawProofJson'),
      'App must fail closed when rawProofJson and proofInput diverge',
    )

    const divergentHtml2 = renderToStaticMarkup(
      createElement(App, {
        rawProofJson: JSON.stringify(tamperedProof),
        proofInput: proof,
      }),
    )
    assert.ok(
      divergentHtml2.includes('Saved Node Proof Rejected') &&
        divergentHtml2.includes('Conflicting proofInput and rawProofJson'),
      'App must fail closed when rawProofJson is tampered while proofInput is valid',
    )
  } finally {
    await server.close()
  }
})
