import { mixFetch, setupMixTunnel } from '@nymproject/mix-fetch'
import { createPublicClient, custom, type PublicClient } from 'viem'
import { bsc, opBNB } from 'viem/chains'
import { endpoints } from './leakGuard.js'

export type Network = keyof typeof endpoints
export type Trace = {
  network: Network
  methods: string[]
  elapsedMs: number
  status: number | null
  ok: boolean
}
const allowed = new Set([
  'eth_chainId',
  'eth_blockNumber',
  'eth_getBalance',
  'eth_call',
  'eth_estimateGas',
  'eth_getCode',
  'eth_getStorageAt',
  'eth_getLogs',
])
type Query = { method: string; params?: unknown }
type Pending = { query: Query; resolve: (value: unknown) => void; reject: (error: unknown) => void }

// Batch only same-turn reads on the same client. Each response must match an ID.
export function nymTransport(network: Network, trace: Trace[] = []) {
  if (!Object.hasOwn(endpoints, network)) throw Error('Unknown chain')
  const url = endpoints[network]
  let queue: Pending[] = []
  let sequence = 0
  async function flush() {
    const batch = queue
    queue = []
    const payload = batch.map(({ query }) => ({
      id: ++sequence,
      jsonrpc: '2.0',
      method: query.method,
      params: query.params ?? [],
    }))
    const start = performance.now()
    const entry: Trace = {
      network,
      methods: payload.map((q) => q.method),
      elapsedMs: 0,
      status: null,
      ok: false,
    }
    trace.push(entry)
    try {
      const response = await mixFetch(url, {
        method: 'POST',
        redirect: 'error',
        signal: AbortSignal.timeout(35000),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload.length === 1 ? payload[0] : payload),
      })
      entry.status = response.status
      if (!response.ok) throw Error(network + ' HTTP ' + response.status)
      const json = await response.json()
      const replies = Array.isArray(json) ? json : [json]
      const ordered = payload.map((req) => replies.find((reply) => reply?.id === req.id))
      if (replies.length !== payload.length || ordered.some((r) => r?.jsonrpc !== '2.0'))
        throw Error(network + ' malformed or unmatched JSON-RPC batch')
      for (const reply of ordered) {
        if (reply.error)
          throw Error(
            network + ' RPC ' + reply.error.code + ' ' + String(reply.error.message).slice(0, 180),
          )
        if (reply.result == null) throw Error(network + ' missing RPC result')
      }
      entry.ok = true
      batch.forEach((q, i) => q.resolve(ordered[i].result))
    } catch (error) {
      batch.forEach((q) => q.reject(error))
    } finally {
      entry.elapsedMs = performance.now() - start
    }
  }
  return custom(
    {
      request(query: Query) {
        if (!allowed.has(query.method)) return Promise.reject(Error('Read-only method refused'))
        return new Promise<unknown>((resolve, reject) => {
          queue.push({ query, resolve, reject })
          if (queue.length === 1) queueMicrotask(flush)
        })
      },
    },
    { key: 'nym-' + network, name: 'Nym mixFetch', retryCount: 0 },
  )
}
export async function connect(trace: Trace[] = []): Promise<Clients> {
  await setupMixTunnel()
  return {
    bsc: createPublicClient({ chain: bsc, cacheTime: 0, transport: nymTransport('bsc', trace) }),
    opbnb: createPublicClient({ chain: opBNB, cacheTime: 0, transport: nymTransport('opbnb', trace) }),
  }
}
export type Clients = Record<Network, PublicClient>
