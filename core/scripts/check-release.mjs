import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDir = fileURLToPath(new URL('.', import.meta.url))
const repoRoot = resolve(scriptDir, '..', '..')

const PINNED_BASELINE = {
  'core/exports/routing_proof.json': {
    bytes: 25411,
    sha256: '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5',
  },
  'core/exports/ROUTING_REPORT.md': {
    bytes: 2474,
    sha256: '4e92c2670c8d95e320a9df569da69d795b93a429dfc1248dd2b1d20c281b5a7a',
  },
  'core/exports/privacy_hardening_proof.json': {
    bytes: 6802,
    sha256: 'c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58',
  },
  'web/src/data/routingProof.json': {
    bytes: 25411,
    sha256: '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5',
  },
}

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

// 1. Independently verify the 4 immutable baseline files against hardcoded pinned digests
for (const [relPath, expected] of Object.entries(PINNED_BASELINE)) {
  const actual = hashFile(relPath)
  assert.equal(
    actual.bytes,
    expected.bytes,
    `Locked artifact byte length mismatch for ${relPath}: got ${actual.bytes}, expected ${expected.bytes}`,
  )
  assert.equal(
    actual.sha256,
    expected.sha256,
    `Locked artifact SHA-256 mismatch for ${relPath}: got ${actual.sha256}, expected ${expected.sha256}`,
  )
}

// 2. Verify web/src/data/evidence.json against actual disk files and parent hashes
const ledgerPath = resolve(repoRoot, 'web/src/data/evidence.json')
const ledger = JSON.parse(readFileSync(ledgerPath, 'utf8'))
assert.equal(ledger.schema, 'VeilRPC/EvidenceLedger/1')
assert.ok(Array.isArray(ledger.artifacts) && ledger.artifacts.length === 5)

const checked = []
for (const item of ledger.artifacts) {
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

  if (item.webMirror) {
    const mirror = hashFile(item.webMirror)
    assert.equal(
      mirror.bytes,
      primary.bytes,
      `Web mirror byte length mismatch: ${item.webMirror} vs ${item.path}`,
    )
    assert.equal(
      mirror.sha256,
      primary.sha256,
      `Web mirror SHA-256 mismatch: ${item.webMirror} vs ${item.path}`,
    )
    assert.ok(
      mirror.buf.equals(primary.buf),
      `Web mirror is not byte-identical: ${item.webMirror} vs ${item.path}`,
    )
  }

  if (item.path.endsWith('.json') && item.parentSha256) {
    const parsed = JSON.parse(primary.buf.toString('utf8'))
    const embeddedParent = parsed.parentProof?.sha256 ?? parsed.priorLiveAudit?.sha256
    assert.equal(
      embeddedParent,
      item.parentSha256,
      `Embedded parent SHA-256 mismatch in ${item.path}: got ${embeddedParent}, expected ${item.parentSha256}`,
    )
  }

  checked.push({
    id: item.id,
    path: item.path,
    bytes: primary.bytes,
    sha256: primary.sha256,
    webMirrorVerified: Boolean(item.webMirror),
  })
}

console.log(
  JSON.stringify(
    {
      status: 'PASS',
      lockedBaselineVerified: Object.keys(PINNED_BASELINE).length,
      artifactsVerified: checked.length,
      checked,
    },
    null,
    2,
  ),
)
