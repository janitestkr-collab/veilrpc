export const HARDENED_SCHEMA = 'VeilRPC/Hardened/1' as const
export const BATCH_FLOOR_BYTES = 4096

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

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function isNonNegInt(v: unknown): v is number {
  return typeof v === 'number' && Number.isSafeInteger(v) && v >= 0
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
 * Finite-sample flow distinguishability across the 3 example flows:
 * sum_group(max flow frequency in group) / total flows.
 */
export function computeSampleDistinguishability(
  samples: ReadonlyArray<{ flow: string; bodyBytes: readonly number[] }>,
  mode: DistinguishabilityMode,
): DistinguishabilityMetrics {
  const disclaimer =
    'Finite-sample distinguishability over these 3 example flows only; not a real network classifier accuracy, packet uniformity, or anonymity metric.'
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
 * Returns the single parsed object plus independent recomputed metrics and verdict.
 */
export function parseAndEvaluateHardenedJson(rawJson: string): HardenedParseEvaluation {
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

  let sentAttempts = 0
  let unsentAttempts = 0
  let forbiddenSocketCount = 0
  let totalGuardBlocks = 0
  let partialCoverageCount = 0
  let priorFailureCount = 0
  const sentBodySizes: number[] = []
  let allSentPaddingValid = true

  const batchAttempts = new Map<string, number[]>()
  const uniqueBatchReadsByFlow = new Map<string, Map<string, number>>()
  const attemptPostsByFlow = new Map<string, number>()
  const firstRunBodiesByFlow = new Map<string, number[]>()

  for (let idx = 0; idx < doc.attempts.length; idx++) {
    const a = doc.attempts[idx]
    if (!isRecord(a) || !isNonNegInt(a.runIndex) || !isNonNegInt(a.batchIndex) || !isNonNegInt(a.attemptIndex) || !isNonNegInt(a.reads)) {
      failReasons.push(`Attempt #${idx + 1} has invalid structural fields`)
      continue
    }
    const batchKey = `${a.flow}:${a.runIndex}:${a.batchIndex}`
    const seq = batchAttempts.get(batchKey) ?? []
    seq.push(a.attemptIndex)
    batchAttempts.set(batchKey, seq)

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
      } else {
        sentBodySizes.push(a.bodyBytes)
        if (a.runIndex === 1 && a.attemptIndex === 1) {
          const list = firstRunBodiesByFlow.get(a.flow) ?? []
          list.push(a.bodyBytes)
          firstRunBodiesByFlow.set(a.flow, list)
        }
        const expected = expectedBucketForBytes(a.compactBytes, BATCH_FLOOR_BYTES)
        if (a.expectedBucket !== expected || !a.paddingValid || a.bodyBytes !== a.expectedBucket) {
          failReasons.push(`Attempt #${idx + 1} invalid padding or bucket (${a.bodyBytes} B vs ${expected} B)`)
          allSentPaddingValid = false
        }
      }
    } else {
      unsentAttempts++
      if (a.bodyBytes !== null) {
        failReasons.push(`Attempt #${idx + 1} marked sent=false with non-null bodyBytes`)
      }
    }

    if (a.failureStage !== null || a.rpcOk === false) {
      priorFailureCount++
    }

    const obs = a.workerObservation
    if (!isRecord(obs) || !isRecord(obs.socketCounts)) {
      unknownReasons.push(`Attempt #${idx + 1} missing worker observation`)
      partialCoverageCount++
      continue
    }
    const sc = obs.socketCounts
    totalGuardBlocks += isNonNegInt(obs.guardBlocks) ? obs.guardBlocks : 0
    const forbidden = (isNonNegInt(sc.bypass) ? sc.bypass : 0) + (isNonNegInt(sc.unknown) ? sc.unknown : 0)
    forbiddenSocketCount += forbidden
    if (forbidden > 0) {
      failReasons.push(`Attempt #${idx + 1} observed ${forbidden} forbidden socket(s)`)
    }
    if (obs.guardBlocks > 0) {
      failReasons.push(`Attempt #${idx + 1} recorded ${obs.guardBlocks} LeakGuard block(s)`)
    }
    if (obs.coverage !== 'complete' || !obs.sawFinal) {
      partialCoverageCount++
      unknownReasons.push(`Attempt #${idx + 1} incomplete worker observation (coverage=${obs.coverage})`)
    }
  }

  for (const [batchKey, seq] of batchAttempts.entries()) {
    const sorted = [...seq].sort((x, y) => x - y)
    for (let i = 0; i < sorted.length; i++) {
      if (sorted[i] !== i + 1) {
        unknownReasons.push(`Attempt sequence gap in ${batchKey}`)
        break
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
    if (!isRecord(summary) || !Array.isArray(summary.succeededDurationsMs)) {
      failReasons.push(`Flow ${fk} summary malformed`)
      continue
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
