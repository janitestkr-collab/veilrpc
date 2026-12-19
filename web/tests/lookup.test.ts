import test from 'node:test'
import assert from 'node:assert/strict'
import { startCommand, setup } from '../src/engine/quickConnect.ts'
import { parseLookup } from '../src/engine/lookup.ts'
import { SYNTHETIC_UNLIMITED_EXAMPLE, reviewSnapshotAsset } from '../src/engine/review.ts'

test('only chains 56 and 204 launch a reader and match viem and cast snippets', () => {
  for (const chain of [56, 204] as const) {
    assert.equal(startCommand('8855', chain), 'npm run serve-rpc -- ' + chain + ' 8855')
    const viem = setup('viem','8855',chain)
    assert.ok(viem.includes('chain: ' + (chain === 56 ? 'bsc' : 'opBNB')))
    assert.ok(viem.includes('!== ' + chain) && viem.includes('retryCount: 0'))
    assert.ok(setup('Foundry cast','8855',chain).includes('cast chain-id --rpc-url http://127.0.0.1:8855'))
  }
  assert.equal(startCommand('8545', 97), '')
  assert.equal(startCommand('8545/other', 56), '')
})

test('lookup preserves exact approvals, checks spender and scope, and separates failures and proofs', () => {
  const snapshot = SYNTHETIC_UNLIMITED_EXAMPLE
  const receipt = {schema:'VeilRPC/Lookup/1', route:'auto', timestamp:new Date().toISOString(), chain:56,
    attempts:3, bytes:12288, latencyMs:1250, blocked:0, sockets:2, failure:null, extraReads:0, snapshot}
  const parse = (change = {}) => parseLookup(JSON.stringify({...receipt,...change}))
  const wallet = parse().snapshot!
  assert.equal(reviewSnapshotAsset(wallet,'CAKE',5000).status,'unlimited')
  assert.equal(reviewSnapshotAsset(wallet,'USDC',5000).flagged,false)
  assert.equal(reviewSnapshotAsset(wallet,'USDC',0).flagged,true)
  assert.equal(parse({failure:'send',snapshot:null,extraReads:null}).failure,'send')
  for (const change of [{schema:'VeilRPC/LocalReview/1'}, {chain:204}, {bytes:-1}, {failure:'send'},
    {snapshot:{...snapshot, spender:snapshot.owner}}, {snapshot:{...snapshot, assets:[]}},
    {snapshot:{...snapshot, assets:snapshot.assets.map(a => ({...a, allowance:'1e10'}))}}])
    assert.throws(() => parse(change))
})
