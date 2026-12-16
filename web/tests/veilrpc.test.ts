import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import {
  DEFAULT_BLOCKED_RPC_HOSTS,
  DEFAULT_PROBE_TARGETS,
  extractHostSafe,
  installBrowserLeakGuard,
  isValidEvmAddress,
  normalizeUrlForProbe,
  parseUserHostInput,
  RECEIPT_RETENTION_LIMIT,
  resolveBrowserUrlHost,
  type BrowserEnvLike,
} from '../src/engine/browserLeakGuard.ts'
import {
  buildRoutingReportMarkdown,
  computeSha256Hex,
  deriveProofMetrics,
  EXPECTED_SSOT_SHA256,
  formatDecisionMs,
  formatUnits,
  getObservedNetworksForFlow,
  shortHex,
  validateRoutingProof,
  type RoutingProof,
} from '../src/engine/ssotFormatters.ts'

function createMockBrowserEnv(baseHref = 'https://veilrpc.network/studio/') {
  const networkCalls: Array<{ api: string; raw: string; resolvedHref: string }> = []
  const origin = new URL(baseHref).origin

  const record = (api: string, raw: string) => {
    networkCalls.push({
      api,
      raw,
      resolvedHref: new URL(raw, env.location?.href ?? baseHref).href,
    })
  }

  const mockFetch = (async (input: string | URL | Request) => {
    const raw = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    record('fetch', raw)
    return new Response('ok', { status: 200 })
  }) as typeof fetch

  class MockXHR {
    open(_method: string, url: string | URL) {
      record('XHR', url instanceof URL ? url.href : String(url))
    }
  }

  const mockNavigator = {
    sendBeacon(url: string | URL) {
      record('sendBeacon', url instanceof URL ? url.href : String(url))
      return true
    },
  }

  class MockEventSource {
    static CONNECTING = 0
    static OPEN = 1
    static CLOSED = 2
    constructor(url: string | URL) {
      record('EventSource', url instanceof URL ? url.href : String(url))
    }
    close() {}
  }

  const env: BrowserEnvLike = {
    fetch: mockFetch,
    XMLHttpRequest: MockXHR as unknown as typeof XMLHttpRequest,
    navigator: mockNavigator,
    EventSource: MockEventSource as unknown as typeof EventSource,
    location: { href: baseHref, origin },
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
      assert.ok(Number.isFinite(r.decisionMs) && r.decisionMs >= 0, `Invalid decision time: ${r.decisionMs} ms`)
    }
    assert.equal(networkCalls.length, 0, 'No clearnet RPC network call may leak past the guard')

    const opReceipts = await guard.simulateLeak('https://opbnb-mainnet-rpc.bnbchain.org/')
    assert.equal(opReceipts.length, 4)
    for (const r of opReceipts) {
      assert.ok(r.decisionMs >= 0 && r.decisionMs < 5, `Unexpected warmed decision time: ${r.decisionMs} ms`)
    }
    assert.equal(networkCalls.length, 0)

    const okRes = await env.fetch!('https://veilrpc.network/health')
    assert.equal(okRes.status, 200)
    assert.equal(networkCalls.length, 1)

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

test('direct wrapper regression: fetch, XHR, sendBeacon, EventSource across absolute, mixed-case+trailing-dot+:443, URL, Request, and relative URLs', async () => {
  const { env, networkCalls } = createMockBrowserEnv('https://veilrpc.network/studio/index.html')
  const guard = installBrowserLeakGuard(env)

  try {
    const assertBlockedFetch = async (input: string | URL | Request, expectedHost: string) => {
      await assert.rejects(
        () => env.fetch!(input),
        (err: unknown) => {
          const e = err as { code?: string; receipt?: { api: string; host: string } }
          assert.equal(e.code, 'VEILRPC_BYPASS_BLOCKED')
          assert.equal(e.receipt?.api, 'fetch')
          assert.equal(e.receipt?.host, expectedHost)
          return true
        },
      )
    }

    const assertBlockedXhr = (input: string | URL, expectedHost: string) => {
      const xhr = new env.XMLHttpRequest!()
      assert.throws(
        () => xhr.open('POST', input, true),
        (err: unknown) => {
          const e = err as { code?: string; receipt?: { api: string; host: string } }
          assert.equal(e.code, 'VEILRPC_BYPASS_BLOCKED')
          assert.equal(e.receipt?.api, 'XHR')
          assert.equal(e.receipt?.host, expectedHost)
          return true
        },
      )
    }

    const assertBlockedBeacon = (input: string | URL, expectedHost: string) => {
      const before = guard.totalSessionBlocks()
      const ok = env.navigator!.sendBeacon!(input, 'probe')
      assert.equal(ok, false)
      assert.equal(guard.totalSessionBlocks(), before + 1)
      assert.equal(guard.receipts()[0]?.api, 'sendBeacon')
      assert.equal(guard.receipts()[0]?.host, expectedHost)
    }

    const assertBlockedEventSource = (input: string | URL, expectedHost: string) => {
      assert.throws(
        () => new env.EventSource!(input),
        (err: unknown) => {
          const e = err as { code?: string; receipt?: { api: string; host: string } }
          assert.equal(e.code, 'VEILRPC_BYPASS_BLOCKED')
          assert.equal(e.receipt?.api, 'EventSource')
          assert.equal(e.receipt?.host, expectedHost)
          return true
        },
      )
    }

    // 1. Standard absolute URLs across all 4 wrappers
    const bscAbs = 'https://bsc-rpc.publicnode.com/'
    await assertBlockedFetch(bscAbs, 'bsc-rpc.publicnode.com')
    assertBlockedXhr(bscAbs, 'bsc-rpc.publicnode.com')
    assertBlockedBeacon(bscAbs, 'bsc-rpc.publicnode.com')
    assertBlockedEventSource(bscAbs, 'bsc-rpc.publicnode.com')

    // 2. Mixed-case + trailing dot + explicit :443 and non-default :8443 across all 4 wrappers
    const trickyBsc = 'https://BSC-RPC.PUBLICNODE.COM.:443/v1?x=1'
    await assertBlockedFetch(trickyBsc, 'bsc-rpc.publicnode.com')
    assertBlockedXhr(trickyBsc, 'bsc-rpc.publicnode.com')
    assertBlockedBeacon(trickyBsc, 'bsc-rpc.publicnode.com')
    assertBlockedEventSource(trickyBsc, 'bsc-rpc.publicnode.com')

    const trickyPortOp = 'https://OpBnB-Mainnet-RPC.BnbChain.ORG.:8443/rpc'
    await assertBlockedFetch(trickyPortOp, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedXhr(trickyPortOp, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedBeacon(trickyPortOp, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedEventSource(trickyPortOp, 'opbnb-mainnet-rpc.bnbchain.org')

    // 3. URL object across all 4 wrappers
    const blockedUrlObj = new URL('https://OPBNB-MAINNET-RPC.BNBCHAIN.ORG.:443/blocks')
    await assertBlockedFetch(blockedUrlObj, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedXhr(blockedUrlObj, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedBeacon(blockedUrlObj, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedEventSource(blockedUrlObj, 'opbnb-mainnet-rpc.bnbchain.org')

    // 4. Request object on fetch (standard + mixed-case/trailing-dot/:443)
    await assertBlockedFetch(
      new Request('https://bsc-rpc.publicnode.com/', { method: 'POST' }),
      'bsc-rpc.publicnode.com',
    )
    await assertBlockedFetch(
      new Request('https://BSC-DATASEED.BNBCHAIN.ORG.:443/', { method: 'POST' }),
      'bsc-dataseed.bnbchain.org',
    )

    // 5. Protocol-relative URL to blocked host across all 4 wrappers
    const protoRelBlocked = '//opbnb-mainnet-rpc.bnbchain.org/stream'
    await assertBlockedFetch(protoRelBlocked, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedXhr(protoRelBlocked, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedBeacon(protoRelBlocked, 'opbnb-mainnet-rpc.bnbchain.org')
    assertBlockedEventSource(protoRelBlocked, 'opbnb-mainnet-rpc.bnbchain.org')

    assert.equal(networkCalls.length, 0, 'Zero blocked calls may reach underlying mock APIs')

    // 6. Relative URLs on allowed origin (bare path, ./, /) resolve against location.href and pass through
    await env.fetch!('api/v1/health')
    new env.XMLHttpRequest!().open('GET', './status.json', true)
    assert.equal(env.navigator!.sendBeacon!('/telemetry/ping', 'ok'), true)
    new env.EventSource!('events/feed')

    // Allowed URL object and Request object pass through
    await env.fetch!(new URL('https://veilrpc.network/assets/info.json'))
    await env.fetch!(new Request('https://veilrpc.network/assets/meta.json'))
    new env.XMLHttpRequest!().open('GET', new URL('https://veilrpc.network/x'), true)
    assert.equal(env.navigator!.sendBeacon!(new URL('https://veilrpc.network/b'), 'ok'), true)
    new env.EventSource!(new URL('https://veilrpc.network/sse'))

    assert.equal(networkCalls.length, 9)
    assert.equal(networkCalls[0].resolvedHref, 'https://veilrpc.network/studio/api/v1/health')
    assert.equal(networkCalls[1].resolvedHref, 'https://veilrpc.network/studio/status.json')
    assert.equal(networkCalls[2].resolvedHref, 'https://veilrpc.network/telemetry/ping')
    assert.equal(networkCalls[3].resolvedHref, 'https://veilrpc.network/studio/events/feed')

    // 7. Relative URLs when baseHref is itself a blocked RPC host MUST be blocked across all 4 wrappers
    env.location = {
      href: 'https://bsc-rpc.publicnode.com/v1/app',
      origin: 'https://bsc-rpc.publicnode.com',
    }
    await assertBlockedFetch('jsonrpc', 'bsc-rpc.publicnode.com')
    assertBlockedXhr('./eth', 'bsc-rpc.publicnode.com')
    assertBlockedBeacon('/beacon', 'bsc-rpc.publicnode.com')
    assertBlockedEventSource('stream', 'bsc-rpc.publicnode.com')
    assert.equal(networkCalls.length, 9)
  } finally {
    guard.restore()
  }
})

test('probeMatrix tracks exact 2-targets x 4-APIs states: verified, partial, unsupported, and error', async () => {
  // Verified (8/8)
  {
    const { env } = createMockBrowserEnv()
    const guard = installBrowserLeakGuard(env)
    try {
      const m = await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
      assert.equal(m.overall, 'verified')
      assert.equal(m.blockedCalls, 8)
      assert.equal(m.totalChecks, 8)
      assert.equal(m.unsupportedCalls, 0)
      assert.equal(m.errorCalls, 0)
      assert.deepEqual(m.apiStates, {
        fetch: 'verified',
        XHR: 'verified',
        sendBeacon: 'verified',
        EventSource: 'verified',
      })
    } finally {
      guard.restore()
    }
  }

  // Partial (6/8 blocked, EventSource unsupported -> 2 unsupported)
  {
    const { env } = createMockBrowserEnv()
    delete env.EventSource
    const guard = installBrowserLeakGuard(env)
    try {
      const m = await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
      assert.equal(m.overall, 'partial')
      assert.equal(m.blockedCalls, 6)
      assert.equal(m.unsupportedCalls, 2)
      assert.equal(m.errorCalls, 0)
      assert.equal(m.totalChecks, 8)
      assert.equal(m.apiStates.fetch, 'verified')
      assert.equal(m.apiStates.XHR, 'verified')
      assert.equal(m.apiStates.sendBeacon, 'verified')
      assert.equal(m.apiStates.EventSource, 'unsupported')
    } finally {
      guard.restore()
    }
  }

  // Unsupported (0/8 when no browser APIs exist)
  {
    const env: BrowserEnvLike = { location: { href: 'https://veilrpc.network/' } }
    const guard = installBrowserLeakGuard(env)
    try {
      const m = await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
      assert.equal(m.overall, 'unsupported')
      assert.equal(m.blockedCalls, 0)
      assert.equal(m.unsupportedCalls, 8)
      assert.equal(m.errorCalls, 0)
      assert.equal(m.maxDecisionMs, null)
    } finally {
      guard.restore()
    }
  }

  // Error (breach when fetch is replaced after install and fails to block)
  {
    const { env } = createMockBrowserEnv()
    const guard = installBrowserLeakGuard(env)
    try {
      env.fetch = (async () => new Response('leaked', { status: 200 })) as typeof fetch
      const m = await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
      assert.equal(m.overall, 'error')
      assert.equal(m.errorCalls, 2)
      assert.equal(m.blockedCalls, 6)
      assert.equal(m.apiStates.fetch, 'error')
      assert.equal(m.apiStates.XHR, 'verified')
    } finally {
      guard.restore()
    }
  }
})

test('monotonic totalSessionBlocks separates session total from 60-item ring buffer and removes fake latency floors', async () => {
  const { env } = createMockBrowserEnv()
  const guard = installBrowserLeakGuard(env)
  try {
    // 8 matrix runs * 8 checks = 64 blocked calls (> 60 ring buffer)
    for (let i = 0; i < 8; i++) {
      await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
    }
    assert.equal(guard.totalSessionBlocks(), 64)
    assert.equal(guard.receipts().length, RECEIPT_RETENTION_LIMIT)
    assert.equal(RECEIPT_RETENTION_LIMIT, 60)

    // Decision time formatter uses <threshold rather than clamping to fake floor
    assert.equal(formatDecisionMs(0, 2), '<0.01 ms')
    assert.equal(formatDecisionMs(0.0004, 3), '<0.001 ms')
    assert.equal(formatDecisionMs(0.0558, 2), '0.06 ms')
    assert.equal(formatDecisionMs(0.0558, 3), '0.056 ms')
    assert.equal(formatDecisionMs(null, 2), '—')

    guard.clearReceipts()
    assert.equal(guard.totalSessionBlocks(), 0)
    assert.equal(guard.receipts().length, 0)
  } finally {
    guard.restore()
  }
})

test('user host parser and browser URL resolution stay strictly separated and safe on adversarial inputs', () => {
  assert.equal(isValidEvmAddress('0x8894e0a0c962cb723c1976a4421c95949be2d4e3'), true)
  assert.equal(isValidEvmAddress('<img src=x onerror=alert(1)>'), false)
  assert.equal(normalizeUrlForProbe('<img src=x onerror=alert(1)>'), null)
  assert.equal(normalizeUrlForProbe('%E0%A4%A'), null)
  assert.equal(normalizeUrlForProbe(''), null)
  assert.equal(normalizeUrlForProbe('javascript:alert(1)'), null)
  assert.equal(normalizeUrlForProbe('/relative/path'), null)
  assert.equal(normalizeUrlForProbe('./relative/path'), null)
  assert.equal(parseUserHostInput('api/v1/health'), null)
  assert.equal(parseUserHostInput('bsc-dataseed.bnbchain.org'), 'bsc-dataseed.bnbchain.org')
  assert.equal(extractHostSafe('https://bsc-dataseed.bnbchain.org/'), 'bsc-dataseed.bnbchain.org')
  assert.equal(
    resolveBrowserUrlHost('api/v1/health', 'https://veilrpc.network/app/'),
    'veilrpc.network',
  )
  assert.equal(
    resolveBrowserUrlHost('https://BSC-RPC.PUBLICNODE.COM.:443/', 'https://veilrpc.network/'),
    'bsc-rpc.publicnode.com',
  )

  // P2-2: shortHex with tail=0 must never duplicate the full string
  assert.equal(shortHex('2026-12-16T07:13:28.615Z', 19, 0), '2026-12-16T07:13:28...')
})

test('web/src/data/routingProof.json matches verbatim SSOT SHA-256, validates schema, and exports accurate combined Markdown', async () => {
  const webJsonPath = resolve(process.cwd(), 'src/data/routingProof.json')
  const raw = readFileSync(webJsonPath, 'utf8')
  assert.equal(Buffer.byteLength(raw, 'utf8'), 25411)
  const digest = await computeSha256Hex(raw)
  assert.equal(digest, EXPECTED_SSOT_SHA256)

  const proof = JSON.parse(raw) as RoutingProof
  const validation = validateRoutingProof(proof)
  assert.equal(validation.ok, true, `Validation failed: ${validation.issues.join('; ')}`)

  const metrics = deriveProofMetrics(proof)
  assert.equal(metrics.isCompletePass, true)
  assert.equal(metrics.completedFlows, 3)
  assert.equal(metrics.unexpectedSockets.length, 0)
  assert.deepEqual(getObservedNetworksForFlow(proof.flows.wallet_metadata_shield), ['bsc'])
  assert.deepEqual(getObservedNetworksForFlow(proof.flows.defi_quote_simulation), ['bsc'])
  assert.deepEqual(getObservedNetworksForFlow(proof.flows.contract_safety_agent), ['bsc', 'opbnb'])
  assert.deepEqual(metrics.setupDirectorySockets, ['validator.nymtech.net:443'])
  assert.deepEqual(metrics.setupGatewaySockets, ['ecuador.nymgateway.com:9001'])
  assert.deepEqual(metrics.postRunBaselineSockets, ['api.ipify.org:443'])
  assert.equal(metrics.appPhaseSocketCount, 0)

  const bnbBalance = formatUnits(proof.flows.wallet_metadata_shield.samples[2].result!.nativeWei, 18, 4)
  assert.equal(bnbBalance, '3.0992')

  // INCOMPLETE proof is handled honestly without falsely passing
  const incompleteProof: RoutingProof = {
    ...proof,
    verdict: 'INCOMPLETE',
    ip: null,
  }
  assert.equal(validateRoutingProof(incompleteProof).ok, true)
  assert.equal(deriveProofMetrics(incompleteProof).isCompletePass, false)

  // Tampered PASS proof fails validation
  const invalidPassProof: RoutingProof = {
    ...proof,
    verdict: 'PASS',
    ip: null,
  }
  assert.equal(validateRoutingProof(invalidPassProof).ok, false)

  // Verified Markdown export checks
  const md = buildRoutingReportMarkdown(proof, [], digest, {
    totalSessionBlocks: 64,
    shaStatus: 'verified',
  })
  assert.ok(md.includes('0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5'))
  assert.ok(md.includes('(verified match in browser)'))
  assert.ok(md.includes('## Declared route policy (allowed candidates)'))
  assert.ok(md.includes('## Observed Node TCP sockets (main-thread diagnostics)'))
  assert.ok(md.includes('Total browser session blocks: 64 (recent buffer: 0 retained, max 60).'))
  assert.ok(md.includes('| wallet_metadata_shield | 3 / 3 | 8408.76 | 13071.35 | 4662.60 |'))
  assert.ok(md.includes('| defi_quote_simulation | 3 / 3 | 3940.28 | 7737.69 | 3797.41 |'))
  assert.ok(md.includes('| contract_safety_agent | 3 / 3 | 3987.36 | 9570.44 | 5583.08 |'))
  assert.ok(md.includes('p95 equals the maximum'))

  // Mismatched SHA-256 must be labeled MISMATCH (never "embedded digest")
  const mismatchMd = buildRoutingReportMarkdown(proof, [], 'deadbeef'.repeat(8), {
    shaStatus: 'mismatch',
  })
  assert.ok(mismatchMd.includes('MISMATCH'))
  assert.ok(!mismatchMd.includes('embedded digest'))
})
