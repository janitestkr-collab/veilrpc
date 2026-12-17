import assert from 'node:assert/strict'
import test from 'node:test'
import { numberToHex } from 'viem'
import {
  activeVeilReaderSessions,
  ALLOWED_READ_METHODS,
  createVeilReader,
  endpoints,
  exampleOwner,
  FailClosedExhaustedError,
  slot,
  tokens,
  VeilReaderClosedError,
  type RpcRead,
} from '../src/index.js'
import { runOfflineConsumerDemo } from '../scripts/consumer.js'
import { gateways, noWait, OfflineRouter, scenarios } from '../scripts/privacyScenarios.js'

function mockAdapterForChain(chainId: 56 | 204, override?: (batch: RpcRead[]) => Response | Promise<Response>) {
  return async (url: string, init: RequestInit): Promise<Response> => {
    assert.equal(url, chainId === 56 ? endpoints.bsc : endpoints.opbnb)
    assert.equal(init.redirect, 'error')
    assert.equal(init.method, 'POST')
    const decoded = JSON.parse(String(init.body))
    const batch: RpcRead[] = Array.isArray(decoded) ? decoded : [decoded]
    if (override) return override(batch)
    const replies = batch.map((call) => {
      let result: unknown
      switch (call.method) {
        case 'eth_chainId':
          result = numberToHex(chainId)
          break
        case 'eth_blockNumber':
          result = '0x66'
          break
        case 'eth_getBalance':
          result = '0x2a'
          break
        case 'eth_call':
          result = '0x' + '0'.repeat(63) + '1'
          break
        case 'eth_estimateGas':
          result = '0x8000'
          break
        case 'eth_getCode':
          result = '0x6040'
          break
        case 'eth_getStorageAt':
          result = numberToHex(0n, { size: 32 })
          break
        case 'eth_getLogs':
          result = []
          break
        default:
          throw Error(`Unexpected method ${call.method}`)
      }
      return { id: call.id, jsonrpc: '2.0', result }
    })
    return new Response(JSON.stringify(Array.isArray(decoded) ? replies : replies[0]), {
      status: 200,
    })
  }
}

test('B2 createVeilReader supports both BSC (56) and opBNB (204) and all 8 read methods', async () => {
  for (const [network, chainId] of [
    ['bsc', 56],
    ['opbnb', 204],
  ] as const) {
    const reader = await createVeilReader({
      network,
      route: { mode: 'offline-auto', adapter: mockAdapterForChain(chainId) },
      jitter: noWait,
    })
    try {
      assert.equal(reader.receipt.verifiedChainId, chainId)
      assert.equal(reader.receipt.initialChainCheckCalls, 1)

      assert.equal(await reader.provider.request({ method: 'eth_chainId' }), numberToHex(chainId))
      assert.equal(await reader.provider.request({ method: 'eth_blockNumber' }), '0x66')
      assert.equal(
        await reader.provider.request({ method: 'eth_getBalance', params: [exampleOwner, 'latest'] }),
        '0x2a',
      )
      assert.equal(
        await reader.provider.request({
          method: 'eth_call',
          params: [{ to: tokens.WBNB, data: '0x18160ddd' }, 'latest'],
        }),
        '0x' + '0'.repeat(63) + '1',
      )
      assert.equal(
        await reader.provider.request({
          method: 'eth_estimateGas',
          params: [{ to: tokens.WBNB, data: '0x18160ddd' }],
        }),
        '0x8000',
      )
      assert.equal(
        await reader.provider.request({ method: 'eth_getCode', params: [tokens.WBNB, 'latest'] }),
        '0x6040',
      )
      assert.equal(
        await reader.provider.request({
          method: 'eth_getStorageAt',
          params: [tokens.WBNB, slot('implementation'), 'latest'],
        }),
        numberToHex(0n, { size: 32 }),
      )
      assert.deepEqual(
        await reader.provider.request({
          method: 'eth_getLogs',
          params: [{ address: tokens.WBNB, fromBlock: '0x63', toBlock: '0x64' }],
        }),
        [],
      )
      assert.equal(ALLOWED_READ_METHODS.length, 8)
      assert.equal(await reader.client.getBlockNumber({ cacheTime: 0 }), 102n)
    } finally {
      await reader.close()
    }
  }
  assert.equal(activeVeilReaderSessions(), 0)
})

test('B2 pre-network rejection of write, sign, account, unknown methods and invalid params', async () => {
  let adapterCalls = 0
  const reader = await createVeilReader({
    network: 'bsc',
    verifyChainId: false,
    route: {
      mode: 'offline-auto',
      adapter: async () => {
        adapterCalls++
        return new Response('{}', { status: 200 })
      },
    },
    jitter: noWait,
  })
  try {
    for (const method of [
      'eth_sendRawTransaction',
      'eth_sendTransaction',
      'eth_sign',
      'personal_sign',
      'eth_signTypedData_v4',
      'eth_accounts',
      'eth_requestAccounts',
      'wallet_switchEthereumChain',
      'net_version',
    ]) {
      await assert.rejects(reader.provider.request({ method, params: [] }), /Read-only method refused/)
    }
    // Invalid params rejected before queuing
    await assert.rejects(
      reader.provider.request({ method: 'eth_getBalance', params: ['not-an-address'] }),
      TypeError,
    )
    await assert.rejects(
      reader.provider.request({ method: 'eth_blockNumber', params: ['extra'] }),
      TypeError,
    )
    assert.equal(adapterCalls, 0)
  } finally {
    await reader.close()
  }
})

test('B2 rejects wrong eth_chainId on startup and empty ordered gateway list', async () => {
  await assert.rejects(
    createVeilReader({
      network: 'bsc',
      route: { mode: 'ordered', gateways: [], timeoutMs: 1000 },
    }),
    RangeError,
  )
  await assert.rejects(
    createVeilReader({
      network: 'bsc',
      route: {
        mode: 'offline-auto',
        adapter: mockAdapterForChain(56, (batch) =>
          new Response(JSON.stringify({ id: batch[0].id, jsonrpc: '2.0', result: numberToHex(204) }), {
            status: 200,
          }),
        ),
      },
      jitter: noWait,
    }),
    /Chain ID mismatch/,
  )
  assert.equal(activeVeilReaderSessions(), 0)
})

test('B2 validates ID string/number confusion, reordered responses, duplicates, error+result, and whole-batch atomicity', async () => {
  // 1. Reordered valid responses are restored by ID
  {
    const reader = await createVeilReader({
      network: 'bsc',
      verifyChainId: false,
      route: {
        mode: 'offline-auto',
        adapter: mockAdapterForChain(56, (batch) => {
          assert.equal(batch.length, 2)
          const reversed = [
            { id: batch[1].id, jsonrpc: '2.0', result: '0x2a' },
            { id: batch[0].id, jsonrpc: '2.0', result: '0x66' },
          ]
          return new Response(JSON.stringify(reversed), { status: 200 })
        }),
      },
      jitter: noWait,
    })
    try {
      const [block, bal] = await Promise.all([
        reader.provider.request({ method: 'eth_blockNumber' }),
        reader.provider.request({ method: 'eth_getBalance', params: [exampleOwner, 'latest'] }),
      ])
      assert.equal(block, '0x66')
      assert.equal(bal, '0x2a')
    } finally {
      await reader.close()
    }
  }

  // 2. String ID "1" instead of numeric ID 1 must be rejected
  {
    const reader = await createVeilReader({
      network: 'bsc',
      verifyChainId: false,
      route: {
        mode: 'offline-auto',
        adapter: mockAdapterForChain(56, (batch) =>
          new Response(JSON.stringify({ id: String(batch[0].id), jsonrpc: '2.0', result: '0x66' }), {
            status: 200,
          }),
        ),
      },
      jitter: noWait,
    })
    try {
      await assert.rejects(reader.provider.request({ method: 'eth_blockNumber' }), /malformed or unmatched/)
    } finally {
      await reader.close()
    }
  }

  // 3. Duplicate ID in batch rejected
  {
    const reader = await createVeilReader({
      network: 'bsc',
      verifyChainId: false,
      route: {
        mode: 'offline-auto',
        adapter: mockAdapterForChain(56, (batch) =>
          new Response(
            JSON.stringify([
              { id: batch[0].id, jsonrpc: '2.0', result: '0x66' },
              { id: batch[0].id, jsonrpc: '2.0', result: '0x2a' },
            ]),
            { status: 200 },
          ),
        ),
      },
      jitter: noWait,
    })
    try {
      const settled = await Promise.allSettled([
        reader.provider.request({ method: 'eth_blockNumber' }),
        reader.provider.request({ method: 'eth_getBalance', params: [exampleOwner, 'latest'] }),
      ])
      assert.ok(settled.every((r) => r.status === 'rejected'))
    } finally {
      await reader.close()
    }
  }

  // 4. Simultaneous error and result rejected
  {
    const reader = await createVeilReader({
      network: 'bsc',
      verifyChainId: false,
      route: {
        mode: 'offline-auto',
        adapter: mockAdapterForChain(56, (batch) =>
          new Response(
            JSON.stringify({
              id: batch[0].id,
              jsonrpc: '2.0',
              result: '0x66',
              error: { code: -32000, message: 'conflict' },
            }),
            { status: 200 },
          ),
        ),
      },
      jitter: noWait,
    })
    try {
      await assert.rejects(reader.provider.request({ method: 'eth_blockNumber' }), /both result and error/)
    } finally {
      await reader.close()
    }
  }

  // 5. Partial failure in batch rejects ENTIRE batch (never partial success)
  {
    const reader = await createVeilReader({
      network: 'bsc',
      verifyChainId: false,
      route: {
        mode: 'offline-auto',
        adapter: mockAdapterForChain(56, (batch) =>
          new Response(
            JSON.stringify([
              { id: batch[0].id, jsonrpc: '2.0', result: '0x66' },
              { id: batch[1].id, jsonrpc: '2.0', error: { code: -32000, message: 'execution reverted' } },
            ]),
            { status: 200 },
          ),
        ),
      },
      jitter: noWait,
    })
    try {
      const settled = await Promise.allSettled([
        reader.provider.request({ method: 'eth_blockNumber' }),
        reader.provider.request({ method: 'eth_getBalance', params: [exampleOwner, 'latest'] }),
      ])
      assert.ok(settled.every((r) => r.status === 'rejected'))
    } finally {
      await reader.close()
    }
  }
})

test('B2 failover stops immediately on HTTP 429 and HTTP 400 and preserves all 10 failover cases', async () => {
  for (const status of [400, 429] as const) {
    let attempts = 0
    const router = new OfflineRouter({ gateways, timeoutMs: 50 }, async () => {
      attempts++
      return { status, body: JSON.stringify({ error: 'stop' }) }
    })
    const reader = await createVeilReader({
      network: 'bsc',
      verifyChainId: false,
      route: { mode: 'offline-router', router },
      jitter: noWait,
    })
    try {
      await assert.rejects(reader.provider.request({ method: 'eth_blockNumber' }), new RegExp(`HTTP ${status}`))
      assert.equal(attempts, 1, `HTTP ${status} must stop after 1 attempt without retrying`)
    } finally {
      await reader.close()
    }
  }

  // Verify all 10 failover scenario patterns through createVeilReader
  for (const name of Object.keys(scenarios) as (keyof typeof scenarios)[]) {
    const plan = scenarios[name]
    const router = new OfflineRouter(
      {
        timeoutMs: 15,
        gateways: gateways.slice(0, plan.length),
        health: new Map(
          plan.flatMap((step, i) => (step === 'stale' ? [[gateways[i], 'stale'] as const] : [])),
        ),
      },
      async (job, signal) => {
        const step = plan[gateways.indexOf(job.gateway)]
        if (step === 'timeout')
          return new Promise<never>((_, reject) => {
            signal.addEventListener('abort', () => reject(signal.reason), { once: true })
          })
        if (step === 'transport') throw Error('offline transport failure')
        if (step === 'unhealthy') return null
        const decoded = JSON.parse(job.body) as RpcRead
        return {
          status: step === 'ok' ? 200 : Number(step),
          body: JSON.stringify({ id: decoded.id, jsonrpc: '2.0', result: '0x66' }),
        }
      },
    )
    const reader = await createVeilReader({
      network: 'bsc',
      verifyChainId: false,
      route: { mode: 'offline-router', router },
      jitter: noWait,
    })
    try {
      if (name.startsWith('all')) {
        await assert.rejects(reader.provider.request({ method: 'eth_blockNumber' }), FailClosedExhaustedError)
      } else if (name === 'http400') {
        await assert.rejects(reader.provider.request({ method: 'eth_blockNumber' }), /HTTP 400/)
      } else {
        assert.equal(await reader.provider.request({ method: 'eth_blockNumber' }), '0x66')
      }
    } finally {
      await reader.close()
    }
  }
})

test('B2 concurrent sessions keep LeakGuard active until last session closes, and late responses during close are discarded', async (t) => {
  const native = t.mock.method(globalThis, 'fetch', async () => new Response('should not run'))

  let resolveLate!: (res: Response) => void
  const latePromise = new Promise<Response>((resolve) => {
    resolveLate = resolve
  })

  const sessionA = await createVeilReader({
    network: 'bsc',
    verifyChainId: false,
    route: {
      mode: 'offline-auto',
      adapter: async () => latePromise,
    },
    jitter: noWait,
  })
  const sessionB = await createVeilReader({
    network: 'opbnb',
    verifyChainId: false,
    route: { mode: 'offline-auto', adapter: mockAdapterForChain(204) },
    jitter: noWait,
  })

  assert.equal(activeVeilReaderSessions(), 2)
  // Start in-flight request on session A
  const inflight = sessionA.provider.request({ method: 'eth_blockNumber' })
  // Allow microtask flush to start the in-flight send
  await new Promise((r) => setTimeout(r, 5))

  // Close session A while response is still pending, then resolve late response
  const closePromise = sessionA.close()
  resolveLate(new Response(JSON.stringify({ id: 1, jsonrpc: '2.0', result: '0x66' }), { status: 200 }))
  await closePromise

  await assert.rejects(inflight, VeilReaderClosedError)
  await assert.rejects(sessionA.provider.request({ method: 'eth_blockNumber' }), VeilReaderClosedError)

  // Session B is STILL active, so globalThis.fetch LeakGuard must STILL block direct RPC fetches!
  assert.equal(activeVeilReaderSessions(), 1)
  await assert.rejects(fetch(endpoints.bsc), /bypass-blocked/)
  assert.equal(await sessionB.provider.request({ method: 'eth_blockNumber' }), '0x66')

  await sessionB.close()
  assert.equal(activeVeilReaderSessions(), 0)
  assert.equal(native.mock.callCount(), 0)
  assert.equal(globalThis.fetch, native)
})

test('B2 P1-4 per-session guard receipt snapshots freeze on close() and are never mutated or zeroed by sibling sessions', async (t) => {
  const native = t.mock.method(globalThis, 'fetch', async () => new Response('should not run'))

  const sessionA = await createVeilReader({
    network: 'bsc',
    verifyChainId: false,
    route: { mode: 'offline-auto', adapter: mockAdapterForChain(56) },
    jitter: noWait,
  })
  const sessionB = await createVeilReader({
    network: 'opbnb',
    verifyChainId: false,
    route: { mode: 'offline-auto', adapter: mockAdapterForChain(204) },
    jitter: noWait,
  })

  assert.equal(sessionA.receipt.guardScope, 'process-shared-global-fetch')
  assert.equal(sessionB.receipt.guardScope, 'process-shared-global-fetch')

  // First blocked fetch while both sessions are open -> both see 1
  await assert.rejects(fetch(endpoints.bsc), /bypass-blocked/)
  assert.equal(sessionA.receipt.guardReceipts().length, 1)
  assert.equal(sessionB.receipt.guardReceipts().length, 1)

  // Close A -> A freezes at 1; second blocked fetch increments B to 2 without mutating closed A
  await sessionA.close()
  await assert.rejects(fetch(endpoints.opbnb), /bypass-blocked/)
  assert.equal(sessionA.receipt.guardReceipts().length, 1, 'Closed session A must NOT be mutated by later session B blocks')
  assert.equal(sessionB.receipt.guardReceipts().length, 2)

  // Close B -> B freezes at 2, global fetch restored, NEITHER closed session resets to 0
  await sessionB.close()
  assert.equal(activeVeilReaderSessions(), 0)
  const aAfterClose = sessionA.receipt.guardReceipts()
  const bAfterClose = sessionB.receipt.guardReceipts()
  assert.equal(aAfterClose.length, 1, 'Closed session A must preserve accumulated count after B closes')
  assert.equal(bAfterClose.length, 2, 'Closed session B must preserve accumulated count after close')

  // P1-4: Individual receipt objects and arrays must be deep-cloned and frozen across concurrent sessions
  assert.notEqual(aAfterClose[0], bAfterClose[0], 'Sessions A and B must NOT share the same Receipt object reference')
  assert.equal(Object.isFrozen(aAfterClose), true)
  assert.equal(Object.isFrozen(bAfterClose), true)
  assert.equal(Object.isFrozen(aAfterClose[0]), true)
  assert.equal(Object.isFrozen(bAfterClose[0]), true)
  const origDecisionMs = aAfterClose[0].decisionMs
  assert.throws(() => {
    ;(bAfterClose[0] as { decisionMs: number }).decisionMs = 999
  }, TypeError)
  assert.throws(() => {
    ;(bAfterClose as unknown as Array<unknown>).push({ event: 'bypass-blocked', host: 'x', decisionMs: 1 })
  }, TypeError)
  assert.equal(
    sessionA.receipt.guardReceipts()[0].decisionMs,
    origDecisionMs,
    'Session A receipt decisionMs must remain immutable after mutation attempt on Session B',
  )
  assert.equal(
    sessionB.receipt.guardReceipts()[0].decisionMs,
    origDecisionMs,
    'Session B receipt decisionMs must remain immutable after mutation attempt',
  )
  assert.equal(native.mock.callCount(), 0)
  assert.equal(globalThis.fetch, native)
})

test('B2 P1-1 aborts fail-closed WITHOUT invoking backup B when gateway A cleanup exceeds cleanupGraceMs (680ms vs 500ms)', async () => {
  const events: string[] = []
  let lateCleanupTimer: NodeJS.Timeout | undefined
  const router = new OfflineRouter(
    { gateways: gateways.slice(0, 2), timeoutMs: 20, cleanupGraceMs: 500 },
    async (job, signal, hooks) => {
      if (job.gateway === gateways[0]) {
        events.push('A-start')
        return await new Promise((resolve) => {
          signal.addEventListener(
            'abort',
            () => {
              events.push('A-abort')
              lateCleanupTimer = setTimeout(() => {
                events.push('A-late-cleanup')
                hooks?.onMetrics?.({
                  sent: true,
                  bodyMeasurement: null,
                  responseBytes: null,
                  httpStatus: null,
                  setupRelMs: 1,
                  sendRelMs: 2,
                  completeRelMs: 700,
                  failureStage: 'timeout',
                  workerObservation: {
                    coverage: 'partial',
                    sawStart: true,
                    sawFinal: false,
                    workerCleanExit: false,
                    workerThreadId: 202,
                    guardBlocks: 0,
                    socketCounts: { directory: 0, gateway: 0, baseline: 0, bypass: 0, unknown: 0 },
                  },
                })
                resolve({ status: 200, body: JSON.stringify({ id: 1, jsonrpc: '2.0', result: '0xbad' }) })
              }, 680)
            },
            { once: true },
          )
        })
      }
      events.push('B-start')
      return { status: 200, body: JSON.stringify({ id: 1, jsonrpc: '2.0', result: '0x66' }) }
    },
  )

  let caught: FailClosedExhaustedError | undefined
  try {
    await assert.rejects(
      router.route('bsc', { jsonrpc: '2.0', id: 1, method: 'eth_blockNumber', params: [] }, noWait),
      (err: unknown) => {
        assert.ok(err instanceof FailClosedExhaustedError)
        caught = err
        return true
      },
    )
    assert.ok(caught)
    assert.deepEqual(events, ['A-start', 'A-abort'], 'Backup gateway B must NEVER be invoked while A cleanup is unresolved')
    assert.equal(caught!.telemetry.attempts.length, 1)
    assert.deepEqual(caught!.telemetry.rotatedGateways, [])
    assert.equal(caught!.telemetry.cleanupUnresolved, true)
    assert.equal(caught!.telemetry.clearnetAttempts, 0)
    assert.equal(caught!.telemetry.attempts[0].outcome, 'timeout')
    assert.equal(caught!.telemetry.attempts[0].cleanupStatus, 'unresolved-timeout')
    assert.ok(caught!.telemetry.attempts[0].metrics, 'Unresolved cleanup telemetry must be preserved on A')
    assert.equal(caught!.telemetry.attempts[0].metrics!.workerObservation.coverage, 'unobserved')
    assert.equal(caught!.telemetry.attempts[0].metrics!.workerObservation.workerCleanExit, false)

    // Wait past the 680ms delayed cleanup and verify B is STILL never called and A's unresolved telemetry was NOT overwritten
    await new Promise((r) => setTimeout(r, 250))
    assert.ok(!events.includes('B-start'), 'Backup gateway B must remain uninvoked even after delayed cleanup fires')
    assert.equal(caught!.telemetry.attempts[0].cleanupStatus, 'unresolved-timeout')
    assert.equal(caught!.telemetry.attempts[0].metrics!.workerObservation.coverage, 'unobserved')
  } finally {
    if (lateCleanupTimer) clearTimeout(lateCleanupTimer)
  }
})

test('B2 public consumer script runs strictly offline using only public veilrpc-core exports', async () => {
  const result = await runOfflineConsumerDemo()
  assert.equal(result.mode, 'offline-auto')
  assert.equal(result.bscVerifiedChainId, 56)
  assert.equal(result.opbnbVerifiedChainId, 204)
  assert.equal(result.flowsCompleted, 3)
  assert.equal(activeVeilReaderSessions(), 0)
})
