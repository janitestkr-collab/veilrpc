import assert from 'node:assert/strict'
import test from 'node:test'
import { exampleOwner } from '../src/bnbFlows.js'
import { listenLocal } from '../src/loopback/server.js'
import { createVeilReader } from '../src/readProvider.js'
import { ALLOWED_READ_METHODS } from '../src/rpcRequest.js'
import { lookup } from '../scripts/lookup.js'

async function fixture(t: import('node:test').TestContext, fail = false) {
  const sent: string[] = []
  const reader = await createVeilReader({
    network: 'bsc',
    jitter: { minMs: 0, maxMs: 0 },
    route: {
      mode: 'offline-auto',
      adapter: async (_, init) => {
        const { method, id } = JSON.parse(String(init.body))
        sent.push(method)
        if (fail && sent.length > 1) throw Error('private upstream detail')
        return Response.json({ jsonrpc: '2.0', id, result: '0x38' })
      },
    },
  })
  const server = await listenLocal(reader.provider, 0)
  t.after(async () => {
    server.close()
    await reader.close()
  })
  const address = server.address()
  assert.ok(address && typeof address === 'object')
  assert.equal(address.address, '127.0.0.1')
  const post = (method: string, params: unknown[] = [], origin?: string) =>
    fetch('http://127.0.0.1:' + address.port, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(origin ? { origin } : {}) },
      body: JSON.stringify({ jsonrpc: '2.0', method, params, id: 'local' }),
    })
  return { sent, post }
}

test('loopback forwards only eight reads, validates input and restricts browser origins', async (t) => {
  const { sent, post } = await fixture(t)
  const args = [[], [], [exampleOwner], [{}], [{}], [exampleOwner], [exampleOwner, '0x0'], [{}]]
  assert.equal(ALLOWED_READ_METHODS.length, args.length)
  for (const [i, method] of ALLOWED_READ_METHODS.entries()) {
    assert.deepEqual(await (await post(method, args[i])).json(), {
      id: 'local',
      jsonrpc: '2.0',
      result: '0x38',
    })
  }
  for (const method of ['eth_sendRawTransaction', 'eth_sign', 'personal_sign', 'eth_getBalance']) {
    assert.ok((await (await post(method)).json()).error)
  }
  assert.equal((await post('eth_chainId', [], 'https://example.org')).status, 403)
  const origin = 'http://127.0.0.1:5174'
  assert.ok((await (await post('eth_call', [{}], origin)).json()).error)
  assert.equal(
    (await post('eth_chainId', [], origin)).headers.get('access-control-allow-origin'),
    origin,
  )
  assert.deepEqual(sent, ['eth_chainId', ...ALLOWED_READ_METHODS, 'eth_chainId'])
})

test('a failed Nym send returns one sanitized RPC error without retry', async (t) => {
  const { sent, post } = await fixture(t, true)
  const reply = await (await post('eth_blockNumber')).json()
  assert.deepEqual(reply.error, { code: -32000, message: 'Nym read failed. No direct retry.' })
  assert.deepEqual(sent, ['eth_chainId', 'eth_blockNumber'])
})

test('lookup records actual padded sends, twelve reads and local review without extra reads', async () => {
  const methods: string[] = []
  let bytes = 0
  const receipt = await lookup(exampleOwner, {
    mode: 'offline-auto',
    adapter: async (_, init) => {
      bytes += Buffer.byteLength(String(init.body))
      const input = JSON.parse(String(init.body))
      const answer = ({ method, id }: { method: string; id: number }) => {
        methods.push(method)
        const result = method === 'eth_call' ? '0x' + 'f'.repeat(64) : '0x38'
        return { jsonrpc: '2.0', id, result }
      }
      return Response.json(Array.isArray(input) ? input.map(answer) : answer(input))
    },
  })
  assert.equal(receipt.failure, null)
  assert.equal(receipt.chain, 56)
  assert.equal(receipt.snapshot?.assets.length, 4)
  assert.equal(receipt.snapshot?.blockNumber, 54n)
  assert.equal(receipt.attempts, 3)
  assert.equal(receipt.bytes, bytes)
  assert.equal(methods.length, 12)
  assert.equal(receipt.extraReads, 0)
})
