import type {
  AggregatedGuardStatus,
  BrowserLeakReceipt,
  EgressApi,
  MatrixProbeStatus,
  TargetLeakProbeReport,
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
  completedRuns: number
  totalTargetRuns: number
  totalRpcCalls: number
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
  lastTargetReport?: TargetLeakProbeReport | null
}

export interface BrowserGuardDisplay {
  source: 'not_run' | 'matrix' | 'single_target'
  overall: AggregatedGuardStatus
  bannerTone: 'emerald' | 'neutral' | 'warn'
  bannerText: string
  apiStates: Record<EgressApi, AggregatedGuardStatus>
  markdownLine: string | null
  supersededPriorMatrix: boolean
}

export function resolveBrowserGuardDisplay(
  matrixStatus?: MatrixProbeStatus,
  lastTargetReport?: TargetLeakProbeReport | null,
): BrowserGuardDisplay {
  const emptyApiStates = (): Record<EgressApi, AggregatedGuardStatus> => ({
    fetch: 'not_run',
    XHR: 'not_run',
    sendBeacon: 'not_run',
    EventSource: 'not_run',
  })

  const buildSingleTargetApiStates = (
    report: TargetLeakProbeReport,
  ): Record<EgressApi, AggregatedGuardStatus> => {
    const states = emptyApiStates()
    for (const api of REPORT_EGRESS_APIS) {
      const outcome = report.outcomes.find((o) => o.api === api)
      if (!outcome) {
        states[api] = 'not_run'
      } else if (outcome.status === 'blocked') {
        // Single-host probe only verifies 1 host, never the 2-host 8/8 matrix
        states[api] = 'partial'
      } else if (outcome.status === 'unsupported') {
        states[api] = 'unsupported'
      } else if (outcome.status === 'error') {
        states[api] = 'error'
      } else {
        states[api] = 'not_run'
      }
    }
    return states
  }

  // P0-2: Any non-verified single-target outcome (error/partial/unsupported)
  // immediately supersedes any prior 8/8 matrix result.
  if (lastTargetReport && lastTargetReport.status !== 'verified') {
    const apiStates = buildSingleTargetApiStates(lastTargetReport)
    const supersededPriorMatrix = Boolean(matrixStatus && matrixStatus.overall === 'verified')
    const priorSuffix = supersededPriorMatrix ? ' (prior 8/8 matrix invalidated)' : ''
    let bannerText: string
    if (lastTargetReport.status === 'error') {
      bannerText = `Latest single-host browser guard error on ${lastTargetReport.targetHost}: ${lastTargetReport.errorCount} failure(s), ${lastTargetReport.blockedCount}/${lastTargetReport.totalChecks} blocked${priorSuffix}`
    } else if (lastTargetReport.status === 'unsupported') {
      bannerText = `Latest single-host browser guard unsupported on ${lastTargetReport.targetHost}: 0/${lastTargetReport.totalChecks} APIs available${priorSuffix}`
    } else {
      bannerText = `Latest single-host browser guard partial on ${lastTargetReport.targetHost}: ${lastTargetReport.blockedCount}/${lastTargetReport.totalChecks} blocked, ${lastTargetReport.unsupportedCount} unsupported${priorSuffix}`
    }
    const apiSummary = REPORT_EGRESS_APIS.map((api) => `${api}: ${apiStates[api]}`).join(', ')
    const markdownLine = `- Browser guard latest check (${lastTargetReport.targetHost}): **${lastTargetReport.status}** (${lastTargetReport.blockedCount}/${lastTargetReport.totalChecks} blocked, ${lastTargetReport.unsupportedCount} unsupported, ${lastTargetReport.errorCount} errors; ${apiSummary})${supersededPriorMatrix ? ' [prior 8/8 matrix invalidated]' : ''}`
    return {
      source: 'single_target',
      overall: lastTargetReport.status,
      bannerTone: 'warn',
      bannerText,
      apiStates,
      markdownLine,
      supersededPriorMatrix,
    }
  }

  if (matrixStatus && matrixStatus.overall !== 'not_run') {
    const apiStates: Record<EgressApi, AggregatedGuardStatus> = {
      fetch: matrixStatus.apiStates.fetch,
      XHR: matrixStatus.apiStates.XHR,
      sendBeacon: matrixStatus.apiStates.sendBeacon,
      EventSource: matrixStatus.apiStates.EventSource,
    }
    let bannerTone: 'emerald' | 'neutral' | 'warn'
    let bannerText: string
    if (matrixStatus.overall === 'verified') {
      bannerTone = 'emerald'
      bannerText = `Browser guard matrix verified: ${matrixStatus.blockedCalls}/${matrixStatus.totalChecks} calls blocked across ${matrixStatus.targets.length} RPC hosts`
    } else if (matrixStatus.overall === 'partial') {
      bannerTone = 'warn'
      bannerText = `Partial browser guard check: ${matrixStatus.blockedCalls}/${matrixStatus.totalChecks} blocked, ${matrixStatus.unsupportedCalls} unsupported`
    } else if (matrixStatus.overall === 'unsupported') {
      bannerTone = 'warn'
      bannerText = `Browser guard unsupported in this runtime: 0/${matrixStatus.totalChecks} APIs available`
    } else {
      bannerTone = 'warn'
      bannerText = `Browser guard check error: ${matrixStatus.errorCalls} failure(s), ${matrixStatus.blockedCalls}/${matrixStatus.totalChecks} blocked`
    }
    const apiSummary = REPORT_EGRESS_APIS.map((api) => `${api}: ${apiStates[api]}`).join(', ')
    const markdownLine = `- Browser matrix check status: **${matrixStatus.overall}** (${matrixStatus.blockedCalls}/${matrixStatus.totalChecks} blocked, ${matrixStatus.unsupportedCalls} unsupported, ${matrixStatus.errorCalls} errors; ${apiSummary})`
    return {
      source: 'matrix',
      overall: matrixStatus.overall,
      bannerTone,
      bannerText,
      apiStates,
      markdownLine,
      supersededPriorMatrix: false,
    }
  }

  if (lastTargetReport) {
    const apiStates = buildSingleTargetApiStates(lastTargetReport)
    const apiSummary = REPORT_EGRESS_APIS.map((api) => `${api}: ${apiStates[api]}`).join(', ')
    const bannerText = `Partial browser check (${lastTargetReport.blockedCount}/${lastTargetReport.totalChecks} blocked on ${lastTargetReport.targetHost}; run 2-host check for 8/8 matrix)`
    const markdownLine = `- Browser guard latest check (${lastTargetReport.targetHost}): **partial** (${lastTargetReport.blockedCount}/${lastTargetReport.totalChecks} blocked, ${lastTargetReport.unsupportedCount} unsupported, ${lastTargetReport.errorCount} errors; ${apiSummary})`
    return {
      source: 'single_target',
      overall: 'partial',
      bannerTone: 'neutral',
      bannerText,
      apiStates,
      markdownLine,
      supersededPriorMatrix: false,
    }
  }

  const totalChecks = matrixStatus?.totalChecks ?? 8
  const apiStates = emptyApiStates()
  const apiSummary = REPORT_EGRESS_APIS.map((api) => `${api}: ${apiStates[api]}`).join(', ')
  return {
    source: 'not_run',
    overall: 'not_run',
    bannerTone: 'neutral',
    bannerText: `Browser egress guard: Not Run yet in this session (0/${totalChecks} matrix checks)`,
    apiStates,
    markdownLine: matrixStatus
      ? `- Browser matrix check status: **not_run** (0/${totalChecks} blocked, 0 unsupported, 0 errors; ${apiSummary})`
      : null,
    supersededPriorMatrix: false,
  }
}

const HASH_64_RE = /^[0-9a-f]{64}$/
const ISO_DATETIME_RE =
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/
const UINT_RE = /^\d+$/
const ADDRESS_RE = /^0x[\da-f]{40}$/i
const DIGEST_RE = /^0x[\da-f]{64}$/i
const SOCKET_PHASES = ['setup', 'app', 'baseline'] as const
const SOCKET_KINDS = ['directory', 'gateway', 'baseline', 'unexpected', 'bypass'] as const
const FLOW_KEYS: readonly FlowKey[] = [
  'wallet_metadata_shield',
  'defi_quote_simulation',
  'contract_safety_agent',
]

const CORE_RPC_HOSTS = ['bsc-rpc.publicnode.com', 'opbnb-mainnet-rpc.bnbchain.org'] as const
const CORE_ECHO_HOSTS = ['api.ipify.org', 'checkip.amazonaws.com', 'icanhazip.com'] as const
const CORE_DIRECTORY_HOST = 'validator.nymtech.net'
const CORE_LEDGER = [
  {
    route: 'clearnet',
    kind: 'directory',
    destination: CORE_DIRECTORY_HOST,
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
    destination: CORE_ECHO_HOSTS.join(', '),
    reason: 'IP comparison only, after shielded requests',
  },
  {
    route: 'mixnet',
    kind: 'echo',
    destination: CORE_ECHO_HOSTS.join(', '),
    reason: 'Observe the exit IP',
  },
  {
    route: 'mixnet',
    kind: 'rpc',
    destination: 'https://bsc-rpc.publicnode.com',
    reason: 'bsc read-only JSON-RPC',
  },
  {
    route: 'mixnet',
    kind: 'rpc',
    destination: 'https://opbnb-mainnet-rpc.bnbchain.org',
    reason: 'opbnb read-only JSON-RPC',
  },
] as const

const RPC_HEAD_METHODS = ['eth_chainId', 'eth_blockNumber']
const CONTRACT_INSPECTION_METHODS = [
  ...RPC_HEAD_METHODS,
  'eth_getCode',
  'eth_getStorageAt',
  'eth_getStorageAt',
  'eth_getLogs',
]
const EXPECTED_BSC_METHODS: Record<FlowKey, string> = {
  wallet_metadata_shield: [...RPC_HEAD_METHODS, 'eth_getBalance', ...Array(8).fill('eth_call')]
    .sort()
    .join(','),
  defi_quote_simulation: [
    ...RPC_HEAD_METHODS,
    'eth_call',
    'eth_call',
    'eth_estimateGas',
    'eth_call',
  ]
    .sort()
    .join(','),
  contract_safety_agent: [...CONTRACT_INSPECTION_METHODS].sort().join(','),
}
const EXPECTED_OPBNB_METHODS: Record<FlowKey, string> = {
  wallet_metadata_shield: '',
  defi_quote_simulation: '',
  contract_safety_agent: [...CONTRACT_INSPECTION_METHODS].sort().join(','),
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function isNullableNonNegativeNumber(value: unknown): value is number | null {
  return value === null || isNonNegativeNumber(value)
}

function isUintString(value: unknown): value is string {
  return typeof value === 'string' && UINT_RE.test(value)
}

function isHexAddress(value: unknown): value is string {
  return typeof value === 'string' && ADDRESS_RE.test(value)
}

function isHexDigest(value: unknown): value is string {
  return typeof value === 'string' && DIGEST_RE.test(value)
}

function isSocketPhase(value: unknown): value is 'setup' | 'app' | 'baseline' {
  return typeof value === 'string' && (SOCKET_PHASES as readonly string[]).includes(value)
}

function isSocketKind(
  value: unknown,
): value is 'directory' | 'gateway' | 'baseline' | 'unexpected' | 'bypass' {
  return typeof value === 'string' && (SOCKET_KINDS as readonly string[]).includes(value)
}

function matchesCoreLedger(value: unknown): boolean {
  if (!Array.isArray(value) || value.length !== CORE_LEDGER.length) return false
  for (let i = 0; i < CORE_LEDGER.length; i += 1) {
    const entry = value[i]
    const expected = CORE_LEDGER[i]
    if (
      !isRecord(entry) ||
      entry.route !== expected.route ||
      entry.kind !== expected.kind ||
      entry.destination !== expected.destination ||
      entry.reason !== expected.reason
    ) {
      return false
    }
  }
  return true
}

function normalizeSocketHost(host: string): string {
  return host.toLowerCase().replace(/\.+$/, '')
}

function classifyCoreSocket(
  host: string,
  port: number,
  phase: 'setup' | 'app' | 'baseline',
  gateways: ReadonlySet<string>,
): 'directory' | 'gateway' | 'baseline' | 'unexpected' | 'bypass' {
  const normalized = normalizeSocketHost(host)
  if ((CORE_RPC_HOSTS as readonly string[]).includes(normalized)) return 'bypass'
  if (phase === 'baseline' && port === 443 && (CORE_ECHO_HOSTS as readonly string[]).includes(normalized)) {
    return 'baseline'
  }
  if (normalized === CORE_DIRECTORY_HOST && port === 443) return 'directory'
  if (gateways.has(`${normalized}:${port}`)) return 'gateway'
  return 'unexpected'
}

function computeCorePercentiles(values: number[]): {
  p50Ms: number | null
  p95Ms: number | null
  deltaMs: number | null
} {
  const sorted = [...values].sort((a, b) => a - b)
  const at = (q: number) => sorted[Math.ceil(q * sorted.length) - 1] ?? null
  const p50Ms = at(0.5)
  const p95Ms = at(0.95)
  return {
    p50Ms,
    p95Ms,
    deltaMs: p50Ms === null || p95Ms === null ? null : p95Ms - p50Ms,
  }
}

function isValidWalletResult(res: unknown): res is WalletShieldResult {
  if (!isRecord(res)) return false
  if (
    !isUintString(res.blockNumber) ||
    !isHexAddress(res.owner) ||
    !isHexAddress(res.spender) ||
    !isUintString(res.nativeWei)
  ) {
    return false
  }
  if (!Array.isArray(res.assets) || res.assets.length !== 4) return false
  const symbols: string[] = []
  for (const asset of res.assets) {
    if (
      !isRecord(asset) ||
      typeof asset.symbol !== 'string' ||
      !isHexAddress(asset.address) ||
      !isUintString(asset.balance) ||
      !isUintString(asset.allowance) ||
      typeof asset.risk !== 'string'
    ) {
      return false
    }
    symbols.push(asset.symbol)
  }
  return symbols.sort().join(',') === 'CAKE,USDC,USDT,WBNB'
}

function isValidDefiResult(res: unknown): res is DefiQuoteResult {
  if (!isRecord(res)) return false
  if (
    !isHexAddress(res.pair) ||
    !isUintString(res.blockNumber) ||
    !isUintString(res.reserveUSDT) ||
    !isUintString(res.reserveWBNB) ||
    !isUintString(res.quoteGasAtLatest) ||
    !isHexDigest(res.digest) ||
    res.signed !== false
  ) {
    return false
  }
  if (!isRecord(res.typedData) || res.typedData.primaryType !== 'QuotePreview') return false
  const msg = res.typedData.message
  if (
    !isRecord(msg) ||
    !isUintString(msg.amountIn) ||
    !isUintString(msg.amountOut) ||
    !isUintString(msg.blockNumber)
  ) {
    return false
  }
  return true
}

function isValidContractInspection(item: unknown): item is ContractInspectionResult {
  if (!isRecord(item)) return false
  if (
    typeof item.id !== 'number' ||
    !Number.isFinite(item.id) ||
    !isHexAddress(item.address) ||
    !isUintString(item.blockNumber) ||
    !isUintString(item.fromBlock) ||
    !isHexDigest(item.codeHash) ||
    typeof item.codeBytes !== 'number' ||
    !Number.isFinite(item.codeBytes) ||
    item.codeBytes <= 0
  ) {
    return false
  }
  if (item.implementation !== null && !isHexAddress(item.implementation)) return false
  if (item.admin !== null && !isHexAddress(item.admin)) return false
  if (
    !isRecord(item.counts) ||
    typeof item.counts.Transfer !== 'number' ||
    !Number.isSafeInteger(item.counts.Transfer) ||
    item.counts.Transfer < 0 ||
    typeof item.counts.Approval !== 'number' ||
    !Number.isSafeInteger(item.counts.Approval) ||
    item.counts.Approval < 0
  ) {
    return false
  }
  return true
}

function isValidContractResult(
  res: unknown,
): res is [ContractInspectionResult, ContractInspectionResult] {
  if (!Array.isArray(res) || res.length !== 2) return false
  if (!isValidContractInspection(res[0]) || !isValidContractInspection(res[1])) return false
  return res[0].id === 56 && res[1].id === 204
}

function isValidFlowOutput(flowKey: FlowKey, result: unknown): boolean {
  if (flowKey === 'wallet_metadata_shield') return isValidWalletResult(result)
  if (flowKey === 'defi_quote_simulation') return isValidDefiResult(result)
  return isValidContractResult(result)
}

function isValidRpcRequest(req: unknown): req is RpcBatchTrace {
  if (!isRecord(req)) return false
  if (req.network !== 'bsc' && req.network !== 'opbnb') return false
  if (
    !Array.isArray(req.methods) ||
    req.methods.length < 1 ||
    req.methods.some((m) => typeof m !== 'string')
  ) {
    return false
  }
  if (!isNonNegativeNumber(req.elapsedMs)) return false
  if (req.status !== null && (typeof req.status !== 'number' || !Number.isFinite(req.status))) {
    return false
  }
  if (typeof req.ok !== 'boolean') return false
  return true
}

function isValidFlowTrial(flowKey: FlowKey, sample: unknown): boolean {
  if (!isRecord(sample)) return false
  if (!isNonNegativeNumber(sample.elapsedMs)) return false
  if (sample.error !== null) return false
  if (!isValidFlowOutput(flowKey, sample.result)) return false
  if (!Array.isArray(sample.requests)) return false
  if (!sample.requests.every((t) => isValidRpcRequest(t) && t.ok && t.status === 200)) {
    return false
  }
  const methodsFor = (network: 'bsc' | 'opbnb') =>
    (sample.requests as RpcBatchTrace[])
      .filter((t) => t.network === network)
      .flatMap((t) => t.methods)
      .sort()
      .join(',')
  return (
    methodsFor('bsc') === EXPECTED_BSC_METHODS[flowKey] &&
    methodsFor('opbnb') === EXPECTED_OPBNB_METHODS[flowKey]
  )
}

function isCorePassSatisfied(proof: RoutingProof): boolean {
  if (!isRecord(proof)) return false
  if (proof.setupError) return false
  if (
    !proof.ip ||
    proof.ip.different !== true ||
    proof.ip.direct === proof.ip.viaNym
  ) {
    return false
  }
  if (!Array.isArray(proof.receipts) || proof.receipts.length !== CORE_RPC_HOSTS.length) {
    return false
  }
  const allBypassReceiptsValid = CORE_RPC_HOSTS.every((host) =>
    proof.receipts.some(
      (x) =>
        isRecord(x) &&
        x.event === 'bypass-blocked' &&
        x.host === host &&
        isNonNegativeNumber(x.decisionMs) &&
        x.decisionMs < 1,
    ),
  )
  if (!allBypassReceiptsValid) return false

  if (!Array.isArray(proof.sockets)) return false
  if (
    !(['gateway', 'directory', 'baseline'] as const).every((k) =>
      proof.sockets.some((s) => isRecord(s) && s.kind === k),
    )
  ) {
    return false
  }
  if (proof.sockets.some((s) => isRecord(s) && (s.kind === 'unexpected' || s.kind === 'bypass'))) {
    return false
  }
  if (
    !proof.sockets.some((s) => isRecord(s) && s.kind === 'baseline' && s.host === proof.ip?.host)
  ) {
    return false
  }

  if (!isRecord(proof.flows)) return false
  return FLOW_KEYS.every((name) => {
    const flow = proof.flows[name]
    if (!isRecord(flow) || !Array.isArray(flow.samples)) return false
    return (
      flow.samples.length === proof.targetRuns &&
      flow.samples.every((s) => isValidFlowTrial(name, s))
    )
  })
}

export function validateRoutingProof(input: unknown): SsotValidationResult {
  const issues: string[] = []
  if (!isRecord(input)) {
    return { ok: false, issues: ['Routing proof root must be a JSON object'] }
  }

  if (input.version !== 1) issues.push('Unsupported proof version')
  if (typeof input.node !== 'string' || !input.node.trim()) issues.push('Missing Node runtime version')
  if (typeof input.timestamp !== 'string' || !ISO_DATETIME_RE.test(input.timestamp)) {
    issues.push('Invalid ISO timestamp')
  }
  if (!isNonNegativeNumber(input.setupMs)) issues.push('Invalid setupMs')
  if (input.setupError !== null && typeof input.setupError !== 'string') {
    issues.push('Invalid setupError')
  }
  if (
    typeof input.targetRuns !== 'number' ||
    !Number.isSafeInteger(input.targetRuns) ||
    input.targetRuns < 1
  ) {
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
  } else if (!matchesCoreLedger(input.ledger)) {
    issues.push('Declared route policy ledger does not match core audit policy')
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
    let socketsWellFormed = true
    for (const s of input.sockets) {
      if (
        !isRecord(s) ||
        !isSocketPhase(s.phase) ||
        typeof s.host !== 'string' ||
        typeof s.port !== 'number' ||
        !Number.isFinite(s.port) ||
        !isSocketKind(s.kind)
      ) {
        issues.push('Malformed observed socket entry')
        socketsWellFormed = false
        break
      }
    }
    if (socketsWellFormed) {
      const sockets = input.sockets as RoutingProof['sockets']
      const gateway = sockets.find((s) => s.phase === 'setup' && s.port === 9001 && s.kind === 'gateway')
      const accepted = new Set(gateway ? [`${normalizeSocketHost(gateway.host)}:9001`] : [])
      if (sockets.some((s) => s.kind !== classifyCoreSocket(s.host, s.port, s.phase, accepted))) {
        issues.push('Observed socket classification does not match core audit rules')
      }
    }
  }

  if (input.ip !== null) {
    if (!isRecord(input.ip)) {
      issues.push('Invalid ip evidence object')
    } else {
      if (
        typeof input.ip.host !== 'string' ||
        !(CORE_ECHO_HOSTS as readonly string[]).includes(input.ip.host)
      ) {
        issues.push('Invalid ip.host echo service')
      }
      if (typeof input.ip.direct !== 'string' || !HASH_64_RE.test(input.ip.direct)) {
        issues.push('Invalid ip.direct HMAC digest')
      }
      if (typeof input.ip.viaNym !== 'string' || !HASH_64_RE.test(input.ip.viaNym)) {
        issues.push('Invalid ip.viaNym HMAC digest')
      }
      if (typeof input.ip.different !== 'boolean') {
        issues.push('Invalid ip.different flag')
      } else if (
        typeof input.ip.direct === 'string' &&
        typeof input.ip.viaNym === 'string' &&
        input.ip.different !== (input.ip.direct !== input.ip.viaNym)
      ) {
        issues.push('Inconsistent ip.different flag')
      }
      if (!isNonNegativeNumber(input.ip.directMs) || !isNonNegativeNumber(input.ip.viaNymMs)) {
        issues.push('Invalid ip latency timings')
      }
      if (typeof input.ip.deltaMs !== 'number' || !Number.isFinite(input.ip.deltaMs)) {
        issues.push('Invalid ip.deltaMs')
      } else if (
        isNonNegativeNumber(input.ip.directMs) &&
        isNonNegativeNumber(input.ip.viaNymMs) &&
        input.ip.deltaMs !== input.ip.viaNymMs - input.ip.directMs
      ) {
        issues.push('Inconsistent ip.deltaMs calculation')
      }
    }
  }

  if (!isRecord(input.flows)) {
    issues.push('Missing flows map')
  } else {
    const extraFlowKeys = Object.keys(input.flows).filter(
      (k) => !(FLOW_KEYS as readonly string[]).includes(k),
    )
    if (extraFlowKeys.length > 0) {
      issues.push(`Unexpected flow keys: ${extraFlowKeys.join(', ')}`)
    }
    for (const key of FLOW_KEYS) {
      const flow = input.flows[key]
      if (!isRecord(flow)) {
        issues.push(`Missing flow ${key}`)
        continue
      }
      if (!Array.isArray(flow.samples)) {
        issues.push(`Missing samples array for ${key}`)
      } else {
        let samplesValidForPercentiles = true
        for (let idx = 0; idx < flow.samples.length; idx += 1) {
          const sample = flow.samples[idx]
          if (!isRecord(sample)) {
            issues.push(`Malformed sample ${idx + 1} in ${key}`)
            samplesValidForPercentiles = false
            continue
          }
          if (!isNonNegativeNumber(sample.elapsedMs)) {
            issues.push(`Invalid elapsedMs in ${key} sample ${idx + 1}`)
            samplesValidForPercentiles = false
          }
          if (sample.error !== null && typeof sample.error !== 'string') {
            issues.push(`Invalid error field in ${key} sample ${idx + 1}`)
            samplesValidForPercentiles = false
          }
          if (!Array.isArray(sample.requests) || !sample.requests.every(isValidRpcRequest)) {
            issues.push(`Invalid rpcRequests in ${key} sample ${idx + 1}`)
          }
          if (sample.error === null) {
            if (!isValidFlowOutput(key, sample.result)) {
              issues.push(`Invalid nested result schema in ${key} sample ${idx + 1}`)
            }
          } else if (sample.result !== null && sample.result !== undefined) {
            if (!isValidFlowOutput(key, sample.result)) {
              issues.push(`Malformed non-null result in ${key} sample ${idx + 1}`)
            }
          }
        }
        if (samplesValidForPercentiles) {
          const okTimings = (flow.samples as Array<{ error: string | null; elapsedMs: number }>)
            .filter((s) => s.error === null)
            .map((s) => s.elapsedMs)
          const expected = computeCorePercentiles(okTimings)
          if (
            flow.p50Ms !== expected.p50Ms ||
            flow.p95Ms !== expected.p95Ms ||
            flow.deltaMs !== expected.deltaMs
          ) {
            issues.push(`Inconsistent percentiles for ${key}`)
          }
        }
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
    const passed = isCorePassSatisfied(proof)
    if ((proof.verdict === 'PASS') !== passed) {
      issues.push(
        proof.verdict === 'PASS'
          ? 'Proof claims PASS without satisfying all core audit invariants'
          : 'Proof claims INCOMPLETE despite satisfying all core PASS invariants',
      )
    }
  }

  return { ok: issues.length === 0, issues }
}

export function getObservedNetworksForFlow(
  flow: FlowSummary<unknown> | null | undefined,
): Array<'bsc' | 'opbnb'> {
  const found = new Set<'bsc' | 'opbnb'>()
  const samples = Array.isArray(flow?.samples) ? flow.samples : []
  for (const sample of samples) {
    const requests = Array.isArray(sample?.requests) ? sample.requests : []
    for (const req of requests) {
      if (req?.network === 'bsc' || req?.network === 'opbnb') {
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
  let completedRuns = 0
  let totalRpcCalls = 0
  const allChains = new Set<'bsc' | 'opbnb'>()
  const flowsMap = isRecord(proof?.flows) ? proof.flows : ({} as RoutingProof['flows'])
  const targetRuns =
    typeof proof?.targetRuns === 'number' &&
    Number.isSafeInteger(proof.targetRuns) &&
    proof.targetRuns > 0
      ? proof.targetRuns
      : 0

  for (const key of FLOW_KEYS) {
    const flow = flowsMap[key]
    const samples = Array.isArray(flow?.samples) ? flow.samples : []
    const validSamples = samples.filter((s) => isValidFlowTrial(key, s))
    const completed = validSamples.length
    completedRuns += completed
    for (const s of validSamples) {
      for (const req of s.requests) {
        totalRpcCalls += req.methods.length
      }
    }
    const networks = getObservedNetworksForFlow(flow)
    for (const net of networks) allChains.add(net)
    flowStats[key] = {
      completed,
      total: samples.length,
      targetRuns,
      networks,
    }
    if (completed === targetRuns && completed > 0 && samples.length === targetRuns) {
      completedFlows += 1
    }
  }

  const sockets = Array.isArray(proof?.sockets) ? proof.sockets : []
  const receipts = Array.isArray(proof?.receipts) ? proof.receipts : []

  const hasValidSocketEndpoint = (s: unknown): s is { host: string; port: number } =>
    isRecord(s) && typeof s.host === 'string' && typeof s.port === 'number' && Number.isFinite(s.port)

  const unexpectedSockets = sockets.filter(
    (s) => isRecord(s) && (s.kind === 'unexpected' || s.kind === 'bypass'),
  )
  const setupDirectorySockets = [
    ...new Set(
      sockets
        .filter((s) => hasValidSocketEndpoint(s) && s.phase === 'setup' && s.kind === 'directory')
        .map((s) => `${s.host}:${s.port}`),
    ),
  ]
  const setupGatewaySockets = [
    ...new Set(
      sockets
        .filter((s) => hasValidSocketEndpoint(s) && s.phase === 'setup' && s.kind === 'gateway')
        .map((s) => `${s.host}:${s.port}`),
    ),
  ]
  const postRunBaselineSockets = [
    ...new Set(
      sockets
        .filter((s) => hasValidSocketEndpoint(s) && s.phase === 'baseline' && s.kind === 'baseline')
        .map((s) => `${s.host}:${s.port}`),
    ),
  ]
  const appPhaseSocketCount = sockets.filter((s) => isRecord(s) && s.phase === 'app').length

  const observedChains: Array<'bsc' | 'opbnb'> = []
  if (allChains.has('bsc')) observedChains.push('bsc')
  if (allChains.has('opbnb')) observedChains.push('opbnb')

  const validDecisionMs = receipts
    .map((r) => r?.decisionMs)
    .filter((ms): ms is number => isNonNegativeNumber(ms))
  const maxNodeDecisionMs = validDecisionMs.length > 0 ? Math.max(...validDecisionMs) : null

  const ipDifferent = Boolean(
    proof?.ip && proof.ip.different && proof.ip.direct !== proof.ip.viaNym,
  )

  const isCompletePass =
    proof?.verdict === 'PASS' && isCorePassSatisfied(proof)

  return {
    totalFlows: FLOW_KEYS.length,
    completedFlows,
    completedRuns,
    totalTargetRuns: targetRuns * FLOW_KEYS.length,
    totalRpcCalls,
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

export async function computeSha256HexFromBytes(bytes: ArrayBuffer | Uint8Array): Promise<string> {
  const input: Uint8Array<ArrayBuffer> =
    bytes instanceof Uint8Array ? new Uint8Array(bytes) : new Uint8Array(bytes)
  const digest = await globalThis.crypto.subtle.digest('SHA-256', input)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function computeSha256Hex(rawText: string): Promise<string> {
  const bytes = new TextEncoder().encode(rawText)
  return computeSha256HexFromBytes(bytes)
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

export function formatSeconds(ms: number | null | undefined, digits = 2): string {
  if (ms === null || ms === undefined || Number.isNaN(ms)) return '—'
  return `${(ms / 1000).toFixed(digits)}s`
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

  const flowRows = FLOW_KEYS.map((name) => {
    const f = proof?.flows?.[name]
    const samples = Array.isArray(f?.samples) ? f.samples : []
    const okCount = samples.filter((s) => isValidFlowTrial(name, s)).length
    return `| ${name} | ${okCount} / ${proof.targetRuns} | ${fmt(f?.p50Ms ?? null)} | ${fmt(f?.p95Ms ?? null)} | ${fmt(f?.deltaMs ?? null)} |`
  })

  let shaLine: string
  if (options?.shaStatus === 'error') {
    shaLine = `Proof Bundle SHA-256: computation error in browser (expected \`${EXPECTED_SSOT_SHA256}\`)`
  } else if (sha256Hex === null) {
    shaLine = `Proof Bundle SHA-256: not computed yet (expected \`${EXPECTED_SSOT_SHA256}\`)`
  } else if (sha256Hex === EXPECTED_SSOT_SHA256) {
    shaLine = `Proof Bundle SHA-256: \`${sha256Hex}\` (verified match in browser)`
  } else {
    shaLine = `Proof Bundle SHA-256: \`${sha256Hex}\` (MISMATCH: expected \`${EXPECTED_SSOT_SHA256}\`)`
  }

  const matrixSection: string[] = []
  if (options?.matrixStatus || options?.lastTargetReport) {
    const guardDisplay = resolveBrowserGuardDisplay(
      options?.matrixStatus,
      options?.lastTargetReport,
    )
    if (guardDisplay.markdownLine) {
      matrixSection.push(guardDisplay.markdownLine)
    }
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
