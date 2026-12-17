export const HARDENED_SCHEMA = 'VeilRPC/Hardened/1' as const
export const LOCAL_REVIEW_SCHEMA = 'VeilRPC/LocalReview/1' as const
export const BATCH_FLOOR_BYTES = 4096

export const EXPECTED_BATCHES_PER_FLOW = {
  wallet_metadata_shield: 2,
  defi_quote_simulation: 3,
  contract_safety_agent: 4,
} as const

export const EXPECTED_PARENT_ROUTING_SHA256 =
  '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5' as const
export const EXPECTED_COMPANION_HARDENING_SHA256 =
  'c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58' as const
export const EXPECTED_BUNDLED_LOCAL_REVIEW_SHA256 =
  'c7c7925a2c1fed317877ec190443e5ea9d39e30c46499045cdbc9251aff33f18' as const
export const EXPECTED_BUNDLED_HARDENED_SHA256 =
  'e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f' as const

export type HardenedSource = 'live-node' | 'offline-scripted'
export type HardenedVerdict = 'PASS' | 'FAIL' | 'UNKNOWN'
export type DistinguishabilityMode = 'body-size-only' | 'with-request-count'

export interface HardenedSocketCounts {
  directory: number
  gateway: number
  baseline: number
  bypass: number
  unknown: number
}

export interface HardenedWorkerObservation {
  coverage: 'complete' | 'partial' | 'unobserved'
  sawStart: boolean
  sawFinal: boolean
  workerCleanExit: boolean
  workerThreadId?: number | null
  guardBlocks: number
  socketCounts: HardenedSocketCounts
}

export interface HardenedAttemptRecord {
  runIndex: number
  flow: 'wallet_metadata_shield' | 'defi_quote_simulation' | 'contract_safety_agent'
  batchIndex: number
  attemptIndex: number
  network: 'bsc' | 'opbnb'
  reads: number
  routeAlias: string
  requestedJitterMs: number
  actualJitterMs: number
  setupRelMs: number | null
  sendRelMs: number | null
  completeRelMs: number
  sent: boolean
  compactBytes: number | null
  expectedBucket: number | null
  bodyBytes: number | null
  paddingValid: boolean | null
  responseBytes: number | null
  httpStatus: number | null
  rpcOk: boolean | null
  failureStage: string | null
  workerObservation: HardenedWorkerObservation
}

export interface HardenedFlowSummary {
  runsRequested: number
  runsSucceeded: number
  runsFailed: number
  runsAborted: number
  succeededDurationsMs: number[]
  uniqueBatchReads: number
  attemptPostCount: number
  p50Ms: number | null
  p95Ms: number | null
  deltaMs: number | null
  blockPinNote: string
}

export interface HardenedEvidenceDoc {
  schema: 'VeilRPC/Hardened/1'
  source: HardenedSource
  timestamp: string
  node: string
  sdkVersion: string
  parentBaseCommit?: string
  buildRevision: string
  parentProof: { file: string; sha256: string }
  hardeningCompanion: { file: string; sha256: string }
  jitterTargetMs: { minMs: number; maxMs: number }
  observationScope: {
    monitored: string
    outsideBoundary: string
    clearnetPolicyNote: string
  }
  flows: {
    wallet_metadata_shield: HardenedFlowSummary
    defi_quote_simulation: HardenedFlowSummary
    contract_safety_agent: HardenedFlowSummary
  }
  attempts: HardenedAttemptRecord[]
  failoverExperiment: {
    kind: string
    rotationsObserved: number
    summary: string
  }
  verdict: HardenedVerdict
  verdictReasons: string[]
}

export interface LocalReviewProofDoc {
  schema: 'VeilRPC/LocalReview/1'
  source: string
  parentProof: { file: string; sha256: string }
  initialFetch: {
    reads: number
    batches: number
    identicalInitialBodiesAcrossRuns: boolean
  }
  combinationsEvaluated: number
  assetsCount: number
  thresholdsBps: number[]
  postSelectionExtraRpcCalls: number
  postSelectionExtraAdapterSends: number
  postSelectionExtraNativeFetches: number
  postSelectionExtraSocketEvents: number
  positiveControl: {
    injectedReadsPerSelection: number
    observedExtraReads: number
    zeroEmissionCheckFailedAsExpected: boolean
  }
  tradeoffDisclosure: string
  scopeNote: string
}

export interface LocalReviewValidationResult {
  ok: boolean
  document: LocalReviewProofDoc | null
  issues: string[]
}

export interface DistinguishabilityMetrics {
  mode: DistinguishabilityMode
  numerator: number
  denominator: number
  ratio: number
  label: string
  groups: Array<{ key: string; flows: string[]; maxFreq: number }>
  disclaimer: string
}

export interface HardenedParseEvaluation {
  ok: boolean
  document: HardenedEvidenceDoc | null
  computedVerdict: HardenedVerdict
  claimedVerdict: HardenedVerdict | null
  consistentWithClaim: boolean
  sentAttempts: number
  unsentAttempts: number
  totalUniqueBatchReads: number
  totalAttemptPosts: number
  allSent4096ZeroSpread: boolean
  bodySizeSpreadBytes: number | null
  forbiddenSocketCount: number
  totalGuardBlocks: number
  partialCoverageCount: number
  priorFailureCount: number
  issues: string[]
  flowDistinguishabilityInputs: Array<{ flow: string; bodyBytes: number[] }>
}

export interface EvaluateHardenedWebOptions {
  expectedParentSha256?: string
  expectedCompanionSha256?: string
}

const SHA64_RE = /^[0-9a-f]{64}$/
const VALID_FLOWS = new Set([
  'wallet_metadata_shield',
  'defi_quote_simulation',
  'contract_safety_agent',
])
const VALID_STAGES = new Set([
  'setup',
  'ready',
  'jitter',
  'send',
  'http',
  'jsonrpc',
  'timeout',
  'aborted',
  'worker-exit',
])
const SOCKET_KEYS = ['directory', 'gateway', 'baseline', 'bypass', 'unknown'] as const

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function hasOwn(obj: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key)
}

function isNonNegInt(v: unknown): v is number {
  return typeof v === 'number' && Number.isSafeInteger(v) && v >= 0
}

function isPosInt(v: unknown): v is number {
  return typeof v === 'number' && Number.isSafeInteger(v) && v >= 1
}

function isNonNegNum(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0
}

export function expectedBucketForBytes(compactBytes: number, floor = BATCH_FLOOR_BYTES): number {
  let bucket = floor
  while (bucket < compactBytes) bucket *= 2
  return bucket
}

export function nearestRankPercentiles(values: readonly number[]) {
  if (values.length === 0) return { p50Ms: null, p95Ms: null, deltaMs: null }
  const sorted = [...values].sort((a, b) => a - b)
  const at = (p: number) => sorted[Math.ceil(p * sorted.length) - 1] ?? null
  const p50Ms = at(0.5)
  const p95Ms = at(0.95)
  return {
    p50Ms,
    p95Ms,
    deltaMs: p50Ms === null || p95Ms === null ? null : p95Ms - p50Ms,
  }
}

/**
 * Single-parse and validate VeilRPC/LocalReview/1 JSON raw UTF-8 text.
 */
export function parseAndValidateLocalReviewJson(
  rawJson: string,
  expectedParentSha256 = EXPECTED_PARENT_ROUTING_SHA256,
): LocalReviewValidationResult {
  let parsed: unknown
  try {
    parsed = JSON.parse(rawJson)
  } catch {
    return { ok: false, document: null, issues: ['Invalid LocalReview JSON syntax'] }
  }
  const issues: string[] = []
  if (!isRecord(parsed)) {
    return { ok: false, document: null, issues: ['LocalReview root must be an object'] }
  }
  if (parsed.schema !== LOCAL_REVIEW_SCHEMA) {
    issues.push(`Expected schema "${LOCAL_REVIEW_SCHEMA}"`)
  }
  if (parsed.source !== 'offline-scripted') {
    issues.push('Expected source="offline-scripted"')
  }
  if (
    !isRecord(parsed.parentProof) ||
    parsed.parentProof.file !== 'routing_proof.json' ||
    parsed.parentProof.sha256 !== expectedParentSha256
  ) {
    issues.push('LocalReview parentProof.sha256 mismatch against pinned routing proof')
  }
  if (!isPosInt(parsed.combinationsEvaluated) || !isPosInt(parsed.assetsCount)) {
    issues.push('Invalid combinationsEvaluated or assetsCount')
  }
  if (
    !isNonNegInt(parsed.postSelectionExtraRpcCalls) ||
    !isNonNegInt(parsed.postSelectionExtraAdapterSends) ||
    !isNonNegInt(parsed.postSelectionExtraNativeFetches) ||
    !isNonNegInt(parsed.postSelectionExtraSocketEvents)
  ) {
    issues.push('Invalid postSelectionExtra* counters')
  }
  if (
    !isRecord(parsed.positiveControl) ||
    !isPosInt(parsed.positiveControl.injectedReadsPerSelection) ||
    !isNonNegInt(parsed.positiveControl.observedExtraReads) ||
    typeof parsed.positiveControl.zeroEmissionCheckFailedAsExpected !== 'boolean'
  ) {
    issues.push('Invalid positiveControl object')
  }
  if (issues.length > 0) {
    return { ok: false, document: null, issues }
  }
  return { ok: true, document: parsed as unknown as LocalReviewProofDoc, issues: [] }
}

/**
 * Finite-sample flow distinguishability across observed flow examples:
 * sum_group(max flow frequency in group) / total flows.
 */
export function computeSampleDistinguishability(
  samples: ReadonlyArray<{ flow: string; bodyBytes: readonly number[] }>,
  mode: DistinguishabilityMode,
): DistinguishabilityMetrics {
  const disclaimer =
    'Finite-sample distinguishability over these example flows only; not a real network classifier accuracy, packet uniformity, or anonymity metric.'
  if (samples.length === 0) {
    return { mode, numerator: 0, denominator: 0, ratio: 0, label: '0/0', groups: [], disclaimer }
  }
  const groupMap = new Map<string, Map<string, number>>()
  for (const sample of samples) {
    const uniqueSizes = [...new Set(sample.bodyBytes)].sort((a, b) => a - b)
    const key =
      mode === 'body-size-only'
        ? `body ${uniqueSizes.join('/')} B`
        : `body ${uniqueSizes.join('/')} B, ${sample.bodyBytes.length} POSTs`
    let counts = groupMap.get(key)
    if (!counts) {
      counts = new Map<string, number>()
      groupMap.set(key, counts)
    }
    counts.set(sample.flow, (counts.get(sample.flow) ?? 0) + 1)
  }

  let numerator = 0
  const groups: Array<{ key: string; flows: string[]; maxFreq: number }> = []
  for (const [key, counts] of groupMap.entries()) {
    let maxFreq = 0
    const flows: string[] = []
    for (const [flow, count] of counts.entries()) {
      flows.push(flow)
      if (count > maxFreq) maxFreq = count
    }
    numerator += maxFreq
    groups.push({ key, flows: flows.sort(), maxFreq })
  }

  return {
    mode,
    numerator,
    denominator: samples.length,
    ratio: numerator / samples.length,
    label: `${numerator}/${samples.length}`,
    groups,
    disclaimer,
  }
}

/**
 * Single-parse raw UTF-8 JSON verification for VeilRPC/Hardened/1 evidence.
 * Enforces full parity with core evaluateHardenedEvidence:
 * - Missing body measurement, attempt sequence gaps, missing worker final (partial/unobserved),
 *   or zero sent samples produce UNKNOWN.
 * - Forbidden sockets, missing socketCounts keys, Guard blocks, invalid padding/bucket,
 *   standalone RPC/HTTP failures, failed first attempt followed by passing retry,
 *   contradictory complete-coverage claims (sawStart=false or workerCleanExit=false),
 *   parentProof/companion SHA mismatch, or flow run-count arithmetic mismatches produce FAIL.
 */
export function parseAndEvaluateHardenedJson(
  rawJson: string,
  options: EvaluateHardenedWebOptions = {},
): HardenedParseEvaluation {
  const expectedParentSha = options.expectedParentSha256 ?? EXPECTED_PARENT_ROUTING_SHA256
  const expectedCompanionSha =
    options.expectedCompanionSha256 ?? EXPECTED_COMPANION_HARDENING_SHA256

  const emptyFail = (issue: string): HardenedParseEvaluation => ({
    ok: false,
    document: null,
    computedVerdict: 'FAIL',
    claimedVerdict: null,
    consistentWithClaim: false,
    sentAttempts: 0,
    unsentAttempts: 0,
    totalUniqueBatchReads: 0,
    totalAttemptPosts: 0,
    allSent4096ZeroSpread: false,
    bodySizeSpreadBytes: null,
    forbiddenSocketCount: 0,
    totalGuardBlocks: 0,
    partialCoverageCount: 0,
    priorFailureCount: 0,
    issues: [issue],
    flowDistinguishabilityInputs: [],
  })

  let parsed: unknown
  try {
    parsed = JSON.parse(rawJson)
  } catch {
    return emptyFail('Invalid JSON syntax')
  }

  if (!isRecord(parsed) || parsed.schema !== HARDENED_SCHEMA) {
    return emptyFail(`Expected schema "${HARDENED_SCHEMA}"`)
  }
  if (parsed.source !== 'live-node' && parsed.source !== 'offline-scripted') {
    return emptyFail('Invalid source field (expected live-node or offline-scripted)')
  }
  if (!Array.isArray(parsed.attempts) || !isRecord(parsed.flows)) {
    return emptyFail('Missing attempts array or flows summary')
  }
  const claimedVerdict =
    parsed.verdict === 'PASS' || parsed.verdict === 'FAIL' || parsed.verdict === 'UNKNOWN'
      ? parsed.verdict
      : null
  if (!claimedVerdict) {
    return emptyFail('Invalid verdict field')
  }

  const doc = parsed as unknown as HardenedEvidenceDoc
  const failReasons: string[] = []
  const unknownReasons: string[] = []
  const issues: string[] = []

  // Parent & companion SHA verification
  if (
    !isRecord(parsed.parentProof) ||
    parsed.parentProof.file !== 'routing_proof.json' ||
    typeof parsed.parentProof.sha256 !== 'string' ||
    !SHA64_RE.test(parsed.parentProof.sha256)
  ) {
    failReasons.push('Invalid parentProof metadata')
  } else if (parsed.parentProof.sha256 !== expectedParentSha) {
    failReasons.push(
      `parentProof.sha256 mismatch (${parsed.parentProof.sha256} != expected ${expectedParentSha})`,
    )
  }

  if (
    !isRecord(parsed.hardeningCompanion) ||
    parsed.hardeningCompanion.file !== 'privacy_hardening_proof.json' ||
    typeof parsed.hardeningCompanion.sha256 !== 'string' ||
    !SHA64_RE.test(parsed.hardeningCompanion.sha256)
  ) {
    failReasons.push('Invalid hardeningCompanion metadata')
  } else if (parsed.hardeningCompanion.sha256 !== expectedCompanionSha) {
    failReasons.push(
      `hardeningCompanion.sha256 mismatch (${parsed.hardeningCompanion.sha256} != expected ${expectedCompanionSha})`,
    )
  }

  let jitterMin = 0
  let jitterMax = Number.POSITIVE_INFINITY
  let jitterRangeValid = false
  if (
    !isRecord(parsed.jitterTargetMs) ||
    !hasOwn(parsed.jitterTargetMs, 'minMs') ||
    !hasOwn(parsed.jitterTargetMs, 'maxMs') ||
    !isNonNegInt(parsed.jitterTargetMs.minMs) ||
    !isNonNegInt(parsed.jitterTargetMs.maxMs) ||
    parsed.jitterTargetMs.maxMs < parsed.jitterTargetMs.minMs
  ) {
    failReasons.push('Invalid jitterTargetMs range')
  } else {
    jitterMin = parsed.jitterTargetMs.minMs
    jitterMax = parsed.jitterTargetMs.maxMs
    jitterRangeValid = true
  }

  let sentAttempts = 0
  let unsentAttempts = 0
  let forbiddenSocketCount = 0
  let totalGuardBlocks = 0
  let partialCoverageCount = 0
  let priorFailureCount = 0
  const sentBodySizes: number[] = []
  let allSentPaddingValid = true

  const batchAttempts = new Map<string, HardenedAttemptRecord[]>()
  const uniqueBatchReadsByFlow = new Map<string, Map<string, number>>()
  const attemptPostsByFlow = new Map<string, number>()
  const firstRunBodiesByFlow = new Map<string, number[]>()
  const observedRunIndicesByFlow = new Map<string, Set<number>>()
  const observedBatchesByFlowRun = new Map<string, Set<number>>()
  const failedRunsByFlow = new Map<string, Set<number>>()
  const seenCompleteWorkerThreadIds = new Map<number, number>()

  for (let idx = 0; idx < doc.attempts.length; idx++) {
    const a = doc.attempts[idx]
    if (!isRecord(a)) {
      failReasons.push(`Attempt #${idx + 1} is not an object`)
      continue
    }
    const rawAttempt = a as Record<string, unknown>
    const requiredAttemptValid =
      hasOwn(rawAttempt, 'runIndex') &&
      isPosInt(rawAttempt.runIndex) &&
      hasOwn(rawAttempt, 'flow') &&
      typeof rawAttempt.flow === 'string' &&
      VALID_FLOWS.has(rawAttempt.flow) &&
      hasOwn(rawAttempt, 'batchIndex') &&
      isPosInt(rawAttempt.batchIndex) &&
      hasOwn(rawAttempt, 'attemptIndex') &&
      isPosInt(rawAttempt.attemptIndex) &&
      hasOwn(rawAttempt, 'network') &&
      (rawAttempt.network === 'bsc' || rawAttempt.network === 'opbnb') &&
      hasOwn(rawAttempt, 'reads') &&
      isPosInt(rawAttempt.reads) &&
      hasOwn(rawAttempt, 'routeAlias') &&
      typeof rawAttempt.routeAlias === 'string' &&
      rawAttempt.routeAlias.length >= 1 &&
      rawAttempt.routeAlias.length <= 48 &&
      hasOwn(rawAttempt, 'requestedJitterMs') &&
      isNonNegInt(rawAttempt.requestedJitterMs) &&
      hasOwn(rawAttempt, 'actualJitterMs') &&
      isNonNegNum(rawAttempt.actualJitterMs) &&
      hasOwn(rawAttempt, 'setupRelMs') &&
      (rawAttempt.setupRelMs === null || isNonNegNum(rawAttempt.setupRelMs)) &&
      hasOwn(rawAttempt, 'sendRelMs') &&
      (rawAttempt.sendRelMs === null || isNonNegNum(rawAttempt.sendRelMs)) &&
      hasOwn(rawAttempt, 'completeRelMs') &&
      isNonNegNum(rawAttempt.completeRelMs) &&
      hasOwn(rawAttempt, 'sent') &&
      typeof rawAttempt.sent === 'boolean' &&
      hasOwn(rawAttempt, 'compactBytes') &&
      (rawAttempt.compactBytes === null || isNonNegInt(rawAttempt.compactBytes)) &&
      hasOwn(rawAttempt, 'expectedBucket') &&
      (rawAttempt.expectedBucket === null || isNonNegInt(rawAttempt.expectedBucket)) &&
      hasOwn(rawAttempt, 'bodyBytes') &&
      (rawAttempt.bodyBytes === null || isNonNegInt(rawAttempt.bodyBytes)) &&
      hasOwn(rawAttempt, 'paddingValid') &&
      (rawAttempt.paddingValid === null || typeof rawAttempt.paddingValid === 'boolean') &&
      hasOwn(rawAttempt, 'responseBytes') &&
      (rawAttempt.responseBytes === null || isNonNegInt(rawAttempt.responseBytes)) &&
      hasOwn(rawAttempt, 'httpStatus') &&
      (rawAttempt.httpStatus === null ||
        (isNonNegInt(rawAttempt.httpStatus) &&
          rawAttempt.httpStatus >= 100 &&
          rawAttempt.httpStatus <= 599)) &&
      hasOwn(rawAttempt, 'rpcOk') &&
      (rawAttempt.rpcOk === null || typeof rawAttempt.rpcOk === 'boolean') &&
      hasOwn(rawAttempt, 'failureStage') &&
      (rawAttempt.failureStage === null ||
        (typeof rawAttempt.failureStage === 'string' && VALID_STAGES.has(rawAttempt.failureStage)))

    if (!requiredAttemptValid) {
      failReasons.push(`Attempt #${idx + 1} missing required key(s) or has invalid structural fields`)
      continue
    }

    const batchKey = `${a.flow}:${a.runIndex}:${a.batchIndex}`
    const flowRunKey = `${a.flow}:${a.runIndex}`
    const seq = batchAttempts.get(batchKey) ?? []
    seq.push(a)
    batchAttempts.set(batchKey, seq)

    let flowRuns = observedRunIndicesByFlow.get(a.flow)
    if (!flowRuns) {
      flowRuns = new Set<number>()
      observedRunIndicesByFlow.set(a.flow, flowRuns)
    }
    flowRuns.add(a.runIndex)

    let runBatches = observedBatchesByFlowRun.get(flowRunKey)
    if (!runBatches) {
      runBatches = new Set<number>()
      observedBatchesByFlowRun.set(flowRunKey, runBatches)
    }
    runBatches.add(a.batchIndex)

    if (jitterRangeValid && (a.requestedJitterMs < jitterMin || a.requestedJitterMs > jitterMax)) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${a.attemptIndex}) requestedJitterMs=${a.requestedJitterMs} outside configured jitterTargetMs [${jitterMin}..${jitterMax}]`,
      )
    }
    if (a.requestedJitterMs > 0 && a.actualJitterMs <= 0) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${a.attemptIndex}) requestedJitterMs=${a.requestedJitterMs} ms but recorded non-positive actualJitterMs=${a.actualJitterMs} ms`,
      )
    }

    let flowBatches = uniqueBatchReadsByFlow.get(a.flow)
    if (!flowBatches) {
      flowBatches = new Map<string, number>()
      uniqueBatchReadsByFlow.set(a.flow, flowBatches)
    }
    const prevReads = flowBatches.get(batchKey)
    if (prevReads !== undefined && prevReads !== a.reads) {
      failReasons.push(`Attempt #${idx + 1} (${batchKey}) inconsistent reads across retries`)
    } else {
      flowBatches.set(batchKey, a.reads)
    }

    const hasNon2xxHttp = a.httpStatus !== null && (a.httpStatus < 200 || a.httpStatus >= 300)
    const isAttemptFailure = a.failureStage !== null || a.rpcOk === false || hasNon2xxHttp
    if (isAttemptFailure) {
      let failedRuns = failedRunsByFlow.get(a.flow)
      if (!failedRuns) {
        failedRuns = new Set<number>()
        failedRunsByFlow.set(a.flow, failedRuns)
      }
      failedRuns.add(a.runIndex)
    }

    if (a.sent) {
      sentAttempts++
      attemptPostsByFlow.set(a.flow, (attemptPostsByFlow.get(a.flow) ?? 0) + 1)
      if (
        a.bodyBytes === null ||
        a.compactBytes === null ||
        a.expectedBucket === null ||
        a.paddingValid === null
      ) {
        unknownReasons.push(`Attempt #${idx + 1} missing body-byte measurement`)
        allSentPaddingValid = false
      } else if (
        !isNonNegInt(a.bodyBytes) ||
        !isNonNegInt(a.compactBytes) ||
        !isNonNegInt(a.expectedBucket) ||
        typeof a.paddingValid !== 'boolean'
      ) {
        failReasons.push(`Attempt #${idx + 1} malformed body-byte fields`)
        allSentPaddingValid = false
      } else {
        sentBodySizes.push(a.bodyBytes)
        if (a.runIndex === 1 && a.attemptIndex === 1) {
          const list = firstRunBodiesByFlow.get(a.flow) ?? []
          list.push(a.bodyBytes)
          firstRunBodiesByFlow.set(a.flow, list)
        }
        const expected = expectedBucketForBytes(a.compactBytes, BATCH_FLOOR_BYTES)
        if (a.expectedBucket !== expected || !a.paddingValid || a.bodyBytes !== a.expectedBucket) {
          failReasons.push(
            `Attempt #${idx + 1} invalid padding or bucket (${a.bodyBytes} B vs ${expected} B)`,
          )
          allSentPaddingValid = false
        }
      }

      if (a.httpStatus === null && a.failureStage === null) {
        failReasons.push(`Attempt #${idx + 1} marked sent=true without httpStatus or failureStage`)
      }
      if (hasNon2xxHttp) {
        failReasons.push(`Attempt #${idx + 1} recorded non-2xx HTTP status (${a.httpStatus})`)
        if (a.rpcOk === true) {
          failReasons.push(
            `Attempt #${idx + 1} contradicts non-2xx HTTP ${a.httpStatus} with rpcOk=true`,
          )
        }
      } else if (a.httpStatus !== null && a.rpcOk === null && a.failureStage === null) {
        failReasons.push(
          `Attempt #${idx + 1} recorded HTTP ${a.httpStatus} without rpcOk or failureStage`,
        )
      }
      if (a.rpcOk === false) {
        failReasons.push(`Attempt #${idx + 1} recorded rpcOk=false`)
      }
      if (a.failureStage !== null) {
        failReasons.push(`Attempt #${idx + 1} failed at stage "${a.failureStage}"`)
        if (a.rpcOk === true) {
          failReasons.push(
            `Attempt #${idx + 1} contradicts failureStage="${a.failureStage}" with rpcOk=true`,
          )
        }
      }
    } else {
      unsentAttempts++
      if (a.bodyBytes !== null) {
        failReasons.push(`Attempt #${idx + 1} marked sent=false with non-null bodyBytes`)
      }
      if (a.httpStatus !== null) {
        failReasons.push(`Attempt #${idx + 1} marked sent=false with non-null httpStatus`)
      }
      if (a.rpcOk === true) {
        failReasons.push(`Attempt #${idx + 1} marked sent=false with rpcOk=true`)
      }
      if (a.failureStage === null) {
        failReasons.push(`Attempt #${idx + 1} marked sent=false without failureStage`)
      } else {
        failReasons.push(`Attempt #${idx + 1} unsent failure at stage "${a.failureStage}"`)
      }
    }

    if (isAttemptFailure) {
      priorFailureCount++
    }

    const obs = a.workerObservation
    if (!isRecord(obs) || !isRecord(obs.socketCounts)) {
      failReasons.push(`Attempt #${idx + 1} missing or malformed workerObservation`)
      partialCoverageCount++
      continue
    }
    const sc = obs.socketCounts as Record<string, unknown>
    const missingOrInvalidSocketKeys = SOCKET_KEYS.filter(
      (k) => !Object.prototype.hasOwnProperty.call(sc, k) || !isNonNegInt(sc[k]),
    )
    if (missingOrInvalidSocketKeys.length > 0) {
      failReasons.push(
        `Attempt #${idx + 1} missing or invalid socketCounts key(s): ${missingOrInvalidSocketKeys.join(', ')}`,
      )
      continue
    }
    const obsRecord = obs as unknown as Record<string, unknown>
    if (
      !hasOwn(obsRecord, 'sawStart') ||
      typeof obs.sawStart !== 'boolean' ||
      !hasOwn(obsRecord, 'sawFinal') ||
      typeof obs.sawFinal !== 'boolean' ||
      !hasOwn(obsRecord, 'workerCleanExit') ||
      typeof obs.workerCleanExit !== 'boolean' ||
      !hasOwn(obsRecord, 'guardBlocks') ||
      !isNonNegInt(obs.guardBlocks) ||
      !hasOwn(obsRecord, 'coverage') ||
      (obs.coverage !== 'complete' && obs.coverage !== 'partial' && obs.coverage !== 'unobserved')
    ) {
      failReasons.push(`Attempt #${idx + 1} malformed workerObservation flags`)
      continue
    }
    if (
      hasOwn(obsRecord, 'workerThreadId') &&
      obsRecord.workerThreadId !== undefined &&
      obsRecord.workerThreadId !== null &&
      !isPosInt(obsRecord.workerThreadId)
    ) {
      failReasons.push(
        `Attempt #${idx + 1} has invalid workerThreadId (${String(obsRecord.workerThreadId)}; expected integer >= 1 or null)`,
      )
      continue
    }

    totalGuardBlocks += obs.guardBlocks
    const forbidden = (sc.bypass as number) + (sc.unknown as number)
    forbiddenSocketCount += forbidden
    if (forbidden > 0) {
      failReasons.push(`Attempt #${idx + 1} observed ${forbidden} forbidden socket(s)`)
    }
    if (obs.guardBlocks > 0) {
      failReasons.push(`Attempt #${idx + 1} recorded ${obs.guardBlocks} LeakGuard block(s)`)
    }
    if (obs.coverage === 'partial' || !obs.sawFinal) {
      partialCoverageCount++
      unknownReasons.push(
        `Attempt #${idx + 1} incomplete worker observation (coverage=${obs.coverage}, sawFinal=${obs.sawFinal})`,
      )
    } else if (obs.coverage === 'unobserved') {
      partialCoverageCount++
      unknownReasons.push(`Attempt #${idx + 1} missing worker socket observation`)
    } else if (!obs.sawStart || !obs.workerCleanExit) {
      failReasons.push(
        `Attempt #${idx + 1} claims coverage="complete" with sawStart=${obs.sawStart}, workerCleanExit=${obs.workerCleanExit}`,
      )
    } else if (!isPosInt(obs.workerThreadId)) {
      failReasons.push(
        `Attempt #${idx + 1} claims coverage="complete" without valid workerThreadId >= 1 (got ${String(obs.workerThreadId)})`,
      )
    }
    if (obs.coverage === 'complete' && isPosInt(obs.workerThreadId)) {
      const firstIdx = seenCompleteWorkerThreadIds.get(obs.workerThreadId)
      if (firstIdx !== undefined) {
        failReasons.push(
          `Attempt #${idx + 1} reuses duplicate workerThreadId=${obs.workerThreadId} already recorded on Attempt #${firstIdx}`,
        )
      } else {
        seenCompleteWorkerThreadIds.set(obs.workerThreadId, idx + 1)
      }
    }
    if (a.sent === true && a.httpStatus === 200 && a.rpcOk === true && obs.coverage === 'complete') {
      if (a.responseBytes === 0) {
        failReasons.push(
          `Attempt #${idx + 1} recorded responseBytes=0 on a successful HTTP 200 JSON-RPC response`,
        )
      } else if (a.responseBytes === null) {
        unknownReasons.push(
          `Attempt #${idx + 1} missing responseBytes measurement (null) on a successful HTTP 200 JSON-RPC response`,
        )
      }
    }
  }

  for (const [batchKey, list] of batchAttempts.entries()) {
    const sorted = [...list].sort((x, y) => x.attemptIndex - y.attemptIndex)
    for (let i = 0; i < sorted.length; i++) {
      if (sorted[i].attemptIndex !== i + 1) {
        unknownReasons.push(`Attempt sequence gap or duplicate in ${batchKey}`)
        break
      }
    }
    if (sorted.length > 1) {
      for (let i = 0; i < sorted.length - 1; i++) {
        const earlier = sorted[i]
        if (earlier.rpcOk === true && earlier.failureStage === null) {
          failReasons.push(
            `Batch ${batchKey} retried after passing attempt #${earlier.attemptIndex}`,
          )
        }
      }
    }
  }

  let totalUniqueBatchReads = 0
  let totalAttemptPosts = 0
  const flowKeys = [
    'wallet_metadata_shield',
    'defi_quote_simulation',
    'contract_safety_agent',
  ] as const

  for (const fk of flowKeys) {
    const summary = doc.flows[fk]
    if (
      !isRecord(summary) ||
      !Array.isArray(summary.succeededDurationsMs) ||
      !isPosInt(summary.runsRequested) ||
      !isNonNegInt(summary.runsSucceeded) ||
      !isNonNegInt(summary.runsFailed) ||
      !isNonNegInt(summary.runsAborted)
    ) {
      failReasons.push(`Flow ${fk} summary malformed`)
      continue
    }
    const accountedRuns = summary.runsSucceeded + summary.runsFailed + summary.runsAborted
    if (accountedRuns !== summary.runsRequested) {
      failReasons.push(
        `Flow ${fk} run count mismatch (${summary.runsSucceeded}+${summary.runsFailed}+${summary.runsAborted}=${accountedRuns} != ${summary.runsRequested})`,
      )
    }
    const pct = nearestRankPercentiles(summary.succeededDurationsMs)
    if (
      summary.p50Ms !== pct.p50Ms ||
      summary.p95Ms !== pct.p95Ms ||
      summary.deltaMs !== pct.deltaMs
    ) {
      failReasons.push(`Flow ${fk} percentiles do not match succeededDurationsMs`)
    }
    if (!isNonNegNum(summary.runsSucceeded) || summary.runsSucceeded !== summary.succeededDurationsMs.length) {
      failReasons.push(`Flow ${fk} runsSucceeded mismatch`)
    }
    const map = uniqueBatchReadsByFlow.get(fk)
    let flowReads = 0
    if (map) {
      for (const r of map.values()) flowReads += r
    }
    const flowPosts = attemptPostsByFlow.get(fk) ?? 0
    totalUniqueBatchReads += flowReads
    totalAttemptPosts += flowPosts
    if (summary.uniqueBatchReads !== flowReads) {
      failReasons.push(`Flow ${fk} uniqueBatchReads mismatch (${summary.uniqueBatchReads} vs ${flowReads})`)
    }
    if (summary.attemptPostCount !== flowPosts) {
      failReasons.push(`Flow ${fk} attemptPostCount mismatch (${summary.attemptPostCount} vs ${flowPosts})`)
    }
    const runSet = observedRunIndicesByFlow.get(fk) ?? new Set<number>()
    const expectedBatches = EXPECTED_BATCHES_PER_FLOW[fk]
    const failedRuns = failedRunsByFlow.get(fk) ?? new Set<number>()
    let completeRunCount = 0
    for (const rIdx of runSet) {
      if (rIdx > summary.runsRequested) {
        failReasons.push(`Flow ${fk} observed runIndex ${rIdx} exceeds runsRequested (${summary.runsRequested})`)
      }
      const batchSet = observedBatchesByFlowRun.get(`${fk}:${rIdx}`) ?? new Set<number>()
      const sortedBatches = [...batchSet].sort((a, b) => a - b)
      let contiguousFromOne = sortedBatches.length > 0
      for (let i = 0; i < sortedBatches.length; i++) {
        if (sortedBatches[i] !== i + 1) {
          contiguousFromOne = false
          break
        }
      }
      if (!contiguousFromOne) {
        failReasons.push(
          `Flow ${fk} run #${rIdx} has non-contiguous batchIndex sequence [${sortedBatches.join(',')}] (expected contiguous 1..${expectedBatches})`,
        )
      }
      if (sortedBatches.some((b) => b > expectedBatches)) {
        failReasons.push(
          `Flow ${fk} run #${rIdx} recorded batchIndex exceeding expected ${expectedBatches} ([${sortedBatches.join(',')}])`,
        )
      }
      if (contiguousFromOne && sortedBatches.length === expectedBatches) {
        completeRunCount++
      } else if (!failedRuns.has(rIdx) && sortedBatches.length !== expectedBatches) {
        failReasons.push(
          `Flow ${fk} run #${rIdx} recorded ${sortedBatches.length}/${expectedBatches} expected batches ([${sortedBatches.join(',')}])`,
        )
      }
    }
    if (summary.runsSucceeded > 0 && runSet.size < summary.runsSucceeded) {
      failReasons.push(
        `Flow ${fk} claims runsSucceeded=${summary.runsSucceeded} with only ${runSet.size} run(s) recorded`,
      )
    }
    if (summary.runsSucceeded > 0 && completeRunCount < summary.runsSucceeded) {
      failReasons.push(
        `Flow ${fk} claims runsSucceeded=${summary.runsSucceeded} but only ${completeRunCount} run(s) have complete contiguous batches 1..${expectedBatches}`,
      )
    }
    if ((summary.runsFailed > 0 || summary.runsAborted > 0) && sentAttempts > 0) {
      failReasons.push(
        `Flow ${fk} recorded non-zero failures/aborts (failed=${summary.runsFailed}, aborted=${summary.runsAborted})`,
      )
    }
  }

  if (sentAttempts === 0) {
    unknownReasons.push('Zero sent samples recorded')
  }

  const bodySizeSpreadBytes =
    sentBodySizes.length > 0 ? Math.max(...sentBodySizes) - Math.min(...sentBodySizes) : null
  const allSent4096ZeroSpread =
    sentAttempts > 0 &&
    sentBodySizes.length === sentAttempts &&
    allSentPaddingValid &&
    sentBodySizes.every((b) => b === BATCH_FLOOR_BYTES)

  const computedVerdict: HardenedVerdict =
    failReasons.length > 0 ? 'FAIL' : unknownReasons.length > 0 ? 'UNKNOWN' : 'PASS'
  const consistentWithClaim = claimedVerdict === computedVerdict

  if (!consistentWithClaim) {
    issues.push(`File claims ${claimedVerdict} but independent recomputation yields ${computedVerdict}`)
  }
  issues.push(...failReasons, ...unknownReasons)

  const flowDistinguishabilityInputs = flowKeys
    .filter((fk) => (firstRunBodiesByFlow.get(fk)?.length ?? 0) > 0)
    .map((fk) => ({ flow: fk, bodyBytes: firstRunBodiesByFlow.get(fk)! }))

  return {
    ok: true,
    document: doc,
    computedVerdict,
    claimedVerdict,
    consistentWithClaim,
    sentAttempts,
    unsentAttempts,
    totalUniqueBatchReads,
    totalAttemptPosts,
    allSent4096ZeroSpread,
    bodySizeSpreadBytes,
    forbiddenSocketCount,
    totalGuardBlocks,
    partialCoverageCount,
    priorFailureCount,
    issues,
    flowDistinguishabilityInputs,
  }
}
