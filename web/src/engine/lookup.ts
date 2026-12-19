import { SYNTHETIC_UNLIMITED_EXAMPLE as contracts } from './review.ts'
import type { WalletShieldResult } from './ssotFormatters.ts'

export interface LookupReceipt {
  schema: 'VeilRPC/Lookup/1'
  route: 'auto'
  timestamp: string
  chain: 56 | null
  attempts: number | null
  bytes: number | null
  latencyMs: number
  blocked: number | null
  sockets: number
  failure: string | null
  extraReads: number | null
  snapshot: WalletShieldResult | null
}

function count(n: unknown): n is number {
  return typeof n === 'number' && Number.isSafeInteger(n) && n >= 0
}

function amount(value: unknown) {
  return typeof value === 'string' && /^(0|[1-9]\d{0,77})$/.test(value) && BigInt(value) < 2n ** 256n
}

// Validate scope and shape only. A local file cannot authenticate the route or the balances.
export function parseLookup(text: string): LookupReceipt {
  const r = JSON.parse(text)
  const invalid = new Error('Invalid VeilRPC lookup')
  if (r?.schema !== 'VeilRPC/Lookup/1' || r.route !== 'auto' ||
      typeof r.timestamp !== 'string' || new Date(r.timestamp).toISOString() !== r.timestamp ||
      !count(r.latencyMs) || !count(r.sockets)) throw invalid
  const failedSetup = r.failure === 'setup or chain check'
  if (failedSetup ? [r.chain, r.attempts, r.bytes, r.blocked].some(x => x !== null) :
    r.chain !== 56 || !count(r.blocked) || !count(r.attempts) || !r.attempts ||
    !count(r.bytes) || r.bytes < r.attempts * 4096) throw invalid
  const s = r.snapshot
  if (r.failure !== null) {
    if (!['setup or chain check', 'snapshot', 'aborted', 'send', 'http', 'jsonrpc'].includes(r.failure)
      || s !== null || r.extraReads !== null) throw invalid
    return r
  }
  if (!count(r.extraReads) || r.attempts < 3 || typeof s?.owner !== 'string' ||
      !/^0x[a-f0-9]{40}$/i.test(s.owner) || !amount(s.blockNumber) || s.blockNumber === '0' ||
      !amount(s.nativeWei) || s.spender !== contracts.spender || !Array.isArray(s.assets) ||
      s.assets.length !== contracts.assets.length) throw invalid
  for (const [index, expected] of contracts.assets.entries()) {
    const asset = s.assets[index]
    if (asset?.symbol !== expected.symbol || asset.address !== expected.address ||
        !amount(asset.balance) || !amount(asset.allowance) || typeof asset.risk !== 'string') throw invalid
  }
  return r
}
