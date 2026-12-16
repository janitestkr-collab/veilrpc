import routingProofRaw from '../data/routingProof.json?raw'
import routingProofParsed from '../data/routingProof.json'
import {
  validateRoutingProof,
  type RoutingProof,
  type SsotValidationResult,
} from './ssotFormatters'

export const RAW_ROUTING_PROOF_JSON: string = routingProofRaw
export const ROUTING_PROOF_VALIDATION: SsotValidationResult = validateRoutingProof(routingProofParsed)
export const ROUTING_PROOF: RoutingProof = routingProofParsed as unknown as RoutingProof
