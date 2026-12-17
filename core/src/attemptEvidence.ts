import { createHash } from 'node:crypto'
import { z } from 'zod'
import { directory, echoHosts, rpcHosts, type Phase } from './leakGuard.js'
import { batchFloor } from './trafficShaping.js'
import type { Network } from './nymTransport.js'

export const HARDENED_SCHEMA = 'VeilRPC/Hardened/1' as const
export const PRIOR_ROUTING_PROOF_SHA256 =
  '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5' as const
export const PRIOR_HARDENING_PROOF_SHA256 =
  'c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58' as const

export const EXPECTED_BATCHES_PER_FLOW = {
  wallet_metadata_shield: 2,
  defi_quote_simulation: 3,
  contract_safety_agent: 4,
} as const

export type SocketObservationKind = 'directory' | 'gateway' | 'baseline' | 'bypass' | 'unknown'

export type FailureStage =
  | 'setup'
  | 'ready'
  | 'jitter'
  | 'send'
  | 'http'
  | 'jsonrpc'
  | 'timeout'
  | 'aborted'
  | 'worker-exit'

export type SocketCounts = Record<SocketObservationKind, number>

export function emptySocketCounts(): SocketCounts {
  return { directory: 0, gateway: 0, baseline: 0, bypass: 0, unknown: 0 }
}

const normalizeHost = (host: string) => host.toLowerCase().replace(/\.+$/, '')

/**
 * Hardened socket classifier: never treats port 9001 alone as a verified gateway.
 * Only explicitly approved directory hosts and pre-approved entry gateways are accepted as setup exceptions.
 * Any unverified destination is classified as 'unknown'.
 */
export function classifyHardenedSocket(
  host: string,
  port: number,
  phase: Phase,
  allowedDirectories: ReadonlySet<string> = new Set([directory]),
  allowedEntryGateways: ReadonlySet<string> = new Set(),
): SocketObservationKind {
  const normalized = normalizeHost(host)
  if (rpcHosts.includes(normalized)) return 'bypass'
  if (phase === 'baseline' && port === 443 && echoHosts.some((h) => h === normalized))
    return 'baseline'
  if (phase === 'setup' && port === 443 && allowedDirectories.has(normalized)) return 'directory'
  if (allowedEntryGateways.has(`${normalized}:${port}`)) return 'gateway'
  return 'unknown'
}

export type BodyMeasurement = {
  compactBytes: number
  expectedBucket: number
  actualBytes: number
  whitespaceOnly: boolean
  jsonEquivalent: boolean
  paddingValid: boolean
}

export function expectedBucketForBytes(compactBytes: number, floor = batchFloor): number {
  if (!Number.isSafeInteger(floor) || floor < 512 || !Number.isInteger(Math.log2(floor))) {
    throw new RangeError('Expected power-of-two bucket floor >= 512')
  }
  if (!Number.isSafeInteger(compactBytes) || compactBytes < 0) {
    throw new RangeError('Expected non-negative integer compactBytes')
  }
  let bucket = floor
  while (bucket < compactBytes) bucket *= 2
  return bucket
}

/**
 * Measure an outbound UTF-8 JSON-RPC request body right before mixFetch.
 * Never retains raw body text, wallet addresses, or call parameters.
 */
export function measureUtf8Body(body: string, floor = batchFloor): BodyMeasurement {
  const actualBytes = Buffer.byteLength(body, 'utf8')
  const trimmed = body.trimEnd()
  const trailing = body.slice(trimmed.length)
  const whitespaceOnly = /^[ ]*$/.test(trailing)

  let parsedBody: unknown
  let parsedTrimmed: unknown
  let jsonEquivalent = false
  try {
    parsedBody = JSON.parse(body)
    parsedTrimmed = JSON.parse(trimmed)
    jsonEquivalent = JSON.stringify(parsedBody) === JSON.stringify(parsedTrimmed)
  } catch {
    jsonEquivalent = false
  }

  const compactBytes = Buffer.byteLength(trimmed, 'utf8')
  const expectedBucket = expectedBucketForBytes(compactBytes, floor)
  const paddingValid = whitespaceOnly && jsonEquivalent && actualBytes === expectedBucket

  return {
    compactBytes,
    expectedBucket,
    actualBytes,
    whitespaceOnly,
    jsonEquivalent,
    paddingValid,
  }
}

export type WorkerObservation = {
  coverage: 'complete' | 'partial' | 'unobserved'
  sawStart: boolean
  sawFinal: boolean
  workerCleanExit: boolean
  workerThreadId?: number | null
  guardBlocks: number
  socketCounts: SocketCounts
}

export type WorkerIpcMessage =
  | {
      type: 'start'
      attemptId: string
      tsRelMs: number
      routeAlias: string
      network: Network
      workerThreadId?: number
    }
  | {
      type: 'socketClass'
      attemptId: string
      tsRelMs: number
      phase: Phase
      port: number
      kind: SocketObservationKind
    }
  | {
      type: 'send'
      attemptId: string
      tsRelMs: number
      setupRelMs: number | null
      sendRelMs: number
      compactBytes: number
      expectedBucket: number
      bodyBytes: number
      paddingValid: boolean
    }
  | {
      type: 'attempt'
      attemptId: string
      tsRelMs: number
      sent: boolean
      compactBytes: number | null
      expectedBucket: number | null
      bodyBytes: number | null
      paddingValid: boolean | null
      responseBytes: number | null
      httpStatus: number | null
      setupRelMs: number | null
      sendRelMs: number | null
      completeRelMs: number
      failureStage: FailureStage | null
    }
  | {
      type: 'final'
      attemptId: string
      tsRelMs: number
      guardBlocks: number
      socketCounts: SocketCounts
    }
  | {
      type: 'reply'
      attemptId: string
      reply: { status: number; body: string } | null
      errorCode?: FailureStage
      errorMessage?: string
    }

const nonNeg = z.number().finite().nonnegative()
const nonNegInt = z.number().int().nonnegative()
const sha64 = z.string().regex(/^[0-9a-f]{64}$/)

export const socketCountsSchema = z.object({
  directory: nonNegInt,
  gateway: nonNegInt,
  baseline: nonNegInt,
  bypass: nonNegInt,
  unknown: nonNegInt,
})

export const workerObservationSchema = z.object({
  coverage: z.enum(['complete', 'partial', 'unobserved']),
  sawStart: z.boolean(),
  sawFinal: z.boolean(),
  workerCleanExit: z.boolean(),
  workerThreadId: z.number().int().min(1).nullable().optional(),
  guardBlocks: nonNegInt,
  socketCounts: socketCountsSchema,
})

export const attemptRecordSchema = z.object({
  runIndex: z.number().int().min(1),
  flow: z.enum(['wallet_metadata_shield', 'defi_quote_simulation', 'contract_safety_agent']),
  batchIndex: z.number().int().min(1),
  attemptIndex: z.number().int().min(1),
  network: z.enum(['bsc', 'opbnb']),
  reads: z.number().int().min(1),
  routeAlias: z.string().min(1).max(48),
  requestedJitterMs: nonNegInt,
  actualJitterMs: nonNeg,
  setupRelMs: nonNeg.nullable(),
  sendRelMs: nonNeg.nullable(),
  completeRelMs: nonNeg,
  sent: z.boolean(),
  compactBytes: nonNegInt.nullable(),
  expectedBucket: nonNegInt.nullable(),
  bodyBytes: nonNegInt.nullable(),
  paddingValid: z.boolean().nullable(),
  responseBytes: nonNegInt.nullable(),
  httpStatus: z.number().int().min(100).max(599).nullable(),
  rpcOk: z.boolean().nullable(),
  failureStage: z
    .enum([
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
    .nullable(),
  workerObservation: workerObservationSchema,
})

export type AttemptRecord = z.infer<typeof attemptRecordSchema>

export const flowEvidenceSummarySchema = z.object({
  runsRequested: z.number().int().min(1),
  runsSucceeded: nonNegInt,
  runsFailed: nonNegInt,
  runsAborted: nonNegInt,
  succeededDurationsMs: z.array(nonNeg),
  uniqueBatchReads: nonNegInt,
  attemptPostCount: nonNegInt,
  p50Ms: nonNeg.nullable(),
  p95Ms: nonNeg.nullable(),
  deltaMs: nonNeg.nullable(),
  blockPinNote: z.string().min(1),
})

export const hardenedEvidenceSchema = z.object({
  schema: z.literal(HARDENED_SCHEMA),
  source: z.enum(['live-node', 'offline-scripted']),
  timestamp: z.iso.datetime(),
  node: z.string().min(1),
  sdkVersion: z.string().min(1),
  parentBaseCommit: z.string().min(1).optional(),
  buildRevision: z.string().min(1),
  parentProof: z.object({
    file: z.literal('routing_proof.json'),
    sha256: sha64,
  }),
  hardeningCompanion: z.object({
    file: z.literal('privacy_hardening_proof.json'),
    sha256: sha64,
  }),
  jitterTargetMs: z.object({
    minMs: nonNegInt,
    maxMs: nonNegInt,
  }),
  observationScope: z.object({
    monitored: z.string().min(1),
    outsideBoundary: z.string().min(1),
    clearnetPolicyNote: z.string().min(1),
  }),
  flows: z.object({
    wallet_metadata_shield: flowEvidenceSummarySchema,
    defi_quote_simulation: flowEvidenceSummarySchema,
    contract_safety_agent: flowEvidenceSummarySchema,
  }),
  attempts: z.array(attemptRecordSchema),
  failoverExperiment: z.object({
    kind: z.enum(['offline-scripted', 'live-rotation', 'live-two-preferences', 'unmeasured']),
    rotationsObserved: nonNegInt,
    summary: z.string().min(1),
  }),
  verdict: z.enum(['PASS', 'FAIL', 'UNKNOWN']),
  verdictReasons: z.array(z.string()),
})

export type HardenedEvidence = z.infer<typeof hardenedEvidenceSchema>

export function nearestRankPercentiles(values: readonly number[]) {
  if (values.length === 0) {
    return { p50Ms: null, p95Ms: null, deltaMs: null }
  }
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

export type DistinguishabilityMode = 'body-size-only' | 'with-request-count'

export type FlowSignatureInput = {
  flow: string
  bodyBytes: readonly number[]
}

export type DistinguishabilityResult = {
  mode: DistinguishabilityMode
  numerator: number
  denominator: number
  ratio: number
  label: string
  groups: Array<{ key: string; flows: string[]; maxFreq: number }>
  disclaimer: string
}

/**
 * Finite-sample distinguishability across observed flow examples:
 * sum_group(max flow count in group) / total flows.
 * Strictly a finite-sample summary over example flows, never a real network classifier accuracy.
 */
export function computeDistinguishability(
  samples: readonly FlowSignatureInput[],
  mode: DistinguishabilityMode,
): DistinguishabilityResult {
  const disclaimer =
    'Finite-sample distinguishability across these example flows only; not a real network classifier accuracy, packet uniformity, or anonymity score.'
  if (samples.length === 0) {
    return {
      mode,
      numerator: 0,
      denominator: 0,
      ratio: 0,
      label: '0/0',
      groups: [],
      disclaimer,
    }
  }

  const groupMap = new Map<string, Map<string, number>>()
  for (const sample of samples) {
    const uniqueSizes = [...new Set(sample.bodyBytes)].sort((a, b) => a - b)
    const key =
      mode === 'body-size-only'
        ? `sizes:[${uniqueSizes.join(',')}]`
        : `sizes:[${uniqueSizes.join(',')}]|posts:${sample.bodyBytes.length}`
    let flowCounts = groupMap.get(key)
    if (!flowCounts) {
      flowCounts = new Map<string, number>()
      groupMap.set(key, flowCounts)
    }
    flowCounts.set(sample.flow, (flowCounts.get(sample.flow) ?? 0) + 1)
  }

  let numerator = 0
  const groups: Array<{ key: string; flows: string[]; maxFreq: number }> = []
  for (const [key, flowCounts] of groupMap.entries()) {
    let maxFreq = 0
    const flows: string[] = []
    for (const [flow, count] of flowCounts.entries()) {
      flows.push(flow)
      if (count > maxFreq) maxFreq = count
    }
    numerator += maxFreq
    groups.push({ key, flows: flows.sort(), maxFreq })
  }

  const denominator = samples.length
  return {
    mode,
    numerator,
    denominator,
    ratio: numerator / denominator,
    label: `${numerator}/${denominator}`,
    groups,
    disclaimer,
  }
}

export type HardenedEvaluation = {
  schemaValid: boolean
  consistentWithClaim: boolean
  computedVerdict: 'PASS' | 'FAIL' | 'UNKNOWN'
  claimedVerdict: 'PASS' | 'FAIL' | 'UNKNOWN' | null
  issues: string[]
  failReasons: string[]
  unknownReasons: string[]
  sentAttempts: number
  unsentAttempts: number
  totalUniqueBatchReads: number
  totalAttemptPosts: number
  allSent4096ZeroSpread: boolean
  bodySizeSpreadBytes: number | null
  forbiddenSocketCount: number
  totalGuardBlocks: number
  partialCoverageCount: number
  unobservedCount: number
  priorFailureCount: number
}

export type EvaluateHardenedOptions = {
  expectedParentSha256?: string
  expectedCompanionSha256?: string
}

/**
 * Independent verifier for VeilRPC/Hardened/1 evidence.
 * - Missing body measurement, attempt sequence gaps, missing worker final (partial/unobserved),
 *   or zero sent samples produce UNKNOWN.
 * - Forbidden sockets (bypass/unknown), unexpected guard blocks, invalid padding, bucket mismatch,
 *   standalone RPC/HTTP failures, failed prior attempts before a retry, incomplete complete-coverage claims,
 *   parent/companion SHA mismatches, or run-count arithmetic mismatches produce FAIL.
 * - A stored PASS or a later retry success NEVER erases an earlier FAIL or UNKNOWN condition.
 */
export function evaluateHardenedEvidence(
  raw: unknown,
  options: EvaluateHardenedOptions = {},
): HardenedEvaluation {
  const expectedParentSha = options.expectedParentSha256 ?? PRIOR_ROUTING_PROOF_SHA256
  const expectedCompanionSha = options.expectedCompanionSha256 ?? PRIOR_HARDENING_PROOF_SHA256
  const parsed = hardenedEvidenceSchema.safeParse(raw)
  if (!parsed.success) {
    return {
      schemaValid: false,
      consistentWithClaim: false,
      computedVerdict: 'FAIL',
      claimedVerdict: null,
      issues: parsed.error.issues.map((i) => `${i.path.join('.') || 'root'}: ${i.message}`),
      failReasons: ['Schema validation failed'],
      unknownReasons: [],
      sentAttempts: 0,
      unsentAttempts: 0,
      totalUniqueBatchReads: 0,
      totalAttemptPosts: 0,
      allSent4096ZeroSpread: false,
      bodySizeSpreadBytes: null,
      forbiddenSocketCount: 0,
      totalGuardBlocks: 0,
      partialCoverageCount: 0,
      unobservedCount: 0,
      priorFailureCount: 0,
    }
  }

  const doc = parsed.data
  const failReasons: string[] = []
  const unknownReasons: string[] = []
  const issues: string[] = []

  if (doc.parentProof.sha256 !== expectedParentSha) {
    failReasons.push(
      `parentProof.sha256 mismatch (${doc.parentProof.sha256} != expected ${expectedParentSha})`,
    )
  }
  if (doc.hardeningCompanion.sha256 !== expectedCompanionSha) {
    failReasons.push(
      `hardeningCompanion.sha256 mismatch (${doc.hardeningCompanion.sha256} != expected ${expectedCompanionSha})`,
    )
  }
  if (doc.jitterTargetMs.maxMs < doc.jitterTargetMs.minMs) {
    failReasons.push(
      `Invalid jitterTargetMs range (${doc.jitterTargetMs.minMs}..${doc.jitterTargetMs.maxMs})`,
    )
  }

  let sentAttempts = 0
  let unsentAttempts = 0
  let forbiddenSocketCount = 0
  let totalGuardBlocks = 0
  let partialCoverageCount = 0
  let unobservedCount = 0
  let priorFailureCount = 0
  const sentBodySizes: number[] = []
  let allSentPaddingValid = true

  // Track unique (flow, runIndex, batchIndex) -> reads, per-batch attempt records, per-flow run indices, and per-(flow, runIndex) batches
  const batchAttempts = new Map<string, AttemptRecord[]>()
  const uniqueBatchReadsByFlow = new Map<string, Map<string, number>>()
  const attemptPostsByFlow = new Map<string, number>()
  const observedRunIndicesByFlow = new Map<string, Set<number>>()
  const observedBatchesByFlowRun = new Map<string, Set<number>>()
  const failedRunsByFlow = new Map<string, Set<number>>()
  const seenCompleteWorkerThreadIds = new Map<number, number>()

  for (const [idx, attempt] of doc.attempts.entries()) {
    const batchKey = `${attempt.flow}:${attempt.runIndex}:${attempt.batchIndex}`
    const flowRunKey = `${attempt.flow}:${attempt.runIndex}`
    const list = batchAttempts.get(batchKey) ?? []
    list.push(attempt)
    batchAttempts.set(batchKey, list)

    let flowRunSet = observedRunIndicesByFlow.get(attempt.flow)
    if (!flowRunSet) {
      flowRunSet = new Set<number>()
      observedRunIndicesByFlow.set(attempt.flow, flowRunSet)
    }
    flowRunSet.add(attempt.runIndex)

    let runBatchSet = observedBatchesByFlowRun.get(flowRunKey)
    if (!runBatchSet) {
      runBatchSet = new Set<number>()
      observedBatchesByFlowRun.set(flowRunKey, runBatchSet)
    }
    runBatchSet.add(attempt.batchIndex)

    if (
      attempt.requestedJitterMs < doc.jitterTargetMs.minMs ||
      attempt.requestedJitterMs > doc.jitterTargetMs.maxMs
    ) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) requestedJitterMs=${attempt.requestedJitterMs} outside configured jitterTargetMs [${doc.jitterTargetMs.minMs}..${doc.jitterTargetMs.maxMs}]`,
      )
    }
    if (attempt.requestedJitterMs > 0 && attempt.actualJitterMs <= 0) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) requestedJitterMs=${attempt.requestedJitterMs} ms but recorded non-positive actualJitterMs=${attempt.actualJitterMs} ms`,
      )
    }

    let flowBatches = uniqueBatchReadsByFlow.get(attempt.flow)
    if (!flowBatches) {
      flowBatches = new Map<string, number>()
      uniqueBatchReadsByFlow.set(attempt.flow, flowBatches)
    }
    const existingReads = flowBatches.get(batchKey)
    if (existingReads !== undefined && existingReads !== attempt.reads) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}) inconsistent reads count across retries (${existingReads} vs ${attempt.reads})`,
      )
    } else {
      flowBatches.set(batchKey, attempt.reads)
    }

    const hasNon2xxHttp =
      attempt.httpStatus !== null && (attempt.httpStatus < 200 || attempt.httpStatus >= 300)
    const isAttemptFailure =
      attempt.failureStage !== null || attempt.rpcOk === false || hasNon2xxHttp

    if (isAttemptFailure) {
      let failedRuns = failedRunsByFlow.get(attempt.flow)
      if (!failedRuns) {
        failedRuns = new Set<number>()
        failedRunsByFlow.set(attempt.flow, failedRuns)
      }
      failedRuns.add(attempt.runIndex)
    }

    if (attempt.sent) {
      sentAttempts++
      attemptPostsByFlow.set(attempt.flow, (attemptPostsByFlow.get(attempt.flow) ?? 0) + 1)
      if (
        attempt.bodyBytes === null ||
        attempt.compactBytes === null ||
        attempt.expectedBucket === null ||
        attempt.paddingValid === null
      ) {
        unknownReasons.push(`Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) missing body-byte measurement`)
        allSentPaddingValid = false
      } else {
        sentBodySizes.push(attempt.bodyBytes)
        const recomputedBucket = expectedBucketForBytes(attempt.compactBytes, batchFloor)
        if (attempt.expectedBucket !== recomputedBucket) {
          failReasons.push(
            `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) expectedBucket mismatch (${attempt.expectedBucket} vs ${recomputedBucket})`,
          )
          allSentPaddingValid = false
        }
        if (!attempt.paddingValid || attempt.bodyBytes !== attempt.expectedBucket) {
          failReasons.push(
            `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) invalid padding or body length (${attempt.bodyBytes} B vs ${attempt.expectedBucket} B)`,
          )
          allSentPaddingValid = false
        }
      }

      if (attempt.httpStatus === null && attempt.failureStage === null) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) marked sent=true without httpStatus or failureStage`,
        )
      }
      if (hasNon2xxHttp) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) recorded non-2xx HTTP status (${attempt.httpStatus})`,
        )
        if (attempt.rpcOk === true) {
          failReasons.push(
            `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) contradicts non-2xx HTTP ${attempt.httpStatus} with rpcOk=true`,
          )
        }
      } else if (
        attempt.httpStatus !== null &&
        attempt.rpcOk === null &&
        attempt.failureStage === null
      ) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) recorded HTTP ${attempt.httpStatus} without rpcOk or failureStage`,
        )
      }
      if (attempt.rpcOk === false) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) recorded rpcOk=false`,
        )
      }
      if (attempt.failureStage !== null) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) failed at stage "${attempt.failureStage}"`,
        )
        if (attempt.rpcOk === true) {
          failReasons.push(
            `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) contradicts failureStage="${attempt.failureStage}" with rpcOk=true`,
          )
        }
      }
    } else {
      unsentAttempts++
      if (attempt.bodyBytes !== null) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) marked sent=false but recorded bodyBytes=${attempt.bodyBytes}`,
        )
      }
      if (attempt.httpStatus !== null) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) marked sent=false but recorded httpStatus=${attempt.httpStatus}`,
        )
      }
      if (attempt.rpcOk === true) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) marked sent=false but recorded rpcOk=true`,
        )
      }
      if (attempt.failureStage === null) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) marked sent=false without failureStage`,
        )
      } else {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) unsent failure at stage "${attempt.failureStage}"`,
        )
      }
    }

    if (isAttemptFailure) {
      priorFailureCount++
    }

    const obs = attempt.workerObservation
    totalGuardBlocks += obs.guardBlocks
    const forbidden = obs.socketCounts.bypass + obs.socketCounts.unknown
    forbiddenSocketCount += forbidden
    if (forbidden > 0) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) observed forbidden sockets (bypass=${obs.socketCounts.bypass}, unknown=${obs.socketCounts.unknown})`,
      )
    }
    if (obs.guardBlocks > 0) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) triggered LeakGuard blocks (${obs.guardBlocks})`,
      )
    }
    if (obs.coverage === 'partial' || !obs.sawFinal) {
      partialCoverageCount++
      unknownReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) has partial worker observation coverage (sawFinal=${obs.sawFinal})`,
      )
    } else if (obs.coverage === 'unobserved') {
      unobservedCount++
      unknownReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) is missing worker socket observation`,
      )
    } else if (!obs.sawStart || !obs.workerCleanExit) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) claims coverage="complete" with sawStart=${obs.sawStart}, workerCleanExit=${obs.workerCleanExit}`,
      )
    } else if (
      typeof obs.workerThreadId !== 'number' ||
      !Number.isSafeInteger(obs.workerThreadId) ||
      obs.workerThreadId < 1
    ) {
      failReasons.push(
        `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) claims coverage="complete" without valid workerThreadId >= 1 (got ${String(obs.workerThreadId)})`,
      )
    }
    if (
      obs.coverage === 'complete' &&
      typeof obs.workerThreadId === 'number' &&
      Number.isSafeInteger(obs.workerThreadId) &&
      obs.workerThreadId >= 1
    ) {
      const firstIdx = seenCompleteWorkerThreadIds.get(obs.workerThreadId)
      if (firstIdx !== undefined) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) reuses duplicate workerThreadId=${obs.workerThreadId} already recorded on Attempt #${firstIdx}`,
        )
      } else {
        seenCompleteWorkerThreadIds.set(obs.workerThreadId, idx + 1)
      }
    }
    if (
      attempt.sent === true &&
      attempt.httpStatus === 200 &&
      attempt.rpcOk === true &&
      obs.coverage === 'complete'
    ) {
      if (attempt.responseBytes === 0) {
        failReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) recorded responseBytes=0 on a successful HTTP 200 JSON-RPC response`,
        )
      } else if (attempt.responseBytes === null) {
        unknownReasons.push(
          `Attempt #${idx + 1} (${batchKey}#${attempt.attemptIndex}) missing responseBytes measurement (null) on a successful HTTP 200 JSON-RPC response`,
        )
      }
    }
  }

  // Check attemptIndex sequence continuity (1..k with no gaps or duplicates) and retry consistency
  for (const [batchKey, list] of batchAttempts.entries()) {
    const sorted = [...list].sort((a, b) => a.attemptIndex - b.attemptIndex)
    for (let i = 0; i < sorted.length; i++) {
      if (sorted[i].attemptIndex !== i + 1) {
        unknownReasons.push(
          `Attempt sequence gap or duplicate in ${batchKey}: [${list.map((a) => a.attemptIndex).join(',')}]`,
        )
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

  // Reconcile flow summaries against attempts, run counts, and percentiles
  let totalUniqueBatchReads = 0
  let totalAttemptPosts = 0
  const flowNames = [
    'wallet_metadata_shield',
    'defi_quote_simulation',
    'contract_safety_agent',
  ] as const

  for (const flowName of flowNames) {
    const summary = doc.flows[flowName]
    const totalAccountedRuns = summary.runsSucceeded + summary.runsFailed + summary.runsAborted
    if (totalAccountedRuns !== summary.runsRequested) {
      failReasons.push(
        `Flow ${flowName} run count mismatch: runsSucceeded(${summary.runsSucceeded}) + runsFailed(${summary.runsFailed}) + runsAborted(${summary.runsAborted}) = ${totalAccountedRuns} != runsRequested(${summary.runsRequested})`,
      )
    }
    const expectedPct = nearestRankPercentiles(summary.succeededDurationsMs)
    if (
      summary.p50Ms !== expectedPct.p50Ms ||
      summary.p95Ms !== expectedPct.p95Ms ||
      summary.deltaMs !== expectedPct.deltaMs
    ) {
      failReasons.push(`Flow ${flowName} percentile mismatch against succeededDurationsMs`)
    }
    if (summary.runsSucceeded !== summary.succeededDurationsMs.length) {
      failReasons.push(
        `Flow ${flowName} runsSucceeded (${summary.runsSucceeded}) != succeededDurationsMs.length (${summary.succeededDurationsMs.length})`,
      )
    }
    const flowBatchMap = uniqueBatchReadsByFlow.get(flowName)
    let flowUniqueReads = 0
    if (flowBatchMap) {
      for (const r of flowBatchMap.values()) flowUniqueReads += r
    }
    const flowPosts = attemptPostsByFlow.get(flowName) ?? 0
    totalUniqueBatchReads += flowUniqueReads
    totalAttemptPosts += flowPosts
    if (summary.uniqueBatchReads !== flowUniqueReads) {
      failReasons.push(
        `Flow ${flowName} uniqueBatchReads (${summary.uniqueBatchReads}) != attempt sum (${flowUniqueReads})`,
      )
    }
    if (summary.attemptPostCount !== flowPosts) {
      failReasons.push(
        `Flow ${flowName} attemptPostCount (${summary.attemptPostCount}) != sent attempts (${flowPosts})`,
      )
    }
    const runSet = observedRunIndicesByFlow.get(flowName) ?? new Set<number>()
    const expectedBatches = EXPECTED_BATCHES_PER_FLOW[flowName]
    const failedRuns = failedRunsByFlow.get(flowName) ?? new Set<number>()
    let completeRunCount = 0
    for (const rIdx of runSet) {
      if (rIdx > summary.runsRequested) {
        failReasons.push(
          `Flow ${flowName} observed runIndex ${rIdx} exceeds runsRequested (${summary.runsRequested})`,
        )
      }
      const batchSet = observedBatchesByFlowRun.get(`${flowName}:${rIdx}`) ?? new Set<number>()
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
          `Flow ${flowName} run #${rIdx} has non-contiguous batchIndex sequence [${sortedBatches.join(',')}] (expected contiguous 1..${expectedBatches})`,
        )
      }
      if (sortedBatches.some((b) => b > expectedBatches)) {
        failReasons.push(
          `Flow ${flowName} run #${rIdx} recorded batchIndex exceeding expected ${expectedBatches} ([${sortedBatches.join(',')}])`,
        )
      }
      if (contiguousFromOne && sortedBatches.length === expectedBatches) {
        completeRunCount++
      } else if (!failedRuns.has(rIdx) && sortedBatches.length !== expectedBatches) {
        failReasons.push(
          `Flow ${flowName} run #${rIdx} recorded ${sortedBatches.length}/${expectedBatches} expected batches ([${sortedBatches.join(',')}])`,
        )
      }
    }
    if (summary.runsSucceeded > 0 && runSet.size < summary.runsSucceeded) {
      failReasons.push(
        `Flow ${flowName} claims runsSucceeded=${summary.runsSucceeded} but only ${runSet.size} run(s) have attempt records`,
      )
    }
    if (summary.runsSucceeded > 0 && completeRunCount < summary.runsSucceeded) {
      failReasons.push(
        `Flow ${flowName} claims runsSucceeded=${summary.runsSucceeded} but only ${completeRunCount} run(s) have complete contiguous batches 1..${expectedBatches}`,
      )
    }
    if ((summary.runsFailed > 0 || summary.runsAborted > 0) && sentAttempts > 0) {
      failReasons.push(
        `Flow ${flowName} recorded non-zero failures/aborts (failed=${summary.runsFailed}, aborted=${summary.runsAborted})`,
      )
    }
  }

  if (sentAttempts === 0) {
    unknownReasons.push('Zero sent request samples recorded; cannot claim 4,096 B uniformity')
  }

  const bodySizeSpreadBytes =
    sentBodySizes.length > 0 ? Math.max(...sentBodySizes) - Math.min(...sentBodySizes) : null
  const allSent4096ZeroSpread =
    sentAttempts > 0 &&
    sentBodySizes.length === sentAttempts &&
    allSentPaddingValid &&
    sentBodySizes.every((b) => b === batchFloor)

  const computedVerdict: 'PASS' | 'FAIL' | 'UNKNOWN' =
    failReasons.length > 0 ? 'FAIL' : unknownReasons.length > 0 ? 'UNKNOWN' : 'PASS'

  const consistentWithClaim = doc.verdict === computedVerdict
  if (!consistentWithClaim) {
    issues.push(
      `Claimed verdict (${doc.verdict}) does not match independently computed verdict (${computedVerdict})`,
    )
  }
  issues.push(...failReasons, ...unknownReasons)

  return {
    schemaValid: true,
    consistentWithClaim,
    computedVerdict,
    claimedVerdict: doc.verdict,
    issues,
    failReasons,
    unknownReasons,
    sentAttempts,
    unsentAttempts,
    totalUniqueBatchReads,
    totalAttemptPosts,
    allSent4096ZeroSpread,
    bodySizeSpreadBytes,
    forbiddenSocketCount,
    totalGuardBlocks,
    partialCoverageCount,
    unobservedCount,
    priorFailureCount,
  }
}

export function sha256Utf8(text: string): string {
  return createHash('sha256').update(text, 'utf8').digest('hex')
}
