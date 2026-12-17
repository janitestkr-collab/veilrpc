import { randomBytes } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { audit, markdown } from '../src/routingAuditor.js'

// Never overwrite the locked 2026-12-16 baseline artifacts at core/exports/routing_proof.json
// and core/exports/ROUTING_REPORT.md. Write fresh runs into a unique run directory with wx flag.
try {
  const proof = await audit(Number(process.argv[2] ?? 3))
  const stamp = new Date().toISOString().replace(/[:.]/g, '-')
  const runId = `live-${stamp}-${randomBytes(4).toString('hex')}`
  const folder = new URL(`../../exports/runs/${runId}/`, import.meta.url)
  mkdirSync(folder, { recursive: true })
  writeFileSync(
    new URL('routing_proof.json', folder),
    JSON.stringify(proof, (_, v) => (typeof v === 'bigint' ? v.toString() : v), 2) + '\n',
    { flag: 'wx' },
  )
  writeFileSync(new URL('ROUTING_REPORT.md', folder), markdown(proof), { flag: 'wx' })
  console.log(runId, proof.verdict, proof.setupError, proof.ip?.different)
  process.exit(proof.verdict === 'PASS' ? 0 : 1)
} catch (e) {
  console.error(e)
  process.exit(2)
}
