export type EgressApi = 'fetch' | 'XHR' | 'sendBeacon' | 'EventSource'

export const ALL_EGRESS_APIS = Object.freeze(['fetch', 'XHR', 'sendBeacon', 'EventSource'] as const)
export const RECEIPT_RETENTION_LIMIT = 60

export type ApiCheckStatus = 'not_run' | 'blocked' | 'unsupported' | 'error'
export type AggregatedGuardStatus = 'not_run' | 'verified' | 'partial' | 'unsupported' | 'error'

export interface BrowserLeakReceipt {
  id: string
  event: 'bypass-blocked'
  api: EgressApi
  host: string
  url: string
  decisionMs: number
  timestamp: string
}

export interface ApiCheckOutcome {
  api: EgressApi
  targetHost: string
  targetUrl: string
  status: ApiCheckStatus
  receipt: BrowserLeakReceipt | null
  error: string | null
}

export interface TargetLeakProbeReport {
  targetHost: string
  targetUrl: string
  outcomes: ApiCheckOutcome[]
  blockedCount: number
  unsupportedCount: number
  errorCount: number
  totalChecks: number
  maxDecisionMs: number | null
  status: Exclude<AggregatedGuardStatus, 'not_run'>
}

export interface MatrixProbeStatus {
  overall: AggregatedGuardStatus
  targets: TargetLeakProbeReport[]
  blockedCalls: number
  unsupportedCalls: number
  errorCalls: number
  totalChecks: number
  maxDecisionMs: number | null
  apiStates: Record<EgressApi, AggregatedGuardStatus>
}

export interface BrowserGuardHandle {
  readonly blockedHosts: () => string[]
  readonly receipts: () => BrowserLeakReceipt[]
  readonly totalSessionBlocks: () => number
  readonly receiptRetentionLimit: number
  addBlockedHost: (hostOrUrl: string) => string | null
  resetCustomHosts: () => void
  clearReceipts: () => void
  subscribe: (listener: (receipt: BrowserLeakReceipt) => void) => () => void
  simulateLeak: (targetUrl?: string, apis?: readonly EgressApi[]) => Promise<BrowserLeakReceipt[]>
  probeTarget: (targetUrl?: string, apis?: readonly EgressApi[]) => Promise<TargetLeakProbeReport>
  probeMatrix: (targetUrls: readonly string[], apis?: readonly EgressApi[]) => Promise<MatrixProbeStatus>
  restore: () => void
}

export const DEFAULT_BLOCKED_RPC_HOSTS = Object.freeze([
  'bsc-rpc.publicnode.com',
  'opbnb-mainnet-rpc.bnbchain.org',
  'bsc-dataseed.bnbchain.org',
  'bsc-dataseed1.bnbchain.org',
  'bsc-dataseed2.bnbchain.org',
  'bsc-dataseed1.defibit.io',
  'bsc-dataseed1.ninicoin.io',
  'opbnb-rpc.publicnode.com',
] as const)

export const DEFAULT_PROBE_TARGETS = Object.freeze([
  'https://bsc-rpc.publicnode.com/',
  'https://opbnb-mainnet-rpc.bnbchain.org/',
] as const)

export function createInitialMatrixStatus(
  targetCount: number = DEFAULT_PROBE_TARGETS.length,
): MatrixProbeStatus {
  return {
    overall: 'not_run',
    targets: [],
    blockedCalls: 0,
    unsupportedCalls: 0,
    errorCalls: 0,
    totalChecks: targetCount * ALL_EGRESS_APIS.length,
    maxDecisionMs: null,
    apiStates: {
      fetch: 'not_run',
      XHR: 'not_run',
      sendBeacon: 'not_run',
      EventSource: 'not_run',
    },
  }
}

export function applySingleTargetProbeToMatrix(
  priorMatrix: MatrixProbeStatus,
  report: TargetLeakProbeReport,
): MatrixProbeStatus {
  if (report.status === 'verified') {
    return priorMatrix
  }
  const targetCount =
    priorMatrix.targets.length > 0 ? priorMatrix.targets.length : DEFAULT_PROBE_TARGETS.length
  return createInitialMatrixStatus(targetCount)
}

export function normalizeHost(raw: string): string {
  return raw.trim().toLowerCase().replace(/\.+$/, '')
}

function isValidHostSyntax(host: string): boolean {
  if (!host || host.includes('..')) return false
  return /^(\[[0-9a-f:]+\]|[a-z0-9.-]+)$/.test(host)
}

function extractRawUrlString(input: unknown): string {
  if (typeof input === 'string') return input
  if (input instanceof URL) return input.href
  if (typeof Request !== 'undefined' && input instanceof Request) return input.url
  return String(input ?? '')
}

/**
 * Browser URL resolution contract used strictly by intercepted browser APIs
 * (fetch, XMLHttpRequest.open, navigator.sendBeacon, EventSource).
 * Resolves absolute, protocol-relative, URL/Request objects, and relative paths
 * against the active document base URL.
 */
export function resolveBrowserUrlHost(input: unknown, baseHref = 'https://veilrpc.local/'): string | null {
  try {
    const raw = extractRawUrlString(input).trim()
    if (!raw) return null
    const parsed = new URL(raw, baseHref)
    if (
      parsed.protocol !== 'http:' &&
      parsed.protocol !== 'https:' &&
      parsed.protocol !== 'ws:' &&
      parsed.protocol !== 'wss:'
    ) {
      return null
    }
    const host = normalizeHost(parsed.hostname)
    if (!isValidHostSyntax(host)) return null
    return host
  } catch {
    return null
  }
}

/**
 * User-supplied RPC host or http(s) URL input sanitizer.
 * Does NOT treat relative paths as hostnames and rejects non-HTTP(S) schemes.
 */
export function normalizeUrlForProbe(input: string): string | null {
  const trimmed = input.trim()
  if (!trimmed || trimmed.length > 240) return null
  if (/[<>"'`\s]/.test(trimmed)) return null
  if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) return null
  try {
    const hasScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)
    const candidate = hasScheme ? trimmed : 'https://' + trimmed
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null
    const host = normalizeHost(parsed.hostname)
    if (!host || !host.includes('.') || !isValidHostSyntax(host)) {
      return null
    }
    return parsed.href
  } catch {
    return null
  }
}

export function parseUserHostInput(input: string): string | null {
  const normalized = normalizeUrlForProbe(input)
  if (!normalized) return null
  try {
    const host = normalizeHost(new URL(normalized).hostname)
    return isValidHostSyntax(host) ? host : null
  } catch {
    return null
  }
}

/**
 * Backwards-compatible host extractor for URLs, Request/URL objects, and user hostnames.
 * Browser egress wrappers call resolveBrowserUrlHost directly so relative URLs resolve
 * strictly against location.href instead of being coerced into hostnames.
 */
export function extractHostSafe(input: unknown, baseHref = 'https://veilrpc.local/'): string | null {
  if (input instanceof URL || (typeof Request !== 'undefined' && input instanceof Request)) {
    return resolveBrowserUrlHost(input, baseHref)
  }
  const raw = String(input ?? '').trim()
  if (!raw) return null
  if (
    /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(raw) ||
    raw.startsWith('//') ||
    raw.startsWith('/') ||
    raw.startsWith('./') ||
    raw.startsWith('../') ||
    raw.startsWith('?') ||
    raw.startsWith('#')
  ) {
    return resolveBrowserUrlHost(raw, baseHref)
  }
  return parseUserHostInput(raw)
}

export function isValidEvmAddress(input: string): boolean {
  return /^0x[0-9a-fA-F]{40}$/.test(input.trim())
}

export interface BrowserEnvLike {
  fetch?: typeof fetch
  XMLHttpRequest?: typeof XMLHttpRequest
  navigator?: { sendBeacon?: (url: string | URL, data?: BodyInit | null) => boolean }
  EventSource?: typeof EventSource
  location?: { href?: string; origin?: string }
}

let receiptCounter = 0

function createReceipt(api: EgressApi, host: string, url: string, startMs: number): BrowserLeakReceipt {
  receiptCounter += 1
  const elapsed = Math.max(0, performance.now() - startMs)
  return {
    id: `br-${receiptCounter}-${Math.round(startMs * 1000)}`,
    event: 'bypass-blocked',
    api,
    host,
    url,
    decisionMs: Number(elapsed.toFixed(4)),
    timestamp: new Date().toISOString(),
  }
}

export function installBrowserLeakGuard(
  env: BrowserEnvLike = globalThis as unknown as BrowserEnvLike,
  extraHosts: readonly string[] = [],
): BrowserGuardHandle {
  const defaultSet = new Set(DEFAULT_BLOCKED_RPC_HOSTS.map(normalizeHost))
  const customSet = new Set<string>()
  for (const h of extraHosts) {
    const host = parseUserHostInput(h)
    if (host) customSet.add(host)
  }

  const allReceipts: BrowserLeakReceipt[] = []
  let sessionBlockTotal = 0
  const listeners = new Set<(receipt: BrowserLeakReceipt) => void>()

  const getBaseHref = (): string => env.location?.href ?? 'https://veilrpc.local/'

  const isBlockedHost = (host: string | null): host is string =>
    host !== null && (defaultSet.has(host) || customSet.has(host))

  const recordBlock = (api: EgressApi, host: string, url: string, startMs: number): BrowserLeakReceipt => {
    const receipt = createReceipt(api, host, url, startMs)
    sessionBlockTotal += 1
    allReceipts.unshift(receipt)
    if (allReceipts.length > RECEIPT_RETENTION_LIMIT) {
      allReceipts.length = RECEIPT_RETENTION_LIMIT
    }
    for (const listener of listeners) listener(receipt)
    return receipt
  }

  // 1. Wrap fetch
  const originalFetch = env.fetch
  if (typeof originalFetch === 'function') {
    const guardedFetch: typeof fetch = (input, init) => {
      const start = performance.now()
      const rawUrl = extractRawUrlString(input)
      const host = resolveBrowserUrlHost(input, getBaseHref())
      if (isBlockedHost(host)) {
        const receipt = recordBlock('fetch', host, rawUrl, start)
        return Promise.reject(
          Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [fetch]: ${host}`), {
            receipt,
            code: 'VEILRPC_BYPASS_BLOCKED',
          }),
        )
      }
      return originalFetch.call(env, input, init)
    }
    env.fetch = guardedFetch
  }

  // 2. Wrap XMLHttpRequest.prototype.open
  const XhrCtor = env.XMLHttpRequest
  const originalXhrOpen = XhrCtor?.prototype?.open
  if (XhrCtor?.prototype && typeof originalXhrOpen === 'function') {
    const guardedXhrOpen = function (
      this: XMLHttpRequest,
      method: string,
      url: string | URL,
      async?: boolean,
      username?: string | null,
      password?: string | null,
    ) {
      const start = performance.now()
      const rawUrl = extractRawUrlString(url)
      const host = resolveBrowserUrlHost(url, getBaseHref())
      if (isBlockedHost(host)) {
        const receipt = recordBlock('XHR', host, rawUrl, start)
        throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [XHR]: ${host}`), {
          receipt,
          code: 'VEILRPC_BYPASS_BLOCKED',
        })
      }
      return originalXhrOpen.call(this, method, url, async ?? true, username ?? null, password ?? null)
    }
    XhrCtor.prototype.open = guardedXhrOpen as typeof XMLHttpRequest.prototype.open
  }

  // 3. Wrap navigator.sendBeacon
  const navObj = env.navigator
  const originalSendBeacon = navObj?.sendBeacon
  if (navObj && typeof originalSendBeacon === 'function') {
    navObj.sendBeacon = (url: string | URL, data?: BodyInit | null): boolean => {
      const start = performance.now()
      const rawUrl = extractRawUrlString(url)
      const host = resolveBrowserUrlHost(url, getBaseHref())
      if (isBlockedHost(host)) {
        recordBlock('sendBeacon', host, rawUrl, start)
        return false
      }
      return originalSendBeacon.call(navObj, url, data)
    }
  }

  // 4. Wrap EventSource
  const OriginalEventSource = env.EventSource
  if (typeof OriginalEventSource === 'function') {
    const GuardedEventSource = function (
      this: EventSource,
      url: string | URL,
      eventSourceInitDict?: EventSourceInit,
    ) {
      const start = performance.now()
      const rawUrl = extractRawUrlString(url)
      const host = resolveBrowserUrlHost(url, getBaseHref())
      if (isBlockedHost(host)) {
        const receipt = recordBlock('EventSource', host, rawUrl, start)
        throw Object.assign(new Error(`VeilRPC fail-closed bypass-blocked [EventSource]: ${host}`), {
          receipt,
          code: 'VEILRPC_BYPASS_BLOCKED',
        })
      }
      return new OriginalEventSource(url, eventSourceInitDict)
    } as unknown as typeof EventSource
    GuardedEventSource.prototype = OriginalEventSource.prototype
    Object.defineProperties(GuardedEventSource, {
      CONNECTING: { value: OriginalEventSource.CONNECTING ?? 0 },
      OPEN: { value: OriginalEventSource.OPEN ?? 1 },
      CLOSED: { value: OriginalEventSource.CLOSED ?? 2 },
    })
    env.EventSource = GuardedEventSource
  }

  const probeTarget = async (
    targetUrl = 'https://bsc-rpc.publicnode.com/',
    apis: readonly EgressApi[] = ALL_EGRESS_APIS,
  ): Promise<TargetLeakProbeReport> => {
    const normalized = normalizeUrlForProbe(targetUrl)
    if (!normalized) {
      throw new Error('Invalid probe target URL')
    }
    const host = resolveBrowserUrlHost(normalized, getBaseHref())
    if (!host || !isBlockedHost(host)) {
      throw new Error('Target host is not in the fail-closed deny list')
    }

    const uniqueApis = [...new Set(apis)]
    const outcomes: ApiCheckOutcome[] = []

    for (const api of uniqueApis) {
      if (api === 'fetch') {
        if (typeof env.fetch !== 'function') {
          outcomes.push({
            api,
            targetHost: host,
            targetUrl: normalized,
            status: 'unsupported',
            receipt: null,
            error: 'fetch unavailable in this runtime',
          })
          continue
        }
        try {
          await env.fetch(normalized, {
            method: 'POST',
            body: '{"jsonrpc":"2.0","method":"eth_blockNumber","id":1}',
          })
          outcomes.push({
            api,
            targetHost: host,
            targetUrl: normalized,
            status: 'error',
            receipt: null,
            error: 'Fail-closed breach: fetch was not blocked',
          })
        } catch (err: unknown) {
          const maybe = err as { receipt?: BrowserLeakReceipt; message?: string }
          if (maybe?.receipt && maybe.receipt.api === 'fetch' && maybe.receipt.host === host) {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'blocked',
              receipt: maybe.receipt,
              error: null,
            })
          } else {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'error',
              receipt: null,
              error: maybe?.message ?? 'Unexpected fetch failure without guard receipt',
            })
          }
        }
      } else if (api === 'XHR') {
        if (typeof env.XMLHttpRequest !== 'function') {
          outcomes.push({
            api,
            targetHost: host,
            targetUrl: normalized,
            status: 'unsupported',
            receipt: null,
            error: 'XMLHttpRequest unavailable in this runtime',
          })
          continue
        }
        try {
          const xhr = new env.XMLHttpRequest()
          xhr.open('POST', normalized, true)
          outcomes.push({
            api,
            targetHost: host,
            targetUrl: normalized,
            status: 'error',
            receipt: null,
            error: 'Fail-closed breach: XHR.open was not blocked',
          })
        } catch (err: unknown) {
          const maybe = err as { receipt?: BrowserLeakReceipt; message?: string }
          if (maybe?.receipt && maybe.receipt.api === 'XHR' && maybe.receipt.host === host) {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'blocked',
              receipt: maybe.receipt,
              error: null,
            })
          } else {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'error',
              receipt: null,
              error: maybe?.message ?? 'Unexpected XHR failure without guard receipt',
            })
          }
        }
      } else if (api === 'sendBeacon') {
        if (typeof env.navigator?.sendBeacon !== 'function') {
          outcomes.push({
            api,
            targetHost: host,
            targetUrl: normalized,
            status: 'unsupported',
            receipt: null,
            error: 'navigator.sendBeacon unavailable in this runtime',
          })
          continue
        }
        try {
          const beforeTotal = sessionBlockTotal
          const sent = env.navigator.sendBeacon(normalized, '{"probe":"clearnet-leak"}')
          const latest = allReceipts[0] ?? null
          if (sent) {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'error',
              receipt: null,
              error: 'Fail-closed breach: sendBeacon was not blocked',
            })
          } else if (
            sessionBlockTotal > beforeTotal &&
            latest &&
            latest.api === 'sendBeacon' &&
            latest.host === host
          ) {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'blocked',
              receipt: latest,
              error: null,
            })
          } else {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'error',
              receipt: null,
              error: 'sendBeacon returned false without producing a guard receipt',
            })
          }
        } catch (err: unknown) {
          const maybe = err as { message?: string }
          outcomes.push({
            api,
            targetHost: host,
            targetUrl: normalized,
            status: 'error',
            receipt: null,
            error: maybe?.message ?? 'Unexpected sendBeacon error',
          })
        }
      } else if (api === 'EventSource') {
        if (typeof env.EventSource !== 'function') {
          outcomes.push({
            api,
            targetHost: host,
            targetUrl: normalized,
            status: 'unsupported',
            receipt: null,
            error: 'EventSource unavailable in this runtime',
          })
          continue
        }
        try {
          const es = new env.EventSource(normalized)
          es.close?.()
          outcomes.push({
            api,
            targetHost: host,
            targetUrl: normalized,
            status: 'error',
            receipt: null,
            error: 'Fail-closed breach: EventSource was not blocked',
          })
        } catch (err: unknown) {
          const maybe = err as { receipt?: BrowserLeakReceipt; message?: string }
          if (maybe?.receipt && maybe.receipt.api === 'EventSource' && maybe.receipt.host === host) {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'blocked',
              receipt: maybe.receipt,
              error: null,
            })
          } else {
            outcomes.push({
              api,
              targetHost: host,
              targetUrl: normalized,
              status: 'error',
              receipt: null,
              error: maybe?.message ?? 'Unexpected EventSource failure without guard receipt',
            })
          }
        }
      }
    }

    const blockedOutcomes = outcomes.filter((o) => o.status === 'blocked' && o.receipt !== null)
    const blockedCount = blockedOutcomes.length
    const unsupportedCount = outcomes.filter((o) => o.status === 'unsupported').length
    const errorCount = outcomes.filter((o) => o.status === 'error').length
    const maxDecisionMs =
      blockedOutcomes.length > 0
        ? Math.max(...blockedOutcomes.map((o) => o.receipt!.decisionMs))
        : null

    let status: TargetLeakProbeReport['status']
    if (errorCount > 0) {
      status = 'error'
    } else if (outcomes.length > 0 && blockedCount === outcomes.length) {
      status = 'verified'
    } else if (outcomes.length > 0 && unsupportedCount === outcomes.length) {
      status = 'unsupported'
    } else {
      status = 'partial'
    }

    return {
      targetHost: host,
      targetUrl: normalized,
      outcomes,
      blockedCount,
      unsupportedCount,
      errorCount,
      totalChecks: outcomes.length,
      maxDecisionMs,
      status,
    }
  }

  const probeMatrix = async (
    targetUrls: readonly string[],
    apis: readonly EgressApi[] = ALL_EGRESS_APIS,
  ): Promise<MatrixProbeStatus> => {
    const uniqueUrls = [...new Set(targetUrls)]
    const uniqueApis = [...new Set(apis)]
    const targets: TargetLeakProbeReport[] = []

    for (const url of uniqueUrls) {
      targets.push(await probeTarget(url, uniqueApis))
    }

    const blockedCalls = targets.reduce((sum, t) => sum + t.blockedCount, 0)
    const unsupportedCalls = targets.reduce((sum, t) => sum + t.unsupportedCount, 0)
    const errorCalls = targets.reduce((sum, t) => sum + t.errorCount, 0)
    const totalChecks = targets.reduce((sum, t) => sum + t.totalChecks, 0)
    const targetMaxes = targets
      .map((t) => t.maxDecisionMs)
      .filter((ms): ms is number => ms !== null)
    const maxDecisionMs = targetMaxes.length > 0 ? Math.max(...targetMaxes) : null

    const apiStates: Record<EgressApi, AggregatedGuardStatus> = {
      fetch: 'not_run',
      XHR: 'not_run',
      sendBeacon: 'not_run',
      EventSource: 'not_run',
    }

    for (const api of ALL_EGRESS_APIS) {
      const apiOutcomes = targets
        .map((t) => t.outcomes.find((o) => o.api === api))
        .filter((o): o is ApiCheckOutcome => Boolean(o))
      if (apiOutcomes.length === 0) {
        apiStates[api] = 'not_run'
      } else if (apiOutcomes.some((o) => o.status === 'error')) {
        apiStates[api] = 'error'
      } else if (apiOutcomes.every((o) => o.status === 'blocked')) {
        apiStates[api] = 'verified'
      } else if (apiOutcomes.every((o) => o.status === 'unsupported')) {
        apiStates[api] = 'unsupported'
      } else {
        apiStates[api] = 'partial'
      }
    }

    let overall: AggregatedGuardStatus
    if (totalChecks === 0) {
      overall = 'not_run'
    } else if (errorCalls > 0) {
      overall = 'error'
    } else if (blockedCalls === totalChecks) {
      overall = 'verified'
    } else if (unsupportedCalls === totalChecks) {
      overall = 'unsupported'
    } else {
      overall = 'partial'
    }

    return {
      overall,
      targets,
      blockedCalls,
      unsupportedCalls,
      errorCalls,
      totalChecks,
      maxDecisionMs,
      apiStates,
    }
  }

  const simulateLeak = async (
    targetUrl = 'https://bsc-rpc.publicnode.com/',
    apis: readonly EgressApi[] = ALL_EGRESS_APIS,
  ): Promise<BrowserLeakReceipt[]> => {
    const report = await probeTarget(targetUrl, apis)
    const firstError = report.outcomes.find((o) => o.status === 'error')
    if (firstError) {
      throw new Error(firstError.error ?? 'Fail-closed guard check failed')
    }
    const produced = report.outcomes
      .map((o) => o.receipt)
      .filter((r): r is BrowserLeakReceipt => r !== null)
    if (produced.length === 0) {
      throw new Error('No browser egress APIs were available to test')
    }
    return produced
  }

  return {
    blockedHosts: () => [...defaultSet, ...customSet],
    receipts: () => [...allReceipts],
    totalSessionBlocks: () => sessionBlockTotal,
    receiptRetentionLimit: RECEIPT_RETENTION_LIMIT,
    addBlockedHost: (hostOrUrl: string) => {
      const host = parseUserHostInput(hostOrUrl)
      if (!host) return null
      if (!defaultSet.has(host)) customSet.add(host)
      return host
    },
    resetCustomHosts: () => {
      customSet.clear()
    },
    clearReceipts: () => {
      allReceipts.length = 0
      sessionBlockTotal = 0
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    simulateLeak,
    probeTarget,
    probeMatrix,
    restore: () => {
      if (originalFetch) env.fetch = originalFetch
      if (XhrCtor?.prototype && originalXhrOpen) XhrCtor.prototype.open = originalXhrOpen
      if (navObj && originalSendBeacon) navObj.sendBeacon = originalSendBeacon
      if (OriginalEventSource) env.EventSource = OriginalEventSource
    },
  }
}
