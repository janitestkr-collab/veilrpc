export const endpoints = Object.freeze({
  bsc: 'https://bsc-rpc.publicnode.com',
  opbnb: 'https://opbnb-mainnet-rpc.bnbchain.org',
})
export const echoHosts = ['api.ipify.org', 'checkip.amazonaws.com', 'icanhazip.com'] as const
export const directory = 'validator.nymtech.net'
export const ledger = [
  {
    route: 'clearnet',
    kind: 'directory',
    destination: directory,
    reason: 'Discover network topology and exits before a tunnel exists',
  },
  {
    route: 'clearnet',
    kind: 'gateway',
    destination: 'Observed Nym entry WebSocket during isolated setup',
    reason: 'Transport encrypted packets to the entry gateway',
  },
  {
    route: 'clearnet',
    kind: 'baseline',
    destination: echoHosts.join(', '),
    reason: 'IP comparison only, after shielded requests',
  },
  { route: 'mixnet', kind: 'echo', destination: echoHosts.join(', '), reason: 'Observe the exit IP' },
  ...Object.entries(endpoints).map(([chain, destination]) => ({
    route: 'mixnet' as const,
    kind: 'rpc',
    destination,
    reason: chain + ' read-only JSON-RPC',
  })),
] as const
const normalize = (host: string) => host.toLowerCase().replace(/\.+$/, '')
export const rpcHosts = Object.values(endpoints).map((url) => new URL(url).hostname)
export type Receipt = { event: 'bypass-blocked'; host: string; decisionMs: number }
export type Phase = 'setup' | 'app' | 'baseline'
export function classify(host: string, port: number, phase: Phase, gateways: ReadonlySet<string>) {
  host = normalize(host)
  if (rpcHosts.includes(host)) return 'bypass'
  if (phase === 'baseline' && port === 443 && echoHosts.some((h) => h === host)) return 'baseline'
  if (host === directory && port === 443) return 'directory'
  if (gateways.has(host + ':' + port)) return 'gateway'
  return 'unexpected'
}
export function installLeakGuard(hosts: readonly string[] = rpcHosts) {
  const blocked = new Set([...rpcHosts, ...hosts.map(normalize)])
  const receipts: Receipt[] = []
  const original = globalThis.fetch
  const guarded: typeof fetch = (input, init) => {
    const start = performance.now()
    const url = new URL(input instanceof Request ? input.url : String(input))
    const host = normalize(url.hostname)
    if (blocked.has(host)) {
      const receipt: Receipt = Object.freeze({
        event: 'bypass-blocked',
        host,
        decisionMs: performance.now() - start,
      })
      receipts.push(receipt)
      return Promise.reject(
        Object.assign(new Error('bypass-blocked: ' + host), {
          receipt: Object.freeze({ ...receipt }),
        }),
      )
    }
    // Native fetch follows redirects internally, beyond the wrapper.
    return original(input, { ...init, redirect: 'error' })
  }
  globalThis.fetch = guarded
  return {
    receipts,
    restore() {
      if (globalThis.fetch !== guarded) throw Error('Global fetch changed during audit')
      globalThis.fetch = original
    },
  }
}
