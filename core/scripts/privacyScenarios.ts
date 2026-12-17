import assert from 'node:assert/strict'
import { decodeFunctionData, encodeFunctionResult, erc20Abi, numberToHex } from 'viem'
import {
  connect,
  endpoints,
  exampleOwner,
  FailClosedExhaustedError,
  flows,
  IprFailoverRouter,
  pancake,
  tokens,
  type FailoverTelemetry,
  type IprOptions,
  type Network,
  type RpcRead,
  type Trace,
} from '../src/index.js'
import { pinnedRequest, type IprAttempt } from '../src/iprTunnel.js'

// Keep test doubles out of the public production router configuration.
export class OfflineRouter extends IprFailoverRouter {
  constructor(
    options: IprOptions,
    protected override readonly send: IprAttempt,
  ) {
    super(options)
  }
}

// Syntactic fixtures only. These recipients are never handed to a live SDK.
export const gateways = ['A', 'B', 'C'].map(
  (c) => [c.repeat(43), 'D'.repeat(43)].join('.') + '@' + 'E'.repeat(43),
)
export const noWait = { minMs: 0, maxMs: 0, rng: () => 0 }
export const blockRead: RpcRead = { jsonrpc: '2.0', id: 1, method: 'eth_blockNumber', params: [] }
export const scenarios = {
  healthy: ['ok'],
  timeout: ['timeout', 'ok'],
  http502: ['502', 'ok'],
  transport: ['transport', 'ok'],
  stale: ['stale', 'ok'],
  notReady: ['unhealthy', 'ok'],
  mixed: ['502', 'stale', 'ok'],
  allDown: ['timeout', '502', 'transport'],
  allStale: ['stale', 'stale'],
  http400: ['400', 'ok'],
} as const

export async function runScenario(name: keyof typeof scenarios) {
  const plan = scenarios[name]
  const sent: string[] = []
  const aborted: string[] = []
  const router = new OfflineRouter(
    {
      timeoutMs: 10,
      gateways: gateways.slice(0, plan.length),
      health: new Map(
        plan.flatMap((step, i) => (step === 'stale' ? [[gateways[i], 'stale'] as const] : [])),
      ),
    },
    async (job, signal) => {
      sent.push(job.gateway)
      const step = plan[gateways.indexOf(job.gateway)]
      if (step === 'timeout') {
        // Settle cleanly on abort to mirror isolated worker termination before rotation.
        return new Promise<never>((_, reject) => {
          signal.addEventListener(
            'abort',
            () => {
              aborted.push(job.gateway)
              reject(signal.reason)
            },
            { once: true },
          )
        })
      }
      return pinnedRequest(job, {
        async setupMixTunnel(opts) {
          assert.equal(opts?.preferredIpr, job.gateway)
          assert.equal(opts?.iprMaxAttempts, 1)
          assert.equal(opts?.iprAttemptTimeoutMs, 10)
          if (step === 'transport') throw Error('offline transport failure')
        },
        async getTunnelState() {
          return step === 'unhealthy' ? { state: 'connecting' } : { state: 'ready' }
        },
        async mixFetch(url, init) {
          assert.equal(url, endpoints.bsc)
          assert.equal(init?.redirect, 'error')
          assert.equal(init?.method, 'POST')
          assert.deepEqual(JSON.parse(String(init?.body)), blockRead)
          const status = step === 'ok' ? 200 : Number(step)
          return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result: '0x66' }), { status })
        },
      })
    },
  )
  let result: string
  let trace: FailoverTelemetry
  try {
    const { reply, telemetry } = await router.route('bsc', blockRead, noWait)
    trace = telemetry
    result = 'HTTP ' + reply.status
  } catch (err) {
    if (!(err instanceof FailClosedExhaustedError)) throw err
    trace = err.telemetry
    result = err.name
  }
  assert.deepEqual(
    trace.attempts.map((a) => a.gateway),
    sent,
  )
  assert.deepEqual(
    aborted,
    trace.attempts.filter((a) => a.outcome === 'timeout').map((a) => a.gateway),
  )
  assert.ok(trace.elapsedMs >= 0 && trace.attempts.every((a) => a.elapsedMs >= 0))
  const label = (id: string) => String.fromCharCode(65 + gateways.indexOf(id))
  return {
    result,
    attempts: trace.attempts.map((a) => ({
      gateway: label(a.gateway),
      outcome: a.outcome,
      status: a.status,
    })),
    rotatedGateways: trace.rotatedGateways.map(label),
    skipped: trace.skipped.map((s) => ({ gateway: label(s.gateway), reason: s.reason })),
    clearnetAttempts: trace.clearnetAttempts,
  }
}

// ABI-correct local results let the real flows produce the next batch themselves.
function respond(network: Network, { method, params }: RpcRead) {
  switch (method) {
    case 'eth_chainId':
      return numberToHex(network === 'bsc' ? 56 : 204)
    case 'eth_blockNumber':
      return '0x66'
    case 'eth_getBalance':
      return '0x2a'
    case 'eth_getCode':
      return '0x6040'
    case 'eth_getStorageAt':
      return numberToHex(0n, { size: 32 })
    case 'eth_getLogs':
      return []
    case 'eth_estimateGas':
      return '0x8000'
    case 'eth_call': {
      const [{ to, data }] = params as [{ to: string; data: `0x${string}` }]
      if (Object.values<string>(tokens).includes(to))
        return encodeFunctionResult({ abi: erc20Abi, functionName: 'balanceOf', result: 8n })
      const { functionName } = decodeFunctionData({ abi: pancake, data })
      const reserve = 10n ** 21n
      if (functionName === 'getPair')
        return encodeFunctionResult({ abi: pancake, functionName, result: exampleOwner })
      if (functionName === 'getReserves')
        return encodeFunctionResult({ abi: pancake, functionName, result: [reserve, reserve, 42] })
      const amount = 10n ** 16n
      const adjusted = amount * 9975n
      const output = (adjusted * reserve) / (reserve * 10000n + adjusted)
      return encodeFunctionResult({ abi: pancake, functionName, result: [amount, output] })
    }
    default:
      throw Error('Unexpected read')
  }
}

export function distribution(sizes: number[]) {
  const counts: Record<string, number> = {}
  for (const size of sizes) counts[size] = (counts[size] ?? 0) + 1
  return counts
}

export async function flowSizes(name: keyof typeof flows) {
  const bytes: number[] = []
  const raw: number[] = []
  const methods = new Set<string>()
  let reads = 0
  const router = new OfflineRouter({ gateways, timeoutMs: 5000 }, async ({ network, body }) => {
    const decoded = JSON.parse(body)
    const batch: RpcRead[] = Array.isArray(decoded) ? decoded : [decoded]
    const compact = JSON.stringify(decoded)
    assert.equal(body.trimEnd(), compact)
    bytes.push(Buffer.byteLength(body))
    raw.push(Buffer.byteLength(compact))
    reads += batch.length
    const replies = batch.map((call) => {
      methods.add(call.method)
      return { id: call.id, jsonrpc: '2.0', result: respond(network, call) }
    })
    return {
      status: 200,
      body: JSON.stringify(Array.isArray(decoded) ? replies.reverse() : replies[0]),
    }
  })
  const trace: Trace[] = []
  await flows[name](await connect(trace, { router, jitter: noWait }))
  assert.ok(trace.length > 0 && trace.length === bytes.length)
  assert.ok(trace.every((t) => t.ok && t.failover?.attempts.length === 1))
  return {
    reads,
    methods: [...methods].sort(),
    batches: bytes.length,
    compactRangeBytes: [Math.min(...raw), Math.max(...raw)],
    paddedBuckets: distribution(bytes),
    spreadBytes: Math.max(...bytes) - Math.min(...bytes),
  }
}
