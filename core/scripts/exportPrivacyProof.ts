import { writeFileSync } from 'node:fs'
import { exportDir, privacyProof } from './privacyProof.js'

const proof = await privacyProof()
writeFileSync(
  new URL('privacy_hardening_proof.json', exportDir),
  JSON.stringify(proof, null, 2) + '\n',
)
