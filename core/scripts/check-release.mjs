import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const scriptDir = fileURLToPath(new URL('.', import.meta.url))
export const DEFAULT_REPO_ROOT = resolve(scriptDir, '..', '..')

export const PINNED_ROUTING_SHA256 =
  '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5'
export const PINNED_HARDENING_SHA256 =
  'c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58'
export const PINNED_LOCAL_REVIEW_SHA256 =
  'c7c7925a2c1fed317877ec190443e5ea9d39e30c46499045cdbc9251aff33f18'
export const PINNED_HARDENED_SHA256 =
  'e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f'
export const PINNED_GENERATED_FROM_SOURCE =
  'veilrpc-core@0.1.0+src-sha256:0956626b5e5cac2df5981fd6d1fde751428a1417d8b04fc6240b214401153384'
export const STALE_HARDENED_SHA256S = [
  'e928ff9ccac0bee567075133f6c1b32a5decf1f9e931cf125102bde7686d3a5a',
  'f2a9db4bf0b63d754acbfbe8754a578ae6a916c30ee39bfad4b2be5d69c72f03',
]

// Independently pinned digests for BOTH immutable 2026-12-16 baseline files AND current release artifacts.
export const PINNED_RELEASE_FILES = {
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
    bytes: 28942,
    sha256: PINNED_HARDENED_SHA256,
  },
  'web/src/data/hardenedProof.json': {
    bytes: 28942,
    sha256: PINNED_HARDENED_SHA256,
  },
}

export const EXPECTED_MANIFEST = [
  {
    id: 'routing-proof-live-2026-12-16',
    path: 'core/exports/routing_proof.json',
    webMirror: 'web/src/data/routingProof.json',
    version: '1',
    source: 'live-node-pre-hardening',
    parentSha256: null,
  },
  {
    id: 'routing-report-live-2026-12-16',
    path: 'core/exports/ROUTING_REPORT.md',
    webMirror: null,
    version: '1',
    source: 'live-node-pre-hardening',
    parentSha256: PINNED_ROUTING_SHA256,
  },
  {
    id: 'privacy-hardening-offline',
    path: 'core/exports/privacy_hardening_proof.json',
    webMirror: null,
    version: '1',
    source: 'offline-fixtures',
    parentSha256: PINNED_ROUTING_SHA256,
  },
  {
    id: 'local-review-offline',
    path: 'core/exports/local_review.json',
    webMirror: 'web/src/data/localReview.json',
    version: 'VeilRPC/LocalReview/1',
    source: 'offline-scripted',
    parentSha256: PINNED_ROUTING_SHA256,
  },
  {
    id: 'hardened-evidence-offline',
    path: 'core/exports/runs/offline-scripted/hardened.json',
    webMirror: 'web/src/data/hardenedProof.json',
    version: 'VeilRPC/Hardened/1',
    source: 'offline-scripted',
    parentSha256: PINNED_ROUTING_SHA256,
  },
]

export function computeCoreSourceRevision(repoRoot = DEFAULT_REPO_ROOT) {
  const pkg = JSON.parse(readFileSync(resolve(repoRoot, 'core/package.json'), 'utf8'))
  const pkgLabel = `${pkg.name ?? 'veilrpc-core'}@${pkg.version ?? '0.1.0'}`
  const srcDir = resolve(repoRoot, 'core/src')
  const distSrcDir = resolve(repoRoot, 'core/dist/src')
  const srcFiles = readdirSync(srcDir)
    .filter((name) => name.endsWith('.ts'))
    .sort()
  assert.ok(srcFiles.length > 0, 'core/src contains no TypeScript source files')

  const hash = createHash('sha256')
  hash.update('schema:VeilRPC/Hardened/1\0', 'utf8')
  hash.update(`pkg:${pkgLabel}\0`, 'utf8')
  for (const file of srcFiles) {
    const compiledJs = resolve(distSrcDir, file.replace(/\.ts$/, '.js'))
    assert.ok(existsSync(compiledJs), `Missing compiled core dist artifact for core/src/${file}`)
    const content = readFileSync(resolve(srcDir, file), 'utf8').replace(/\r\n/g, '\n')
    hash.update(`src/${file}\0`, 'utf8')
    hash.update(content, 'utf8')
    hash.update('\0', 'utf8')
  }
  return `${pkgLabel}+src-sha256:${hash.digest('hex')}`
}

function hashFile(repoRoot, relPath) {
  const full = resolve(repoRoot, relPath)
  const buf = readFileSync(full)
  return {
    full,
    buf,
    bytes: buf.length,
    sha256: createHash('sha256').update(buf).digest('hex'),
  }
}

export async function verifyReleaseState(options = {}) {
  const repoRoot = options.repoRoot ?? DEFAULT_REPO_ROOT

  // 1. Independently verify ALL 8 pinned files (4 immutable baseline + 4 B1/B3 artifacts/mirrors)
  for (const [relPath, expected] of Object.entries(PINNED_RELEASE_FILES)) {
    const actual = hashFile(repoRoot, relPath)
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

  // 2. Compute live deterministic source-tree revision and verify against pinned source revision
  const computedSourceRevision = computeCoreSourceRevision(repoRoot)
  assert.equal(
    computedSourceRevision,
    PINNED_GENERATED_FROM_SOURCE,
    `Computed core/src tree digest mismatch: got ${computedSourceRevision}, expected ${PINNED_GENERATED_FROM_SOURCE}`,
  )

  // 3. Verify web/src/data/evidence.json schema, provenance separation, exact generatedFromSource, and EXACT 5-artifact manifest
  const ledgerPath = resolve(repoRoot, 'web/src/data/evidence.json')
  const ledger = options.ledgerOverride ?? JSON.parse(readFileSync(ledgerPath, 'utf8'))
  assert.equal(ledger.schema, 'VeilRPC/EvidenceLedger/1')
  assert.equal(
    ledger.parentBaseCommit,
    '9c88c10',
    'evidence.json must separate parentBaseCommit=9c88c10',
  )
  assert.equal(
    ledger.generatedFromSource,
    computedSourceRevision,
    `evidence.json generatedFromSource mismatch: got ${String(ledger.generatedFromSource)}, expected ${computedSourceRevision}`,
  )
  assert.notEqual(
    ledger.generatedFromSource,
    ledger.parentBaseCommit,
    'evidence.json generatedFromSource must never equal parentBaseCommit',
  )
  assert.match(
    ledger.generatedFromSource,
    /^veilrpc-core@\d+\.\d+\.\d+\+src-sha256:[0-9a-f]{64}$/,
    'evidence.json generatedFromSource must pin an exact deterministic src-sha256 digest',
  )
  assert.ok(
    Array.isArray(ledger.artifacts) && ledger.artifacts.length === EXPECTED_MANIFEST.length,
    `evidence.json must contain exactly ${EXPECTED_MANIFEST.length} artifacts`,
  )

  const ledgerById = new Map(ledger.artifacts.map((a) => [a.id, a]))
  assert.equal(
    ledgerById.size,
    EXPECTED_MANIFEST.length,
    'evidence.json contains duplicate artifact IDs',
  )

  const checked = []
  for (const spec of EXPECTED_MANIFEST) {
    const item = ledgerById.get(spec.id)
    assert.ok(item, `Missing required manifest artifact in evidence.json: ${spec.id}`)
    assert.equal(item.path, spec.path, `Manifest path mismatch for ${spec.id}`)
    assert.equal(item.webMirror, spec.webMirror, `Manifest webMirror mismatch for ${spec.id}`)
    assert.equal(
      item.version,
      spec.version,
      `Manifest version mismatch for ${spec.id}: got ${String(item.version)}, expected ${spec.version}`,
    )
    assert.equal(
      item.source,
      spec.source,
      `Manifest source mismatch for ${spec.id}: got ${String(item.source)}, expected ${spec.source}`,
    )
    assert.equal(
      item.parentSha256,
      spec.parentSha256,
      `Manifest parentSha256 mismatch for ${spec.id} (missing parent hashes cannot be skipped)`,
    )

    const primary = hashFile(repoRoot, item.path)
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
      const mirror = hashFile(repoRoot, spec.webMirror)
      assert.equal(mirror.bytes, primary.bytes, `Web mirror byte length mismatch: ${spec.webMirror}`)
      assert.equal(
        mirror.sha256,
        primary.sha256,
        `Web mirror SHA-256 mismatch: ${spec.webMirror}`,
      )
      assert.ok(mirror.buf.equals(primary.buf), `Web mirror is not byte-identical: ${spec.webMirror}`)
    }

    checked.push({
      id: item.id,
      path: item.path,
      version: item.version,
      source: item.source,
      bytes: primary.bytes,
      sha256: primary.sha256,
      webMirrorVerified: Boolean(spec.webMirror),
    })
  }

  // 4. Semantic, schema, source, and provenance verification of all JSON artifacts
  const routingDoc = JSON.parse(
    readFileSync(resolve(repoRoot, 'core/exports/routing_proof.json'), 'utf8'),
  )
  assert.equal(routingDoc.version, 1)
  assert.equal(String(routingDoc.version), ledgerById.get('routing-proof-live-2026-12-16').version)
  assert.equal(routingDoc.verdict, 'PASS')
  assert.equal(
    routingDoc.sockets.filter((s) => s.kind === 'unexpected' || s.kind === 'bypass').length,
    0,
  )

  const hardeningDoc = JSON.parse(
    readFileSync(resolve(repoRoot, 'core/exports/privacy_hardening_proof.json'), 'utf8'),
  )
  assert.equal(hardeningDoc.version, 1)
  assert.equal(String(hardeningDoc.version), ledgerById.get('privacy-hardening-offline').version)
  assert.equal(hardeningDoc.priorLiveAudit?.sha256, PINNED_ROUTING_SHA256)
  assert.equal(hardeningDoc.rpcBodies?.methodSpreadBytes, 0)
  assert.equal(hardeningDoc.jitter?.distinctSamples, 101)
  assert.equal(hardeningDoc.failover?.matrix?.length, 10)

  const localReviewDoc = JSON.parse(
    readFileSync(resolve(repoRoot, 'core/exports/local_review.json'), 'utf8'),
  )
  assert.equal(localReviewDoc.schema, 'VeilRPC/LocalReview/1')
  assert.equal(localReviewDoc.schema, ledgerById.get('local-review-offline').version)
  assert.equal(localReviewDoc.source, 'offline-scripted')
  assert.equal(localReviewDoc.source, ledgerById.get('local-review-offline').source)
  assert.equal(localReviewDoc.parentProof?.sha256, PINNED_ROUTING_SHA256)
  assert.equal(localReviewDoc.combinationsEvaluated, 12)
  assert.equal(localReviewDoc.postSelectionExtraRpcCalls, 0)
  assert.equal(localReviewDoc.positiveControl?.zeroEmissionCheckFailedAsExpected, true)

  // Load compiled core verifier to enforce full VeilRPC/Hardened/1 semantics
  const attemptEvidenceUrl = pathToFileURL(
    resolve(repoRoot, 'core/dist/src/attemptEvidence.js'),
  ).href
  const { evaluateHardenedEvidence } = await import(attemptEvidenceUrl)
  const hardenedDoc =
    options.hardenedOverride ??
    JSON.parse(
      readFileSync(resolve(repoRoot, 'core/exports/runs/offline-scripted/hardened.json'), 'utf8'),
    )
  const hardenedLedgerItem = ledgerById.get('hardened-evidence-offline')
  assert.equal(hardenedDoc.schema, 'VeilRPC/Hardened/1')
  assert.equal(hardenedDoc.schema, hardenedLedgerItem.version)
  assert.equal(hardenedDoc.source, 'offline-scripted')
  assert.equal(hardenedDoc.source, hardenedLedgerItem.source)
  assert.equal(hardenedDoc.parentBaseCommit, '9c88c10')
  assert.notEqual(
    hardenedDoc.buildRevision,
    '9c88c10',
    'buildRevision must not impersonate pre-upgrade commit',
  )
  assert.equal(
    hardenedDoc.buildRevision,
    ledger.generatedFromSource,
    `hardened.json buildRevision mismatch against evidence.json generatedFromSource (${String(hardenedDoc.buildRevision)} != ${String(ledger.generatedFromSource)})`,
  )
  assert.equal(hardenedDoc.buildRevision, computedSourceRevision)
  assert.equal(hardenedDoc.parentProof?.sha256, PINNED_ROUTING_SHA256)
  assert.equal(hardenedDoc.hardeningCompanion?.sha256, PINNED_HARDENING_SHA256)

  const hardenedEval = evaluateHardenedEvidence(hardenedDoc, {
    expectedParentSha256: PINNED_ROUTING_SHA256,
    expectedCompanionSha256: PINNED_HARDENING_SHA256,
  })
  assert.equal(
    hardenedEval.schemaValid,
    true,
    `Hardened schema invalid: ${hardenedEval.issues.join('; ')}`,
  )
  assert.equal(
    hardenedEval.computedVerdict,
    'PASS',
    `Hardened verdict not PASS: ${hardenedEval.issues.join('; ')}`,
  )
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
  assert.equal(
    new Set(hardenedDoc.attempts.map((a) => a.workerObservation?.workerThreadId)).size,
    hardenedDoc.attempts.length,
    'Every attempt in hardened.json must record a strictly unique isolated workerThreadId',
  )
  assert.ok(
    hardenedDoc.attempts.every((a) => a.requestedJitterMs === 0 || a.actualJitterMs > 0),
    'Every non-zero requestedJitterMs in hardened.json must have real measured actualJitterMs > 0',
  )

  // 5. Verify web pinned digest constants match pinned release digests
  const webAttemptsSrc = readFileSync(resolve(repoRoot, 'web/src/engine/attempts.ts'), 'utf8')
  assert.ok(webAttemptsSrc.includes(PINNED_ROUTING_SHA256), 'web attempts.ts missing pinned routing SHA')
  assert.ok(webAttemptsSrc.includes(PINNED_HARDENING_SHA256), 'web attempts.ts missing pinned hardening SHA')
  assert.ok(webAttemptsSrc.includes(PINNED_LOCAL_REVIEW_SHA256), 'web attempts.ts missing pinned localReview SHA')
  assert.ok(webAttemptsSrc.includes(PINNED_HARDENED_SHA256), 'web attempts.ts missing pinned hardened SHA')

  // 6. Verify README.md and core/exports/PRIVACY_HARDENING_REPORT.md match exact current hardened.json SHA-256, byte length, and test counts with zero stale SHAs
  const hardenedBytesExpected =
    PINNED_RELEASE_FILES['core/exports/runs/offline-scripted/hardened.json'].bytes
  const formattedHardenedBytes = `${hardenedBytesExpected.toLocaleString('en-US')} B`
  const allowedDocShas = new Set(Object.values(PINNED_RELEASE_FILES).map((f) => f.sha256))
  const staleShas = STALE_HARDENED_SHA256S.filter((sha) => sha !== PINNED_HARDENED_SHA256)

  const docChecks = [
    {
      label: 'README.md',
      content: options.readmeOverride ?? readFileSync(resolve(repoRoot, 'README.md'), 'utf8'),
    },
    {
      label: 'core/exports/PRIVACY_HARDENING_REPORT.md',
      content:
        options.hardeningReportOverride ??
        readFileSync(resolve(repoRoot, 'core/exports/PRIVACY_HARDENING_REPORT.md'), 'utf8'),
    },
  ]

  for (const { label, content } of docChecks) {
    for (const stale of staleShas) {
      assert.ok(
        !content.includes(stale),
        `${label} contains stale hardened.json SHA-256 (${stale}); expected ${PINNED_HARDENED_SHA256}`,
      )
    }
    const allShasInDoc = content.match(/\b[0-9a-f]{64}\b/gi) ?? []
    for (const foundSha of allShasInDoc) {
      assert.ok(
        allowedDocShas.has(foundSha.toLowerCase()),
        `${label} contains unpinned/stale 64-hex SHA-256 (${foundSha}); only pinned release digests are permitted`,
      )
    }
    assert.ok(
      content.includes(PINNED_HARDENED_SHA256),
      `${label} missing current hardened.json SHA-256 (${PINNED_HARDENED_SHA256})`,
    )
    const hardenedLines = content
      .split(/\r?\n/)
      .filter((line) => line.includes('runs/offline-scripted/hardened.json'))
    assert.ok(
      hardenedLines.length > 0,
      `${label} missing reference to runs/offline-scripted/hardened.json`,
    )
    assert.ok(
      hardenedLines.some(
        (line) =>
          line.includes(PINNED_HARDENED_SHA256) &&
          (line.includes(formattedHardenedBytes) || line.includes(`${hardenedBytesExpected} B`)),
      ),
      `${label} runs/offline-scripted/hardened.json entry must state exact SHA-256 (${PINNED_HARDENED_SHA256}) and byte length (${formattedHardenedBytes})`,
    )
  }

  const readmeText = docChecks[0].content
  const coreTotal = ledger.testSuites?.core?.total
  const webTotal = ledger.testSuites?.web?.total
  assert.ok(
    Number.isInteger(coreTotal) && coreTotal > 0 && Number.isInteger(webTotal) && webTotal > 0,
    'evidence.json testSuites.core.total and testSuites.web.total must be positive integers',
  )
  assert.ok(
    readmeText.includes(`${coreTotal}/${coreTotal} tests`) &&
      readmeText.includes(`**${coreTotal} / ${coreTotal} passing**`),
    `README.md core test counts out of sync with evidence.json (${coreTotal}/${coreTotal})`,
  )
  assert.ok(
    readmeText.includes(`${webTotal}/${webTotal} tests`) &&
      readmeText.includes(`**${webTotal} / ${webTotal} passing**`),
    `README.md web test counts out of sync with evidence.json (${webTotal}/${webTotal})`,
  )

  return {
    status: 'PASS',
    generatedFromSource: computedSourceRevision,
    pinnedFilesVerified: Object.keys(PINNED_RELEASE_FILES).length,
    artifactsVerified: checked.length,
    docsVerified: docChecks.length,
    hardenedSemanticVerdict: hardenedEval.computedVerdict,
    checked,
  }
}

const isDirectCli =
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url

if (isDirectCli) {
  const result = await verifyReleaseState()
  console.log(JSON.stringify(result, null, 2))
}
