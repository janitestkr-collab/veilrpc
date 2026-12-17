import routingProofRaw from '../data/routingProof.json?raw'
import hardenedProofRaw from '../data/hardenedProof.json?raw'
import localReviewRaw from '../data/localReview.json?raw'
import {
  EXPECTED_SSOT_SHA256,
  validateRoutingProof,
  type RoutingProof,
  type SsotValidationResult,
} from './ssotFormatters'
import {
  EXPECTED_BUNDLED_HARDENED_SHA256,
  EXPECTED_BUNDLED_LOCAL_REVIEW_SHA256,
  parseAndEvaluateHardenedJson,
  parseAndValidateLocalReviewJson,
  type HardenedParseEvaluation,
  type LocalReviewProofDoc,
  type LocalReviewValidationResult,
} from './attempts'

// Single-parse from raw UTF-8 bytes so hash verification, schema validation,
// rendering, and exports all reference the exact same parsed objects.
export const RAW_ROUTING_PROOF_JSON: string = routingProofRaw
const parsedRouting: unknown = JSON.parse(routingProofRaw)
export const ROUTING_PROOF_VALIDATION: SsotValidationResult = validateRoutingProof(parsedRouting)
export const ROUTING_PROOF: RoutingProof = parsedRouting as RoutingProof

export const RAW_HARDENED_PROOF_JSON: string = hardenedProofRaw
export const HARDENED_PROOF_EVAL: HardenedParseEvaluation = parseAndEvaluateHardenedJson(
  hardenedProofRaw,
  { expectedParentSha256: EXPECTED_SSOT_SHA256 },
)

export const RAW_LOCAL_REVIEW_JSON: string = localReviewRaw
export const LOCAL_REVIEW_VALIDATION: LocalReviewValidationResult =
  parseAndValidateLocalReviewJson(localReviewRaw, EXPECTED_SSOT_SHA256)
export const LOCAL_REVIEW_PROOF: LocalReviewProofDoc | null = LOCAL_REVIEW_VALIDATION.document

export const PINNED_BUNDLE_DIGESTS = {
  routing: EXPECTED_SSOT_SHA256,
  localReview: EXPECTED_BUNDLED_LOCAL_REVIEW_SHA256,
  hardened: EXPECTED_BUNDLED_HARDENED_SHA256,
} as const
