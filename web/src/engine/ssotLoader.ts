import routingProofRaw from '../data/routingProof.json?raw'
import hardenedProofRaw from '../data/hardenedProof.json?raw'
import localReviewRaw from '../data/localReview.json?raw'
import {
  validateRoutingProof,
  type RoutingProof,
  type SsotValidationResult,
} from './ssotFormatters'
import { parseAndEvaluateHardenedJson, type HardenedParseEvaluation } from './attempts'

// Single-parse from raw UTF-8 bytes so hash verification, schema validation,
// rendering, and exports all reference the exact same parsed object.
export const RAW_ROUTING_PROOF_JSON: string = routingProofRaw
const parsedRouting: unknown = JSON.parse(routingProofRaw)
export const ROUTING_PROOF_VALIDATION: SsotValidationResult = validateRoutingProof(parsedRouting)
export const ROUTING_PROOF: RoutingProof = parsedRouting as RoutingProof

export const RAW_HARDENED_PROOF_JSON: string = hardenedProofRaw
export const HARDENED_PROOF_EVAL: HardenedParseEvaluation =
  parseAndEvaluateHardenedJson(hardenedProofRaw)

export const RAW_LOCAL_REVIEW_JSON: string = localReviewRaw
export const LOCAL_REVIEW_PROOF: {
  schema: string
  source: string
  combinationsEvaluated: number
  postSelectionExtraRpcCalls: number
  positiveControl: {
    injectedReadsPerSelection: number
    observedExtraReads: number
    zeroEmissionCheckFailedAsExpected: boolean
  }
} = JSON.parse(localReviewRaw)
