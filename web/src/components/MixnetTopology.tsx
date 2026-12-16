import { useMemo } from 'react'
import { BanIcon, ShieldCheckIcon } from './Icons'
import type { BrowserLeakReceipt } from '../engine/browserLeakGuard'
import {
  deriveProofMetrics,
  formatDecisionMs,
  formatMs,
  shortHex,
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

function getRpcDestinationMeta(
  activeFlow: FlowKey,
  observedNetworks: readonly ('bsc' | 'opbnb')[],
): { line1: string; line2: string; ariaChain: string } {
  const hasBsc = observedNetworks.includes('bsc')
  const hasOpbnb = observedNetworks.includes('opbnb')
  if (hasBsc && hasOpbnb) {
    return {
      line1: 'BSC (56) and',
      line2: 'opBNB (204) RPC',
      ariaChain: 'BNB Smart Chain (56) and opBNB (204) RPC',
    }
  }
  if (hasOpbnb && !hasBsc) {
    return {
      line1: 'opBNB Mainnet',
      line2: 'Chain 204 RPC',
      ariaChain: 'opBNB (204) RPC',
    }
  }
  if (activeFlow === 'contract_safety_agent') {
    return {
      line1: 'BSC (56) and',
      line2: 'opBNB (204) RPC',
      ariaChain: 'BNB Smart Chain (56) and opBNB (204) RPC',
    }
  }
  return {
    line1: 'BNB Smart Chain',
    line2: 'BSC 56 RPC',
    ariaChain: 'BNB Smart Chain (56) RPC',
  }
}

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
    () => (ssotValid ? validateRoutingProof(proof) : { ok: false, issues: ['SSOT validation failed'] }),
    [proof, ssotValid],
  )
  const isProofValid = ssotValid && proofValidation.ok
  const metrics = useMemo(
    () => (isProofValid ? deriveProofMetrics(proof) : null),
    [isProofValid, proof],
  )

  if (!isProofValid || !metrics) {
    return (
      <div className="topology-block">
        <div className="inspector-status-banner inspector-status-banner-warn" role="alert">
          <BanIcon className="status-icon" />
          <span>Saved Node SSOT proof failed structural validation. Topology rendering halted.</span>
        </div>
      </div>
    )
  }

  const flowSummary = proof.flows[activeFlow]
  const flowNetworks = metrics.flowStats[activeFlow]?.networks ?? []
  const rpcMeta = getRpcDestinationMeta(activeFlow, flowNetworks)
  const clearnetHash = proof.ip ? shortHex(proof.ip.direct, 8, 5) : 'unrecorded'
  const nymHash = proof.ip ? shortHex(proof.ip.viaNym, 8, 5) : 'unrecorded'
  const leakActive = leakFlashKey > 0

  const integrityVerified =
    isProofValid &&
    proof.verdict === 'PASS' &&
    metrics.isCompletePass &&
    shaStatus === 'verified'

  const isCheckingDigest =
    isProofValid &&
    proof.verdict === 'PASS' &&
    metrics.isCompletePass &&
    shaStatus === 'checking'

  const shieldedTag =
    shaStatus === 'mismatch'
      ? 'Digest Mismatch'
      : shaStatus === 'error'
        ? 'Hash Error'
        : !metrics.isCompletePass || proof.verdict !== 'PASS'
          ? `${proof.verdict}`
          : integrityVerified
            ? '0 Observed RPC Leaks'
            : 'Checking Digest'

  return (
    <div className="topology-block">
      <div className="topology-canvas">
        <svg
          className="topology-svg"
          viewBox="0 0 904 232"
          role="img"
          aria-label={`Conceptual 5-hop Nym Sphinx mixnet routing diagram for saved Node audit run with browser fail-closed leak guard to ${rpcMeta.ariaChain}`}
        >
          <defs>
            <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 2 L 8 5 L 1 8" fill="none" className="svg-stroke-muted" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 2 L 8 5 L 1 8" fill="none" className="svg-stroke-emerald" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>

          {/* Dashed Conceptual Nym 5-Hop Sphinx Mixnet enclosure */}
          <rect
            x="338"
            y="36"
            width="368"
            height="104"
            rx="14"
            className="svg-mixnet-frame"
          />
          <text x="522" y="59" textAnchor="middle" className="svg-frame-label">
            Conceptual 5-Hop Nym Sphinx Path (saved Node run)
          </text>

          {/* Main horizontal connectors */}
          <line x1="138" y1="90" x2="162" y2="90" className="svg-line-muted" markerEnd="url(#arrow-muted)" />
          <line x1="310" y1="90" x2="346" y2="90" className="svg-line-emerald" markerEnd="url(#arrow-emerald)" />

          {/* Internal 5-hop connectors */}
          <line x1="406" y1="94" x2="420" y2="94" className="svg-line-emerald" markerEnd="url(#arrow-emerald)" />
          <line x1="472" y1="94" x2="486" y2="94" className="svg-line-emerald" markerEnd="url(#arrow-emerald)" />
          <line x1="538" y1="94" x2="552" y2="94" className="svg-line-emerald" markerEnd="url(#arrow-emerald)" />
          <line x1="604" y1="94" x2="618" y2="94" className="svg-line-emerald" markerEnd="url(#arrow-emerald)" />

          {/* Exit to BNB Chain RPC */}
          <line x1="696" y1="94" x2="730" y2="94" className="svg-line-emerald" markerEnd="url(#arrow-emerald)" />

          {/* Animated 60fps GPU-composited Sphinx packet illustrating conceptual path */}
          <g className="sphinx-rail" aria-hidden="true">
            <circle cx="312" cy="94" r="3.6" className="sphinx-packet sphinx-packet-a" />
            <circle cx="312" cy="94" r="3.6" className="sphinx-packet sphinx-packet-b" />
          </g>

          {/* Fail-Closed Crimson Deflection Branch */}
          <path
            d="M 200 138 V 188 H 222"
            fill="none"
            className={leakActive ? 'svg-line-crimson svg-line-crimson-hot' : 'svg-line-crimson'}
          />
          {leakActive && (
            <circle
              key={leakFlashKey}
              cx="200"
              cy="142"
              r="4.2"
              className="leak-deflect-packet"
              aria-hidden="true"
            />
          )}

          {/* Node 1: Saved Node Audit Client / viem (never claims live browser wallet connection) */}
          <g transform="translate(12, 48)">
            <rect width="126" height="84" rx="12" className="svg-node-card" />
            <g transform="translate(14, 19)" className="svg-icon-muted">
              <rect x="1" y="4" width="16" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12.5 9.5H17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M4 4V2.8A1.4 1.4 0 0 1 5.4 1.5h6.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </g>
            <text x="38" y="33" className="svg-node-title">Node Audit</text>
            <text x="38" y="49" className="svg-node-title">viem Client</text>
            <text x="38" y="69" className="svg-node-meta">
              {integrityVerified ? 'Saved Node run' : isCheckingDigest ? 'Checking digest' : 'Unverified run'}
            </text>
          </g>

          {/* Node 2: Fail-Closed Leak Guard */}
          <g transform="translate(166, 44)">
            <rect
              width="144"
              height="94"
              rx="12"
              className={leakActive ? 'svg-node-guard svg-node-guard-flash' : 'svg-node-guard'}
            />
            <g transform="translate(14, 21)" className="svg-icon-accent">
              <path
                d="M9 1.5 2.5 4.2v4.6c0 4.1 2.6 7.7 6.5 9 3.9-1.3 6.5-4.9 6.5-9V4.2L9 1.5z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="m6.4 9.5 1.8 1.8 3.6-3.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <text x="40" y="36" className="svg-node-title">Fail-Closed</text>
            <text x="40" y="53" className="svg-node-title">Leak Guard</text>
            <text x="40" y="75" className="svg-node-accent-meta">Browser active</text>
          </g>

          {/* Conceptual 5 Sphinx Hop Pills */}
          <g transform="translate(350, 76)">
            <rect width="56" height="36" rx="18" className="svg-hop-pill" />
            <text x="28" y="22" textAnchor="middle" className="svg-hop-text">Entry</text>
          </g>
          <g transform="translate(422, 76)">
            <rect width="50" height="36" rx="18" className="svg-hop-pill" />
            <text x="25" y="22" textAnchor="middle" className="svg-hop-text">Mix 1</text>
          </g>
          <g transform="translate(488, 76)">
            <rect width="50" height="36" rx="18" className="svg-hop-pill" />
            <text x="25" y="22" textAnchor="middle" className="svg-hop-text">Mix 2</text>
          </g>
          <g transform="translate(554, 76)">
            <rect width="50" height="36" rx="18" className="svg-hop-pill" />
            <text x="25" y="22" textAnchor="middle" className="svg-hop-text">Mix 3</text>
          </g>
          <g transform="translate(620, 76)">
            <rect width="76" height="36" rx="18" className="svg-hop-pill" />
            <text x="38" y="22" textAnchor="middle" className="svg-hop-text">Exit Gate</text>
          </g>

          {/* Node 4: Flow-specific BNB Chain RPC */}
          <g transform="translate(734, 48)">
            <rect width="158" height="88" rx="12" className="svg-node-card" />
            <g transform="translate(13, 19)" className="svg-icon-bnb">
              <path d="m9 1.5 4.2 4.2-1.6 1.6L9 4.7 6.4 7.3 4.8 5.7 9 1.5Zm0 15-4.2-4.2 1.6-1.6L9 13.3l2.6-2.6 1.6 1.6L9 16.5ZM1.5 9l1.6-1.6L4.7 9l-1.6 1.6L1.5 9Zm11.8 0 1.6-1.6L16.5 9l-1.6 1.6L13.3 9ZM9 7.1 10.9 9 9 10.9 7.1 9 9 7.1Z" />
            </g>
            <text x="36" y="32" className="svg-node-title">{rpcMeta.line1}</text>
            <text x="36" y="48" className="svg-node-title">{rpcMeta.line2}</text>
            <text x="36" y="69" className={flowSummary.p50Ms !== null ? 'svg-node-emerald-meta' : 'svg-node-meta'}>
              {flowSummary.p50Ms !== null ? `${formatMs(flowSummary.p50Ms)} p50` : 'No completed run'}
            </text>
          </g>

          {/* Deflected Crimson Pill */}
          <g transform="translate(222, 169)">
            <rect
              width="314"
              height="38"
              rx="10"
              className={leakActive ? 'svg-blocked-pill svg-blocked-pill-hot' : 'svg-blocked-pill'}
            />
            <g transform="translate(12, 10)" className="svg-icon-crimson">
              <circle cx="9" cy="9" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
              <path d="M4.2 4.2 13.8 13.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </g>
            <text x="36" y="23" className="svg-blocked-text">
              {lastReceipt
                ? `Bypass Blocked (${formatDecisionMs(lastReceipt.decisionMs, 2)}, ${totalBlockedCount} total)`
                : `Clearnet Bypass Blocked (${proof.receipts.length} Node receipts)`}
            </text>
          </g>
        </svg>
      </div>

      {/* Privacy Delta Strip directly beneath topology */}
      <div className="privacy-delta-strip" aria-label="Saved Node audit source IP privacy delta">
        <div className="delta-pill delta-pill-exposed">
          <BanIcon className="pill-icon" />
          <span>Saved Clearnet IP</span>
          <code className="mono-chip">{clearnetHash}</code>
        </div>
        <div
          className={
            integrityVerified && metrics.ipDifferent
              ? 'delta-pill delta-pill-shielded'
              : isCheckingDigest && metrics.ipDifferent
                ? 'delta-pill delta-pill-neutral'
                : 'delta-pill delta-pill-exposed'
          }
        >
          <ShieldCheckIcon className="pill-icon" />
          <span>{metrics.ipDifferent ? 'Saved Nym Exit IP' : 'Nym Exit IP Unverified'}</span>
          <code className="mono-chip">{nymHash}</code>
          <span className="pill-tag">{shieldedTag}</span>
        </div>
      </div>
    </div>
  )
}
