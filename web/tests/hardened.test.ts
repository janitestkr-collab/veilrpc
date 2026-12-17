import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import {
  computeSampleDistinguishability,
  parseAndEvaluateHardenedJson,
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
import type { RoutingProof } from '../src/engine/ssotFormatters.ts'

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
})

test('Web B3 parseAndEvaluateHardenedJson single-parses bundled offline receipt and detects UNKNOWN / FAIL anomalies', () => {
  const raw = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'), 'utf8')
  const evalPass = parseAndEvaluateHardenedJson(raw)
  assert.equal(evalPass.ok, true)
  assert.equal(evalPass.computedVerdict, 'PASS')
  assert.equal(evalPass.consistentWithClaim, true)
  assert.equal(evalPass.totalUniqueBatchReads, 87)
  assert.equal(evalPass.sentAttempts, 27)
  assert.equal(evalPass.allSent4096ZeroSpread, true)
  assert.equal(evalPass.forbiddenSocketCount, 0)

  // Distinguishability toggle: 1/3 (body size only) vs 3/3 (request count included)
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
  assert.ok(sizeOnly.disclaimer.includes('not a real network classifier accuracy'))

  // Missing worker final -> UNKNOWN (stored PASS cannot hide it)
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].workerObservation.sawFinal = false
    doc.attempts[0].workerObservation.coverage = 'partial'
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.consistentWithClaim, false)
  }

  // Forbidden socket -> FAIL even if a later retry succeeded
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    const failTry = structuredClone(doc.attempts[0])
    failTry.attemptIndex = 1
    failTry.rpcOk = false
    failTry.failureStage = 'send'
    failTry.workerObservation.socketCounts.bypass = 1
    const okTry = structuredClone(doc.attempts[0])
    okTry.attemptIndex = 2
    doc.attempts.splice(0, 1, failTry, okTry)
    doc.flows.wallet_metadata_shield.attemptPostCount += 1
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'FAIL')
    assert.equal(res.consistentWithClaim, false)
    assert.equal(res.forbiddenSocketCount, 1)
  }

  // Missing bodyBytes -> UNKNOWN and allSent4096ZeroSpread=false
  {
    const doc = JSON.parse(raw) as HardenedEvidenceDoc
    doc.attempts[0].bodyBytes = null
    doc.attempts[0].paddingValid = null
    const res = parseAndEvaluateHardenedJson(JSON.stringify(doc))
    assert.equal(res.computedVerdict, 'UNKNOWN')
    assert.equal(res.allSent4096ZeroSpread, false)
  }

  // Malformed JSON -> ok: false, computedVerdict: FAIL
  assert.equal(parseAndEvaluateHardenedJson('{bad').ok, false)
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
    const [{ LocalReview }, { RoutingReportDialog }] = await Promise.all([
      server.ssrLoadModule('/src/components/LocalReview.tsx'),
      server.ssrLoadModule('/src/components/RoutingReportDialog.tsx'),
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
    assert.ok(localHtml.includes('0 post-fetch RPCs'))
    assert.ok(localHtml.includes('WBNB'))
    assert.ok(localHtml.includes('CAKE'))
    assert.ok(localHtml.includes('exposes the 4-token bundle up front'))

    const dialogHtml = renderToStaticMarkup(
      createElement(RoutingReportDialog, {
        open: true,
        onClose: () => {},
        proof,
        rawProofJson: proofRaw,
        rawHardenedJson: hardenedRaw,
        browserReceipts: [],
        sha256Hex: '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5',
        shaStatus: 'verified',
      }),
    )
    assert.ok(dialogHtml.includes('Hardened Evidence'))
    assert.ok(dialogHtml.includes('2026-12-16 Pre-Hardening Live Node Run'))
    assert.ok(dialogHtml.includes('Body Size Only (1/3)'))
    assert.ok(dialogHtml.includes('Request Count Included (3/3)'))
    assert.ok(dialogHtml.includes('1/3'))
    assert.ok(dialogHtml.includes('4,096 B with 0 B spread'))
  } finally {
    await server.close()
  }
})
