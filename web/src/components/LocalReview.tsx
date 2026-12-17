import { useEffect, useMemo, useRef, useState } from 'react'
import {
  buildSavedSnapshot,
  formatAllowanceDisplay,
  LOCAL_REVIEW_SYMBOLS,
  LOCAL_REVIEW_THRESHOLDS,
  LOCAL_REVIEW_TRADEOFF_COPY,
  reviewSnapshotAsset,
  SYNTHETIC_UNLIMITED_EXAMPLE,
  type LocalReviewSymbol,
} from '../engine/review'
import { formatBlock, formatCompactToken, type WalletShieldResult } from '../engine/ssotFormatters'
import { LOCAL_REVIEW_PROOF, LOCAL_REVIEW_VALIDATION } from '../engine/ssotLoader'

interface LocalReviewProps {
  wallet: WalletShieldResult
  timestamp: string
  browserSessionGuardBlocks?: number
}

type SnapshotSourceMode = 'saved' | 'synthetic'

export function LocalReview({
  wallet,
  timestamp,
  browserSessionGuardBlocks = 0,
}: LocalReviewProps) {
  const [sourceMode, setSourceMode] = useState<SnapshotSourceMode>('saved')
  const [selectedSymbol, setSelectedSymbol] = useState<LocalReviewSymbol>('WBNB')
  const [thresholdBps, setThresholdBps] = useState<number>(5000)
  const [localInteractions, setLocalInteractions] = useState<number>(0)
  const [switchGuardBlocks, setSwitchGuardBlocks] = useState<number>(0)

  const pendingSwitchBaselineRef = useRef<number | null>(null)

  useEffect(() => {
    if (pendingSwitchBaselineRef.current !== null) {
      const delta = Math.max(0, browserSessionGuardBlocks - pendingSwitchBaselineRef.current)
      if (delta > 0) {
        setSwitchGuardBlocks((prev) => prev + delta)
      }
      pendingSwitchBaselineRef.current = null
    }
  }, [localInteractions, browserSessionGuardBlocks])

  const snapshot = useMemo(
    () => (sourceMode === 'saved' ? buildSavedSnapshot(wallet, timestamp) : SYNTHETIC_UNLIMITED_EXAMPLE),
    [sourceMode, wallet, timestamp],
  )

  const evaluation = useMemo(
    () => reviewSnapshotAsset(snapshot, selectedSymbol, thresholdBps),
    [snapshot, selectedSymbol, thresholdBps],
  )

  const recordLocalSwitch = () => {
    pendingSwitchBaselineRef.current = browserSessionGuardBlocks
    setLocalInteractions((c) => c + 1)
  }

  const handleSelectSource = (next: SnapshotSourceMode) => {
    setSourceMode(next)
    recordLocalSwitch()
  }

  const handleSelectSymbol = (symbol: LocalReviewSymbol) => {
    setSelectedSymbol(symbol)
    recordLocalSwitch()
  }

  const handleSelectThreshold = (bps: number) => {
    setThresholdBps(bps)
    recordLocalSwitch()
  }

  const savedProofLabel =
    LOCAL_REVIEW_VALIDATION.ok && LOCAL_REVIEW_PROOF
      ? `Saved Node proof: ${LOCAL_REVIEW_PROOF.postSelectionExtraRpcCalls} post-fetch RPCs across ${LOCAL_REVIEW_PROOF.combinationsEvaluated} combinations`
      : 'Saved Node proof: validation failed'

  return (
    <section className="local-review-panel" aria-label="Offline post-fetch asset review">
      <div className="local-review-head">
        <h3 className="local-review-title">Offline Asset Review</h3>
        <span className="local-zero-badge tabular" role="status">
          Current browser session: {localInteractions} local switches, {switchGuardBlocks} browser-guard RPC blocks
        </span>
      </div>
      <p className="local-review-proof-note tabular">{savedProofLabel}</p>

      <div className="local-review-source-row" role="group" aria-label="Snapshot source">
        <button
          type="button"
          className={sourceMode === 'saved' ? 'run-pill run-pill-active' : 'run-pill'}
          aria-pressed={sourceMode === 'saved'}
          onClick={() => handleSelectSource('saved')}
        >
          Saved Snapshot
        </button>
        <button
          type="button"
          className={sourceMode === 'synthetic' ? 'run-pill run-pill-active' : 'run-pill'}
          aria-pressed={sourceMode === 'synthetic'}
          onClick={() => handleSelectSource('synthetic')}
        >
          Synthetic Approval Case
        </button>
      </div>

      <div className="local-asset-row" role="group" aria-label="Select asset offline">
        {LOCAL_REVIEW_SYMBOLS.map((sym) => (
          <button
            key={sym}
            type="button"
            className={selectedSymbol === sym ? 'local-chip local-chip-active' : 'local-chip'}
            aria-pressed={selectedSymbol === sym}
            onClick={() => handleSelectSymbol(sym)}
          >
            {sym}
          </button>
        ))}
      </div>

      <div className="local-threshold-row" role="group" aria-label="Allowance risk threshold">
        <span className="local-threshold-label">Threshold</span>
        <div className="run-pills">
          {LOCAL_REVIEW_THRESHOLDS.map((bps) => (
            <button
              key={bps}
              type="button"
              className={thresholdBps === bps ? 'run-pill run-pill-active' : 'run-pill'}
              aria-pressed={thresholdBps === bps}
              onClick={() => handleSelectThreshold(bps)}
            >
              {bps / 100}%
            </button>
          ))}
        </div>
      </div>

      <dl className="local-review-summary">
        <div className="local-review-row">
          <dt>Asset verdict</dt>
          <dd className={evaluation.flagged ? 'local-verdict-warn' : 'local-verdict-ok'}>
            {evaluation.statusLabel}
          </dd>
        </div>
        <div className="local-review-row">
          <dt>Balance / Allowance</dt>
          <dd className="tabular">
            {formatCompactToken(evaluation.balance)} / {formatAllowanceDisplay(evaluation.allowance)}
          </dd>
        </div>
        <div className="local-review-row">
          <dt>Snapshot metadata</dt>
          <dd className="tabular">
            Block {formatBlock(snapshot.blockNumber)}, {snapshot.sourceLabel}
          </dd>
        </div>
        <div className="local-review-row">
          <dt>Timestamp</dt>
          <dd className="tabular">{snapshot.timestamp}</dd>
        </div>
      </dl>

      <p className="local-review-reason">{evaluation.reason}</p>
      <p className="local-review-tradeoff">{LOCAL_REVIEW_TRADEOFF_COPY}</p>
    </section>
  )
}
