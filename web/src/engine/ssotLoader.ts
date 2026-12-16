import routingProofRaw from '../data/routingProof.json?raw'
import routingProofParsed from '../data/routingProof.json'
import type { RoutingProof } from './ssotFormatters'

export const RAW_ROUTING_PROOF_JSON: string = routingProofRaw
export const ROUTING_PROOF: RoutingProof = routingProofParsed as unknown as RoutingProof
