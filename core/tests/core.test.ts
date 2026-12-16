import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import {
  createPublicClient,
  custom,
  decodeFunctionData,
  encodeAbiParameters,
  encodeEventTopics,
  encodeFunctionResult,
  erc20Abi,
  hashTypedData,
  maxUint256,
  numberToHex,
  type Hex,
} from 'viem'
import {
  allowanceRisk,
  classify,
  contractSafetyAgent,
  defiQuoteSimulation,
  directory,
  endpoints,
  exampleOwner,
  factory,
  installLeakGuard,
  ledger,
  nymTransport,
  opWrapped,
  pancake,
  router,
  slot,
  slotAddress,
  tokens,
  walletMetadataShield,
} from '../src/index.js'
import { percentiles, reportSchema, markdown } from '../src/routingAuditor.js'

test('fail closed before native fetch, blocked host variants and decision latency', async () => {
  const real = globalThis.fetch
  let calls = 0
  globalThis.fetch = async (_, init) => {
    calls++
    assert.equal(init?.redirect, 'error')
    return new Response('local fixture')
  }
  const guard = installLeakGuard(['private.example'])
  try {
    for (const url of [
      endpoints.bsc,
      'https://x@BSC-RPC.PUBLICNODE.COM.:443/a',
      'https://private.example:4210',
    ]) {
      await assert.rejects(fetch(url), /bypass-blocked/)
    }
    assert.equal(calls, 0)
    assert.equal(guard.receipts.length, 3)
    for (let i = 0; i < 100; i++) await assert.rejects(fetch(endpoints.bsc), /bypass-blocked/)
    assert.ok(percentiles(guard.receipts.map((r) => r.decisionMs)).p95Ms! < 1)
    assert.ok(guard.receipts[0].decisionMs < 1)
    await fetch('https://validator.nymtech.net/')
    assert.equal(calls, 1)
  } finally {
    guard.restore()
    globalThis.fetch = real
  }
})
for (const relative of ['/api/rpc', '../bsc']) {
  test(`Node LeakGuard rejects relative URL ${relative} without a base`, (t) => {
    const native = t.mock.method(globalThis, 'fetch', async () => new Response())
    const guard = installLeakGuard()
    try {
      assert.throws(() => fetch(relative), { name: 'TypeError', code: 'ERR_INVALID_URL' })
      assert.deepEqual(guard.receipts, [])
      assert.equal(native.mock.callCount(), 0)
    } finally {
      guard.restore()
    }
  })
}
for (const [label, input, endpoint] of [
  ['mixed-case hostname', 'https://BsC-RpC.PublicNode.com', endpoints.bsc],
  ['trailing DNS dot', endpoints.bsc + '.', endpoints.bsc],
  ['explicit port 443', endpoints.bsc + ':443', endpoints.bsc],
  ['URL object', new URL(endpoints.opbnb), endpoints.opbnb],
  ['Request object', new Request(endpoints.bsc), endpoints.bsc],
] as const) {
  test(`Node LeakGuard blocks RPC via ${label}`, async (t) => {
    const native = t.mock.method(globalThis, 'fetch', async () => new Response())
    const guard = installLeakGuard()
    try {
      const host = new URL(endpoint).hostname
      await assert.rejects(fetch(input), { message: 'bypass-blocked: ' + host })
      assert.equal(guard.receipts.length, 1)
      assert.equal(guard.receipts[0].event, 'bypass-blocked')
      assert.equal(guard.receipts[0].host, host)
      assert.equal(native.mock.callCount(), 0)
    } finally {
      guard.restore()
    }
  })
}
test('ledger allows specific setup traffic and only a baseline echo', () => {
  const gateways = new Set(['gateway.example:9001'])
  assert.equal(classify(directory, 443, 'setup', gateways), 'directory')
  assert.equal(classify('gateway.example', 9001, 'app', gateways), 'gateway')
  assert.equal(classify('api.ipify.org', 443, 'baseline', gateways), 'baseline')
  assert.equal(classify('api.ipify.org', 443, 'app', gateways), 'unexpected')
  assert.equal(classify('gateway.example', 80, 'setup', gateways), 'unexpected')
  for (const url of Object.values(endpoints)) {
    assert.equal(classify(new URL(url).hostname, 443, 'baseline', gateways), 'bypass')
    assert.ok(ledger.some((e) => e.destination === url && e.route === 'mixnet'))
  }
})
test('viem transport refuses sends locally before touching Nym', async () => {
  const client = createPublicClient({ transport: nymTransport('bsc') })
  await assert.rejects(
    client.request({ method: 'eth_sendRawTransaction', params: ['0x'] }),
    /Read-only method refused/,
  )
})
const inAmount = 10n ** 16n
const reserve = 10n ** 21n
const output = (inAmount * 9975n * reserve) / (reserve * 10000n + inAmount * 9975n)
const word = numberToHex(0n, { size: 32 })
function fixture(id: number, badQuote = false) {
  const address = id === 56 ? tokens.WBNB : opWrapped
  return createPublicClient({
    cacheTime: 0,
    transport: custom(
      {
        async request({ method, params }: any) {
          switch (method) {
            case 'eth_chainId':
              return numberToHex(id)
            case 'eth_blockNumber':
              return '0x66'
            case 'eth_getBalance':
              assert.deepEqual(params, [exampleOwner, '0x64'])
              return '0x2a'
            case 'eth_getCode':
              return '0x6040'
            case 'eth_getStorageAt':
              assert.equal(params[0], address)
              return params[1] === slot('admin') ? word : '0x' + '0'.repeat(24) + router.slice(2)
            case 'eth_getLogs':
              assert.deepEqual([params[0].fromBlock, params[0].toBlock], ['0x63', '0x64'])
              return (['Transfer', 'Approval'] as const).map((eventName) => ({
                address,
                blockNumber: '0x64',
                removed: false,
                topics: encodeEventTopics({
                  abi: erc20Abi,
                  eventName,
                  args:
                    eventName === 'Transfer'
                      ? { from: exampleOwner, to: router }
                      : { owner: exampleOwner, spender: router },
                }),
                data: encodeAbiParameters([{ type: 'uint256' }], [1n]),
              }))
            case 'eth_call':
            case 'eth_estimateGas': {
              const { data, to } = params[0] as { data: Hex; to: string }
              if (method === 'eth_call') assert.equal(params[1], '0x64')
              if (Object.values<string>(tokens).includes(to)) {
                const { functionName, args } = decodeFunctionData({ abi: erc20Abi, data })
                assert.deepEqual(
                  args?.map((v) => String(v).toLowerCase()),
                  functionName === 'balanceOf' ? [exampleOwner] : [exampleOwner, router],
                )
                return encodeFunctionResult({
                  abi: erc20Abi,
                  functionName: functionName === 'balanceOf' ? 'balanceOf' : 'allowance',
                  result: functionName === 'balanceOf' ? 8n : maxUint256,
                })
              }
              const { functionName, args } = decodeFunctionData({ abi: pancake, data })
              if (functionName === 'getPair') {
                assert.equal(to, factory)
                return encodeFunctionResult({ abi: pancake, functionName, result: exampleOwner })
              }
              if (functionName === 'getAmountsOut') {
                assert.equal(to, router)
                assert.equal(args[0], inAmount)
                assert.deepEqual(
                  args[1].map((x) => x.toLowerCase()),
                  [tokens.WBNB, tokens.USDT],
                )
                if (method === 'eth_estimateGas') return '0x8000'
                return encodeFunctionResult({
                  abi: pancake,
                  functionName,
                  result: [inAmount, badQuote ? 1n : output],
                })
              }
              return encodeFunctionResult({ abi: pancake, functionName, result: [reserve, reserve, 42] })
            }
            default:
              throw Error('Unexpected method ' + method)
          }
        },
      },
      { retryCount: 0 },
    ),
  })
}
const clients = { bsc: fixture(56), opbnb: fixture(204) }
test('wallet snapshot decodes four assets, native wei and risk', async () => {
  const result = await walletMetadataShield(clients)
  assert.equal(result.nativeWei, 42n)
  assert.equal(result.assets.length, 4)
  assert.ok(result.assets.every((a) => a.balance === 8n && a.risk === 'unlimited'))
  assert.equal(allowanceRisk(0n, 0n), 'none')
  assert.equal(allowanceRisk(5n, 1n), 'above current balance')
  assert.equal(allowanceRisk(1n, 5n), 'active')
  await assert.rejects(walletMetadataShield({ ...clients, bsc: fixture(204) }), /Invalid chain/)
})
test('factory pair, reserves, router quote, estimate and unsigned digest', async () => {
  const result = await defiQuoteSimulation(clients)
  assert.equal(result.quoteGasAtLatest, 32768n)
  assert.equal(result.typedData.message.amountOut, output)
  assert.equal(hashTypedData(result.typedData), result.digest)
  assert.equal(result.signed, false)
  await assert.rejects(defiQuoteSimulation({ ...clients, bsc: fixture(56, true) }), /reproduce quote/)
})
test('code, EIP-1967 words and both ABI events across chains', async () => {
  assert.equal(
    slot('implementation'),
    '0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc',
  )
  assert.equal(slot('admin'), '0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103')
  assert.throws(() => slotAddress('0x00'))
  assert.equal(slotAddress(word), null)

  const results = await contractSafetyAgent(clients)
  assert.deepEqual(
    results.map((x) => x.id),
    [56, 204],
  )
  for (const result of results) {
    assert.equal(result.implementation, router)
    assert.equal(result.admin, null)
    assert.equal(result.codeBytes, 2)
    assert.deepEqual(result.counts, { Transfer: 1, Approval: 1 })
  }
})
test('nearest rank and schema refuse invented pass or incomplete flows', () => {
  assert.deepEqual(percentiles([7, 9, 4]), { p50Ms: 7, p95Ms: 9, deltaMs: 2, directRpcMs: null })
  assert.equal(percentiles([]).deltaMs, null)
  const blank = { samples: [], ...percentiles([]) }
  const report = {
    version: 1,
    node: process.version,
    timestamp: new Date().toISOString(),
    targetRuns: 3,
    setupMs: 20,
    setupError: 'test timeout',
    ip: null,
    errors: [],
    ledger,
    receipts: [],
    sockets: [],
    verdict: 'INCOMPLETE',
    flows: { wallet_metadata_shield: blank, defi_quote_simulation: blank, contract_safety_agent: blank },
  }
  const incomplete = markdown(reportSchema.parse(report))
  assert.match(incomplete, /test timeout/)
  assert.match(incomplete, /This Node audit run was incomplete/)
  assert.doesNotMatch(incomplete, /showed no direct connections/)
  assert.equal(reportSchema.safeParse({ ...report, verdict: 'PASS' }).success, false)
  assert.equal(reportSchema.safeParse({ ...report, flows: {} }).success, false)
})
const path = new URL('../../exports/routing_proof.json', import.meta.url)
test(
  'saved live artifact matches report and rejects tampered timing or IP',
  { skip: !existsSync(path) },
  () => {
    const json = JSON.parse(readFileSync(path, 'utf8'))
    const report = reportSchema.parse(json)
    const rendered = markdown(report)
    assert.equal(rendered, readFileSync(new URL('ROUTING_REPORT.md', path), 'utf8'))
    if (report.ip)
      assert.throws(() => reportSchema.parse({ ...report, ip: { ...report.ip, direct: '192.0.2.1' } }))
    if (report.verdict === 'PASS') {
      assert.match(rendered, /In this Node audit run, the monitored sockets showed no direct connections/)
      const missing = structuredClone(json)
      missing.flows.contract_safety_agent.samples[0].requests.pop()
      assert.throws(() => reportSchema.parse(missing))
      const edited = structuredClone(json)
      edited.flows.wallet_metadata_shield.samples[0].result.assets.pop()
      assert.throws(() => reportSchema.parse(edited))
      const wrong = structuredClone(json)
      wrong.sockets[0].host = 'unlisted.example'
      assert.throws(() => reportSchema.parse(wrong))
    }
    json.flows.contract_safety_agent.p50Ms = -1
    assert.throws(() => reportSchema.parse(json))
  },
)
