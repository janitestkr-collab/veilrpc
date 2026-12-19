import { useMemo } from 'react'
import { BanIcon } from './Icons'
import type { BrowserLeakReceipt } from '../engine/browserLeakGuard'
import {
  deriveProofMetrics,
  formatDecisionMs,
  formatSeconds,
  validateRoutingProof,
  type FlowKey,
  type RoutingProof,
  type ShaStatus,
} from '../engine/ssotFormatters'

interface MixnetTopologyProps {
  proof: RoutingProof
  activeFlow: FlowKey
  leakFlashKey: number
  lastReceipt: BrowserLeakReceipt | null
  totalBlockedCount: number
  ssotValid?: boolean
  shaStatus?: ShaStatus
}

const FLOW_LABELS: Record<FlowKey, string> = {
  wallet_metadata_shield: 'Wallet Shield',
  defi_quote_simulation: 'DeFi Quote',
  contract_safety_agent: 'Contract Agent',
}

function getRpcDestinationMeta(
  activeFlow: FlowKey,
  observedNetworks: readonly ('bsc' | 'opbnb')[],
): { label: string; ariaChain: string } {
  const hasBsc = observedNetworks.includes('bsc')
  const hasOpbnb = observedNetworks.includes('opbnb')
  if (hasBsc && hasOpbnb) {
    return {
      label: 'BSC + opBNB RPC',
      ariaChain: 'BNB Smart Chain (56) and opBNB (204) RPC',
    }
  }
  if (hasOpbnb && !hasBsc) {
    return {
      label: 'opBNB 204 RPC',
      ariaChain: 'opBNB (204) RPC',
    }
  }
  if (activeFlow === 'contract_safety_agent') {
    return {
      label: 'BSC + opBNB RPC',
      ariaChain: 'BNB Smart Chain (56) and opBNB (204) RPC',
    }
  }
  return {
    label: 'BSC 56 RPC',
    ariaChain: 'BNB Smart Chain (56) RPC',
  }
}

const NODE_POSITIONS = [84, 244, 404, 564, 724, 884, 1044] as const

const mix = 'M0 -9 10 -4 0 1 -10 -4zM-10 1 0 6 10 1M-10 6 0 11 10 6'
const nodeGlyphs = [
  'M-10 -8H10V6H-10zM0 6V10M-5 10H5',
  'M1 -9H9V9H1M-10 0H4M0 -4 4 0 0 4',
  mix, mix, mix,
  'M-1 -9H-9V9H-1M-4 0H10M6 -4 10 0 6 4',
  'M-10 -9H10V-2H-10zM-10 2H10V9H-10zM-6 -6H-5M-6 5H-5',
]

export function MixnetTopology({
  proof,
  activeFlow,
  leakFlashKey,
  lastReceipt,
  totalBlockedCount,
  ssotValid = true,
  shaStatus = 'verified',
}: MixnetTopologyProps) {
  const proofValidation = useMemo(
    () =>
      ssotValid
        ? validateRoutingProof(proof)
        : { ok: false, issues: ['Proof Bundle validation failed'] },
    [proof, ssotValid],
  )
  const isProofValid = ssotValid && proofValidation.ok
  const metrics = useMemo(
    () => (isProofValid ? deriveProofMetrics(proof) : null),
    [isProofValid, proof],
  )

  if (!isProofValid || !metrics) {
    return (
      <div className="topology-card">
        <div className="inspector-status-banner inspector-status-banner-warn" role="alert">
          <BanIcon className="status-icon" />
          <span>
            Saved Node proof bundle failed structural validation. Topology rendering halted.
          </span>
        </div>
      </div>
    )
  }

  const flowSummary = proof.flows[activeFlow]
  const flowNetworks = metrics.flowStats[activeFlow]?.networks ?? []
  const rpcMeta = getRpcDestinationMeta(activeFlow, flowNetworks)
  const leakActive = leakFlashKey > 0
  const flowLabel = FLOW_LABELS[activeFlow]

  const integrityVerified =
    isProofValid &&
    proof.verdict === 'PASS' &&
    metrics.isCompletePass &&
    shaStatus === 'verified'

  const statusSuffix =
    shaStatus === 'mismatch'
      ? 'Digest mismatch'
      : shaStatus === 'error'
        ? 'Hash unavailable'
        : shaStatus === 'checking'
          ? 'Verifying digest'
          : integrityVerified
            ? '2026-12-16 live capture'
            : proof.verdict

  const p50Label = flowSummary.p50Ms !== null ? `p50 ${formatSeconds(flowSummary.p50Ms, 2)}` : 'No completed run'

  const nodes = [
    { x: NODE_POSITIONS[0], label: 'Client App' },
    { x: NODE_POSITIONS[1], label: 'Entry Gateway' },
    { x: NODE_POSITIONS[2], label: 'Mix L1' },
    { x: NODE_POSITIONS[3], label: 'Mix L2' },
    { x: NODE_POSITIONS[4], label: 'Mix L3' },
    { x: NODE_POSITIONS[5], label: 'Exit / IPR' },
    { x: NODE_POSITIONS[6], label: rpcMeta.label },
  ]

  const bypassText = lastReceipt
    ? `Direct Clearnet RPC — Blocked in ${formatDecisionMs(lastReceipt.decisionMs, 2)} (${totalBlockedCount} total)`
    : `Direct Clearnet RPC — Blocked in ${formatDecisionMs(metrics.maxNodeDecisionMs, 3)}`

  return (
    <div className="topology-card">
      <div className="topology-caption tabular">
        <span className="topology-caption-accent">{p50Label}</span>
        <span className="caption-divider" aria-hidden="true" />
        <span>{flowLabel}</span>
        <span className="caption-divider" aria-hidden="true" />
        <span>{statusSuffix}</span>
      </div>

      <div className="compact-route">
        <ol aria-label="5-hop Nym Sphinx mixnet route">
          {nodes.map((node, i) => <li key={node.label}>
            <svg viewBox="-15 -15 30 30" width="26" height="26" aria-hidden="true">
              <path d={nodeGlyphs[i]} className="node-symbol" />
            </svg>
            {node.label}
          </li>)}
        </ol>
        <p>{bypassText}</p>
      </div>
      <div className="topology-canvas">
        <svg
          className="topology-svg"
          viewBox="0 0 1128 198"
          role="img"
          aria-label={`5-hop Nym Sphinx mixnet routing diagram for ${flowLabel} (${p50Label}) with fail-closed clearnet bypass deflection to ${rpcMeta.ariaChain}`}
        >
          <defs>
            <marker
              id="arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M 1.5 2 L 8 5 L 1.5 8"
                fill="none"
                className="svg-stroke-emerald"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
            <marker
              id="arrow-rose"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path
                d="M 1.5 2 L 8 5 L 1.5 8"
                fill="none"
                className="svg-stroke-rose"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </marker>
          </defs>

          {/* Horizontal 5-hop Sphinx mixnet connectors */}
          {NODE_POSITIONS.slice(0, -1).map((x, idx) => {
            const nextX = NODE_POSITIONS[idx + 1]
            return (
              <line
                key={x}
                x1={x + 29}
                y1="62"
                x2={nextX - 31}
                y2="62"
                className="svg-line-emerald"
                markerEnd="url(#arrow-emerald)"
              />
            )
          })}

          {/* 60fps GPU-composited Sphinx packet traveling across the 5-hop mixnet */}
          <g className="sphinx-rail" aria-hidden="true">
            <circle cx="84" cy="62" r="3.4" className="sphinx-packet sphinx-packet-a" />
            <circle cx="84" cy="62" r="3.4" className="sphinx-packet sphinx-packet-b" />
          </g>

          {/* 7 Circular Nodes */}
          {nodes.map((node, i) => (
            <g key={node.label} transform={`translate(${node.x}, 62)`}>
              <circle r="22" className="svg-hop-circle" />
              <path d={nodeGlyphs[i]} className="node-symbol" />
              <text x="0" y="45" textAnchor="middle" className="svg-hop-label">
                {node.label}
              </text>
            </g>
          ))}

          {/* Severed Dashed Rose Direct Clearnet Bypass Line */}
          <path
            d="M 84 126 L 84 140 Q 84 148 92 148 L 544 148"
            fill="none"
            className={leakActive ? 'svg-bypass-line svg-bypass-line-hot' : 'svg-bypass-line'}
          />
          <line
            x1="556"
            y1="158"
            x2="572"
            y2="138"
            className={leakActive ? 'svg-bypass-slash svg-bypass-slash-hot' : 'svg-bypass-slash'}
          />
          <path
            d="M 584 148 L 1036 148 Q 1044 148 1044 140 L 1044 128"
            fill="none"
            className={leakActive ? 'svg-bypass-line svg-bypass-line-hot' : 'svg-bypass-line'}
            markerEnd="url(#arrow-rose)"
          />

          {/* Interactive Rose Deflection Pulse on Simulate Leak */}
          {leakActive && (
            <circle
              key={leakFlashKey}
              cx="84"
              cy="130"
              r="3.8"
              className="leak-deflect-packet"
              aria-hidden="true"
            />
          )}

          {/* Blocked Bypass Telemetry Label */}
          <text
            x="564"
            y="182"
            textAnchor="middle"
            className={leakActive ? 'svg-blocked-text svg-blocked-text-hot' : 'svg-blocked-text'}
          >
            {bypassText}
          </text>
        </svg>
      </div>
    </div>
  )
}
