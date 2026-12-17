import { maxUint256 } from 'viem'
import { exampleOwner, router, tokens } from './bnbFlows.js'

export const LOCAL_REVIEW_SYMBOLS = ['WBNB', 'USDT', 'USDC', 'CAKE'] as const
export type LocalReviewSymbol = (typeof LOCAL_REVIEW_SYMBOLS)[number]

export const LOCAL_REVIEW_THRESHOLDS = [0, 5000, 10000] as const

export type LocalReviewStatus =
  | 'none'
  | 'unlimited'
  | 'zero-balance-exposure'
  | 'above-threshold'
  | 'within-threshold'

export type WalletSnapshotAsset = {
  symbol: string
  address: string
  balance: bigint | string
  allowance: bigint | string
  risk?: string
}

export type WalletReviewSnapshot = {
  owner: string
  spender: string
  blockNumber: bigint | string
  nativeWei: bigint | string
  timestamp?: string
  source?: string
  assets: readonly WalletSnapshotAsset[]
}

export type LocalAssetReview = {
  symbol: string
  address: string
  spender: string
  blockNumber: string
  balance: string
  allowance: string
  thresholdBps: number
  status: LocalReviewStatus
  flagged: boolean
  reason: string
}

export const LOCAL_REVIEW_TRADEOFF_NOTE =
  'Fetching all four assets (WBNB, USDT, USDC, CAKE) in one initial snapshot reveals the 4-token bundle to the RPC provider (more upfront scope than a single-token query) so that switching assets and thresholds afterward emits 0 additional network requests.'

/**
 * Pure offline asset allowance review.
 * Accepts no network handles or RPC clients.
 * Branch order:
 *   1. allowance === 0n -> 'none'
 *   2. allowance === maxUint256 -> 'unlimited'
 *   3. balance === 0n && allowance > 0n -> 'zero-balance-exposure'
 *   4. allowance * 10000n > balance * BigInt(thresholdBps) -> 'above-threshold'
 *   5. otherwise -> 'within-threshold'
 */
export function review(
  snapshot: WalletReviewSnapshot,
  symbol: string,
  thresholdBps: number,
): LocalAssetReview {
  if (!Number.isInteger(thresholdBps) || thresholdBps < 0 || thresholdBps > 10000) {
    throw new RangeError('thresholdBps must be an integer between 0 and 10000')
  }
  const asset = snapshot.assets.find((a) => a.symbol === symbol)
  if (!asset) {
    throw new Error(`Unknown asset symbol in snapshot: ${symbol}`)
  }

  const balance = typeof asset.balance === 'bigint' ? asset.balance : BigInt(asset.balance)
  const allowance = typeof asset.allowance === 'bigint' ? asset.allowance : BigInt(asset.allowance)
  if (balance < 0n || allowance < 0n) {
    throw new RangeError('Snapshot balance and allowance must be non-negative integers')
  }

  let status: LocalReviewStatus
  let reason: string

  if (allowance === 0n) {
    status = 'none'
    reason = 'Allowance is 0; PancakeSwap V2 router cannot spend this token.'
  } else if (allowance === maxUint256) {
    status = 'unlimited'
    reason = 'Allowance equals uint256.max (unlimited spender exposure).'
  } else if (balance === 0n && allowance > 0n) {
    status = 'zero-balance-exposure'
    reason = 'Positive allowance remains active on a zero-balance token.'
  } else if (allowance * 10000n > balance * BigInt(thresholdBps)) {
    status = 'above-threshold'
    reason = `Allowance exceeds ${(thresholdBps / 100).toFixed(2)}% (${thresholdBps} bps) of current token balance.`
  } else {
    status = 'within-threshold'
    reason = `Active allowance is at or below ${(thresholdBps / 100).toFixed(2)}% (${thresholdBps} bps) of current balance.`
  }

  return {
    symbol: asset.symbol,
    address: asset.address,
    spender: snapshot.spender,
    blockNumber: String(snapshot.blockNumber),
    balance: balance.toString(),
    allowance: allowance.toString(),
    thresholdBps,
    status,
    flagged: status !== 'none' && status !== 'within-threshold',
    reason,
  }
}

/**
 * Explicit synthetic offline fixture illustrating unlimited, zero-balance, partial,
 * and zero-allowance cases without claiming live on-chain revoke transactions.
 */
export const SYNTHETIC_UNLIMITED_SNAPSHOT: WalletReviewSnapshot = Object.freeze({
  owner: exampleOwner,
  spender: router,
  blockNumber: '139639432',
  nativeWei: '3099209610589695998',
  timestamp: 'synthetic-offline-fixture',
  source: 'synthetic-unlimited-example',
  assets: [
    {
      symbol: 'WBNB',
      address: tokens.WBNB,
      balance: '3000000000000000000',
      allowance: '0',
      risk: 'none',
    },
    {
      symbol: 'USDT',
      address: tokens.USDT,
      balance: '0',
      allowance: '250000000000000000000',
      risk: 'above current balance',
    },
    {
      symbol: 'USDC',
      address: tokens.USDC,
      balance: '1000000000000000000000',
      allowance: '500000000000000000000',
      risk: 'active',
    },
    {
      symbol: 'CAKE',
      address: tokens.CAKE,
      balance: '3000000000000000000',
      allowance: maxUint256.toString(),
      risk: 'unlimited',
    },
  ],
})
