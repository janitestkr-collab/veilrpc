import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { maxUint256 } from 'viem'
import {
  exampleOwner,
  LOCAL_REVIEW_SYMBOLS,
  LOCAL_REVIEW_THRESHOLDS,
  review,
  router,
  SYNTHETIC_UNLIMITED_SNAPSHOT,
  tokens,
  type WalletReviewSnapshot,
} from '../src/index.js'
import { buildLocalReviewProof } from '../scripts/reviewProof.js'

test('B1 review() enforces exact 5-branch priority and thresholdBps equality boundaries (0, 5000, 10000)', () => {
  const snap: WalletReviewSnapshot = {
    owner: exampleOwner,
    spender: router,
    blockNumber: 139639432n,
    nativeWei: 1000n,
    assets: [
      { symbol: 'WBNB', address: tokens.WBNB, balance: 1000n, allowance: 0n },
      { symbol: 'USDT', address: tokens.USDT, balance: 1000n, allowance: maxUint256 },
      { symbol: 'USDC', address: tokens.USDC, balance: 0n, allowance: 1n },
      { symbol: 'CAKE', address: tokens.CAKE, balance: 1000n, allowance: 500n },
    ],
  }

  // Branch 1: allowance === 0n (even at threshold 0 bps)
  const wbnb0 = review(snap, 'WBNB', 0)
  assert.equal(wbnb0.status, 'none')
  assert.equal(wbnb0.flagged, false)

  // Branch 2: allowance === maxUint256 (even at threshold 10000 bps)
  const usdtMax = review(snap, 'USDT', 10000)
  assert.equal(usdtMax.status, 'unlimited')
  assert.equal(usdtMax.flagged, true)

  // Branch 3: balance === 0n && allowance > 0n (even at threshold 10000 bps)
  const usdcZero = review(snap, 'USDC', 10000)
  assert.equal(usdcZero.status, 'zero-balance-exposure')
  assert.equal(usdcZero.flagged, true)

  // Branch 4 vs 5 equality boundary: balance = 1000, allowance = 500
  // At 5000 bps: 500 * 10000 === 1000 * 5000 -> NOT strictly greater -> within-threshold
  const cakeEq50 = review(snap, 'CAKE', 5000)
  assert.equal(cakeEq50.status, 'within-threshold')
  assert.equal(cakeEq50.flagged, false)

  // At 4999 bps: 500 * 10000 > 1000 * 4999 -> above-threshold
  const cakeAbove = review(snap, 'CAKE', 4999)
  assert.equal(cakeAbove.status, 'above-threshold')
  assert.equal(cakeAbove.flagged, true)

  // At 0 bps with positive allowance & positive balance: 500 * 10000 > 0 -> above-threshold
  const cakeAt0 = review(snap, 'CAKE', 0)
  assert.equal(cakeAt0.status, 'above-threshold')
  assert.equal(cakeAt0.flagged, true)

  // Equality at 10000 bps: allowance === balance -> within-threshold; allowance === balance + 1 -> above-threshold
  const eq100Snap: WalletReviewSnapshot = {
    ...snap,
    assets: [
      { symbol: 'WBNB', address: tokens.WBNB, balance: 1000n, allowance: 1000n },
      { symbol: 'USDT', address: tokens.USDT, balance: 1000n, allowance: 1001n },
    ],
  }
  assert.equal(review(eq100Snap, 'WBNB', 10000).status, 'within-threshold')
  assert.equal(review(eq100Snap, 'USDT', 10000).status, 'above-threshold')
})

test('B1 review() rejects invalid thresholdBps and unknown symbols', () => {
  for (const bad of [-1, 10001, 50.5, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => review(SYNTHETIC_UNLIMITED_SNAPSHOT, 'WBNB', bad), RangeError)
  }
  assert.throws(() => review(SYNTHETIC_UNLIMITED_SNAPSHOT, 'DOGE', 5000), /Unknown asset symbol/)
})

test('B1 12-combination offline falsification experiment verifies 0 extra emissions and catches positive control', async () => {
  assert.equal(LOCAL_REVIEW_SYMBOLS.length, 4)
  assert.deepEqual(LOCAL_REVIEW_THRESHOLDS, [0, 5000, 10000])

  const proof = await buildLocalReviewProof()
  assert.equal(proof.schema, 'VeilRPC/LocalReview/1')
  assert.equal(proof.initialFetch.reads, 11)
  assert.equal(proof.initialFetch.batches, 2)
  assert.equal(proof.initialFetch.identicalInitialBodiesAcrossRuns, true)
  assert.equal(proof.combinationsEvaluated, 12)
  assert.equal(proof.postSelectionExtraRpcCalls, 0)
  assert.equal(proof.postSelectionExtraAdapterSends, 0)
  assert.equal(proof.postSelectionExtraNativeFetches, 0)
  assert.equal(proof.postSelectionExtraSocketEvents, 0)
  assert.equal(proof.positiveControl.injectedReadsPerSelection, 1)
  assert.equal(proof.positiveControl.observedExtraReads, 12)
  assert.equal(proof.positiveControl.zeroEmissionCheckFailedAsExpected, true)

  const savedPath = new URL('../../exports/local_review.json', import.meta.url)
  const saved = JSON.parse(readFileSync(savedPath, 'utf8'))
  assert.deepEqual(proof, saved)
})
