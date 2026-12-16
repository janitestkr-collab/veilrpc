import type {
  BrowserLeakReceipt,
  EgressApi,
  MatrixProbeStatus,
} from './browserLeakGuard.ts'

const REPORT_EGRESS_APIS: readonly EgressApi[] = ['fetch', 'XHR', 'sendBeacon', 'EventSource']
const REPORT_RETENTION_LIMIT = 60

export const EXPECTED_SSOT_SHA256 =
  '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5'

export type FlowKey = 'wallet_metadata_shield' | 'defi_quote_simulation' | 'contract_safety_agent'

export type ShaStatus = 'checking' | 'verified' | 'mismatch' | 'error'

export interface ShaVerification {
  status: ShaStatus
  digest: string | null
  expected: string
  error: string | null
}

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
  result: T | null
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

export interface SsotValidationResult {
  ok: boolean
  issues: string[]
}

export interface FlowDerivedStat {
  completed: number
  total: number
  targetRuns: number
  networks: Array<'bsc' | 'opbnb'>
}

export interface DerivedProofMetrics {
  totalFlows: number
  completedFlows: number
  flowStats: Record<FlowKey, FlowDerivedStat>
  unexpectedSockets: RoutingProof['sockets']
  setupDirectorySockets: string[]
  setupGatewaySockets: string[]
  postRunBaselineSockets: string[]
  appPhaseSocketCount: number
  observedChains: Array<'bsc' | 'opbnb'>
  maxNodeDecisionMs: number | null
  ipDifferent: boolean
  isCompletePass: boolean
}

export interface MarkdownReportOptions {
  totalSessionBlocks?: number
  shaStatus?: ShaStatus
  matrixStatus?: MatrixProbeStatus
}

const HASH_64_RE = /^[0-9a-f]{64}$/
const FLOW_KEYS: readonly FlowKey[] = [
  'wallet_metadata_shield',
  'defi_quote_simulation',
  'contract_safety_agent',
]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function isNullableNonNegativeNumber(value: unknown): value is number | null {
  return value === null || isNonNegativeNumber(value)
}

export function validateRoutingProof(input: unknown): SsotValidationResult {
  const issues: string[] = []
  if (!isRecord(input)) {
    return { ok: false, issues: ['Routing proof root must be a JSON object'] }
  }

  if (input.version !== 1) issues.push('Unsupported proof version')
  if (typeof input.node !== 'string' || !input.node.trim()) issues.push('Missing Node runtime version')
  if (typeof input.timestamp !== 'string' || Number.isNaN(Date.parse(input.timestamp))) {
    issues.push('Invalid ISO timestamp')
  }
  if (!isNonNegativeNumber(input.setupMs)) issues.push('Invalid setupMs')
  if (input.setupError !== null && typeof input.setupError !== 'string') {
    issues.push('Invalid setupError')
  }
  if (typeof input.targetRuns !== 'number' || !Number.isInteger(input.targetRuns) || input.targetRuns < 1) {
    issues.push('Invalid targetRuns')
  }
  if (input.verdict !== 'PASS' && input.verdict !== 'INCOMPLETE') {
    issues.push('Verdict must be PASS or INCOMPLETE')
  }
  if (!Array.isArray(input.errors) || input.errors.some((e) => typeof e !== 'string')) {
    issues.push('Invalid errors list')
  }
  if (!Array.isArray(input.ledger)) {
    issues.push('Invalid ledger array')
  }
  if (!Array.isArray(input.receipts)) {
    issues.push('Invalid receipts array')
  } else {
    for (const r of input.receipts) {
      if (
        !isRecord(r) ||
        r.event !== 'bypass-blocked' ||
        typeof r.host !== 'string' ||
        !isNonNegativeNumber(r.decisionMs)
      ) {
        issues.push('Malformed bypass receipt entry')
        break
      }
    }
  }
  if (!Array.isArray(input.sockets)) {
    issues.push('Invalid sockets array')
  } else {
    for (const s of input.sockets) {
      if (
        !isRecord(s) ||
        !['setup', 'app', 'baseline'].includes(String(s.phase)) ||
        typeof s.host !== 'string' ||
        typeof s.port !== 'number' ||
        !['directory', 'gateway', 'baseline', 'unexpected', 'bypass'].includes(String(s.kind))
      ) {
        issues.push('Malformed observed socket entry')
        break
      }
    }
  }

  if (input.ip !== null) {
    if (!isRecord(input.ip)) {
      issues.push('Invalid ip evidence object')
    } else {
      if (typeof input.ip.host !== 'string' || !input.ip.host) issues.push('Missing ip.host')
      if (typeof input.ip.direct !== 'string' || !HASH_64_RE.test(input.ip.direct)) {
        issues.push('Invalid ip.direct HMAC digest')
      }
      if (typeof input.ip.viaNym !== 'string' || !HASH_64_RE.test(input.ip.viaNym)) {
        issues.push('Invalid ip.viaNym HMAC digest')
      }
      if (typeof input.ip.different !== 'boolean') issues.push('Invalid ip.different flag')
      if (!isNonNegativeNumber(input.ip.directMs) || !isNonNegativeNumber(input.ip.viaNymMs)) {
        issues.push('Invalid ip latency timings')
      }
      if (typeof input.ip.deltaMs !== 'number' || !Number.isFinite(input.ip.deltaMs)) {
        issues.push('Invalid ip.deltaMs')
      }
    }
  }

  if (!isRecord(input.flows)) {
    issues.push('Missing flows map')
  } else {
    for (const key of FLOW_KEYS) {
      const flow = input.flows[key]
      if (!isRecord(flow)) {
        issues.push(`Missing flow ${key}`)
        continue
      }
      if (!Array.isArray(flow.samples)) {
        issues.push(`Missing samples array for ${key}`)
      }
      if (
        !isNullableNonNegativeNumber(flow.p50Ms) ||
        !isNullableNonNegativeNumber(flow.p95Ms) ||
        !isNullableNonNegativeNumber(flow.deltaMs)
      ) {
        issues.push(`Invalid percentile numbers for ${key}`)
      }
      if (flow.directRpcMs !== null) {
        issues.push(`Flow ${key} directRpcMs must be null (fail-closed)`)
      }
    }
  }

  if (issues.length === 0) {
    const proof = input as unknown as RoutingProof
    if (proof.verdict === 'PASS') {
      const metrics = deriveProofMetrics(proof)
      if (!metrics.isCompletePass) {
        issues.push('Proof claims PASS without satisfying all pass invariants')
      }
    }
  }

  return { ok: issues.length === 0, issues }
}

export function getObservedNetworksForFlow(
  flow: FlowSummary<unknown>,
): Array<'bsc' | 'opbnb'> {
  const found = new Set<'bsc' | 'opbnb'>()
  for (const sample of flow.samples) {
    for (const req of sample.requests ?? []) {
      if (req.network === 'bsc' || req.network === 'opbnb') {
        found.add(req.network)
      }
    }
  }
  const ordered: Array<'bsc' | 'opbnb'> = []
  if (found.has('bsc')) ordered.push('bsc')
  if (found.has('opbnb')) ordered.push('opbnb')
  return ordered
}

export function deriveProofMetrics(proof: RoutingProof): DerivedProofMetrics {
  const flowStats = {} as Record<FlowKey, FlowDerivedStat>
  let completedFlows = 0
  const allChains = new Set<'bsc' | 'opbnb'>()

  for (const key of FLOW_KEYS) {
    const flow = proof.flows[key]
    const samples = flow?.samples ?? []
    const completed = samples.filter((s) => s.error === null && s.result !== null).length
    const networks = getObservedNetworksForFlow(flow)
    for (const net of networks) allChains.add(net)
    flowStats[key] = {
      completed,
      total: samples.length,
      targetRuns: proof.targetRuns,
      networks,
    }
    if (completed === proof.targetRuns && completed > 0) {
      completedFlows += 1
    }
  }

  const unexpectedSockets = proof.sockets.filter(
    (s) => s.kind === 'unexpected' || s.kind === 'bypass',
  )
  const setupDirectorySockets = [
    ...new Set(
      proof.sockets
        .filter((s) => s.phase === 'setup' && s.kind === 'directory')
        .map((s) => `${s.host}:${s.port}`),
    ),
  ]
  const setupGatewaySockets = [
    ...new Set(
      proof.sockets
        .filter((s) => s.phase === 'setup' && s.kind === 'gateway')
        .map((s) => `${s.host}:${s.port}`),
    ),
  ]
  const postRunBaselineSockets = [
    ...new Set(
      proof.sockets
        .filter((s) => s.phase === 'baseline' && s.kind === 'baseline')
        .map((s) => `${s.host}:${s.port}`),
    ),
  ]
  const appPhaseSocketCount = proof.sockets.filter((s) => s.phase === 'app').length

  const observedChains: Array<'bsc' | 'opbnb'> = []
  if (allChains.has('bsc')) observedChains.push('bsc')
  if (allChains.has('opbnb')) observedChains.push('opbnb')

  const maxNodeDecisionMs =
    proof.receipts.length > 0 ? Math.max(...proof.receipts.map((r) => r.decisionMs)) : null

  const ipDifferent = Boolean(
    proof.ip && proof.ip.different && proof.ip.direct !== proof.ip.viaNym,
  )

  const isCompletePass =
    proof.verdict === 'PASS' &&
    proof.setupError === null &&
    unexpectedSockets.length === 0 &&
    completedFlows === FLOW_KEYS.length &&
    ipDifferent &&
    proof.receipts.length > 0

  return {
    totalFlows: FLOW_KEYS.length,
    completedFlows,
    flowStats,
    unexpectedSockets,
    setupDirectorySockets,
    setupGatewaySockets,
    postRunBaselineSockets,
    appPhaseSocketCount,
    observedChains,
    maxNodeDecisionMs,
    ipDifferent,
    isCompletePass,
  }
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
  if (tail <= 0) {
    return value.length <= head ? value : `${value.slice(0, head)}...`
  }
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

export function formatDecisionMs(ms: number | null | undefined, digits = 2): string {
  if (ms === null || ms === undefined || Number.isNaN(ms)) return '—'
  const threshold = 10 ** -digits
  if (ms < threshold) {
    return `<${threshold.toFixed(digits)} ms`
  }
  return `${ms.toFixed(digits)} ms`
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
  options?: MarkdownReportOptions,
): string {
  const metrics = deriveProofMetrics(proof)
  const fmt = (ms: number | null) => (ms === null ? '—' : ms.toFixed(2))
  const totalSessionBlocks = Math.max(
    options?.totalSessionBlocks ?? browserReceipts.length,
    browserReceipts.length,
  )

  const flowRows = (
    [
      ['wallet_metadata_shield', proof.flows.wallet_metadata_shield],
      ['defi_quote_simulation', proof.flows.defi_quote_simulation],
      ['contract_safety_agent', proof.flows.contract_safety_agent],
    ] as const
  ).map(([name, f]) => {
    const okCount = f.samples.filter((s) => !s.error && s.result !== null).length
    return `| ${name} | ${okCount} / ${proof.targetRuns} | ${fmt(f.p50Ms)} | ${fmt(f.p95Ms)} | ${fmt(f.deltaMs)} |`
  })

  let shaLine: string
  if (options?.shaStatus === 'error') {
    shaLine = `SSOT SHA-256: computation error in browser (expected \`${EXPECTED_SSOT_SHA256}\`)`
  } else if (sha256Hex === null) {
    shaLine = `SSOT SHA-256: not computed yet (expected \`${EXPECTED_SSOT_SHA256}\`)`
  } else if (sha256Hex === EXPECTED_SSOT_SHA256) {
    shaLine = `SSOT SHA-256: \`${sha256Hex}\` (verified match in browser)`
  } else {
    shaLine = `SSOT SHA-256: \`${sha256Hex}\` (MISMATCH: expected \`${EXPECTED_SSOT_SHA256}\`)`
  }

  const matrixSection: string[] = []
  if (options?.matrixStatus) {
    const m = options.matrixStatus
    const apiSummary = REPORT_EGRESS_APIS.map((api) => `${api}: ${m.apiStates[api]}`).join(', ')
    matrixSection.push(
      `- Browser matrix check status: **${m.overall}** (${m.blockedCalls}/${m.totalChecks} blocked, ${m.unsupportedCalls} unsupported, ${m.errorCalls} errors; ${apiSummary})`,
    )
  }

  const lines = [
    '# VeilRPC combined routing report (saved Node audit + browser session)',
    '',
    `**${proof.verdict}** | Saved Node run ${proof.timestamp} | Node ${proof.node}`,
    '',
    `Tunnel setup took ${fmt(proof.setupMs)} ms${proof.setupError ? ` (setupError: ${proof.setupError})` : ''}.`,
    shaLine,
    '',
    '## Declared route policy (allowed candidates)',
    '',
    ...proof.ledger.map((x) => `- ${x.route} | ${x.destination} — ${x.reason}`),
    '',
    '## Observed Node TCP sockets (main-thread diagnostics)',
    '',
    `Pre-tunnel bootstrap (setup phase): directory ${metrics.setupDirectorySockets.join(', ') || 'none'}; entry gateway ${metrics.setupGatewaySockets.join(', ') || 'none'}.`,
    `App phase clearnet sockets observed: ${metrics.appPhaseSocketCount}. Post-run IP comparison (baseline phase): ${metrics.postRunBaselineSockets.join(', ') || 'none'}.`,
    '',
    ...(proof.sockets.length > 0
      ? proof.sockets.map((x) => `- ${x.phase} | ${x.host}:${x.port} | ${x.kind}`)
      : ['- No sockets recorded in this proof.']),
    '',
    '## Source IP comparison (single post-run echo, n=1)',
    '',
    ...(proof.ip
      ? [
          `Same service at https://${proof.ip.host} | addresses ${proof.ip.different ? 'differ' : 'match'}`,
          `- Direct ${fmt(proof.ip.directMs)} ms | ${proof.ip.direct}`,
          `- Nym (single run) ${fmt(proof.ip.viaNymMs)} ms | ${proof.ip.viaNym}`,
          `- Nym minus direct ${fmt(proof.ip.deltaMs)} ms`,
          '',
          'Fingerprints use HMAC-SHA256 with one discarded random key per run. Repeat the check to verify. Exit ownership is unverified.',
        ]
      : ['No matched IP evidence in this saved Node run.']),
    '',
    '## Bypass checks (saved Node audit)',
    '',
    ...(proof.receipts.length > 0
      ? proof.receipts.map(
          (x) => `- ${x.event} | ${x.host} | ${formatDecisionMs(x.decisionMs, 4)} decision`,
        )
      : ['- No Node bypass receipts recorded.']),
    '',
    '## Browser fail-closed guard receipts (this browser session)',
    '',
    `Total browser session blocks: ${totalSessionBlocks} (recent buffer: ${browserReceipts.length} retained, max ${REPORT_RETENTION_LIMIT}).`,
    ...matrixSection,
    ...(browserReceipts.length > 0
      ? browserReceipts.map(
          (r) =>
            `- ${r.event} | ${r.api} | ${r.host} | ${formatDecisionMs(r.decisionMs, 4)} (${r.timestamp})`,
        )
      : ['- No interactive browser bypass simulation triggered yet in this session.']),
    '',
    'In this browser session, installed wrappers on available global fetch, XMLHttpRequest.open, navigator.sendBeacon, and EventSource APIs block configured RPC hosts fail-closed (no live browser Nym tunnel is opened here). In the saved Node audit run, net.client.socket additionally observed TCP attempts on the main thread; reused sockets, worker threads, UDP, and OS DNS are outside that check.',
    '',
    '## Successful flow latency in ms (saved Node audit)',
    '',
    '| Flow | Completed / requested | p50 | p95 | Delta p95 - p50 |',
    '|---|---:|---:|---:|---:|',
    ...flowRows,
    '',
    `Nearest rank on completed runs only (${proof.targetRuns} requested per flow; for n=3 completed runs, p95 equals the maximum). In this saved Node audit run, observed BNB Chain RPC requests routed through Nym while direct RPC baselines were blocked fail-closed; only ${proof.ip?.host ?? 'the configured echo host'} had a post-run direct clearnet comparison.`,
    '',
    'Empty EIP-1967 implementation/admin slots and 2-block log windows do not establish complete contract safety. DeFi quote gas is an unsigned latest-state estimate.',
  ]
  return lines.join('\n') + '\n'
}
