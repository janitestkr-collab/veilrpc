import { getTunnelState, setupMixTunnel } from '@nymproject/mix-fetch'
import { createPublicClient, custom, type PublicClient } from 'viem'
import { bsc, opBNB } from 'viem/chains'
import { endpoints, installLeakGuard, type Receipt } from './leakGuard.js'
import { IprFailoverRouter, type Health } from './iprFailover.js'
import {
  createNymRequestEngine,
  type AutoSendAdapter,
  type Network,
  type Query,
  type Trace,
} from './nymTransport.js'
import type { Jitter } from './trafficShaping.js'

export type VeilRoute =
  | { mode: 'auto' }
  | {
      mode: 'ordered'
      gateways: readonly string[]
      timeoutMs: number
      health?: ReadonlyMap<string, Health>
      allowedEntryGateways?: readonly string[]
    }
  | {
      /** Explicit offline test/consumer mode using a pre-built router double (zero live SDK calls). */
      mode: 'offline-router'
      router: IprFailoverRouter
    }
  | {
      /** Explicit offline test/consumer mode using a scripted non-HTTP response adapter. */
      mode: 'offline-auto'
      adapter: AutoSendAdapter
    }

export type VeilReaderOptions = {
  network: Network
  route: VeilRoute
  jitter?: Jitter
  /** Read eth_chainId over the configured route on startup and verify 56 (bsc) or 204 (opbnb). Default: true. */
  verifyChainId?: boolean
}

export type Eip1193ReadProvider = {
  request: (args: Query) => Promise<unknown>
}

export type VeilReaderReceipt = {
  readonly network: Network
  readonly expectedChainId: number
  readonly verifiedChainId: number | null
  readonly routeMode: VeilRoute['mode']
  readonly initialChainCheckCalls: number
  readonly trace: readonly Trace[]
  /**
   * Process-shared globalThis.fetch LeakGuard scope:
   * - While open, returns receipts observed since this session opened (shared across overlapping open sessions).
   * - On close(), freezes an immutable per-session snapshot so later activity or closing other sessions never mutates or zeros this session's receipt history.
   */
  readonly guardScope: 'process-shared-global-fetch'
  readonly guardReceipts: () => readonly Receipt[]
  readonly isClosed: () => boolean
}

export type VeilReader = {
  readonly provider: Eip1193ReadProvider
  readonly client: PublicClient
  readonly receipt: VeilReaderReceipt
  readonly close: () => Promise<void>
}

// Reference-counted process-shared session LeakGuard so concurrent VeilReader sessions never
// prematurely restore globalThis.fetch while another session is still active.
// Each session slices from its own startIndex and freezes an immutable receipt snapshot on release().
let activeGuard: ReturnType<typeof installLeakGuard> | null = null
let activeGuardRefs = 0

function cloneAndFreezeReceipts(source: readonly Receipt[]): readonly Receipt[] {
  return Object.freeze(source.map((r) => Object.freeze(structuredClone(r))))
}

function acquireSessionGuard() {
  if (activeGuardRefs === 0) {
    activeGuard = installLeakGuard()
  }
  const startIndex = activeGuard ? activeGuard.receipts.length : 0
  activeGuardRefs += 1
  let released = false
  let frozenReceipts: readonly Receipt[] | null = null
  return {
    receipts: () => {
      if (frozenReceipts !== null) return cloneAndFreezeReceipts(frozenReceipts)
      return activeGuard
        ? cloneAndFreezeReceipts(activeGuard.receipts.slice(startIndex))
        : Object.freeze([])
    },
    release() {
      if (released) return
      released = true
      frozenReceipts = activeGuard
        ? cloneAndFreezeReceipts(activeGuard.receipts.slice(startIndex))
        : Object.freeze([])
      activeGuardRefs = Math.max(0, activeGuardRefs - 1)
      if (activeGuardRefs === 0 && activeGuard) {
        const g = activeGuard
        activeGuard = null
        g.restore()
      }
    },
  }
}

export function activeVeilReaderSessions(): number {
  return activeGuardRefs
}

/**
 * Drop-in read-only EIP-1193 + viem reader backed by VeilRPC's Nym transport.
 * Shares one queue, one read-only allowlist (8 methods), one padding/jitter pipeline,
 * and zero direct-HTTP fallback paths.
 */
export async function createVeilReader(options: VeilReaderOptions): Promise<VeilReader> {
  const { network, route, jitter, verifyChainId = true } = options
  if (!Object.hasOwn(endpoints, network)) {
    throw new Error(`Unsupported VeilRPC network: ${String(network)}`)
  }
  const expectedChainId = network === 'bsc' ? 56 : 204
  const chain = network === 'bsc' ? bsc : opBNB

  let router: IprFailoverRouter | undefined
  let autoFetch: AutoSendAdapter | undefined

  if (route.mode === 'ordered') {
    if (!Array.isArray(route.gateways) || route.gateways.length === 0) {
      throw new RangeError('Ordered IPR route requires at least one trusted Nym IPR gateway')
    }
    router = new IprFailoverRouter({
      gateways: route.gateways,
      timeoutMs: route.timeoutMs,
      health: route.health,
      allowedEntryGateways: route.allowedEntryGateways,
    })
  } else if (route.mode === 'offline-router') {
    router = route.router
  } else if (route.mode === 'offline-auto') {
    autoFetch = route.adapter
  }

  const guardHandle = acquireSessionGuard()
  const trace: Trace[] = []
  let engine: ReturnType<typeof createNymRequestEngine> | null = null

  const close = async () => {
    try {
      if (engine) await engine.close()
    } finally {
      guardHandle.release()
    }
  }

  try {
    if (route.mode === 'auto') {
      await setupMixTunnel()
      const state = await getTunnelState()
      if (state.state !== 'ready') {
        throw new Error(`Nym mix tunnel not ready (state=${state.state})`)
      }
    }

    engine = createNymRequestEngine(network, trace, {
      router,
      jitter,
      validateParams: true,
      autoFetch,
    })

    const provider: Eip1193ReadProvider = {
      request(args: Query) {
        return engine!.request(args)
      },
    }

    const client = createPublicClient({
      chain,
      cacheTime: 0,
      transport: custom(provider, {
        key: `veil-${network}`,
        name: 'VeilRPC Read-Only Nym Provider',
        retryCount: 0,
      }),
    })

    let verifiedChainId: number | null = null
    let initialChainCheckCalls = 0
    if (verifyChainId) {
      initialChainCheckCalls = 1
      const rawChainId = await provider.request({ method: 'eth_chainId', params: [] })
      if (typeof rawChainId !== 'string' || !/^0x[0-9a-fA-F]+$/.test(rawChainId)) {
        throw new Error(`Invalid eth_chainId response: ${String(rawChainId)}`)
      }
      const parsedId = Number(BigInt(rawChainId))
      if (parsedId !== expectedChainId) {
        throw new Error(
          `Chain ID mismatch for ${network}: expected ${expectedChainId}, received ${parsedId}`,
        )
      }
      verifiedChainId = parsedId
    }

    const receipt: VeilReaderReceipt = {
      network,
      expectedChainId,
      verifiedChainId,
      routeMode: route.mode,
      initialChainCheckCalls,
      trace,
      guardScope: 'process-shared-global-fetch',
      guardReceipts: () => guardHandle.receipts(),
      isClosed: () => engine!.isClosed(),
    }

    return { provider, client, receipt, close }
  } catch (err) {
    await close()
    throw err
  }
}
