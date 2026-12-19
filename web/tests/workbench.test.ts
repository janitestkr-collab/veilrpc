import test from 'node:test'
import assert from 'node:assert/strict'
import { direct, examples, exportPolicy, inspect, risk } from '../src/engine/leakLab.ts'
import { clients, loopback, probe, setup } from '../src/engine/quickConnect.ts'

test('audit finds nested fields, counts unique addresses and keeps payload risk after mitigation', () => {
  const address = '0x' + 'ab'.repeat(20)
  const sample = inspect(JSON.stringify([
    { jsonrpc: '2.0', method: 'eth_call', params: [{ from: address }] },
    { jsonrpc: '2.0', method: 'eth_call', params: { to: address.toUpperCase() } },
  ]))
  assert.equal(sample.error, undefined)
  assert.equal(sample.addresses, 1)
  assert.match(sample.fields[0], /params\[0\].from/)
  const before = risk(sample, direct)
  const after = risk(sample, { sphinx: true, split: true, jitter: true, failClosed: true, scrub: true })
  assert.equal(before.score, after.baseline)
  assert.ok(after.score < before.score && after.score >= before.payload)
})

test('presets distinguish broadcasts from reads and invalid requests produce no stale score', () => {
  assert.deepEqual(examples.map(e => inspect(e.text).broadcasts), [0, 1, 1, 0])
  for (const bad of ['{', '[]', '[null]', '{"jsonrpc":"2.0","method":"foo","params":1}']) {
    assert.ok(inspect(bad).error)
  }
})

test('export includes only selected simulation settings, never request material', () => {
  const defenses = { ...direct, jitter: true }
  const policy = JSON.parse(exportPolicy({ ...defenses, request: examples[0].text } as typeof direct))
  assert.deepEqual(policy, { format: 'veilrpc.policy/v1', mode: 'simulation-only', defenses })
})

test('every setup uses only the selected loopback port and network', () => {
  for (const port of ['0', '65536', '1@host', '8545/path', '1e3', ' 99']) assert.equal(loopback(port), null)
  for (const client of clients) for (const id of [56, 97] as const) {
    const snippet = setup(client, '19000', id)
    assert.ok(snippet.includes('http://127.0.0.1:19000') && snippet.includes(String(id)))
    assert.ok(!snippet.includes('https://'))
  }
})

test('offline and wrong-chain probes stop without retries or redirects', async () => {
  const signal = new AbortController().signal
  let calls = 0
  await assert.rejects(probe('8545', 56, signal, async (url, options) => {
    calls++
    assert.equal(url, 'http://127.0.0.1:8545')
    assert.equal(options?.redirect, 'error')
    assert.equal(options?.credentials, 'omit')
    throw new TypeError('offline')
  }), /offline/)
  await assert.rejects(probe('8545', 56, signal, async () => {
    calls++
    return Response.json({ jsonrpc: '2.0', id: 1, result: '0x61' })
  }), /Wrong chain/)
  assert.equal(calls, 2)
})

test('probe validates both read replies and preserves block precision', async () => {
  const signal = new AbortController().signal
  const methods: string[] = []
  const response = await probe('8545', 97, signal, async (_, options) => {
    const { method, id } = JSON.parse(String(options?.body))
    methods.push(method)
    return Response.json({ jsonrpc: '2.0', id, result: id === 1 ? '0x61' : '0x20000000000001' })
  })
  assert.deepEqual(methods, ['eth_chainId', 'eth_blockNumber'])
  assert.equal(response.block, 9007199254740993n)
  await assert.rejects(probe('8545', 97, signal, async () =>
    Response.json({ jsonrpc: '2.0', id: 1, result: '0x61', error: {} })), /Invalid/)
})
