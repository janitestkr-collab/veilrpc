import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import {
  DEFAULT_BLOCKED_RPC_HOSTS,
  extractHostSafe,
  installBrowserLeakGuard,
  isValidEvmAddress,
  normalizeUrlForProbe,
  type BrowserEnvLike,
} from '../src/engine/browserLeakGuard.ts'
import {
  buildRoutingReportMarkdown,
  computeSha256Hex,
  EXPECTED_SSOT_SHA256,
  formatUnits,
  type RoutingProof,
} from '../src/engine/ssotFormatters.ts'

function createMockBrowserEnv() {
  const networkCalls: string[] = []

  const mockFetch = (async (input: string | URL | Request) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    networkCalls.push('fetch:' + url)
    return new Response('ok', { status: 200 })
  }) as typeof fetch

  class MockXHR {
    open(_method: string, url: string | URL) {
      networkCalls.push('xhr:' + String(url))
    }
  }

  const mockNavigator = {
    sendBeacon(url: string | URL) {
      networkCalls.push('beacon:' + String(url))
      return true
    },
  }

  class MockEventSource {
    static CONNECTING = 0
    static OPEN = 1
    static CLOSED = 2
    constructor(url: string | URL) {
      networkCalls.push('sse:' + String(url))
    }
    close() {}
  }

  const env: BrowserEnvLike = {
    fetch: mockFetch,
    XMLHttpRequest: MockXHR as unknown as typeof XMLHttpRequest,
    navigator: mockNavigator,
    EventSource: MockEventSource as unknown as typeof EventSource,
    location: { href: 'https://veilrpc.network/', origin: 'https://veilrpc.network' },
  }

  return { env, networkCalls }
}

test('browserLeakGuard blocks fetch, XHR, sendBeacon, and EventSource to BSC/opBNB RPCs in <1 ms', async () => {
  const { env, networkCalls } = createMockBrowserEnv()
  const guard = installBrowserLeakGuard(env)
  try {
    assert.ok(guard.blockedHosts().includes('bsc-rpc.publicnode.com'))
    assert.ok(guard.blockedHosts().includes('opbnb-mainnet-rpc.bnbchain.org'))
    assert.ok(DEFAULT_BLOCKED_RPC_HOSTS.includes('bsc-dataseed.bnbchain.org'))

    const receipts = await guard.simulateLeak('https://bsc-rpc.publicnode.com/')
    assert.equal(receipts.length, 4, 'Expected all 4 egress APIs to produce blocked receipts')
    assert.deepEqual(
      receipts.map((r) => r.api),
      ['fetch', 'XHR', 'sendBeacon', 'EventSource'],
    )
    for (const r of receipts) {
      assert.equal(r.event, 'bypass-blocked')
      assert.equal(r.host, 'bsc-rpc.publicnode.com')
      assert.ok(r.decisionMs < 1, `Expected <1 ms decision time, got ${r.decisionMs} ms`)
    }
    assert.equal(networkCalls.length, 0, 'No clearnet RPC network call may leak past the guard')

    // opBNB RPC must also be blocked across all 4 APIs
    const opReceipts = await guard.simulateLeak('https://opbnb-mainnet-rpc.bnbchain.org/')
    assert.equal(opReceipts.length, 4)
    assert.equal(networkCalls.length, 0)

    // Allowed non-blocked host still reaches underlying mock fetch
    const okRes = await env.fetch!('https://veilrpc.network/health')
    assert.equal(okRes.status, 200)
    assert.equal(networkCalls.length, 1)

    // Custom host addition and reset
    const added = guard.addBlockedHost('https://rpc.ankr.com/bsc')
    assert.equal(added, 'rpc.ankr.com')
    const customReceipts = await guard.simulateLeak('https://rpc.ankr.com/bsc')
    assert.equal(customReceipts.length, 4)
    assert.equal(networkCalls.length, 1)

    guard.resetCustomHosts()
    assert.ok(!guard.blockedHosts().includes('rpc.ankr.com'))
  } finally {
    guard.restore()
  }
})

test('input validation handles adversarial strings safely without throwing', () => {
  assert.equal(isValidEvmAddress('0x8894e0a0c962cb723c1976a4421c95949be2d4e3'), true)
  assert.equal(isValidEvmAddress('<img src=x onerror=alert(1)>'), false)
  assert.equal(normalizeUrlForProbe('<img src=x onerror=alert(1)>'), null)
  assert.equal(normalizeUrlForProbe('%E0%A4%A'), null)
  assert.equal(normalizeUrlForProbe(''), null)
  assert.equal(normalizeUrlForProbe('javascript:alert(1)'), null)
  assert.equal(extractHostSafe('https://bsc-dataseed.bnbchain.org/'), 'bsc-dataseed.bnbchain.org')
})

test('web/src/data/routingProof.json matches verbatim SSOT SHA-256 and decodes exact BNB flows', async () => {
  const webJsonPath = resolve(process.cwd(), 'src/data/routingProof.json')
  const raw = readFileSync(webJsonPath, 'utf8')
  const digest = await computeSha256Hex(raw)
  assert.equal(digest, EXPECTED_SSOT_SHA256)

  const proof = JSON.parse(raw) as RoutingProof
  assert.equal(proof.verdict, 'PASS')
  assert.equal(proof.ip?.different, true)
  assert.equal(proof.flows.wallet_metadata_shield.samples.length, 3)
  assert.equal(proof.flows.defi_quote_simulation.samples.length, 3)
  assert.equal(proof.flows.contract_safety_agent.samples.length, 3)
  assert.equal(proof.flows.wallet_metadata_shield.directRpcMs, null)

  const bnbBalance = formatUnits(proof.flows.wallet_metadata_shield.samples[2].result.nativeWei, 18, 4)
  assert.equal(bnbBalance, '3.0992')

  const md = buildRoutingReportMarkdown(proof, [], digest)
  assert.ok(md.includes('0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5'))
  assert.ok(md.includes('wallet_metadata_shield'))
  assert.ok(md.includes('p95 equals the maximum'))
})
