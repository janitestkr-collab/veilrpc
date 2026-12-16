export type EgressApi = 'fetch' | 'XHR' | 'sendBeacon' | 'EventSource'

export interface BrowserLeakReceipt {
  id: string
  event: 'bypass-blocked'
  api: EgressApi
  host: string
  url: string
  decisionMs: number
  timestamp: string
}

export interface BrowserGuardHandle {
  readonly blockedHosts: () => string[]
  readonly receipts: () => BrowserLeakReceipt[]
  addBlockedHost: (hostOrUrl: string) => string | null
  resetCustomHosts: () => void
  clearReceipts: () => void
  subscribe: (listener: (receipt: BrowserLeakReceipt) => void) => () => void
  simulateLeak: (targetUrl?: string, apis?: readonly EgressApi[]) => Promise<BrowserLeakReceipt[]>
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

export function normalizeHost(raw: string): string {
  return raw.trim().toLowerCase().replace(/\.+$/, '')
}

export function extractHostSafe(input: unknown, baseHref = 'https://veilrpc.local/'): string | null {
  try {
    const raw =
      typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.href
          : typeof Request !== 'undefined' && input instanceof Request
            ? input.url
            : String(input ?? '')
    const trimmed = raw.trim()
    if (!trimmed) return null
    const parsed = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)
      ? new URL(trimmed)
      : trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')
        ? new URL(trimmed, baseHref)
        : new URL('https://' + trimmed)
    const host = normalizeHost(parsed.hostname)
    if (!host || !/^[a-z0-9.-]+$/.test(host) || host.includes('..')) return null
    return host
  } catch {
    return null
  }
}

export function normalizeUrlForProbe(input: string): string | null {
  const trimmed = input.trim()
  if (!trimmed || trimmed.length > 240) return null
  if (/[<>"'`\s]/.test(trimmed)) return null
  try {
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : 'https://' + trimmed
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null
    const host = normalizeHost(parsed.hostname)
    if (!host || !host.includes('.') || !/^[a-z0-9.-]+$/.test(host) || host.includes('..')) {
      return null
    }
    return parsed.href
  } catch {
    return null
  }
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
  const elapsed = performance.now() - startMs
  return {
    id: `br-${receiptCounter}-${Math.round(startMs * 1000)}`,
    event: 'bypass-blocked',
    api,
    host,
    url,
    decisionMs: Number(Math.max(0.001, elapsed).toFixed(4)),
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
    const host = extractHostSafe(h)
    if (host) customSet.add(host)
  }

  const allReceipts: BrowserLeakReceipt[] = []
  const listeners = new Set<(receipt: BrowserLeakReceipt) => void>()

  const isBlockedHost = (host: string | null): host is string =>
    host !== null && (defaultSet.has(host) || customSet.has(host))

  const recordBlock = (api: EgressApi, host: string, url: string, startMs: number): BrowserLeakReceipt => {
    const receipt = createReceipt(api, host, url, startMs)
    allReceipts.unshift(receipt)
    if (allReceipts.length > 60) allReceipts.length = 60
    for (const listener of listeners) listener(receipt)
    return receipt
  }

  const baseHref = env.location?.href ?? 'https://veilrpc.local/'

  // 1. Wrap fetch
  const originalFetch = env.fetch
  if (typeof originalFetch === 'function') {
    const guardedFetch: typeof fetch = (input, init) => {
      const start = performance.now()
      const rawUrl =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.href
            : typeof Request !== 'undefined' && input instanceof Request
              ? input.url
              : String(input)
      const host = extractHostSafe(rawUrl, baseHref)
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
      const rawUrl = url instanceof URL ? url.href : String(url)
      const host = extractHostSafe(rawUrl, baseHref)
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
      const rawUrl = url instanceof URL ? url.href : String(url)
      const host = extractHostSafe(rawUrl, baseHref)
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
      const rawUrl = url instanceof URL ? url.href : String(url)
      const host = extractHostSafe(rawUrl, baseHref)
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

  const simulateLeak = async (
    targetUrl = 'https://bsc-rpc.publicnode.com/',
    apis: readonly EgressApi[] = ['fetch', 'XHR', 'sendBeacon', 'EventSource'],
  ): Promise<BrowserLeakReceipt[]> => {
    const normalized = normalizeUrlForProbe(targetUrl) ?? 'https://bsc-rpc.publicnode.com/'
    const host = extractHostSafe(normalized, baseHref)
    if (!host || !isBlockedHost(host)) {
      throw new Error('Target host is not in the fail-closed deny list')
    }
    const produced: BrowserLeakReceipt[] = []
    const beforeCount = allReceipts.length

    for (const api of apis) {
      if (api === 'fetch' && typeof env.fetch === 'function') {
        try {
          await env.fetch(normalized, { method: 'POST', body: '{"jsonrpc":"2.0","method":"eth_blockNumber","id":1}' })
          throw new Error('Fail-closed breach: fetch was not blocked')
        } catch (err: unknown) {
          const maybe = err as { receipt?: BrowserLeakReceipt }
          if (maybe?.receipt) {
            produced.push(maybe.receipt)
          } else {
            throw err
          }
        }
      } else if (api === 'XHR' && typeof env.XMLHttpRequest === 'function') {
        try {
          const xhr = new env.XMLHttpRequest()
          xhr.open('POST', normalized, true)
          throw new Error('Fail-closed breach: XHR.open was not blocked')
        } catch (err: unknown) {
          const maybe = err as { receipt?: BrowserLeakReceipt }
          if (maybe?.receipt) {
            produced.push(maybe.receipt)
          } else {
            throw err
          }
        }
      } else if (api === 'sendBeacon' && typeof env.navigator?.sendBeacon === 'function') {
        const before = allReceipts[0]?.id
        const sent = env.navigator.sendBeacon(normalized, '{"probe":"clearnet-leak"}')
        if (sent) {
          throw new Error('Fail-closed breach: sendBeacon was not blocked')
        }
        if (allReceipts[0] && allReceipts[0].id !== before) {
          produced.push(allReceipts[0])
        }
      } else if (api === 'EventSource' && typeof env.EventSource === 'function') {
        try {
          const es = new env.EventSource(normalized)
          es.close?.()
          throw new Error('Fail-closed breach: EventSource was not blocked')
        } catch (err: unknown) {
          const maybe = err as { receipt?: BrowserLeakReceipt }
          if (maybe?.receipt) {
            produced.push(maybe.receipt)
          } else {
            throw err
          }
        }
      }
    }

    if (produced.length === 0 && allReceipts.length === beforeCount) {
      throw new Error('No browser egress APIs were available to test')
    }
    return produced
  }

  return {
    blockedHosts: () => [...defaultSet, ...customSet],
    receipts: () => [...allReceipts],
    addBlockedHost: (hostOrUrl: string) => {
      const url = normalizeUrlForProbe(hostOrUrl)
      const host = url ? extractHostSafe(url, baseHref) : null
      if (!host) return null
      if (!defaultSet.has(host)) customSet.add(host)
      return host
    },
    resetCustomHosts: () => {
      customSet.clear()
    },
    clearReceipts: () => {
      allReceipts.length = 0
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    simulateLeak,
    restore: () => {
      if (originalFetch) env.fetch = originalFetch
      if (XhrCtor?.prototype && originalXhrOpen) XhrCtor.prototype.open = originalXhrOpen
      if (navObj && originalSendBeacon) navObj.sendBeacon = originalSendBeacon
      if (OriginalEventSource) env.EventSource = OriginalEventSource
    },
  }
}
