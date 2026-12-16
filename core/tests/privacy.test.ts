import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import {
  batchFloor,
  connect,
  endpoints,
  FailClosedExhaustedError,
  installLeakGuard,
  IprFailoverRouter,
  padJsonRpc,
  sampleJitter,
  type Trace,
} from '../src/index.js'
import { isolatedAttempt, pinnedRequest, type IprJob } from '../src/iprTunnel.js'
import { exportDir, privacyProof } from '../scripts/privacyProof.js'
import {
  blockRead,
  gateways,
  noWait,
  OfflineRouter,
  runScenario,
} from '../scripts/privacyScenarios.js'

test('four different reads produce the same 512-byte body, with whitespace only', () => {
  for (const [method, params] of [
    ['eth_blockNumber', []],
    ['eth_getBalance', ['0x1234', 'latest']],
    ['eth_call', [{ data: '0x12345678' }, 'latest']],
    ['eth_estimateGas', [{ to: '0x1234' }]],
  ]) {
    const call = { ...blockRead, method, params }
    const body = padJsonRpc(call)
    assert.equal(Buffer.byteLength(body), 512)
    assert.match(body.slice(JSON.stringify(call).length), /^ +$/)
    assert.deepEqual(JSON.parse(body), call)
  }
})

test('UTF-8, escapes, string IDs and batch ordering survive padding', () => {
  const calls = [blockRead, { ...blockRead, id: '라벨☃', params: ['🍊'.repeat(120), 'é', '\n"\\'] }]
  const body = padJsonRpc(calls)
  assert.equal(Buffer.byteLength(body), 1024)
  assert.notEqual(body.length, 1024)
  assert.deepEqual(JSON.parse(body), calls)
})

test('exact boundaries stay put, oversized reads round up without truncation', () => {
  for (const [n, bucket] of [
    [511, 512],
    [512, 512],
    [513, 1024],
    [1024, 1024],
    [1025, 2048],
    [2049, 4096],
    [65537, 131072],
  ]) {
    const call = { ...blockRead, params: [''] }
    call.params[0] = 'x'.repeat(n - Buffer.byteLength(JSON.stringify(call)))
    const body = padJsonRpc(call)
    assert.equal(Buffer.byteLength(body), bucket)
    assert.deepEqual(JSON.parse(body), call)
  }
  for (const floor of [0, 1000, Infinity])
    assert.throws(() => padJsonRpc(blockRead, floor), RangeError)
})

test('jitter maps inclusive edges and produces distinct deterministic delays', () => {
  const samples = [0, 1, 2, 3, 4].map((offset) =>
    sampleJitter({
      minMs: 7,
      maxMs: 11,
      rng(min, end) {
        assert.deepEqual([min, end], [7, 12])
        return min + offset
      },
    }),
  )
  assert.deepEqual(samples, [7, 8, 9, 10, 11])
  assert.equal(sampleJitter({ minMs: 20, maxMs: 20 }), 20)
})

test('real crypto.randomInt stays in bounds without any probabilistic pass criteria', () => {
  for (let i = 0; i < 128; i++) {
    const n = sampleJitter({ minMs: 2, maxMs: 9 })
    assert.ok(Number.isInteger(n) && n >= 2 && n <= 9)
  }
})

test('invalid intervals and defective RNGs cannot wrap a Node timer', () => {
  for (const [minMs, maxMs] of [
    [-1, 1],
    [9, 8],
    [1.1, 3],
    [0, NaN],
    [0, 2 ** 31],
  ])
    assert.throws(() => sampleJitter({ minMs, maxMs }), RangeError)
  for (const value of [0, 5, 1.5, NaN])
    assert.throws(() => sampleJitter({ minMs: 1, maxMs: 4, rng: () => value }), RangeError)
})

for (const [name, outcomes, rotated, skipped] of [
  ['healthy', ['response'], [], []],
  ['timeout', ['timeout', 'response'], ['B'], []],
  ['http502', ['5xx', 'response'], ['B'], []],
  ['transport', ['transport', 'response'], ['B'], []],
  ['stale', ['response'], ['B'], ['A']],
  ['notReady', ['unhealthy', 'response'], ['B'], []],
  ['mixed', ['5xx', 'response'], ['C'], ['B']],
  ['allDown', ['timeout', '5xx', 'transport'], ['B', 'C'], []],
  ['allStale', [], [], ['A', 'B']],
  ['http400', ['response'], [], []],
] as const) {
  test('IPR route ' + name + ' never calls native fetch', async (t) => {
    const native = t.mock.method(globalThis, 'fetch', async () => {
      throw Error('No direct RPC')
    })
    const row = await runScenario(name)
    assert.equal(
      row.result,
      name.startsWith('all')
        ? 'FailClosedExhaustedError'
        : name === 'http400'
          ? 'HTTP 400'
          : 'HTTP 200',
    )
    assert.deepEqual(
      row.attempts.map((a) => a.outcome),
      outcomes,
    )
    assert.deepEqual(row.rotatedGateways, rotated)
    assert.deepEqual(
      row.skipped.map((s) => s.gateway),
      skipped,
    )
    assert.equal(row.clearnetAttempts, 0)
    assert.equal(native.mock.callCount(), 0)
  })
}

test('empty route exhausts explicitly and invalid IPR configuration never becomes a URL', async () => {
  const router = new IprFailoverRouter({ gateways: [], timeoutMs: 1 })
  await assert.rejects(router.route('bsc', blockRead, noWait), (e: unknown) => {
    assert.ok(e instanceof FailClosedExhaustedError)
    assert.deepEqual(e.telemetry.attempts, [])
    assert.equal(e.telemetry.clearnetAttempts, 0)
    return true
  })
  for (const timeoutMs of [0, -1, 0.5, Infinity, 2 ** 31])
    assert.throws(() => new IprFailoverRouter({ gateways, timeoutMs }), RangeError)
  for (const gateway of [endpoints.bsc, 'https://gateway.invalid', '/rpc', ''])
    assert.throws(() => new IprFailoverRouter({ gateways: [gateway], timeoutMs: 10 }), TypeError)
})

test('retries keep identical bytes, sample jitter per attempt and preserve viem trace', async () => {
  const trace: Trace[] = []
  const bodies: string[] = []
  let samples = 0
  const router = new OfflineRouter(
    { gateways: [gateways[0], ...gateways], timeoutMs: 100 },
    async (job) => {
      bodies.push(job.body)
      if (job.gateway === gateways[0]) return { status: 503, body: '' }
      return { status: 200, body: JSON.stringify({ id: 1, jsonrpc: '2.0', result: '0x66' }) }
    },
  )
  const { bsc } = await connect(trace, {
    router,
    jitter: {
      ...noWait,
      rng: () => {
        samples++
        return 0
      },
    },
  })
  assert.equal(await bsc.getBlockNumber({ cacheTime: 0 }), 102n)
  assert.equal(samples, 2)
  assert.equal(bodies.length, 2)
  assert.equal(bodies[0], bodies[1])
  assert.equal(Buffer.byteLength(bodies[0]), batchFloor)
  assert.deepEqual(
    trace[0].failover?.attempts.map((a) => a.status),
    [503, 200],
  )
  assert.deepEqual(trace[0].failover?.rotatedGateways, [gateways[1]])
})

test('read-only enforcement also covers batch serialization before any IPR attempt', async () => {
  let attempts = 0
  const router = new OfflineRouter({ gateways, timeoutMs: 100 }, async () => {
    attempts++
    return null
  })
  const write = { ...blockRead, method: 'eth_sendRawTransaction' }
  const disguised = { ...blockRead, toJSON: () => write }
  for (const payload of [write, [blockRead, write], disguised, []])
    await assert.rejects(router.route('bsc', payload, noWait), /Read-only/)
  assert.equal(attempts, 0)
})

test('viem propagates typed exhaustion, including per-attempt trace, with no implicit retries', async (t) => {
  const native = t.mock.method(globalThis, 'fetch', async () => new Response())
  const trace: Trace[] = []
  const router = new OfflineRouter({ gateways, timeoutMs: 100 }, async () => {
    throw Error('offline')
  })
  const { opbnb } = await connect(trace, { router, jitter: noWait })
  await assert.rejects(opbnb.request({ method: 'eth_blockNumber' }), (error: unknown) => {
    assert.ok(error instanceof FailClosedExhaustedError)
    assert.equal(error.telemetry, trace[0].failover)
    assert.deepEqual(
      error.telemetry.attempts.map((a) => a.gateway),
      gateways,
    )
    assert.equal(error.telemetry.clearnetAttempts, 0)
    return true
  })
  assert.equal(trace.length, 1)
  assert.equal(native.mock.callCount(), 0)
})

test('real isolated worker rejects an unknown network before any tunnel setup', async () => {
  const badJob = {
    gateway: gateways[0],
    network: 'unknown',
    body: '',
    timeoutMs: 100,
  } as unknown as IprJob
  await assert.rejects(isolatedAttempt(badJob, new AbortController().signal), /Unknown chain/)
})

test('pinned SDK call is inside LeakGuard even when the adapter invokes direct fetch', async (t) => {
  const native = t.mock.method(globalThis, 'fetch', async () => new Response())
  const job: IprJob = {
    network: 'opbnb',
    gateway: gateways[0],
    timeoutMs: 100,
    body: padJsonRpc(blockRead),
  }
  await assert.rejects(
    pinnedRequest(job, {
      async setupMixTunnel() {},
      async getTunnelState() {
        return { state: 'ready' }
      },
      async mixFetch(url, init) {
        return fetch(new Request(String(url), init))
      },
    }),
    /bypass-blocked/,
  )
  assert.equal(native.mock.callCount(), 0)
  assert.equal(globalThis.fetch, native)
})

test('LeakGuard continues blocking relative, mixed-case, 443 and Request paths', async (t) => {
  const native = t.mock.method(globalThis, 'fetch', async () => new Response())
  const guard = installLeakGuard()
  try {
    assert.throws(() => fetch('../rpc'), { code: 'ERR_INVALID_URL' })
    for (const input of [
      'https://BSC-rpC.publicnode.com',
      endpoints.bsc + ':443',
      new Request(endpoints.opbnb),
    ])
      await assert.rejects(fetch(input), /bypass-blocked/)
    assert.equal(guard.receipts.length, 3)
    assert.equal(native.mock.callCount(), 0)
  } finally {
    guard.restore()
  }
})

test('offline proof replays all BNB flows and matches the preserved live evidence', async () => {
  const proof = await privacyProof()
  assert.equal(proof.rpcBodies.methodSpreadBytes, 0)
  assert.equal(proof.rpcBodies.methodVarianceBytesSquared, 0)
  assert.equal(proof.jitter.distinctSamples, 101)
  assert.deepEqual(
    proof.rpcBodies.flows.map((f) => f.reads),
    [11, 6, 12],
  )
  for (const flow of proof.rpcBodies.flows) {
    assert.equal(flow.spreadBytes, 0)
    assert.deepEqual(flow.paddedBuckets, { [batchFloor]: flow.batches })
  }
  assert.deepEqual(
    proof,
    JSON.parse(readFileSync(new URL('privacy_hardening_proof.json', exportDir), 'utf8')),
  )
  const report = readFileSync(new URL('ROUTING_REPORT.md', exportDir))
  assert.equal(
    createHash('sha256').update(report).digest('hex'),
    '4e92c2670c8d95e320a9df569da69d795b93a429dfc1248dd2b1d20c281b5a7a',
  )
})
