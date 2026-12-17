import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const scriptDir = fileURLToPath(new URL('.', import.meta.url))
const repoRoot = resolve(scriptDir, '..', '..')

const PINNED_ROUTING_SHA256 = '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5'
const PINNED_HARDENING_SHA256 = 'c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58'
const PINNED_LOCAL_REVIEW_SHA256 = 'c7c7925a2c1fed317877ec190443e5ea9d39e30c46499045cdbc9251aff33f18'
const PINNED_HARDENED_SHA256 = 'e928ff9ccac0bee567075133f6c1b32a5decf1f9e931cf125102bde7686d3a5a'

// Independently pinned digests for BOTH immutable 2026-12-16 baseline files AND current release artifacts.
const PINNED_RELEASE_FILES = {
  'core/exports/routing_proof.json': {
    bytes: 25411,
    sha256: PINNED_ROUTING_SHA256,
  },
  'core/exports/ROUTING_REPORT.md': {
    bytes: 2474,
    sha256: '4e92c2670c8d95e320a9df569da69d795b93a429dfc1248dd2b1d20c281b5a7a',
  },
  'core/exports/privacy_hardening_proof.json': {
    bytes: 6802,
    sha256: PINNED_HARDENING_SHA256,
  },
  'web/src/data/routingProof.json': {
    bytes: 25411,
    sha256: PINNED_ROUTING_SHA256,
  },
  'core/exports/local_review.json': {
    bytes: 1152,
    sha256: PINNED_LOCAL_REVIEW_SHA256,
  },
  'web/src/data/localReview.json': {
    bytes: 1152,
    sha256: PINNED_LOCAL_REVIEW_SHA256,
  },
  'core/exports/runs/offline-scripted/hardened.json': {
    bytes: 28876,
    sha256: PINNED_HARDENED_SHA256,
  },
  'web/src/data/hardenedProof.json': {
    bytes: 28876,
    sha256: PINNED_HARDENED_SHA256,
  },
}

const EXPECTED_MANIFEST = [
  {
    id: 'routing-proof-live-2026-12-16',
    path: 'core/exports/routing_proof.json',
    webMirror: 'web/src/data/routingProof.json',
    parentSha256: null,
  },
  {
    id: 'routing-report-live-2026-12-16',
    path: 'core/exports/ROUTING_REPORT.md',
    webMirror: null,
    parentSha256: PINNED_ROUTING_SHA256,
  },
  {
    id: 'privacy-hardening-offline',
    path: 'core/exports/privacy_hardening_proof.json',
    webMirror: null,
    parentSha256: PINNED_ROUTING_SHA256,
  },
  {
    id: 'local-review-offline',
    path: 'core/exports/local_review.json',
    webMirror: 'web/src/data/localReview.json',
    parentSha256: PINNED_ROUTING_SHA256,
  },
  {
    id: 'hardened-evidence-offline',
    path: 'core/exports/runs/offline-scripted/hardened.json',
    webMirror: 'web/src/data/hardenedProof.json',
    parentSha256: PINNED_ROUTING_SHA256,
  },
]

function hashFile(relPath) {
  const full = resolve(repoRoot, relPath)
  const buf = readFileSync(full)
  return {
    full,
    buf,
    bytes: buf.length,
    sha256: createHash('sha256').update(buf).digest('hex'),
  }
}

// 1. Independently verify ALL 8 pinned files (4 immutable baseline + 4 B1/B3 artifacts/mirrors)
for (const [relPath, expected] of Object.entries(PINNED_RELEASE_FILES)) {
  const actual = hashFile(relPath)
  assert.equal(
    actual.bytes,
    expected.bytes,
    `Pinned artifact byte length mismatch for ${relPath}: got ${actual.bytes}, expected ${expected.bytes}`,
  )
  assert.equal(
    actual.sha256,
    expected.sha256,
    `Pinned artifact SHA-256 mismatch for ${relPath}: got ${actual.sha256}, expected ${expected.sha256}`,
  )
}

// 2. Verify web/src/data/evidence.json schema, provenance separation, and EXACT 5-artifact manifest
const ledgerPath = resolve(repoRoot, 'web/src/data/evidence.json')
const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'))
assert.equal(ledger.schema, 'VeilRPC/EvidenceLedger/1')
assert.equal(ledger.parentBaseCommit, '9c88c10', 'evidence.json must separate parentBaseCommit=9c88c10')
assert.ok(
  typeof ledger.generatedFromSource === 'string' && ledger.generatedFromSource.trim().length > 0,
  'evidence.json must declare generatedFromSource separately from parentBaseCommit',
)
assert.ok(
  Array.isArray(ledger.artifacts) && ledger.artifacts.length === EXPECTED_MANIFEST.length,
  `evidence.json must contain exactly ${EXPECTED_MANIFEST.length} artifacts`,
)

const ledgerById = new Map(ledger.artifacts.map((a) => [a.id, a]))
assert.equal(ledgerById.size, EXPECTED_MANIFEST.length, 'evidence.json contains duplicate artifact IDs')

const checked = []
for (const spec of EXPECTED_MANIFEST) {
  const item = ledgerById.get(spec.id)
  assert.ok(item, `Missing required manifest artifact in evidence.json: ${spec.id}`)
  assert.equal(item.path, spec.path, `Manifest path mismatch for ${spec.id}`)
  assert.equal(item.webMirror, spec.webMirror, `Manifest webMirror mismatch for ${spec.id}`)
  assert.equal(
    item.parentSha256,
    spec.parentSha256,
    `Manifest parentSha256 mismatch for ${spec.id} (missing parent hashes cannot be skipped)`,
  )

  const primary = hashFile(item.path)
  assert.equal(
    primary.bytes,
    item.bytes,
    `Evidence ledger bytes mismatch for ${item.path}: disk=${primary.bytes}, ledger=${item.bytes}`,
  )
  assert.equal(
    primary.sha256,
    item.sha256,
    `Evidence ledger SHA-256 mismatch for ${item.path}: disk=${primary.sha256}, ledger=${item.sha256}`,
  )

  if (spec.webMirror) {
    const mirror = hashFile(spec.webMirror)
    assert.equal(mirror.bytes, primary.bytes, `Web mirror byte length mismatch: ${spec.webMirror}`)
    assert.equal(mirror.sha256, primary.sha256, `Web mirror SHA-256 mismatch: ${spec.webMirror}`)
    assert.ok(mirror.buf.equals(primary.buf), `Web mirror is not byte-identical: ${spec.webMirror}`)
  }

  checked.push({
    id: item.id,
    path: item.path,
    bytes: primary.bytes,
    sha256: primary.sha256,
    webMirrorVerified: Boolean(spec.webMirror),
  })
}

// 3. Semantic & schema verification of all JSON artifacts (including hardened companion & verifier)
const routingDoc = JSON.parse(readFileSync(resolve(repoRoot, 'core/exports/routing_proof.json'), 'utf8'))
assert.equal(routingDoc.version, 1)
assert.equal(routingDoc.verdict, 'PASS')
assert.equal(routingDoc.sockets.filter((s) => s.kind === 'unexpected' || s.kind === 'bypass').length, 0)

const hardeningDoc = JSON.parse(
  readFileSync(resolve(repoRoot, 'core/exports/privacy_hardening_proof.json'), 'utf8'),
)
assert.equal(hardeningDoc.priorLiveAudit?.sha256, PINNED_ROUTING_SHA256)
assert.equal(hardeningDoc.rpcBodies?.methodSpreadBytes, 0)
assert.equal(hardeningDoc.jitter?.distinctSamples, 101)
assert.equal(hardeningDoc.failover?.matrix?.length, 10)

const localReviewDoc = JSON.parse(
  readFileSync(resolve(repoRoot, 'core/exports/local_review.json'), 'utf8'),
)
assert.equal(localReviewDoc.schema, 'VeilRPC/LocalReview/1')
assert.equal(localReviewDoc.parentProof?.sha256, PINNED_ROUTING_SHA256)
assert.equal(localReviewDoc.combinationsEvaluated, 12)
assert.equal(localReviewDoc.postSelectionExtraRpcCalls, 0)
assert.equal(localReviewDoc.positiveControl?.zeroEmissionCheckFailedAsExpected, true)

// Load compiled core verifier to enforce full VeilRPC/Hardened/1 semantics
const attemptEvidenceUrl = pathToFileURL(resolve(repoRoot, 'core/dist/src/attemptEvidence.js')).href
const { evaluateHardenedEvidence } = await import(attemptEvidenceUrl)
const hardenedDoc = JSON.parse(
  readFileSync(resolve(repoRoot, 'core/exports/runs/offline-scripted/hardened.json'), 'utf8'),
)
assert.equal(hardenedDoc.parentBaseCommit, '9c88c10')
assert.notEqual(hardenedDoc.buildRevision, '9c88c10', 'buildRevision must not impersonate pre-upgrade commit')
assert.equal(hardenedDoc.parentProof?.sha256, PINNED_ROUTING_SHA256)
assert.equal(hardenedDoc.hardeningCompanion?.sha256, PINNED_HARDENING_SHA256)

const hardenedEval = evaluateHardenedEvidence(hardenedDoc, {
  expectedParentSha256: PINNED_ROUTING_SHA256,
  expectedCompanionSha256: PINNED_HARDENING_SHA256,
})
assert.equal(hardenedEval.schemaValid, true, `Hardened schema invalid: ${hardenedEval.issues.join('; ')}`)
assert.equal(hardenedEval.computedVerdict, 'PASS', `Hardened verdict not PASS: ${hardenedEval.issues.join('; ')}`)
assert.equal(hardenedEval.consistentWithClaim, true)
assert.equal(hardenedEval.totalUniqueBatchReads, 87)
assert.equal(hardenedEval.totalAttemptPosts, 27)
assert.equal(hardenedEval.allSent4096ZeroSpread, true)
assert.equal(hardenedEval.forbiddenSocketCount, 0)
assert.equal(hardenedEval.priorFailureCount, 0)
assert.ok(
  hardenedDoc.attempts.every((a) => (a.workerObservation?.workerThreadId ?? 0) >= 1),
  'Every attempt in hardened.json must record a real isolated workerThreadId >= 1',
)
assert.ok(
  hardenedDoc.attempts.every((a) => a.requestedJitterMs === 0 || a.actualJitterMs > 0),
  'Every non-zero requestedJitterMs in hardened.json must have real measured actualJitterMs > 0',
)

// 4. Verify web pinned digest constants match pinned release digests
const webAttemptsSrc = readFileSync(resolve(repoRoot, 'web/src/engine/attempts.ts'), 'utf8')
assert.ok(webAttemptsSrc.includes(PINNED_ROUTING_SHA256), 'web attempts.ts missing pinned routing SHA')
assert.ok(webAttemptsSrc.includes(PINNED_HARDENING_SHA256), 'web attempts.ts missing pinned hardening SHA')
assert.ok(webAttemptsSrc.includes(PINNED_LOCAL_REVIEW_SHA256), 'web attempts.ts missing pinned localReview SHA')
assert.ok(webAttemptsSrc.includes(PINNED_HARDENED_SHA256), 'web attempts.ts missing pinned hardened SHA')

console.log(
  JSON.stringify(
    {
      status: 'PASS',
      pinnedFilesVerified: Object.keys(PINNED_RELEASE_FILES).length,
      artifactsVerified: checked.length,
      hardenedSemanticVerdict: hardenedEval.computedVerdict,
      checked,
    },
    null,
    2,
  ),
)
