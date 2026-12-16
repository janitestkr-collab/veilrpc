import type { BrowserLeakReceipt } from './browserLeakGuard.ts'

export const EXPECTED_SSOT_SHA256 =
  '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5'

export type FlowKey = 'wallet_metadata_shield' | 'defi_quote_simulation' | 'contract_safety_agent'

export interface WalletAsset {
  symbol: string
  address: string
  balance: string
  allowance: string
  risk: string
}

export interface WalletShieldResult {
  owner: string
  spender: string
  blockNumber: string
  nativeWei: string
  assets: WalletAsset[]
}

export interface DefiQuoteResult {
  pair: string
  blockNumber: string
  reserveUSDT: string
  reserveWBNB: string
  updatedAt: number
  quoteGasAtLatest: string
  typedData: {
    domain: { name: string; version: string; chainId: number }
    primaryType: string
    message: {
      router: string
      tokenIn: string
      tokenOut: string
      amountIn: string
      amountOut: string
      blockNumber: string
    }
  }
  digest: string
  signed: boolean
}

export interface ContractInspectionResult {
  id: number
  address: string
  fromBlock: string
  blockNumber: string
  codeBytes: number
  codeHash: string
  implementation: string | null
  admin: string | null
  counts: {
    Transfer: number
    Approval: number
  }
}

export interface RpcBatchTrace {
  network: 'bsc' | 'opbnb'
  methods: string[]
  elapsedMs: number
  status: number | null
  ok: boolean
}

export interface FlowSample<T> {
  elapsedMs: number
  error: string | null
  result: T
  requests: RpcBatchTrace[]
}

export interface FlowSummary<T> {
  samples: FlowSample<T>[]
  p50Ms: number | null
  p95Ms: number | null
  deltaMs: number | null
  directRpcMs: null
}

export interface RoutingProof {
  version: number
  node: string
  timestamp: string
  setupMs: number
  setupError: string | null
  targetRuns: number
  ip: {
    host: string
    direct: string
    viaNym: string
    different: boolean
    directMs: number
    viaNymMs: number
    deltaMs: number
  } | null
  errors: string[]
  ledger: Array<{
    route: 'clearnet' | 'mixnet'
    kind: string
    destination: string
    reason: string
  }>
  receipts: Array<{
    event: 'bypass-blocked'
    host: string
    decisionMs: number
  }>
  sockets: Array<{
    phase: 'setup' | 'app' | 'baseline'
    host: string
    port: number
    kind: 'directory' | 'gateway' | 'baseline' | 'unexpected' | 'bypass'
  }>
  flows: {
    wallet_metadata_shield: FlowSummary<WalletShieldResult>
    defi_quote_simulation: FlowSummary<DefiQuoteResult>
    contract_safety_agent: FlowSummary<[ContractInspectionResult, ContractInspectionResult]>
  }
  verdict: 'PASS' | 'INCOMPLETE'
}

export async function computeSha256Hex(rawText: string): Promise<string> {
  const bytes = new TextEncoder().encode(rawText)
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function formatUnits(rawWei: string, decimals = 18, precision = 4): string {
  try {
    const value = BigInt(rawWei)
    const base = 10n ** BigInt(decimals)
    const whole = value / base
    const frac = value % base
    const wholeFormatted = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    if (precision <= 0) return wholeFormatted
    const fracStr = frac.toString().padStart(decimals, '0').slice(0, precision)
    return `${wholeFormatted}.${fracStr}`
  } catch {
    return '0'
  }
}

export function formatCompactToken(rawWei: string, decimals = 18): string {
  try {
    const value = BigInt(rawWei)
    const base = 10n ** BigInt(decimals)
    const num = Number(value / (base / 100n)) / 100
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(2)}M`
    if (num >= 10_000) return `${Math.round(num).toLocaleString('en-US')}`
    if (num >= 100) return num.toLocaleString('en-US', { maximumFractionDigits: 2 })
    return formatUnits(rawWei, decimals, 4)
  } catch {
    return '0'
  }
}

export function shortHex(value: string, head = 6, tail = 4): string {
  if (value.length <= head + tail + 3) return value
  return `${value.slice(0, head)}...${value.slice(-tail)}`
}

export function formatMs(ms: number | null | undefined, digits = 0): string {
  if (ms === null || ms === undefined || Number.isNaN(ms)) return 'Blocked by design'
  return `${ms.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })} ms`
}

export function formatBlock(block: string): string {
  try {
    return BigInt(block).toLocaleString('en-US')
  } catch {
    return block
  }
}

export function buildRoutingReportMarkdown(
  proof: RoutingProof,
  browserReceipts: readonly BrowserLeakReceipt[],
  sha256Hex: string | null,
): string {
  const fmt = (ms: number | null) => (ms === null ? '—' : ms.toFixed(2))
  const flowRows = (
    [
      ['wallet_metadata_shield', proof.flows.wallet_metadata_shield],
      ['defi_quote_simulation', proof.flows.defi_quote_simulation],
      ['contract_safety_agent', proof.flows.contract_safety_agent],
    ] as const
  ).map(([name, f]) => {
    const okCount = f.samples.filter((s) => !s.error).length
    return `| ${name} | ${okCount} / ${proof.targetRuns} | ${fmt(f.p50Ms)} | ${fmt(f.p95Ms)} | ${fmt(f.deltaMs)} |`
  })

  const lines = [
    '# VeilRPC routing report',
    '',
    `**${proof.verdict}** | ${proof.timestamp} | Node ${proof.node}`,
    '',
    `Tunnel setup took ${fmt(proof.setupMs)} ms.`,
    `SSOT SHA-256: \`${sha256Hex ?? EXPECTED_SSOT_SHA256}\` (${sha256Hex === EXPECTED_SSOT_SHA256 ? 'verified in browser' : 'embedded digest'})`,
    '',
    '## Outbound traffic',
    '',
    ...proof.ledger.map((x) => `- ${x.route} | ${x.destination} — ${x.reason}`),
    '',
    '## Source IP comparison',
    '',
    ...(proof.ip
      ? [
          `Same service at https://${proof.ip.host} | addresses ${proof.ip.different ? 'differ' : 'match'}`,
          `- Direct ${fmt(proof.ip.directMs)} ms | ${proof.ip.direct}`,
          `- Nym ${fmt(proof.ip.viaNymMs)} ms | ${proof.ip.viaNym}`,
          `- Nym minus direct ${fmt(proof.ip.deltaMs)} ms`,
          '',
          'Fingerprints use HMAC-SHA256 with one discarded random key per run. Repeat the check to verify. Exit ownership is unverified.',
        ]
      : ['No matched IP evidence.']),
    '',
    '## Bypass checks (Node live audit)',
    '',
    ...proof.receipts.map((x) => `- ${x.event} | ${x.host} | ${x.decisionMs.toFixed(4)} ms decision`),
    ...proof.sockets.map((x) => `- ${x.phase} | ${x.host}:${x.port} | ${x.kind}`),
    '',
    '## Live browser fail-closed receipts (this session)',
    '',
    ...(browserReceipts.length > 0
      ? browserReceipts.map(
          (r) => `- ${r.event} | ${r.api} | ${r.host} | ${r.decisionMs.toFixed(4)} ms (${r.timestamp})`,
        )
      : ['- No interactive browser bypass simulation triggered yet in this session.']),
    '',
    'Global fetch, XMLHttpRequest.open, navigator.sendBeacon, and EventSource block configured RPC hosts fail-closed. Node audit additionally observes net.client.socket TCP attempts on the main thread; reused sockets, other threads, UDP, and OS DNS are outside the check.',
    '',
    '## Successful flow latency in ms',
    '',
    '| Flow | Completed / requested | p50 | p95 | Delta p95 - p50 |',
    '|---|---:|---:|---:|---:|',
    ...flowRows,
    '',
    'Nearest rank on completed runs only. With three runs (n=3), p95 equals the maximum. Every BNB Chain RPC call stays inside Nym; direct RPC baselines are intentionally blocked fail-closed. Only api.ipify.org has a direct clearnet comparison.',
    '',
    'Empty EIP-1967 proxy slots and 2-block log windows do not establish complete contract safety.',
  ]
  return lines.join('\n') + '\n'
}
