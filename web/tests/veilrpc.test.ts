import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import {
  applySingleTargetProbeToMatrix,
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
  resolveBrowserGuardDisplay,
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

test('P0-2: subsequent single-target 3/4 error invalidates prior 8/8 matrix across state, dialog logic, and Markdown export', async () => {
  const webJsonPath = resolve(process.cwd(), 'src/data/routingProof.json')
  const raw = readFileSync(webJsonPath, 'utf8')
  const proof = JSON.parse(raw) as RoutingProof
  const digest = await computeSha256Hex(raw)

  const { env } = createMockBrowserEnv()
  const guard = installBrowserLeakGuard(env)
  try {
    // Step 1: Full 2-host x 4-API check succeeds (8/8 verified)
    const verifiedMatrix = await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
    assert.equal(verifiedMatrix.overall, 'verified')
    assert.equal(verifiedMatrix.blockedCalls, 8)
    assert.equal(verifiedMatrix.totalChecks, 8)

    // Step 2: Simulate regression where fetch stops blocking on BSC, then run single-target probe (3/4 error)
    env.fetch = (async () => new Response('leaked', { status: 200 })) as typeof fetch
    const failingBscReport = await guard.probeTarget('https://bsc-rpc.publicnode.com/')
    assert.equal(failingBscReport.status, 'error')
    assert.equal(failingBscReport.blockedCount, 3)
    assert.equal(failingBscReport.errorCount, 1)
    assert.equal(failingBscReport.totalChecks, 4)

    // Step 3: State reconciliation immediately invalidates prior 8/8 matrix
    const nextMatrix = applySingleTargetProbeToMatrix(verifiedMatrix, failingBscReport)
    assert.equal(nextMatrix.overall, 'not_run')
    assert.equal(nextMatrix.blockedCalls, 0)
    assert.deepEqual(nextMatrix.apiStates, {
      fetch: 'not_run',
      XHR: 'not_run',
      sendBeacon: 'not_run',
      EventSource: 'not_run',
    })

    // Step 4: Dialog display logic surfaces latest failure both with invalidated matrix AND even if stale 8/8 matrix is passed
    for (const matrixArg of [nextMatrix, verifiedMatrix]) {
      const display = resolveBrowserGuardDisplay(matrixArg, failingBscReport)
      assert.equal(display.overall, 'error')
      assert.equal(display.bannerTone, 'warn')
      assert.ok(display.bannerText.includes('bsc-rpc.publicnode.com'))
      assert.ok(display.bannerText.includes('3/4 blocked'))
      assert.ok(!display.bannerText.includes('8/8 calls blocked'))
      assert.equal(display.apiStates.fetch, 'error')
      assert.equal(display.apiStates.XHR, 'partial')
      assert.equal(display.apiStates.sendBeacon, 'partial')
      assert.equal(display.apiStates.EventSource, 'partial')
      assert.ok(
        Object.values(display.apiStates).every((st) => st !== 'verified'),
        `No API chip may remain Verified after a 3/4 error: ${JSON.stringify(display.apiStates)}`,
      )

      // Step 5: Combined Markdown export surfaces latest failure (never stale 8/8 or verified)
      const md = buildRoutingReportMarkdown(proof, guard.receipts(), digest, {
        totalSessionBlocks: guard.totalSessionBlocks(),
        shaStatus: 'verified',
        matrixStatus: matrixArg,
        lastTargetReport: failingBscReport,
      })
      assert.ok(md.includes('bsc-rpc.publicnode.com'))
      assert.ok(md.includes('**error** (3/4 blocked, 0 unsupported, 1 errors; fetch: error, XHR: partial, sendBeacon: partial, EventSource: partial)'))
      assert.ok(!md.includes('Browser matrix check status: **verified**'))
      assert.ok(!md.includes('8/8 blocked'))
    }
  } finally {
    guard.restore()
  }
})

test('P1-1B: core-parity schema validation rejects all 4 structural mutations with zero exceptions', () => {
  const webJsonPath = resolve(process.cwd(), 'src/data/routingProof.json')
  const raw = readFileSync(webJsonPath, 'utf8')
  const baseline = JSON.parse(raw) as RoutingProof

  // Mutation 1: Missing DeFi flow
  {
    const clone = structuredClone(baseline) as unknown as Record<string, unknown>
    delete (clone.flows as Record<string, unknown>).defi_quote_simulation
    const res = validateRoutingProof(clone)
    assert.equal(res.ok, false)
    assert.ok(res.issues.some((i) => i.includes('defi_quote_simulation')))
    const metrics = deriveProofMetrics(clone as unknown as RoutingProof)
    assert.equal(metrics.isCompletePass, false)
    assert.equal(metrics.completedFlows, 2)
  }

  // Mutation 2: Missing Wallet Run 3 assets
  {
    const clone = structuredClone(baseline) as unknown as {
      flows: { wallet_metadata_shield: { samples: Array<{ result: Record<string, unknown> }> } }
    }
    delete clone.flows.wallet_metadata_shield.samples[2].result.assets
    const res = validateRoutingProof(clone)
    assert.equal(res.ok, false)
    assert.ok(res.issues.some((i) => i.includes('wallet_metadata_shield')))
    const metrics = deriveProofMetrics(clone as unknown as RoutingProof)
    assert.equal(metrics.isCompletePass, false)
    assert.equal(metrics.flowStats.wallet_metadata_shield.completed, 2)
  }

  // Mutation 3: Missing 1 Node bypass receipt (only BSC present, opBNB missing)
  {
    const clone = structuredClone(baseline)
    clone.receipts = clone.receipts.slice(0, 1)
    const res = validateRoutingProof(clone)
    assert.equal(res.ok, false)
    const metrics = deriveProofMetrics(clone)
    assert.equal(metrics.isCompletePass, false)
  }

  // Mutation 4: Missing 1 Contract rpcRequest batch
  {
    const clone = structuredClone(baseline)
    clone.flows.contract_safety_agent.samples[0].requests.pop()
    const res = validateRoutingProof(clone)
    assert.equal(res.ok, false)
    const metrics = deriveProofMetrics(clone)
    assert.equal(metrics.isCompletePass, false)
    assert.equal(metrics.flowStats.contract_safety_agent.completed, 2)
  }
})

test('P1-1A & P1-1B & P0-2 TSX render checks: strict checking-state gating, invalid-SSOT short-circuit, and dialog 8/8->3/4 failure', async () => {
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { createServer } = await import('vite')

  const webJsonPath = resolve(process.cwd(), 'src/data/routingProof.json')
  const raw = readFileSync(webJsonPath, 'utf8')
  const proof = JSON.parse(raw) as RoutingProof
  const digest = await computeSha256Hex(raw)
  const hardenedRaw = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'), 'utf8')
  const hardenedDigest = await computeSha256Hex(hardenedRaw)

  const server = await createServer({
    root: process.cwd(),
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })

  try {
    const [{ PrivateInspector }, { RoutingReportDialog }, { MixnetTopology }, { App }] =
      await Promise.all([
        server.ssrLoadModule('/src/components/PrivateInspector.tsx'),
        server.ssrLoadModule('/src/components/RoutingReportDialog.tsx'),
        server.ssrLoadModule('/src/components/MixnetTopology.tsx'),
        server.ssrLoadModule('/src/App.tsx'),
      ])

    // 1. P1-1A: While shaStatus === 'checking', PrivateInspector must NOT show green success or 0 Observed Node RPC Leaks
    const checkingInspectorHtml = renderToStaticMarkup(
      createElement(PrivateInspector, {
        proof,
        activeFlow: 'wallet_metadata_shield',
        selectedRun: 2,
        onSelectRun: () => {},
        onTestBypassHost: async () => [],
        onResetCustom: () => {},
        sha256Hex: null,
        shaStatus: 'checking',
        ssotValid: true,
        browserReceiptCount: 0,
        totalSessionBlocks: 0,
      }),
    )
    assert.ok(checkingInspectorHtml.includes('inspector-status-banner-neutral'))
    assert.ok(checkingInspectorHtml.includes('Verifying saved Node Proof Bundle SHA-256 digest'))
    assert.ok(!checkingInspectorHtml.includes('0 Observed Node RPC Leaks'))

    // 2. P1-1A: While shaStatus === 'checking', RoutingReportDialog disables BOTH export buttons and avoids green 0 Observed Node Leaks badge
    const checkingDialogHtml = renderToStaticMarkup(
      createElement(RoutingReportDialog, {
        open: true,
        onClose: () => {},
        proof,
        rawProofJson: raw,
        browserReceipts: [],
        sha256Hex: null,
        shaStatus: 'checking',
        ssotValid: true,
      }),
    )
    assert.ok(checkingDialogHtml.includes('verifying SHA-256'))
    assert.ok(!checkingDialogHtml.includes('0 Observed Node Leaks'))
    assert.match(checkingDialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Combined MD/)
    assert.match(checkingDialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Node Proof JSON/)

    // 3. P1-1A: When shaStatus === 'verified', RoutingReportDialog scopes badge to 0 Observed Node Leaks and enables BOTH exports
    const verifiedDialogHtml = renderToStaticMarkup(
      createElement(RoutingReportDialog, {
        open: true,
        onClose: () => {},
        proof,
        rawProofJson: raw,
        rawHardenedJson: hardenedRaw,
        browserReceipts: [],
        sha256Hex: digest,
        shaStatus: 'verified',
        hardenedShaVerification: {
          status: 'verified',
          digest: hardenedDigest,
          expected: hardenedDigest,
          error: null,
        },
        ssotValid: true,
      }),
    )
    assert.ok(verifiedDialogHtml.includes('3/3 Flows Shielded, 0 Observed Node Leaks'))
    assert.doesNotMatch(verifiedDialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Combined MD/)
    assert.doesNotMatch(verifiedDialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Node Proof JSON/)

    // 3b. Zero internal jargon and accurate per-flow p50s across rendered App + MixnetTopology + Markdown
    const fullAppHtml = renderToStaticMarkup(
      createElement(App, {
        proofInput: proof,
        rawProofJson: raw,
        initialShaVerification: {
          status: 'verified',
          digest,
          expected: EXPECTED_SSOT_SHA256,
          error: null,
        },
      }),
    )
    const jargonRe = /\b(Blind G3|sloplint|Hallmark|SSOT|ATTACK-FIRST|ratchet|Stage 6)\b/i
    assert.equal(
      jargonRe.test(fullAppHtml.replace(/class="[^"]*"/g, '')),
      false,
      'Rendered App HTML must contain zero internal QA/harness jargon in visible text',
    )
    assert.equal(
      jargonRe.test(verifiedDialogHtml.replace(/class="[^"]*"/g, '')),
      false,
      'Rendered RoutingReportDialog HTML must contain zero internal jargon in visible text',
    )
    assert.ok(fullAppHtml.includes('Zero-Leak BNB Chain RPC over Nym Mixnet'))
    assert.ok(fullAppHtml.includes('constellation-edge'), 'Brand mark must use 3-node routing constellation SVG')
    assert.ok(fullAppHtml.includes('8.41s p50'))
    assert.ok(fullAppHtml.includes('3.94s p50'))
    assert.ok(fullAppHtml.includes('3.99s p50'))
    const defiTopoHtml = renderToStaticMarkup(
      createElement(MixnetTopology, {
        proof,
        activeFlow: 'defi_quote_simulation',
        leakFlashKey: 0,
        lastReceipt: null,
        totalBlockedCount: 2,
        ssotValid: true,
        shaStatus: 'verified',
      }),
    )
    assert.ok(defiTopoHtml.includes('p50 3.94s'))
    const agentTopoHtml = renderToStaticMarkup(
      createElement(MixnetTopology, {
        proof,
        activeFlow: 'contract_safety_agent',
        leakFlashKey: 0,
        lastReceipt: null,
        totalBlockedCount: 2,
        ssotValid: true,
        shaStatus: 'verified',
      }),
    )
    assert.ok(agentTopoHtml.includes('p50 3.99s'))

    // 4. P0-2: RoutingReportDialog with stale 8/8 matrix + newer 3/4 BSC error shows error banner and zero Verified chips
    const { env } = createMockBrowserEnv()
    const guard = installBrowserLeakGuard(env)
    try {
      const verifiedMatrix = await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
      env.fetch = (async () => new Response('leaked', { status: 200 })) as typeof fetch
      const bscErr = await guard.probeTarget('https://bsc-rpc.publicnode.com/')
      const supersededDialogHtml = renderToStaticMarkup(
        createElement(RoutingReportDialog, {
          open: true,
          onClose: () => {},
          proof,
          rawProofJson: raw,
          browserReceipts: guard.receipts(),
          sha256Hex: digest,
          shaStatus: 'verified',
          ssotValid: true,
          totalSessionBlocks: guard.totalSessionBlocks(),
          matrixStatus: verifiedMatrix,
          lastTargetReport: bscErr,
        }),
      )
      assert.ok(supersededDialogHtml.includes('proof-banner-warn'))
      assert.ok(supersededDialogHtml.includes('3/4 blocked'))
      assert.ok(!supersededDialogHtml.includes('8/8 calls blocked'))
      assert.ok(!supersededDialogHtml.includes('api-status-verified'))
      assert.ok(supersededDialogHtml.includes('api-status-error'))
    } finally {
      guard.restore()
    }

    // 5. P1-1B: All 4 invalid SSOT mutations render fail-closed fallbacks with ZERO exceptions across App, Inspector, Dialog, Topology
    const mutations: Array<{ name: string; build: () => unknown }> = [
      {
        name: 'missing DeFi flow',
        build: () => {
          const c = structuredClone(proof) as unknown as Record<string, unknown>
          delete (c.flows as Record<string, unknown>).defi_quote_simulation
          return c
        },
      },
      {
        name: 'missing Wallet Run 3 assets',
        build: () => {
          const c = structuredClone(proof) as unknown as {
            flows: { wallet_metadata_shield: { samples: Array<{ result: Record<string, unknown> }> } }
          }
          delete c.flows.wallet_metadata_shield.samples[2].result.assets
          return c
        },
      },
      {
        name: 'missing 1 Node bypass receipt',
        build: () => {
          const c = structuredClone(proof)
          c.receipts = c.receipts.slice(0, 1)
          return c
        },
      },
      {
        name: 'missing 1 Contract rpcRequest',
        build: () => {
          const c = structuredClone(proof)
          c.flows.contract_safety_agent.samples[0].requests.pop()
          return c
        },
      },
    ]

    for (const mut of mutations) {
      const badProof = mut.build()
      const appHtml = renderToStaticMarkup(
        createElement(App, {
          proofInput: badProof,
          rawProofJson: JSON.stringify(badProof),
        }),
      )
      assert.ok(
        appHtml.includes('Saved Node Proof Rejected'),
        `App must render fail-closed fallback for ${mut.name}`,
      )

      const inspectorHtml = renderToStaticMarkup(
        createElement(PrivateInspector, {
          proof: badProof as RoutingProof,
          activeFlow: 'wallet_metadata_shield',
          selectedRun: 2,
          onSelectRun: () => {},
          onTestBypassHost: async () => [],
          onResetCustom: () => {},
          sha256Hex: digest,
          shaStatus: 'verified',
          ssotValid: true,
          browserReceiptCount: 0,
        }),
      )
      assert.ok(
        inspectorHtml.includes('Proof Bundle validation failed'),
        `PrivateInspector must short-circuit fail-closed for ${mut.name}`,
      )

      const dialogHtml = renderToStaticMarkup(
        createElement(RoutingReportDialog, {
          open: true,
          onClose: () => {},
          proof: badProof as RoutingProof,
          rawProofJson: JSON.stringify(badProof),
          browserReceipts: [],
          sha256Hex: digest,
          shaStatus: 'verified',
          ssotValid: true,
        }),
      )
      assert.ok(
        dialogHtml.includes('failed structural validation'),
        `RoutingReportDialog must short-circuit fail-closed for ${mut.name}`,
      )
      assert.match(dialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Combined MD/)
      assert.match(dialogHtml, /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Node Proof JSON/)

      const topoHtml = renderToStaticMarkup(
        createElement(MixnetTopology, {
          proof: badProof as RoutingProof,
          activeFlow: 'wallet_metadata_shield',
          leakFlashKey: 0,
          lastReceipt: null,
          totalBlockedCount: 0,
          ssotValid: true,
          shaStatus: 'verified',
        }),
      )
      assert.ok(
        topoHtml.includes('Topology rendering halted'),
        `MixnetTopology must short-circuit fail-closed for ${mut.name}`,
      )
    }

    // 6. P1-1: Verify the 6 zero-throw / core-parity mutations also fail-closed across App, Inspector, Dialog, Topology with ZERO exceptions
    const parityMutations: Array<{ name: string; build: () => unknown }> = [
      {
        name: 'sockets[0].phase = { toString: null }',
        build: () => {
          const c = structuredClone(proof) as unknown as { sockets: Array<Record<string, unknown>> }
          c.sockets[0].phase = { toString: null }
          return c
        },
      },
      {
        name: 'sockets[0].kind = { toString: null }',
        build: () => {
          const c = structuredClone(proof) as unknown as { sockets: Array<Record<string, unknown>> }
          c.sockets[0].kind = { toString: null }
          return c
        },
      },
      {
        name: 'directory socket phase = ["setup"]',
        build: () => {
          const c = structuredClone(proof) as unknown as { sockets: Array<Record<string, unknown>> }
          c.sockets[0].phase = ['setup']
          return c
        },
      },
      {
        name: 'bare date timestamp "2026-12-16"',
        build: () => {
          const c = structuredClone(proof) as unknown as Record<string, unknown>
          c.timestamp = '2026-12-16'
          return c
        },
      },
      {
        name: 'extra unknown flow key in flows',
        build: () => {
          const c = structuredClone(proof) as unknown as { flows: Record<string, unknown> }
          c.flows.extra_unknown_flow = structuredClone(proof.flows.defi_quote_simulation)
          return c
        },
      },
      {
        name: 'non-safe integer counts.Transfer = 1e17',
        build: () => {
          const c = structuredClone(proof) as unknown as {
            flows: {
              contract_safety_agent: {
                samples: Array<{ result: Array<{ counts: { Transfer: number } }> }>
              }
            }
          }
          c.flows.contract_safety_agent.samples[0].result[0].counts.Transfer = 1e17
          return c
        },
      },
    ]

    for (const mut of parityMutations) {
      const badProof = mut.build()
      const appHtml = renderToStaticMarkup(
        createElement(App, {
          proofInput: badProof,
          rawProofJson: raw,
        }),
      )
      assert.ok(
        appHtml.includes('Saved Node Proof Rejected'),
        `App must render fail-closed fallback without throwing for ${mut.name}`,
      )
    }
  } finally {
    await server.close()
  }
})

test('P1-1: zero-throw core-parity validator rejects all 6 adversarial/non-parity inputs with valid:false and ZERO exceptions', () => {
  const webJsonPath = resolve(process.cwd(), 'src/data/routingProof.json')
  const raw = readFileSync(webJsonPath, 'utf8')
  const baseline = JSON.parse(raw) as RoutingProof

  const cases: Array<{ name: string; build: () => unknown }> = [
    {
      name: 'sockets[0].phase = { toString: null }',
      build: () => {
        const c = structuredClone(baseline) as unknown as { sockets: Array<Record<string, unknown>> }
        c.sockets[0].phase = { toString: null }
        return c
      },
    },
    {
      name: 'sockets[0].kind = { toString: null }',
      build: () => {
        const c = structuredClone(baseline) as unknown as { sockets: Array<Record<string, unknown>> }
        c.sockets[0].kind = { toString: null }
        return c
      },
    },
    {
      name: 'directory socket phase = ["setup"]',
      build: () => {
        const c = structuredClone(baseline) as unknown as { sockets: Array<Record<string, unknown>> }
        c.sockets[0].phase = ['setup']
        return c
      },
    },
    {
      name: 'bare date timestamp "2026-12-16"',
      build: () => {
        const c = structuredClone(baseline) as unknown as Record<string, unknown>
        c.timestamp = '2026-12-16'
        return c
      },
    },
    {
      name: 'extra unknown flow key in flows',
      build: () => {
        const c = structuredClone(baseline) as unknown as { flows: Record<string, unknown> }
        c.flows.extra_unknown_flow = structuredClone(baseline.flows.defi_quote_simulation)
        return c
      },
    },
    {
      name: 'Contract counts.Transfer = 1e17 (non-safe integer)',
      build: () => {
        const c = structuredClone(baseline) as unknown as {
          flows: {
            contract_safety_agent: {
              samples: Array<{ result: Array<{ counts: { Transfer: number } }> }>
            }
          }
        }
        c.flows.contract_safety_agent.samples[0].result[0].counts.Transfer = 1e17
        return c
      },
    },
  ]

  for (const tc of cases) {
    const mutated = tc.build()
    let result: ReturnType<typeof validateRoutingProof> | undefined
    assert.doesNotThrow(() => {
      result = validateRoutingProof(mutated)
    }, `validateRoutingProof threw on ${tc.name}`)
    assert.equal(result?.ok, false, `Expected ok:false for ${tc.name}`)
    assert.ok((result?.issues.length ?? 0) > 0, `Expected non-empty issues for ${tc.name}`)

    // Also ensure deriveProofMetrics never throws on { toString: null } payloads
    assert.doesNotThrow(() => {
      deriveProofMetrics(mutated as unknown as RoutingProof)
    }, `deriveProofMetrics threw on ${tc.name}`)
  }

  // Additional safe-integer and strict ISO-8601 checks
  {
    const c = structuredClone(baseline) as unknown as {
      flows: {
        contract_safety_agent: {
          samples: Array<{ result: Array<{ counts: { Approval: number } }> }>
        }
      }
    }
    c.flows.contract_safety_agent.samples[0].result[0].counts.Approval = 1e17
    assert.equal(validateRoutingProof(c).ok, false)
  }
  {
    const c = structuredClone(baseline) as unknown as Record<string, unknown>
    c.targetRuns = 1e17
    assert.equal(validateRoutingProof(c).ok, false)
  }
  {
    const c = structuredClone(baseline) as unknown as Record<string, unknown>
    c.timestamp = '2026-12-16T07:13:28'
    assert.equal(validateRoutingProof(c).ok, false)
  }
})

test('P0-2 async probe race guard: deferred SHA completion after BSC 3/4 error never overwrites body status, matrix, dialog, or Markdown with stale 8/8', async () => {
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { createServer } = await import('vite')

  const webJsonPath = resolve(process.cwd(), 'src/data/routingProof.json')
  const raw = readFileSync(webJsonPath, 'utf8')
  const proof = JSON.parse(raw) as RoutingProof
  const realDigestHex = await computeSha256Hex(raw)
  const realDigestBuf = await globalThis.crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(raw),
  )

  type VNode = { type: unknown; props: Record<string, unknown> }
  const isVNode = (x: unknown): x is VNode =>
    typeof x === 'object' && x !== null && 'type' in x && 'props' in x

  const extractText = (node: unknown): string => {
    if (typeof node === 'string' || typeof node === 'number') return String(node)
    if (Array.isArray(node)) return node.map(extractText).join('')
    if (isVNode(node)) return extractText(node.props.children)
    return ''
  }

  const findVNode = (node: unknown, predicate: (v: VNode) => boolean): VNode | null => {
    if (Array.isArray(node)) {
      for (const child of node) {
        const hit = findVNode(child, predicate)
        if (hit) return hit
      }
      return null
    }
    if (!isVNode(node)) return null
    if (predicate(node)) return node
    return findVNode(node.props.children, predicate)
  }

  // Minimal in-memory React hook host to execute real App.tsx state/effects/refs
  const slots: unknown[] = []
  let cursor = 0
  const pendingEffects: Array<{ idx: number; fn: () => void | (() => void) }> = []
  const effectCleanups = new Map<number, () => void>()
  const depsChanged = (prev: unknown[] | undefined, next: unknown[] | undefined) =>
    !prev || !next || prev.length !== next.length || prev.some((v, i) => !Object.is(v, next[i]))

  const mockReact = {
    Fragment: Symbol('Fragment'),
    createElement: (type: unknown, props: Record<string, unknown> | null, ...children: unknown[]) => ({
      type,
      props: { ...(props ?? {}), children: children.length <= 1 ? children[0] : children },
    }),
    useState: <T,>(initial: T | (() => T)) => {
      const idx = cursor++
      if (!(idx in slots)) {
        slots[idx] = typeof initial === 'function' ? (initial as () => T)() : initial
      }
      const setState = (next: T | ((prev: T) => T)) => {
        slots[idx] =
          typeof next === 'function' ? (next as (prev: T) => T)(slots[idx] as T) : next
      }
      return [slots[idx] as T, setState] as const
    },
    useRef: <T,>(initial: T) => {
      const idx = cursor++
      if (!(idx in slots)) {
        slots[idx] = { current: initial }
      }
      return slots[idx] as { current: T }
    },
    useMemo: <T,>(fn: () => T, deps?: unknown[]) => {
      const idx = cursor++
      const prev = slots[idx] as { value: T; deps?: unknown[] } | undefined
      if (!prev || depsChanged(prev.deps, deps)) {
        const value = fn()
        slots[idx] = { value, deps }
        return value
      }
      return prev.value
    },
    useCallback: <T extends Function>(fn: T, deps?: unknown[]) => {
      const idx = cursor++
      const prev = slots[idx] as { fn: T; deps?: unknown[] } | undefined
      if (!prev || depsChanged(prev.deps, deps)) {
        slots[idx] = { fn, deps }
        return fn
      }
      return prev.fn
    },
    useEffect: (fn: () => void | (() => void), deps?: unknown[]) => {
      const idx = cursor++
      const prev = slots[idx] as { deps?: unknown[] } | undefined
      if (!prev || depsChanged(prev.deps, deps)) {
        slots[idx] = { deps }
        pendingEffects.push({ idx, fn })
      }
    },
  }

  const jsxFactory = (type: unknown, props: Record<string, unknown>) => ({ type, props })
  ;(globalThis as Record<string, unknown>).__VEILRPC_TEST_REACT__ = {
    react: mockReact,
    jsxRuntime: {
      Fragment: mockReact.Fragment,
      jsx: jsxFactory,
      jsxs: jsxFactory,
      jsxDEV: jsxFactory,
    },
  }

  const mockReactPlugin = {
    name: 'veilrpc-test-mock-react',
    enforce: 'pre' as const,
    resolveId(id: string) {
      if (id === 'react') return '\0veilrpc-mock-react'
      if (id === 'react/jsx-runtime' || id === 'react/jsx-dev-runtime') {
        return '\0veilrpc-mock-jsx-runtime'
      }
      return null
    },
    load(id: string) {
      if (id === '\0veilrpc-mock-react') {
        return [
          'const r = globalThis.__VEILRPC_TEST_REACT__.react;',
          'export const useState = r.useState;',
          'export const useRef = r.useRef;',
          'export const useMemo = r.useMemo;',
          'export const useCallback = r.useCallback;',
          'export const useEffect = r.useEffect;',
          'export const createElement = r.createElement;',
          'export const Fragment = r.Fragment;',
          'export default r;',
        ].join('\n')
      }
      if (id === '\0veilrpc-mock-jsx-runtime') {
        return [
          'const j = globalThis.__VEILRPC_TEST_REACT__.jsxRuntime;',
          'export const Fragment = j.Fragment;',
          'export const jsx = j.jsx;',
          'export const jsxs = j.jsxs;',
          'export const jsxDEV = j.jsxDEV;',
        ].join('\n')
      }
      return null
    },
  }

  const appServer = await createServer({
    root: process.cwd(),
    logLevel: 'silent',
    plugins: [mockReactPlugin],
    ssr: { noExternal: ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime'] },
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })
  const realRenderServer = await createServer({
    root: process.cwd(),
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })

  const { env } = createMockBrowserEnv()
  const prevWindow = (globalThis as Record<string, unknown>).window
  const originalDigest = globalThis.crypto.subtle.digest.bind(globalThis.crypto.subtle)
  let deferredShaResolve: ((buf: ArrayBuffer) => void) | null = null
  let digestCalledResolve: (() => void) | null = null
  const resetDeferredSha = () => {
    deferredShaResolve = null
    return new Promise<void>((res) => {
      digestCalledResolve = res
    })
  }
  let digestCalledPromise = resetDeferredSha()

  try {
    ;(globalThis as Record<string, unknown>).window = env
    globalThis.crypto.subtle.digest = (async (algorithm: AlgorithmIdentifier, data: BufferSource) => {
      if (digestCalledResolve) {
        const notify = digestCalledResolve
        digestCalledResolve = null
        notify()
        return new Promise<ArrayBuffer>((resolve) => {
          deferredShaResolve = resolve
        })
      }
      return originalDigest(algorithm, data)
    }) as typeof globalThis.crypto.subtle.digest

    const [{ App }, { RoutingReportDialog: RealRoutingReportDialog }] = await Promise.all([
      appServer.ssrLoadModule('/src/App.tsx'),
      realRenderServer.ssrLoadModule('/src/components/RoutingReportDialog.tsx'),
    ])

    const renderApp = () => {
      cursor = 0
      const tree = App({
        proofInput: proof,
        rawProofJson: raw,
        initialShaVerification: {
          status: 'verified',
          digest: realDigestHex,
          expected: EXPECTED_SSOT_SHA256,
          error: null,
        },
      })
      while (pendingEffects.length > 0) {
        const eff = pendingEffects.shift()!
        effectCleanups.get(eff.idx)?.()
        const cleanup = eff.fn()
        if (typeof cleanup === 'function') {
          effectCleanups.set(eff.idx, cleanup)
        }
      }
      return tree
    }

    let tree = renderApp()

    // Step 1: Start full 8/8 guard check; pause inside computeSha256Hex after 8/8 matrix finishes
    const fullCheckBtn = findVNode(
      tree,
      (n) => n.type === 'button' && extractText(n).includes('Run Guard Check'),
    )
    assert.ok(fullCheckBtn, 'Run Guard Check button must exist')
    ;(fullCheckBtn.props.onClick as () => void)()
    await digestCalledPromise
    assert.ok(deferredShaResolve, 'Deferred SHA digest must be pending after 8/8 matrix')

    // Step 2: While SHA is pending, simulate fetch bypass regression and trigger BSC 3/4 error
    env.fetch = (async () => new Response('leaked', { status: 200 })) as typeof fetch
    tree = renderApp()
    const simBtn = findVNode(
      tree,
      (n) => n.type === 'button' && extractText(n).includes('Simulate Leak'),
    )
    assert.ok(simBtn, 'Simulate Leak button must exist')
    ;(simBtn.props.onClick as () => void)()
    await new Promise((r) => setTimeout(r, 25))

    // Verify 3/4 failure is active before deferred SHA resolves
    tree = renderApp()
    const preStatusNode = findVNode(tree, (n) => n.type === 'p' && n.props.role === 'status')
    assert.ok(preStatusNode, 'Body status must show BSC 3/4 failure before SHA resolves')
    assert.ok(extractText(preStatusNode).includes('3/4 blocked'))

    // Step 3: Resolve the stale deferred SHA promise from the earlier 8/8 check
    deferredShaResolve!(realDigestBuf)
    await new Promise((r) => setTimeout(r, 25))

    // Step 4: Assert body status, matrix, dialog banner/chips, and Markdown ALL remain on 3/4 failure with ZERO stale 8/8
    tree = renderApp()
    const postStatusNode = findVNode(tree, (n) => n.type === 'p' && n.props.role === 'status')
    assert.ok(postStatusNode, 'Body status must remain visible after stale SHA resolves')
    const bodyStatusText = extractText(postStatusNode)
    assert.equal(postStatusNode.props.className, 'probe-status probe-status-warn')
    assert.ok(bodyStatusText.includes('bsc-rpc.publicnode.com'), `Unexpected body status: ${bodyStatusText}`)
    assert.ok(bodyStatusText.includes('3/4 blocked'), `Unexpected body status: ${bodyStatusText}`)
    assert.ok(!bodyStatusText.includes('8/8'), `Stale 8/8 leaked into body status: ${bodyStatusText}`)
    assert.ok(
      !bodyStatusText.includes('check verified'),
      `Stale verified text leaked into body status: ${bodyStatusText}`,
    )

    // Ensure full-check button is no longer stuck busy
    const postFullCheckBtn = findVNode(
      tree,
      (n) => n.type === 'button' && extractText(n).includes('Run Guard Check'),
    )
    assert.ok(postFullCheckBtn, 'Full check button must return to idle label')
    assert.equal(postFullCheckBtn.props.disabled, false)

    // Extract live RoutingReportDialog props directly from App's rendered tree
    const dialogNode = findVNode(
      tree,
      (n) => typeof n.type === 'function' && 'matrixStatus' in n.props && 'lastTargetReport' in n.props,
    )
    assert.ok(dialogNode, 'RoutingReportDialog node must exist in App tree')
    const dialogMatrix = dialogNode.props.matrixStatus as { overall: string; blockedCalls: number }
    const dialogLastReport = dialogNode.props.lastTargetReport as {
      status: string
      blockedCount: number
      errorCount: number
      targetHost: string
    }
    assert.equal(dialogMatrix.overall, 'not_run')
    assert.equal(dialogMatrix.blockedCalls, 0)
    assert.equal(dialogLastReport.status, 'error')
    assert.equal(dialogLastReport.blockedCount, 3)
    assert.equal(dialogLastReport.errorCount, 1)
    assert.equal(dialogLastReport.targetHost, 'bsc-rpc.publicnode.com')

    // Render real RoutingReportDialog with App's exact post-race state
    const dialogHtml = renderToStaticMarkup(
      createElement(RealRoutingReportDialog, {
        ...(dialogNode.props as Record<string, unknown>),
        open: true,
      }),
    )
    assert.ok(dialogHtml.includes('proof-banner-warn'))
    assert.ok(dialogHtml.includes('3/4 blocked'))
    assert.ok(dialogHtml.includes('api-status-error'))
    assert.ok(!dialogHtml.includes('8/8 calls blocked'))
    assert.ok(!dialogHtml.includes('api-status-verified'))

    // Export Markdown with App's exact post-race state
    const md = buildRoutingReportMarkdown(
      proof,
      dialogNode.props.browserReceipts as Parameters<typeof buildRoutingReportMarkdown>[1],
      dialogNode.props.sha256Hex as string | null,
      {
        totalSessionBlocks: dialogNode.props.totalSessionBlocks as number,
        shaStatus: dialogNode.props.shaStatus as 'verified',
        matrixStatus: dialogNode.props.matrixStatus as Parameters<typeof buildRoutingReportMarkdown>[3]['matrixStatus'],
        lastTargetReport: dialogNode.props.lastTargetReport as Parameters<typeof buildRoutingReportMarkdown>[3]['lastTargetReport'],
      },
    )
    assert.ok(md.includes('bsc-rpc.publicnode.com'))
    assert.ok(
      md.includes(
        '**error** (3/4 blocked, 0 unsupported, 1 errors; fetch: error, XHR: partial, sendBeacon: partial, EventSource: partial)',
      ),
    )
    assert.ok(!md.includes('8/8 blocked'))
    assert.ok(!md.includes('Browser matrix check status: **verified**'))

    // Step 5: Also assert Reset invalidates an in-flight full check's deferred SHA
    digestCalledPromise = resetDeferredSha()
    const fullCheckBtn2 = findVNode(
      tree,
      (n) => n.type === 'button' && extractText(n).includes('Run Guard Check'),
    )
    ;(fullCheckBtn2!.props.onClick as () => void)()
    await digestCalledPromise
    tree = renderApp()
    const inspectorNode = findVNode(
      tree,
      (n) => typeof n.type === 'function' && typeof n.props.onResetCustom === 'function',
    )
    assert.ok(inspectorNode, 'PrivateInspector node must exist in App tree')
    ;(inspectorNode.props.onResetCustom as () => void)()
    deferredShaResolve!(realDigestBuf)
    await new Promise((r) => setTimeout(r, 25))

    tree = renderApp()
    assert.equal(
      findVNode(tree, (n) => n.type === 'p' && n.props.role === 'status'),
      null,
      'Stale full check must not repopulate body status after reset',
    )
  } finally {
    for (const cleanup of effectCleanups.values()) cleanup()
    globalThis.crypto.subtle.digest = originalDigest
    if (prevWindow === undefined) {
      delete (globalThis as Record<string, unknown>).window
    } else {
      ;(globalThis as Record<string, unknown>).window = prevWindow
    }
    delete (globalThis as Record<string, unknown>).__VEILRPC_TEST_REACT__
    await Promise.all([appServer.close(), realRenderServer.close()])
  }
})

test('P1-1 fail-closed SHA-256 display & export lock across checking, mismatch, error, and verified states', async () => {
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { createServer } = await import('vite')

  const webJsonPath = resolve(process.cwd(), 'src/data/routingProof.json')
  const raw = readFileSync(webJsonPath, 'utf8')
  const proof = JSON.parse(raw) as RoutingProof
  const digest = await computeSha256Hex(raw)
  const hardenedRaw = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'), 'utf8')
  const hardenedDigest = await computeSha256Hex(hardenedRaw)
  const localReviewRaw = readFileSync(resolve(process.cwd(), 'src/data/localReview.json'), 'utf8')
  const localReviewDigest = await computeSha256Hex(localReviewRaw)

  // Trailing whitespace mutation produces a valid JSON with a mismatched SHA-256 digest
  const tamperedRaw = `${raw} `
  const tamperedDigest = await computeSha256Hex(tamperedRaw)
  assert.notEqual(tamperedDigest, EXPECTED_SSOT_SHA256)

  const verifiedHardenedSha = {
    status: 'verified' as const,
    digest: hardenedDigest,
    expected: hardenedDigest,
    error: null,
  }
  const verifiedLocalReviewSha = {
    status: 'verified' as const,
    digest: localReviewDigest,
    expected: localReviewDigest,
    error: null,
  }

  const server = await createServer({
    root: process.cwd(),
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })

  try {
    const [{ App }, { PrivateInspector }, { RoutingReportDialog }] = await Promise.all([
      server.ssrLoadModule('/src/App.tsx'),
      server.ssrLoadModule('/src/components/PrivateInspector.tsx'),
      server.ssrLoadModule('/src/components/RoutingReportDialog.tsx'),
    ])

    const disabledMdRe = /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Combined MD/
    const disabledJsonRe = /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Node Proof JSON/
    const disabledHardenedRe = /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Hardened JSON/

    // 1. App checking state (even if offline receipts already resolved verified)
    const checkingAppHtml = renderToStaticMarkup(
      createElement(App, {
        proofInput: proof,
        rawProofJson: raw,
        initialShaVerification: {
          status: 'checking',
          digest: null,
          expected: EXPECTED_SSOT_SHA256,
          error: null,
        },
        initialHardenedShaVerification: verifiedHardenedSha,
        initialLocalReviewShaVerification: verifiedLocalReviewSha,
      }),
    )
    assert.ok(!checkingAppHtml.includes('SHA-256 verified'))
    assert.ok(!checkingAppHtml.includes('Verified live run metrics'))
    assert.ok(!/\bverified offline\b/i.test(checkingAppHtml))
    assert.ok(checkingAppHtml.includes('Verifying SHA-256'))
    assert.ok(checkingAppHtml.includes('aria-label="Live run metrics (verifying)"'))
    assert.match(checkingAppHtml, disabledMdRe)
    assert.match(checkingAppHtml, disabledJsonRe)
    assert.match(checkingAppHtml, disabledHardenedRe)

    // 2. App mismatch state (valid JSON + 1 trailing byte; hardened & local review verified)
    const mismatchAppHtml = renderToStaticMarkup(
      createElement(App, {
        proofInput: proof,
        rawProofJson: tamperedRaw,
        initialShaVerification: {
          status: 'mismatch',
          digest: tamperedDigest,
          expected: EXPECTED_SSOT_SHA256,
          error: 'Computed SHA-256 differs from expected Proof Bundle digest',
        },
        initialHardenedShaVerification: verifiedHardenedSha,
        initialLocalReviewShaVerification: verifiedLocalReviewSha,
      }),
    )
    assert.ok(!mismatchAppHtml.includes('SHA-256 verified'))
    assert.ok(!mismatchAppHtml.includes('Verified live run metrics'))
    assert.ok(!/\bverified offline\b/i.test(mismatchAppHtml))
    assert.ok(mismatchAppHtml.includes('SHA-256 mismatch — exports locked'))
    assert.ok(mismatchAppHtml.includes('aria-label="Unverified live run metrics"'))
    assert.match(mismatchAppHtml, disabledMdRe)
    assert.match(mismatchAppHtml, disabledJsonRe)
    assert.match(mismatchAppHtml, disabledHardenedRe)

    // 3. App error state (WebCrypto unavailable; hardened & local review verified)
    const errorAppHtml = renderToStaticMarkup(
      createElement(App, {
        proofInput: proof,
        rawProofJson: raw,
        initialShaVerification: {
          status: 'error',
          digest: null,
          expected: EXPECTED_SSOT_SHA256,
          error: 'WebCrypto subtle.digest unavailable',
        },
        initialHardenedShaVerification: verifiedHardenedSha,
        initialLocalReviewShaVerification: verifiedLocalReviewSha,
      }),
    )
    assert.ok(!errorAppHtml.includes('SHA-256 verified'))
    assert.ok(!errorAppHtml.includes('Verified live run metrics'))
    assert.ok(!/\bverified offline\b/i.test(errorAppHtml))
    assert.ok(errorAppHtml.includes('SHA-256 check unavailable'))
    assert.ok(errorAppHtml.includes('aria-label="Unverified live run metrics"'))
    assert.match(errorAppHtml, disabledMdRe)
    assert.match(errorAppHtml, disabledJsonRe)
    assert.match(errorAppHtml, disabledHardenedRe)

    // 4. App verified state (parent + hardened + local review verified)
    const verifiedAppHtml = renderToStaticMarkup(
      createElement(App, {
        proofInput: proof,
        rawProofJson: raw,
        initialShaVerification: {
          status: 'verified',
          digest,
          expected: EXPECTED_SSOT_SHA256,
          error: null,
        },
        initialHardenedShaVerification: verifiedHardenedSha,
        initialLocalReviewShaVerification: verifiedLocalReviewSha,
      }),
    )
    assert.ok(verifiedAppHtml.includes('SHA-256 verified'))
    assert.ok(verifiedAppHtml.includes('aria-label="Verified live run metrics"'))
    assert.ok(verifiedAppHtml.includes('hardening proofs verified offline'))
    assert.doesNotMatch(verifiedAppHtml, disabledMdRe)
    assert.doesNotMatch(verifiedAppHtml, disabledJsonRe)
    assert.doesNotMatch(verifiedAppHtml, disabledHardenedRe)

    // 5. PrivateInspector DeFi Quote & Contract Agent: "Verified offline" requires BOTH parent & hardened verified
    for (const flow of ['defi_quote_simulation', 'contract_safety_agent'] as const) {
      const bothOk = renderToStaticMarkup(
        createElement(PrivateInspector, {
          proof,
          activeFlow: flow,
          selectedRun: 2,
          onSelectRun: () => {},
          onTestBypassHost: async () => [],
          onResetCustom: () => {},
          sha256Hex: digest,
          shaStatus: 'verified',
          hardenedShaStatus: 'verified',
          ssotValid: true,
          browserReceiptCount: 0,
        }),
      )
      assert.ok(bothOk.includes('Verified offline'), `${flow} should show Verified offline when both verified`)
      assert.ok(bothOk.includes('4,096 B, 0 B spread'))
      assert.ok(bothOk.includes('4,096 B (0 B spread)'))

      const checkingCases: Array<['checking' | 'verified', 'checking' | 'verified']> = [
        ['checking', 'verified'],
        ['verified', 'checking'],
        ['checking', 'checking'],
      ]
      for (const [parentSt, hardenedSt] of checkingCases) {
        const html = renderToStaticMarkup(
          createElement(PrivateInspector, {
            proof,
            activeFlow: flow,
            selectedRun: 2,
            onSelectRun: () => {},
            onTestBypassHost: async () => [],
            onResetCustom: () => {},
            sha256Hex: parentSt === 'verified' ? digest : null,
            shaStatus: parentSt,
            hardenedShaStatus: hardenedSt,
            ssotValid: true,
            browserReceiptCount: 0,
          }),
        )
        assert.ok(
          !/\bverified offline\b/i.test(html),
          `${flow} (${parentSt}/${hardenedSt}) must not show Verified offline`,
        )
        assert.ok(html.includes('Checking offline proof'))
      }

      const failCases: Array<
        ['mismatch' | 'error' | 'verified', 'mismatch' | 'error' | 'verified']
      > = [
        ['mismatch', 'verified'],
        ['error', 'verified'],
        ['verified', 'mismatch'],
        ['verified', 'error'],
        ['mismatch', 'mismatch'],
      ]
      for (const [parentSt, hardenedSt] of failCases) {
        const html = renderToStaticMarkup(
          createElement(PrivateInspector, {
            proof,
            activeFlow: flow,
            selectedRun: 2,
            onSelectRun: () => {},
            onTestBypassHost: async () => [],
            onResetCustom: () => {},
            sha256Hex: parentSt === 'mismatch' ? tamperedDigest : parentSt === 'verified' ? digest : null,
            shaStatus: parentSt,
            hardenedShaStatus: hardenedSt,
            ssotValid: true,
            browserReceiptCount: 0,
          }),
        )
        assert.ok(
          !/\bverified offline\b/i.test(html),
          `${flow} (${parentSt}/${hardenedSt}) must not show Verified offline`,
        )
        assert.ok(html.includes('Unverified offline proof'))
      }
    }

    // 6. RoutingReportDialog: parent mismatch/checking/error locks Hardened JSON export even when hardened SHA matches
    for (const parentSt of ['checking', 'mismatch', 'error'] as const) {
      const html = renderToStaticMarkup(
        createElement(RoutingReportDialog, {
          open: true,
          onClose: () => {},
          proof,
          rawProofJson: parentSt === 'mismatch' ? tamperedRaw : raw,
          rawHardenedJson: hardenedRaw,
          browserReceipts: [],
          sha256Hex: parentSt === 'mismatch' ? tamperedDigest : null,
          shaStatus: parentSt,
          hardenedShaVerification: verifiedHardenedSha,
          localReviewShaVerification: verifiedLocalReviewSha,
          ssotValid: true,
        }),
      )
      assert.ok(!html.includes('SHA-256 verified'), `Dialog (${parentSt}) must not show SHA-256 verified`)
      assert.ok(!html.includes('export enabled'), `Dialog (${parentSt}) must not claim export enabled`)
      assert.match(html, disabledMdRe)
      assert.match(html, disabledJsonRe)
      assert.match(html, disabledHardenedRe)
    }
  } finally {
    await server.close()
  }
})

test('P1-1 R3 bidirectional export lock: live verified + hardened checking/mismatch/error locks all 3 exports and refuses handlers', async () => {
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { createServer } = await import('vite')

  const raw = readFileSync(resolve(process.cwd(), 'src/data/routingProof.json'), 'utf8')
  const proof = JSON.parse(raw) as RoutingProof
  const digest = await computeSha256Hex(raw)
  const hardenedRaw = readFileSync(resolve(process.cwd(), 'src/data/hardenedProof.json'), 'utf8')
  const hardenedDigest = await computeSha256Hex(hardenedRaw)
  const localReviewRaw = readFileSync(resolve(process.cwd(), 'src/data/localReview.json'), 'utf8')
  const localReviewDigest = await computeSha256Hex(localReviewRaw)

  // 1-byte appended hardened JSON: structurally identical JSON, mismatched SHA-256
  const tamperedHardenedRaw = `${hardenedRaw} `
  const tamperedHardenedDigest = await computeSha256Hex(tamperedHardenedRaw)
  assert.notEqual(tamperedHardenedDigest, hardenedDigest)

  const verifiedLiveSha = {
    status: 'verified' as const,
    digest,
    expected: EXPECTED_SSOT_SHA256,
    error: null,
  }
  const verifiedLocalReviewSha = {
    status: 'verified' as const,
    digest: localReviewDigest,
    expected: localReviewDigest,
    error: null,
  }

  type VNode = { type: unknown; props: Record<string, unknown> }
  const isVNode = (x: unknown): x is VNode =>
    typeof x === 'object' && x !== null && 'type' in x && 'props' in x
  const extractText = (node: unknown): string => {
    if (typeof node === 'string' || typeof node === 'number') return String(node)
    if (Array.isArray(node)) return node.map(extractText).join('')
    if (isVNode(node)) return extractText(node.props.children)
    return ''
  }
  const findVNode = (node: unknown, predicate: (v: VNode) => boolean): VNode | null => {
    if (Array.isArray(node)) {
      for (const child of node) {
        const hit = findVNode(child, predicate)
        if (hit) return hit
      }
      return null
    }
    if (!isVNode(node)) return null
    if (predicate(node)) return node
    return findVNode(node.props.children, predicate)
  }

  let slots: unknown[] = []
  let cursor = 0
  const mockReact = {
    Fragment: Symbol('Fragment'),
    createElement: (type: unknown, props: Record<string, unknown> | null, ...children: unknown[]) => ({
      type,
      props: { ...(props ?? {}), children: children.length <= 1 ? children[0] : children },
    }),
    useState: <T,>(initial: T | (() => T)) => {
      const idx = cursor++
      if (!(idx in slots)) {
        slots[idx] = typeof initial === 'function' ? (initial as () => T)() : initial
      }
      const setState = (next: T | ((prev: T) => T)) => {
        slots[idx] =
          typeof next === 'function' ? (next as (prev: T) => T)(slots[idx] as T) : next
      }
      return [slots[idx] as T, setState] as const
    },
    useRef: <T,>(initial: T) => {
      const idx = cursor++
      if (!(idx in slots)) slots[idx] = { current: initial }
      return slots[idx] as { current: T }
    },
    useMemo: <T,>(fn: () => T) => fn(),
    useCallback: <T extends Function>(fn: T) => fn,
    useEffect: () => {},
  }
  const jsxFactory = (type: unknown, props: Record<string, unknown>) => ({ type, props })
  ;(globalThis as Record<string, unknown>).__VEILRPC_R3_MOCK_REACT__ = {
    react: mockReact,
    jsxRuntime: {
      Fragment: mockReact.Fragment,
      jsx: jsxFactory,
      jsxs: jsxFactory,
      jsxDEV: jsxFactory,
    },
  }
  const mockReactPlugin = {
    name: 'veilrpc-r3-mock-react',
    enforce: 'pre' as const,
    resolveId(id: string) {
      if (id === 'react') return '\0veilrpc-r3-mock-react'
      if (id === 'react/jsx-runtime' || id === 'react/jsx-dev-runtime') {
        return '\0veilrpc-r3-mock-jsx-runtime'
      }
      return null
    },
    load(id: string) {
      if (id === '\0veilrpc-r3-mock-react') {
        return [
          'const r = globalThis.__VEILRPC_R3_MOCK_REACT__.react;',
          'export const useState = r.useState;',
          'export const useRef = r.useRef;',
          'export const useMemo = r.useMemo;',
          'export const useCallback = r.useCallback;',
          'export const useEffect = r.useEffect;',
          'export const createElement = r.createElement;',
          'export const Fragment = r.Fragment;',
          'export default r;',
        ].join('\n')
      }
      if (id === '\0veilrpc-r3-mock-jsx-runtime') {
        return [
          'const j = globalThis.__VEILRPC_R3_MOCK_REACT__.jsxRuntime;',
          'export const Fragment = j.Fragment;',
          'export const jsx = j.jsx;',
          'export const jsxs = j.jsxs;',
          'export const jsxDEV = j.jsxDEV;',
        ].join('\n')
      }
      return null
    },
  }

  const ssrServer = await createServer({
    root: process.cwd(),
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })
  const handlerServer = await createServer({
    root: process.cwd(),
    logLevel: 'silent',
    plugins: [mockReactPlugin],
    ssr: { noExternal: ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime'] },
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
  })

  const origCreateObjectURL = URL.createObjectURL
  let downloadCalls = 0
  URL.createObjectURL = () => {
    downloadCalls += 1
    throw new Error('Export handler must refuse download when hardened proof is not verified')
  }

  try {
    const [{ App }, { RoutingReportDialog: MockDialog }] = await Promise.all([
      ssrServer.ssrLoadModule('/src/App.tsx'),
      handlerServer.ssrLoadModule('/src/components/RoutingReportDialog.tsx'),
    ])

    const disabledMdRe = /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Combined MD/
    const disabledJsonRe = /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Node Proof JSON/
    const disabledHardenedRe = /<button[^>]*disabled=""[^>]*>[\s\S]*?Export Hardened JSON/

    const cases = [
      {
        status: 'checking' as const,
        rawHardened: hardenedRaw,
        verification: {
          status: 'checking' as const,
          digest: null,
          expected: hardenedDigest,
          error: null,
        },
        expectedNote: 'Verifying offline hardened receipt SHA-256 in browser before enabling verified exports.',
        expectedNoteClass: 'download-note-neutral',
      },
      {
        status: 'mismatch' as const,
        rawHardened: tamperedHardenedRaw,
        verification: {
          status: 'mismatch' as const,
          digest: tamperedHardenedDigest,
          expected: hardenedDigest,
          error: 'Computed SHA-256 differs from pinned hardened receipt digest',
        },
        expectedNote: 'Verified exports paused: offline hardened receipt SHA-256 mismatch.',
        expectedNoteClass: 'download-note-warn',
      },
      {
        status: 'error' as const,
        rawHardened: hardenedRaw,
        verification: {
          status: 'error' as const,
          digest: null,
          expected: hardenedDigest,
          error: 'WebCrypto subtle.digest unavailable',
        },
        expectedNote: 'Verified exports paused: offline hardened receipt SHA-256 check unavailable.',
        expectedNoteClass: 'download-note-warn',
      },
    ]

    for (const tc of cases) {
      // 1. SSR check through App with initialShaVerification='verified' and hardened checking/mismatch/error
      const appHtml = renderToStaticMarkup(
        createElement(App, {
          proofInput: proof,
          rawProofJson: raw,
          rawHardenedJson: tc.rawHardened,
          initialShaVerification: verifiedLiveSha,
          initialHardenedShaVerification: tc.verification,
          initialLocalReviewShaVerification: verifiedLocalReviewSha,
        }),
      )
      assert.match(appHtml, disabledMdRe, `MD button must be disabled when hardened=${tc.status}`)
      assert.match(appHtml, disabledJsonRe, `Node JSON button must be disabled when hardened=${tc.status}`)
      assert.match(appHtml, disabledHardenedRe, `Hardened JSON button must be disabled when hardened=${tc.status}`)
      assert.ok(appHtml.includes(tc.expectedNote), `Expected helper text for hardened=${tc.status}`)
      assert.ok(appHtml.includes(tc.expectedNoteClass), `Expected tone class for hardened=${tc.status}`)

      // 2. Direct handler invocation check: all 3 buttons are disabled AND click handlers refuse export
      slots = []
      cursor = 0
      const tree = MockDialog({
        open: true,
        onClose: () => {},
        proof,
        rawProofJson: raw,
        rawHardenedJson: tc.rawHardened,
        browserReceipts: [],
        sha256Hex: digest,
        shaStatus: 'verified',
        hardenedShaVerification: tc.verification,
        localReviewShaVerification: verifiedLocalReviewSha,
        ssotValid: true,
      })

      for (const label of ['Export Combined MD', 'Export Node Proof JSON', 'Export Hardened JSON']) {
        const btn = findVNode(
          tree,
          (n) => n.type === 'button' && extractText(n).includes(label),
        )
        assert.ok(btn, `${label} button must exist for hardened=${tc.status}`)
        assert.equal(btn.props.disabled, true, `${label} disabled prop must be true for hardened=${tc.status}`)
        assert.equal(typeof btn.props.onClick, 'function', `${label} onClick handler must exist`)
        ;(btn.props.onClick as () => void)()
      }
      assert.equal(downloadCalls, 0, `Handlers must refuse all exports when hardened=${tc.status}`)
    }

    // Control: when both live and hardened proofs are verified, all 3 buttons are enabled
    const bothVerifiedHtml = renderToStaticMarkup(
      createElement(App, {
        proofInput: proof,
        rawProofJson: raw,
        rawHardenedJson: hardenedRaw,
        initialShaVerification: verifiedLiveSha,
        initialHardenedShaVerification: {
          status: 'verified',
          digest: hardenedDigest,
          expected: hardenedDigest,
          error: null,
        },
        initialLocalReviewShaVerification: verifiedLocalReviewSha,
      }),
    )
    assert.doesNotMatch(bothVerifiedHtml, disabledMdRe)
    assert.doesNotMatch(bothVerifiedHtml, disabledJsonRe)
    assert.doesNotMatch(bothVerifiedHtml, disabledHardenedRe)
  } finally {
    URL.createObjectURL = origCreateObjectURL
    delete (globalThis as Record<string, unknown>).__VEILRPC_R3_MOCK_REACT__
    await Promise.all([ssrServer.close(), handlerServer.close()])
  }
})
