import { randomUUID } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { isAddress } from 'viem'
import { router, tokens } from '../src/bnbFlows.js'
import { endpoints } from '../src/leakGuard.js'
import { lookup } from './lookup.js'

const folder = join(homedir(), '.veilrpc')
console.log(
  [
    'BSC 56 via Nym → ' + endpoints.bsc + ' · read only · no direct retry',
    'Nym setup contacts its directory and gateway. The RPC sees your address and all four tokens together.',
    '12 reads on success: eth_chainId × 2 (startup and snapshot), eth_blockNumber × 1,',
    'eth_getBalance × 1 and eth_call × 8 (balanceOf + allowance per token at head minus two).',
    'Only spender: PancakeSwap V2 ' + router,
    ...Object.entries(tokens).map(([symbol, address]) => symbol + ' ' + address),
    'Private JSON contains your public address and balances. Keep it local in ' + folder,
  ].join('\n'),
)
if (!process.stdin.isTTY) {
  console.error('Use an interactive terminal. No request sent.')
  process.exit(2)
}
const prompt = createInterface({ input: process.stdin, output: process.stdout })
const owner = (await prompt.question('Public address only (never enter a key): ')).trim()
if (!isAddress(owner)) {
  console.error('Invalid public address. No request sent.')
  process.exit(2)
}
const consent = await prompt.question('Type LOOKUP to send these reads for ' + owner + ' via Nym: ')
prompt.close()
if (consent !== 'LOOKUP') {
  console.log('Cancelled. No request sent.')
  process.exit(0)
}
try {
  mkdirSync(folder, { recursive: true, mode: 0o700 })
  const receipt = await lookup(owner, { mode: 'auto' })
  const path = join(folder, 'lookup-' + randomUUID() + '.json')
  writeFileSync(
    path,
    JSON.stringify(receipt, (_, v) => (typeof v === 'bigint' ? String(v) : v), 2),
    { flag: 'wx', mode: 0o600 },
  )
  console.log(receipt.failure ? 'Stopped at ' + receipt.failure : 'Lookup saved', path)
  process.exit(receipt.failure ? 1 : 0)
} catch {
  console.error('Lookup could not be saved. Check access to ' + folder)
  process.exit(1)
}
