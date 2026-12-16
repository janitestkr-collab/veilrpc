import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { channel } from 'node:diagnostics_channel'
import { readFileSync } from 'node:fs'
import {
  batchFloor,
  defaultJitter,
  exampleOwner,
  flows,
  installLeakGuard,
  padJsonRpc,
  sampleJitter,
  tokens,
} from '../src/index.js'
import { blockRead, distribution, flowSizes, runScenario, scenarios } from './privacyScenarios.js'

export const exportDir = new URL('../../exports/', import.meta.url)
const routingHash = '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5'

export async function privacyProof() {
  const routing = readFileSync(new URL('routing_proof.json', exportDir))
  const sha256 = createHash('sha256').update(routing).digest('hex')
  assert.equal(sha256, routingHash)
  const calls = [
    blockRead,
    { ...blockRead, method: 'eth_getBalance', params: [exampleOwner, 'latest'] },
    {
      ...blockRead,
      method: 'eth_call',
      params: [{ to: tokens.WBNB, data: '0x18160ddd' }, 'latest'],
    },
    { ...blockRead, method: 'eth_estimateGas', params: [{ to: tokens.WBNB, data: '0x18160ddd' }] },
  ]
  const methods = calls.map((call) => {
    const body = padJsonRpc(call, batchFloor)
    assert.deepEqual(JSON.parse(body), call)
    return {
      method: call.method,
      compactBytes: Buffer.byteLength(JSON.stringify(call)),
      paddedBytes: Buffer.byteLength(body),
    }
  })
  const sizes = methods.map((m) => m.paddedBytes)
  const mean = sizes.reduce((sum, n) => sum + n, 0) / sizes.length
  const jitter = Array.from({ length: defaultJitter.maxMs - defaultJitter.minMs + 1 }, (_, i) =>
    sampleJitter({ ...defaultJitter, rng: (lo, hi) => lo + (i % (hi - lo)) }),
  )
  const original = globalThis.fetch
  let nativeFetchCalls = 0
  let socketEvents = 0
  const socket = channel('net.client.socket')
  const observe = () => {
    socketEvents++
  }
  socket.subscribe(observe)
  globalThis.fetch = async () => {
    nativeFetchCalls++
    throw Error('Direct fetch forbidden in offline proof')
  }
  const guard = installLeakGuard()
  try {
    const flowResults = []
    for (const name of Object.keys(flows) as (keyof typeof flows)[])
      flowResults.push({ name, ...(await flowSizes(name)) })
    const matrix = []
    for (const name of Object.keys(scenarios) as (keyof typeof scenarios)[])
      matrix.push({ name, ...(await runScenario(name)) })
    assert.equal(nativeFetchCalls + socketEvents + guard.receipts.length, 0)
    assert.ok(matrix.every((row) => row.clearnetAttempts === 0))
    assert.ok(
      flowResults.every(
        (row) => row.spreadBytes === 0 && row.paddedBuckets[batchFloor] === row.batches,
      ),
    )
    const flowBuckets: Record<string, number> = {}
    for (const flow of flowResults)
      for (const [size, count] of Object.entries(flow.paddedBuckets))
        flowBuckets[size] = (flowBuckets[size] ?? 0) + count
    return {
      version: 1,
      verification: 'offline fixtures only; no live Nym or RPC calls',
      priorLiveAudit: { file: 'routing_proof.json', sha256 },
      rpcBodies: {
        encoding: 'UTF-8',
        floorBytes: batchFloor,
        methods,
        methodSpreadBytes: Math.max(...sizes) - Math.min(...sizes),
        methodVarianceBytesSquared:
          sizes.reduce((sum, n) => sum + (n - mean) ** 2, 0) / sizes.length,
        methodBuckets: distribution(sizes),
        flowBuckets,
        flows: flowResults,
      },
      jitter: {
        source: 'injected deterministic sweep, no wall-clock or entropy measurement',
        ...defaultJitter,
        observedMinMs: Math.min(...jitter),
        observedMaxMs: Math.max(...jitter),
        distinctSamples: new Set(jitter).size,
      },
      failover: { fixtureTimeoutMs: 10, matrix },
      offlineObservation: {
        nativeFetchCalls,
        socketEvents,
        blockedRpcFetches: guard.receipts.length,
      },
    }
  } finally {
    guard.restore()
    globalThis.fetch = original
    socket.unsubscribe(observe)
  }
}
