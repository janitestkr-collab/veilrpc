import { createHmac, randomBytes } from 'node:crypto'
import { isIP, type Socket } from 'node:net'
import dc from 'node:diagnostics_channel'
import { mixFetch } from '@nymproject/mix-fetch'
import { z } from 'zod'
import { flows } from './bnbFlows.js'
import { connect, type Clients, type Trace } from './nymTransport.js'
import {
  classify,
  directory,
  echoHosts,
  endpoints,
  installLeakGuard,
  ledger,
  rpcHosts,
  type Phase,
} from './leakGuard.js'

const ms = z.number().nonnegative()
const hash = z.string().regex(/^[0-9a-f]{64}$/)
const sample = z.object({
  elapsedMs: ms,
  error: z.string().nullable(),
  result: z.unknown(),
  requests: z.array(
    z.object({
      network: z.enum(['bsc', 'opbnb']),
      methods: z.array(z.string()).min(1),
      elapsedMs: ms,
      status: z.number().nullable(),
      ok: z.boolean(),
    }),
  ),
})
const summary = z.object({
  samples: z.array(sample),
  p50Ms: ms.nullable(),
  p95Ms: ms.nullable(),
  deltaMs: ms.nullable(),
  directRpcMs: z.null(),
})
const names = Object.keys(flows) as (keyof typeof flows)[]
const structure = z.object({
  version: z.literal(1),
  node: z.string(),
  timestamp: z.iso.datetime(),
  setupMs: ms,
  setupError: z.string().nullable(),
  targetRuns: z.number().int().min(1),
  ip: z
    .object({
      host: z.enum(echoHosts),
      direct: hash,
      viaNym: hash,
      different: z.boolean(),
      directMs: ms,
      viaNymMs: ms,
      deltaMs: z.number(),
    })
    .nullable(),
  errors: z.array(z.string()),
  ledger: z.array(
    z.object({
      route: z.enum(['mixnet', 'clearnet']),
      kind: z.string(),
      destination: z.string(),
      reason: z.string(),
    }),
  ),
  receipts: z.array(z.object({ event: z.literal('bypass-blocked'), host: z.string(), decisionMs: ms })),
  sockets: z.array(
    z.object({
      phase: z.enum(['setup', 'app', 'baseline']),
      host: z.string(),
      port: z.number(),
      kind: z.enum(['directory', 'gateway', 'baseline', 'unexpected', 'bypass']),
    }),
  ),
  flows: z.record(z.enum(names), summary),
  verdict: z.enum(['PASS', 'INCOMPLETE']),
})
type Report = z.infer<typeof structure>
export function percentiles(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b)
  const at = (q: number) => sorted[Math.ceil(q * sorted.length) - 1] ?? null
  const p50Ms = at(0.5),
    p95Ms = at(0.95)
  return {
    p50Ms,
    p95Ms,
    deltaMs: p50Ms === null || p95Ms === null ? null : p95Ms - p50Ms,
    directRpcMs: null,
  }
}
const uint = z.union([z.bigint().nonnegative(), z.string().regex(/^\d+$/)])
const address = z.string().regex(/^0x[\da-f]{40}$/i)
const digest = z.string().regex(/^0x[\da-f]{64}$/i)
const inspection = z.object({
  id: z.number(),
  address,
  blockNumber: uint,
  fromBlock: uint,
  codeHash: digest,
  codeBytes: z.number().positive(),
  implementation: address.nullable(),
  admin: address.nullable(),
  counts: z.object({
    Transfer: z.number().int().nonnegative(),
    Approval: z.number().int().nonnegative(),
  }),
})
const outputs = {
  wallet_metadata_shield: z
    .object({
      blockNumber: uint,
      owner: address,
      spender: address,
      nativeWei: uint,
      assets: z
        .array(
          z.object({ symbol: z.string(), address, balance: uint, allowance: uint, risk: z.string() }),
        )
        .length(4),
    })
    .refine(
      (r) =>
        r.assets
          .map((a) => a.symbol)
          .sort()
          .join(',') === 'CAKE,USDC,USDT,WBNB',
    ),
  defi_quote_simulation: z.object({
    pair: address,
    blockNumber: uint,
    reserveUSDT: uint,
    reserveWBNB: uint,
    quoteGasAtLatest: uint,
    digest,
    signed: z.literal(false),
    typedData: z.object({
      primaryType: z.literal('QuotePreview'),
      message: z.object({ amountIn: uint, amountOut: uint, blockNumber: uint }),
    }),
  }),
  contract_safety_agent: z
    .tuple([inspection, inspection])
    .refine(([b, o]) => b.id === 56 && o.id === 204),
}
function validTrial(name: keyof typeof flows, s: z.infer<typeof sample>) {
  if (
    s.error !== null ||
    !outputs[name].safeParse(s.result).success ||
    s.requests.some((t) => !t.ok || t.status !== 200)
  )
    return false
  const head = ['eth_chainId', 'eth_blockNumber']
  const inspection = [...head, 'eth_getCode', 'eth_getStorageAt', 'eth_getStorageAt', 'eth_getLogs']
  const expected = {
    wallet_metadata_shield: [...head, 'eth_getBalance', ...Array(8).fill('eth_call')],
    defi_quote_simulation: [...head, 'eth_call', 'eth_call', 'eth_estimateGas', 'eth_call'],
    contract_safety_agent: inspection,
  }
  const methods = (network: string) =>
    s.requests
      .filter((t) => t.network === network)
      .flatMap((t) => t.methods)
      .sort()
      .join(',')
  return (
    methods('bsc') === [...expected[name]].sort().join(',') &&
    methods('opbnb') === (name === 'contract_safety_agent' ? [...inspection].sort().join(',') : '')
  )
}
function passed(r: Report) {
  return (
    !r.setupError &&
    r.ip?.different === true &&
    r.ip.direct !== r.ip.viaNym &&
    r.receipts.length === rpcHosts.length &&
    rpcHosts.every((host) => r.receipts.some((x) => x.host === host && x.decisionMs < 1)) &&
    ['gateway', 'directory', 'baseline'].every((k) => r.sockets.some((s) => s.kind === k)) &&
    r.sockets.every((s) => !['unexpected', 'bypass'].includes(s.kind)) &&
    names.every(
      (name) =>
        r.flows[name].samples.length === r.targetRuns &&
        r.flows[name].samples.every((s) => validTrial(name, s)),
    )
  )
}
export const reportSchema = structure.refine((r) => {
  if ((r.verdict === 'PASS') !== passed(r)) return false
  if (JSON.stringify(r.ledger) !== JSON.stringify(ledger)) return false
  if (r.ip && r.ip.deltaMs !== r.ip.viaNymMs - r.ip.directMs) return false
  const gateway = r.sockets.find((s) => s.phase === 'setup' && s.port === 9001 && s.kind === 'gateway')
  const accepted = new Set(gateway ? [gateway.host + ':9001'] : [])
  if (r.sockets.some((s) => s.kind !== classify(s.host, s.port, s.phase, accepted))) return false
  if (r.verdict === 'PASS' && !r.sockets.some((s) => s.kind === 'baseline' && s.host === r.ip?.host))
    return false
  if (r.ip && r.ip.different !== (r.ip.direct !== r.ip.viaNym)) return false
  return names.every((n) => {
    const f = r.flows[n]
    const expected = percentiles(f.samples.filter((s) => s.error === null).map((s) => s.elapsedMs))
    return f.p50Ms === expected.p50Ms && f.p95Ms === expected.p95Ms && f.deltaMs === expected.deltaMs
  })
}, 'Inconsistent routing proof')
function message(e: unknown) {
  let cause = e
  for (let i = 0; i < 8 && cause instanceof Error && cause.cause; i++) cause = cause.cause
  return String(cause)
    .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, '[IP]')
    .replace(/(?:[a-f\d]{0,4}:){2,}[a-f\d:]*/gi, '[IP]')
    .slice(0, 300)
}
async function echo(host: string, viaNym: boolean, key: Buffer) {
  const start = performance.now()
  const response = await (viaNym ? mixFetch : fetch)('https://' + host + '/', {
    redirect: 'error',
    signal: AbortSignal.timeout(25000),
  })
  if (!response.ok) throw Error('Echo HTTP ' + response.status)
  const ip = (await response.text()).trim()
  const family = isIP(ip)
  if (!family) throw Error('Invalid echo body')
  const canonical = family === 6 ? new URL('http://[' + ip + ']/').hostname : ip
  return {
    hash: createHmac('sha256', key).update(canonical).digest('hex'),
    ms: performance.now() - start,
  }
}
export async function audit(targetRuns = 3) {
  const [major, minor] = process.versions.node.split('.').map(Number)
  if (!(major === 22 ? minor >= 17 : major === 24 ? minor >= 2 : major >= 25))
    throw Error('Need Node 22.17+ or 24.2+ socket diagnostics')
  if (!Number.isInteger(targetRuns) || targetRuns < 1 || targetRuns > 10)
    throw Error('Choose 1 to 10 rounds')
  const guard = installLeakGuard()
  const sockets: Report['sockets'] = []
  const gateways = new Set<string>()
  let phase: Phase = 'setup'
  const observe = (event: unknown) => {
    const { socket } = event as { socket: Socket }
    const opened = phase
    let host = ''
    socket.once('lookup', (_err, _address, _family, name) => {
      host = name
    })
    socket.once('connectionAttempt', (ip, port) => {
      host ||= ip
      // Setup runs alone. Accept one announced TLS gateway on its standard port.
      if (
        opened === 'setup' &&
        !gateways.size &&
        port === 9001 &&
        !rpcHosts.includes(host) &&
        host !== directory
      )
        gateways.add(host + ':' + port)
      sockets.push({ phase: opened, host, port, kind: classify(host, port, opened, gateways) })
    })
  }
  dc.subscribe('net.client.socket', observe)
  const trace: Trace[] = []
  const errors: string[] = []
  const reports = {} as Report['flows']
  let setupError: string | null = null,
    clients: Clients | undefined
  let ip: Report['ip'] = null
  const timestamp = new Date().toISOString()
  try {
    for (const url of Object.values(endpoints)) {
      await fetch(url).then(
        () => {
          throw Error('Guard failed')
        },
        (e) => {
          if (!e.receipt) throw e
        },
      )
    }
    const start = performance.now()
    let timer: NodeJS.Timeout | undefined
    try {
      clients = await Promise.race([
        connect(trace),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(Error('setupMixTunnel timeout after 100000 ms')), 100000)
        }),
      ])
    } catch (e) {
      setupError = message(e)
    } finally {
      clearTimeout(timer)
    }
    const setupMs = performance.now() - start
    phase = 'app'
    for (const name of names) {
      const samples: z.infer<typeof sample>[] = []
      for (let i = 0; clients && i < targetRuns; i++) {
        const begin = performance.now()
        let result: unknown = null,
          error: string | null = null
        try {
          result = await flows[name](clients)
        } catch (e) {
          error = message(e)
        }
        samples.push({ elapsedMs: performance.now() - begin, result, error, requests: trace.splice(0) })
        console.log(name, i + 1, error ?? 'ok', Math.round(samples.at(-1)!.elapsedMs), 'ms')
        if (error && samples.length >= 2 && samples.at(-2)?.error === error) break
      }
      reports[name] = {
        samples,
        ...percentiles(samples.filter((s) => !s.error).map((s) => s.elapsedMs)),
      }
    }
    if (clients) {
      const key = randomBytes(32)
      for (const host of echoHosts) {
        try {
          phase = 'app'
          const via = await echo(host, true, key)
          phase = 'baseline'
          const direct = await echo(host, false, key)
          ip = {
            host,
            direct: direct.hash,
            viaNym: via.hash,
            different: via.hash !== direct.hash,
            directMs: direct.ms,
            viaNymMs: via.ms,
            deltaMs: via.ms - direct.ms,
          }
          break
        } catch (e) {
          errors.push(phase + ' ' + host + ' ' + message(e))
        }
      }
      key.fill(0)
    }
    const report: Report = {
      version: 1,
      node: process.version,
      timestamp,
      targetRuns,
      setupMs,
      setupError,
      ip,
      errors,
      ledger: [...ledger],
      sockets,
      receipts: guard.receipts,
      flows: reports,
      verdict: 'INCOMPLETE',
    }
    if (passed(report)) report.verdict = 'PASS'
    return reportSchema.parse(report)
  } finally {
    dc.unsubscribe('net.client.socket', observe)
    guard.restore()
  }
}
export function markdown(r: Report) {
  const fmt = (ms: number | null) => (ms === null ? '—' : ms.toFixed(2))
  const lines = [
    '# VeilRPC routing report',
    '',
    '**' + r.verdict + '** · ' + r.timestamp + ' · Node ' + r.node,
    '',
    'Tunnel setup took ' + fmt(r.setupMs) + ' ms. ' + (r.setupError ?? ''),
    '',
    '## Outbound traffic',
    '',
    ...r.ledger.map((x) => '- ' + x.route + ' · ' + x.destination + ' — ' + x.reason),
    '',
    '## Source IP comparison',
    '',
    ...(r.ip
      ? [
          'Same service at https://' +
            r.ip.host +
            ' · addresses ' +
            (r.ip.different ? 'differ' : 'match'),
          '- Direct ' + fmt(r.ip.directMs) + ' ms · ' + r.ip.direct,
          '- Nym ' + fmt(r.ip.viaNymMs) + ' ms · ' + r.ip.viaNym,
          '- Nym minus direct ' + fmt(r.ip.deltaMs) + ' ms',
          '',
          'Fingerprints use HMAC-SHA256 with one discarded random key per run. Repeat the check to verify. Exit ownership is unverified.',
        ]
      : ['No matched IP evidence.']),
    ...r.errors,
    '',
    '## Bypass checks',
    '',
    ...r.receipts.map(
      (x) => '- ' + x.event + ' · ' + x.host + ' · ' + x.decisionMs.toFixed(4) + ' ms decision',
    ),
    ...r.sockets.map((x) => '- ' + x.phase + ' · ' + x.host + ':' + x.port + ' · ' + x.kind),
    '',
    'Global fetch blocks configured RPC hosts. net.client.socket observes new TCP attempts on this thread. Reused sockets, other threads, UDP and OS DNS are outside this check.',
    '',
    '## Successful flow latency in ms',
    '',
    '| Flow | Completed / requested | p50 | p95 | Δ p95 − p50 |',
    '|---|---:|---:|---:|---:|',
    ...names.map((n) => {
      const f = r.flows[n]
      return (
        '| ' +
        n +
        ' | ' +
        f.samples.filter((s) => !s.error).length +
        ' / ' +
        r.targetRuns +
        ' | ' +
        fmt(f.p50Ms) +
        ' | ' +
        fmt(f.p95Ms) +
        ' | ' +
        fmt(f.deltaMs) +
        ' |'
      )
    }),
    '',
    'Nearest rank on completed runs only. With three runs p95 is the maximum. ' +
      (r.verdict === 'PASS'
        ? 'In this Node audit run, the monitored sockets showed no direct connections to the configured RPC hosts. Only the IP echo had a direct comparison.'
        : 'This Node audit run was incomplete.') +
      ' No direct RPC latency was measured.',
    ...names.flatMap((n) =>
      r.flows[n].samples.flatMap((s, i) =>
        s.error ? ['- ' + n + ' trial ' + (i + 1) + ' · ' + s.error] : [],
      ),
    ),
    '',
    'The JSON contains individual request batches, read-only snapshots and exact timings. Empty proxy slots and short log windows do not establish contract safety.',
  ]
  return lines.join('\n') + '\n'
}
