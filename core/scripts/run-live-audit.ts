import { mkdirSync, writeFileSync } from 'node:fs'
import { audit, markdown } from '../src/routingAuditor.js'

try {
  const proof = await audit(Number(process.argv[2] ?? 3))
  const folder = new URL('../../exports/', import.meta.url)
  mkdirSync(folder, { recursive: true })
  writeFileSync(
    new URL('routing_proof.json', folder),
    JSON.stringify(proof, (_, v) => (typeof v === 'bigint' ? v.toString() : v), 2) + '\n',
  )
  writeFileSync(new URL('ROUTING_REPORT.md', folder), markdown(proof))
  console.log(proof.verdict, proof.setupError, proof.ip?.different)
  process.exit(proof.verdict === 'PASS' ? 0 : 1)
} catch (e) {
  console.error(e)
  process.exit(2)
}
