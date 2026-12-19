import type { WalletShieldResult } from './ssotFormatters.ts'

export const LOCAL_REVIEW_SYMBOLS = ['WBNB', 'USDT', 'USDC', 'CAKE'] as const
export type LocalReviewSymbol = (typeof LOCAL_REVIEW_SYMBOLS)[number]

export const LOCAL_REVIEW_THRESHOLDS = [0, 5000, 10000] as const

export type LocalReviewStatus =
  | 'none'
  | 'unlimited'
  | 'zero-balance-exposure'
  | 'above-threshold'
  | 'within-threshold'

export interface LocalReviewSnapshot {
  owner: string
  spender: string
  blockNumber: string
  nativeWei: string
  timestamp: string
  source: 'saved-node-audit' | 'synthetic-unlimited-example'
  sourceLabel: string
  assets: ReadonlyArray<{
    symbol: string
    address: string
    balance: string
    allowance: string
    risk: string
  }>
}

export interface LocalAssetReviewResult {
  symbol: string
  address: string
  spender: string
  blockNumber: string
  balance: string
  allowance: string
  thresholdBps: number
  status: LocalReviewStatus
  statusLabel: string
  flagged: boolean
  reason: string
}

const MAX_UINT256 = (1n << 256n) - 1n

export const LOCAL_REVIEW_TRADEOFF_COPY =
  'Fetching all 4 tokens in one snapshot exposes the 4-token bundle up front (more upfront scope than a 1-token read) so switching assets and thresholds stays strictly on-device with 0 extra requests. No revoke transaction is sent.'

export function buildSavedSnapshot(
  wallet: WalletShieldResult,
  timestamp: string,
): LocalReviewSnapshot {
  return {
    owner: wallet.owner,
    spender: wallet.spender,
    blockNumber: wallet.blockNumber,
    nativeWei: wallet.nativeWei,
    timestamp,
    source: 'saved-node-audit',
    sourceLabel: 'Saved Node audit (2026-12-16, BSC 56)',
    assets: wallet.assets,
  }
}

export const SYNTHETIC_UNLIMITED_EXAMPLE: LocalReviewSnapshot = {
  owner: '0x8894e0a0c962cb723c1976a4421c95949be2d4e3',
  spender: '0x10ed43c718714eb63d5aa57b78b54704e256024e',
  blockNumber: '139639432',
  nativeWei: '3099209610589695998',
  timestamp: 'Offline synthetic fixture',
  source: 'synthetic-unlimited-example',
  sourceLabel: 'Synthetic approval fixture (offline example)',
  assets: [
    {
      symbol: 'WBNB',
      address: '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c',
      balance: '3000000000000000000',
      allowance: '0',
      risk: 'none',
    },
    {
      symbol: 'USDT',
      address: '0x55d398326f99059ff775485246999027b3197955',
      balance: '0',
      allowance: '250000000000000000000',
      risk: 'above current balance',
    },
    {
      symbol: 'USDC',
      address: '0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d',
      balance: '1000000000000000000000',
      allowance: '500000000000000000000',
      risk: 'active',
    },
    {
      symbol: 'CAKE',
      address: '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82',
      balance: '3000000000000000000',
      allowance: MAX_UINT256.toString(),
      risk: 'unlimited',
    },
  ],
}

/**
 * Pure offline browser asset review mirroring core/src/localReview.ts.
 * Zero network handles, zero storage side effects.
 */
export function reviewSnapshotAsset(
  snapshot: Pick<LocalReviewSnapshot, 'assets' | 'spender' | 'blockNumber'>,
  symbol: string,
  thresholdBps: number,
): LocalAssetReviewResult {
  if (!Number.isInteger(thresholdBps) || thresholdBps < 0 || thresholdBps > 10000) {
    throw new RangeError('thresholdBps must be an integer between 0 and 10000')
  }
  const asset = snapshot.assets.find((a) => a.symbol === symbol)
  if (!asset) {
    throw new Error(`Unknown asset symbol: ${symbol}`)
  }

  const balance = BigInt(asset.balance)
  const allowance = BigInt(asset.allowance)

  let status: LocalReviewStatus
  let statusLabel: string
  let reason: string

  if (allowance === 0n) {
    status = 'none'
    statusLabel = 'No allowance'
    reason = 'Allowance is 0; PancakeSwap V2 router has no spend permission.'
  } else if (allowance === MAX_UINT256) {
    status = 'unlimited'
    statusLabel = 'Unlimited approval'
    reason = 'Allowance equals uint256.max (unbounded spender exposure).'
  } else if (balance === 0n && allowance > 0n) {
    status = 'zero-balance-exposure'
    statusLabel = 'Zero-balance approval'
    reason = 'Positive allowance remains active on a zero-balance token.'
  } else if (allowance * 10000n > balance * BigInt(thresholdBps)) {
    status = 'above-threshold'
    statusLabel = 'Above threshold'
    reason = `Allowance exceeds ${(thresholdBps / 100).toFixed(0)}% (${thresholdBps} bps) of token balance.`
  } else {
    status = 'within-threshold'
    statusLabel = 'Within threshold'
    reason = `Active allowance is at or below ${(thresholdBps / 100).toFixed(0)}% (${thresholdBps} bps) of balance.`
  }

  return {
    symbol: asset.symbol,
    address: asset.address,
    spender: snapshot.spender,
    blockNumber: snapshot.blockNumber,
    balance: balance.toString(),
    allowance: allowance.toString(),
    thresholdBps,
    status,
    statusLabel,
    flagged: status !== 'none' && status !== 'within-threshold',
    reason,
  }
}

export function formatAllowanceDisplay(rawAllowance: string): string {
  const val = BigInt(rawAllowance)
  if (val === 0n) return '0'
  if (val === MAX_UINT256) return 'uint256.max (unlimited)'
  const whole = val / 10n ** 18n
  const frac = (val % 10n ** 18n).toString().padStart(18, '0').slice(0, 2)
  return `${whole.toLocaleString('en-US')}.${frac}`
}
