import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react'
import {
  ActivityIcon,
  BanIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  CloseIcon,
  DownloadIcon,
  RoutingConstellationIcon,
} from './Icons'
import {
  computeSampleDistinguishability,
  parseAndEvaluateHardenedJson,
  type DistinguishabilityMode,
  type HardenedParseEvaluation,
} from '../engine/attempts'
import {
  HARDENED_PROOF_EVAL,
  LOCAL_REVIEW_PROOF,
  LOCAL_REVIEW_VALIDATION,
  PINNED_BUNDLE_DIGESTS,
  RAW_HARDENED_PROOF_JSON,
} from '../engine/ssotLoader'
import {
  ALL_EGRESS_APIS,
  createInitialMatrixStatus,
  type AggregatedGuardStatus,
  type BrowserLeakReceipt,
  type MatrixProbeStatus,
  type TargetLeakProbeReport,
} from '../engine/browserLeakGuard'
import {
  buildRoutingReportMarkdown,
  computeSha256HexFromBytes,
  deriveProofMetrics,
  EXPECTED_SSOT_SHA256,
  formatDecisionMs,
  formatMs,
  resolveBrowserGuardDisplay,
  shortHex,
  validateRoutingProof,
  type RoutingProof,
  type ShaStatus,
  type ShaVerification,
} from '../engine/ssotFormatters'

interface RoutingReportDialogProps {
  open: boolean
  onClose: () => void
  proof: RoutingProof
  rawProofJson: string
  rawHardenedJson?: string
  browserReceipts: readonly BrowserLeakReceipt[]
  sha256Hex: string | null
  shaStatus?: ShaStatus
  hardenedShaVerification?: ShaVerification
  localReviewShaVerification?: ShaVerification
  ssotValid?: boolean
  totalSessionBlocks?: number
  matrixStatus?: MatrixProbeStatus
  lastTargetReport?: TargetLeakProbeReport | null
}

type CustomHardenedState =
  | { status: 'idle' }
  | { status: 'pending'; filename: string }
  | {
      status: 'loaded'
      filename: string
      raw: string
      sha256: string | null
      evalResult: HardenedParseEvaluation
    }
  | { status: 'error'; filename: string; error: string }

function triggerDownload(filename: string, content: string, mimeType: string): number {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  return blob.size
}

function formatApiStateLabel(status: AggregatedGuardStatus): string {
  switch (status) {
    case 'verified':
      return 'Verified'
    case 'partial':
      return 'Partial'
    case 'unsupported':
      return 'Unsupported'
    case 'error':
      return 'Error'
    default:
      return 'Not Run'
  }
}

export function RoutingReportDialog({
  open,
  onClose,
  proof,
  rawProofJson,
  rawHardenedJson = RAW_HARDENED_PROOF_JSON,
  browserReceipts,
  sha256Hex,
  shaStatus,
  hardenedShaVerification,
  localReviewShaVerification,
  ssotValid = true,
  totalSessionBlocks,
  matrixStatus,
  lastTargetReport = null,
}: RoutingReportDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const fileSeqRef = useRef<number>(0)
  const [downloadNote, setDownloadNote] = useState<string | null>(null)
  const [distMode, setDistMode] = useState<DistinguishabilityMode>('body-size-only')
  const [customHardened, setCustomHardened] = useState<CustomHardenedState>({ status: 'idle' })

  // Single-parse reuse: when viewing the bundled hardened JSON, reuse HARDENED_PROOF_EVAL directly.
  const bundledHardenedEval = useMemo<HardenedParseEvaluation>(
    () =>
      rawHardenedJson === RAW_HARDENED_PROOF_JSON
        ? HARDENED_PROOF_EVAL
        : parseAndEvaluateHardenedJson(rawHardenedJson),
    [rawHardenedJson],
  )

  const activeHardenedEval =
    customHardened.status === 'loaded'
      ? customHardened.evalResult
      : customHardened.status === 'idle'
        ? bundledHardenedEval
        : null

  const distInputs = activeHardenedEval?.flowDistinguishabilityInputs ?? []
  const distBodyOnly = useMemo(
    () => computeSampleDistinguishability(distInputs, 'body-size-only'),
    [distInputs],
  )
  const distWithCount = useMemo(
    () => computeSampleDistinguishability(distInputs, 'with-request-count'),
    [distInputs],
  )
  const distinguishability = distMode === 'body-size-only' ? distBodyOnly : distWithCount

  const distinguishabilityOptions: ReadonlyArray<{ mode: DistinguishabilityMode; label: string }> =
    [
      { mode: 'body-size-only', label: `Body Size Only (${distBodyOnly.label})` },
      { mode: 'with-request-count', label: `Request Count Included (${distWithCount.label})` },
    ]

  const handleHardenedFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const seq = ++fileSeqRef.current
    // Switch immediately to pending state so default bundled PASS never flashes while reading.
    setCustomHardened({ status: 'pending', filename: file.name })
    try {
      const rawBuffer = await file.arrayBuffer()
      if (fileSeqRef.current !== seq) return
      const digest = await computeSha256HexFromBytes(rawBuffer)
      if (fileSeqRef.current !== seq) return
      const text = new TextDecoder('utf-8').decode(rawBuffer)
      const evalResult = parseAndEvaluateHardenedJson(text)
      setCustomHardened({
        status: 'loaded',
        filename: file.name,
        raw: text,
        sha256: digest,
        evalResult,
      })
    } catch (err: unknown) {
      if (fileSeqRef.current !== seq) return
      setCustomHardened({
        status: 'error',
        filename: file.name,
        error: err instanceof Error ? err.message : 'Unable to read uploaded file',
      })
    }
  }

  const handleResetHardenedFile = () => {
    fileSeqRef.current += 1
    setCustomHardened({ status: 'idle' })
  }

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
  const resolvedShaStatus: ShaStatus =
    shaStatus ??
    (sha256Hex === null
      ? 'checking'
      : sha256Hex === EXPECTED_SSOT_SHA256
        ? 'verified'
        : 'mismatch')
  const sessionBlocks = totalSessionBlocks ?? browserReceipts.length
  const effectiveMatrix = matrixStatus ?? createInitialMatrixStatus()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Fallback light-dismiss for browsers without native closedby support
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      onClose()
    }
    dialog.addEventListener('close', handleClose)

    const needsFallback =
      typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)
    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!inside) dialog.close()
    }

    if (needsFallback) {
      dialog.addEventListener('click', handleBackdropClick)
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      if (needsFallback) dialog.removeEventListener('click', handleBackdropClick)
    }
  }, [onClose])

  const integrityVerified = Boolean(
    isProofValid &&
      metrics &&
      proof.verdict === 'PASS' &&
      metrics.isCompletePass &&
      resolvedShaStatus === 'verified',
  )
  const isCheckingDigest = Boolean(
    isProofValid &&
      metrics &&
      proof.verdict === 'PASS' &&
      metrics.isCompletePass &&
      resolvedShaStatus === 'checking',
  )
  const hardenedShaStatus: ShaStatus = hardenedShaVerification?.status ?? 'checking'
  const localReviewShaStatus: ShaStatus = localReviewShaVerification?.status ?? 'checking'
  const isHardenedStructurallyValid = Boolean(
    bundledHardenedEval.ok &&
      bundledHardenedEval.consistentWithClaim &&
      bundledHardenedEval.computedVerdict === 'PASS',
  )
  const hardenedIntegrityVerified = Boolean(
    isHardenedStructurallyValid && hardenedShaStatus === 'verified',
  )
  const isCheckingExportDigests = Boolean(
    isProofValid &&
      metrics &&
      proof.verdict === 'PASS' &&
      metrics.isCompletePass &&
      isHardenedStructurallyValid &&
      resolvedShaStatus !== 'mismatch' &&
      resolvedShaStatus !== 'error' &&
      hardenedShaStatus !== 'mismatch' &&
      hardenedShaStatus !== 'error' &&
      (resolvedShaStatus === 'checking' || hardenedShaStatus === 'checking'),
  )
  const canExportVerified = Boolean(integrityVerified && hardenedIntegrityVerified)
  const canExportHardenedVerified = Boolean(
    canExportVerified && customHardened.status === 'idle',
  )

  const guardDisplay = resolveBrowserGuardDisplay(effectiveMatrix, lastTargetReport)
  const perApiDisplay = guardDisplay.apiStates
  const browserBannerTone = guardDisplay.bannerTone
  const browserBannerText = guardDisplay.bannerText

  const handleExportMd = () => {
    if (!canExportVerified || !isProofValid) return
    const md = buildRoutingReportMarkdown(proof, browserReceipts, sha256Hex, {
      totalSessionBlocks: sessionBlocks,
      shaStatus: resolvedShaStatus,
      matrixStatus: effectiveMatrix,
      lastTargetReport,
    })
    const size = triggerDownload('ROUTING_REPORT.md', md, 'text/markdown;charset=utf-8')
    setDownloadNote(`Prepared ROUTING_REPORT.md (combined Node + browser, ${size.toLocaleString('en-US')} B)`)
  }

  const handleExportJson = () => {
    if (!canExportVerified || !isProofValid) return
    const size = triggerDownload('routing_proof.json', rawProofJson, 'application/json;charset=utf-8')
    setDownloadNote(`Prepared routing_proof.json (verbatim Node proof bundle, ${size.toLocaleString('en-US')} B)`)
  }

  const handleExportHardenedJson = () => {
    if (!canExportHardenedVerified || !isProofValid) return
    const size = triggerDownload('hardened.json', rawHardenedJson, 'application/json;charset=utf-8')
    setDownloadNote(`Prepared hardened.json (verbatim offline hardened receipt, ${size.toLocaleString('en-US')} B)`)
  }

  const exportPausedMessage = (() => {
    if (isCheckingExportDigests) {
      if (resolvedShaStatus === 'checking' && hardenedShaStatus === 'checking') {
        return 'Verifying Proof Bundle and offline hardened receipt SHA-256 in browser before enabling verified exports.'
      }
      if (hardenedShaStatus === 'checking') {
        return 'Verifying offline hardened receipt SHA-256 in browser before enabling verified exports.'
      }
      return 'Verifying Proof Bundle SHA-256 in browser before enabling verified exports.'
    }
    if (integrityVerified) {
      if (hardenedShaStatus === 'mismatch') {
        return 'Verified exports paused: offline hardened receipt SHA-256 mismatch.'
      }
      if (hardenedShaStatus === 'error') {
        return 'Verified exports paused: offline hardened receipt SHA-256 check unavailable.'
      }
      if (!isHardenedStructurallyValid) {
        return 'Verified exports paused: offline hardened receipt failed validation or PASS verdict.'
      }
    }
    return 'Verified exports paused until live Proof Bundle and offline hardened receipt integrity and PASS verdicts succeed.'
  })()

  if (!isProofValid || !metrics) {
    return (
      <dialog
        ref={dialogRef}
        className="report-dialog"
        aria-labelledby="routing-report-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="report-sheet">
          <div className="report-top">
            <div className="report-brand-row">
              <RoutingConstellationIcon className="brand-icon-sm" />
              <span className="report-brand-name">VeilRPC</span>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close routing report"
            >
              <CloseIcon className="close-icon" />
            </button>
          </div>
          <h2 id="routing-report-title" className="report-heading">
            Saved Node Audit &amp; Browser Guard Report
          </h2>
          <div className="proof-banner proof-banner-warn" role="alert">
            <BanIcon className="banner-icon" />
            <span>Fail-closed: saved Node proof bundle failed structural validation.</span>
          </div>
          <ul className="invalid-ssot-list">
            {proofValidation.issues.map((issue, idx) => (
              <li key={`${idx}-${issue}`}>{issue}</li>
            ))}
          </ul>
          <div className="report-actions">
            <button type="button" className="btn-dark" onClick={handleExportMd} disabled>
              <DownloadIcon className="btn-icon" />
              <span>Export Combined MD</span>
            </button>
            <button type="button" className="btn-secondary" onClick={handleExportJson} disabled>
              <span>Export Node Proof JSON</span>
            </button>
            <button type="button" className="btn-secondary" onClick={handleExportHardenedJson} disabled>
              <span>Export Hardened JSON</span>
            </button>
            <span className="download-note download-note-warn" role="status">
              Verified exports paused until Proof Bundle integrity and PASS verdict succeed.
            </span>
          </div>
        </div>
      </dialog>
    )
  }

  const maxLatencyMs = Math.max(
    proof.ip?.viaNymMs ?? 0,
    proof.flows.wallet_metadata_shield.p95Ms ?? 0,
    proof.flows.defi_quote_simulation.p95Ms ?? 0,
    proof.flows.contract_safety_agent.p95Ms ?? 0,
    1,
  )

  const scale = (ms: number | null | undefined) => {
    if (!ms || ms <= 0) return 0
    return Math.min(1, Math.max(0.02, ms / maxLatencyMs))
  }

  const flowBars = [
    {
      name: 'Flow 1: Wallet Shield',
      p50: proof.flows.wallet_metadata_shield.p50Ms,
      p95: proof.flows.wallet_metadata_shield.p95Ms,
      completed: metrics.flowStats.wallet_metadata_shield.completed,
    },
    {
      name: 'Flow 2: DeFi Quote',
      p50: proof.flows.defi_quote_simulation.p50Ms,
      p95: proof.flows.defi_quote_simulation.p95Ms,
      completed: metrics.flowStats.defi_quote_simulation.completed,
    },
    {
      name: 'Flow 3: Contract Agent',
      p50: proof.flows.contract_safety_agent.p50Ms,
      p95: proof.flows.contract_safety_agent.p95Ms,
      completed: metrics.flowStats.contract_safety_agent.completed,
    },
  ]

  const chainsLabel =
    metrics.observedChains.length > 0
      ? metrics.observedChains.map((c) => (c === 'bsc' ? 'BSC' : 'opBNB')).join(' + ')
      : 'No RPC chains'

  const shaStatusLabel =
    resolvedShaStatus === 'verified'
      ? 'verified match'
      : resolvedShaStatus === 'mismatch'
        ? 'SHA-256 MISMATCH'
        : resolvedShaStatus === 'error'
          ? 'hash error'
          : 'checking'

  return (
    <dialog
      ref={dialogRef}
      className="report-dialog"
      aria-labelledby="routing-report-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="report-sheet">
        <div className="report-top">
          <div className="report-brand-row">
            <RoutingConstellationIcon className="brand-icon-sm" />
            <span className="report-brand-name">VeilRPC</span>
          </div>
          <button
            type="button"
            className="dialog-close-btn"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close routing report"
          >
            <CloseIcon className="close-icon" />
          </button>
        </div>

        <h2 id="routing-report-title" className="report-heading">
          Saved Node Audit &amp; Browser Guard Report
        </h2>

        {/* Dynamic KPI Pills Row */}
        <div className="kpi-pill-row">
          <span
            className={
              integrityVerified
                ? 'kpi-pill kpi-pill-emerald'
                : isCheckingDigest
                  ? 'kpi-pill'
                  : 'kpi-pill kpi-pill-warn'
            }
          >
            {integrityVerified ? (
              <CheckCircleIcon className="kpi-icon" />
            ) : isCheckingDigest ? (
              <ActivityIcon className="kpi-icon" />
            ) : (
              <BanIcon className="kpi-icon" />
            )}
            <span>
              {integrityVerified
                ? `${metrics.completedFlows}/${metrics.totalFlows} Flows Shielded, ${metrics.unexpectedSockets.length} Observed Node Leaks`
                : isCheckingDigest
                  ? `${metrics.completedFlows}/${metrics.totalFlows} Flows (verifying SHA-256)`
                  : `${metrics.completedFlows}/${metrics.totalFlows} Flows (${proof.verdict}, ${shaStatusLabel})`}
            </span>
          </span>
          <span className="kpi-pill">
            {proof.ip
              ? metrics.ipDifferent
                ? 'Clearnet ≠ Exit IP'
                : 'Clearnet == Exit IP'
              : 'No IP Echo'}
          </span>
          <span className="kpi-pill tabular">
            {formatDecisionMs(metrics.maxNodeDecisionMs, 2)} Node Block
          </span>
          <span className="kpi-pill">{chainsLabel}</span>
        </div>

        {/* Saved Node Latency Measurements */}
        <section className="report-section" aria-label="Saved Node latency measurements">
          <div className="section-head-row">
            <h3 className="section-title">
              Saved Node Latency (target n={proof.targetRuns} per flow)
            </h3>
            <div className="chart-legend">
              <span className="legend-item">
                <span className="legend-swatch swatch-clearnet" aria-hidden="true" />
                <span>Clearnet</span>
              </span>
              <span className="legend-item">
                <span className="legend-swatch swatch-single" aria-hidden="true" />
                <span>Nym single run</span>
              </span>
              <span className="legend-item">
                <span className="legend-swatch swatch-p50" aria-hidden="true" />
                <span>Nym p50</span>
              </span>
              <span className="legend-item">
                <span className="legend-swatch swatch-p95" aria-hidden="true" />
                <span>Nym p95 (max)</span>
              </span>
            </div>
          </div>

          <div className="chart-rows">
            {proof.ip && (
              <div className="chart-row">
                <div className="chart-label">IP Echo ({proof.ip.host}, n=1)</div>
                <div className="chart-bars">
                  <div className="bar-track">
                    <div
                      className="bar-fill bar-clearnet"
                      style={{ transform: `scaleX(${scale(proof.ip.directMs)})` }}
                    />
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill bar-single"
                      style={{ transform: `scaleX(${scale(proof.ip.viaNymMs)})` }}
                    />
                  </div>
                </div>
                <div className="chart-figures tabular">
                  <span className="fig-muted">{formatMs(proof.ip.directMs)} clearnet</span>
                  <span className="fig-primary">{formatMs(proof.ip.viaNymMs)} Nym (single run)</span>
                </div>
              </div>
            )}

            {flowBars.map((flow) => (
              <div key={flow.name} className="chart-row">
                <div className="chart-label">{flow.name}</div>
                <div className="chart-bars">
                  <div
                    className="bar-track bar-track-blocked"
                    title="Direct clearnet RPC intentionally blocked fail-closed"
                  >
                    <span className="bar-blocked-label">Direct clearnet RPC blocked</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill bar-p95"
                      style={{ transform: `scaleX(${scale(flow.p95)})` }}
                    />
                    <div
                      className="bar-fill bar-p50"
                      style={{ transform: `scaleX(${scale(flow.p50)})` }}
                    />
                  </div>
                </div>
                <div className="chart-figures tabular">
                  <span className="fig-muted">
                    {flow.completed}/{proof.targetRuns} ok, {metrics.unexpectedSockets.length} unexpected
                  </span>
                  <span className="fig-primary">
                    {flow.p50 !== null && flow.p95 !== null
                      ? `${formatMs(flow.p50)} / ${formatMs(flow.p95)}`
                      : 'No completed run'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="chart-footnote">
            Nearest rank across completed saved Node runs (requested n={proof.targetRuns}; for n=3, p95 equals maximum). Direct BSC/opBNB RPC calls were blocked fail-closed; only{' '}
            {proof.ip ? `${proof.ip.host} ran a single post-run clearnet baseline (+${formatMs(proof.ip.deltaMs)}).` : 'no post-run clearnet baseline was recorded.'}
          </p>
        </section>

        {/* Bypass Prevention Proof (Node Saved Audit + Live Browser Session) */}
        <section className="report-section" aria-label="Bypass prevention proof">
          <div className="section-head-row">
            <h3 className="section-title">
              <CheckCircleIcon className="inline-icon" />
              <span>Bypass Prevention Proof</span>
            </h3>
          </div>

          <div
            className={
              browserBannerTone === 'emerald'
                ? 'proof-banner proof-banner-emerald'
                : browserBannerTone === 'warn'
                  ? 'proof-banner proof-banner-warn'
                  : 'proof-banner proof-banner-neutral'
            }
          >
            {browserBannerTone === 'emerald' ? (
              <CheckCircleIcon className="banner-icon" />
            ) : (
              <BanIcon className="banner-icon" />
            )}
            <span>{browserBannerText}</span>
          </div>

          <div className="api-status-grid" aria-label="Browser egress API verification states">
            {ALL_EGRESS_APIS.map((api) => {
              const st = perApiDisplay[api]
              return (
                <div key={api} className={`api-status-chip api-status-${st}`}>
                  <code>{api}</code>
                  <span>{formatApiStateLabel(st)}</span>
                </div>
              )
            })}
          </div>

          <div className="receipt-list">
            {proof.receipts.map((r) => (
              <div key={r.host} className="receipt-item">
                <BanIcon className="receipt-icon" />
                <span>
                  Saved Node audit blocked direct <code>{r.host}</code> in{' '}
                  <strong className="tabular">{formatDecisionMs(r.decisionMs, 3)}</strong>
                </span>
              </div>
            ))}
            {sessionBlocks > 0 && browserReceipts[0] && (
              <div className="receipt-item">
                <BanIcon className="receipt-icon" />
                <span>
                  Browser guard blocked{' '}
                  <strong className="tabular">{sessionBlocks}</strong> session calls
                  {sessionBlocks > browserReceipts.length
                    ? ` (recent ${browserReceipts.length} retained)`
                    : ''}{' '}
                  (latest: <code>{browserReceipts[0].api}</code> to{' '}
                  <code>{browserReceipts[0].host}</code> in{' '}
                  <strong className="tabular">
                    {formatDecisionMs(browserReceipts[0].decisionMs, 2)}
                  </strong>
                  )
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Evidence Boundary: 2026-12-16 Pre-Hardening Live Run vs Offline Hardened Instrumentation (B3) */}
        <section
          className="report-section"
          aria-label="Hardened instrumentation and finite-sample flow distinguishability"
        >
          <div className="section-head-row">
            <h3 className="section-title">
              Hardened Evidence &amp; Flow Distinguishability
            </h3>
            <div className="dist-toggle" role="group" aria-label="Flow distinguishability feature toggle">
              {distinguishabilityOptions.map((opt) => (
                <button
                  key={opt.mode}
                  type="button"
                  className="run-pill dist-pill"
                  data-active={distMode === opt.mode}
                  aria-pressed={distMode === opt.mode}
                  onClick={() => setDistMode(opt.mode)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="evidence-split-grid">
            <div className="evidence-lane">
              <div className="evidence-lane-title">2026-12-16 Pre-Hardening Live Node Run</div>
              <p className="evidence-lane-copy tabular">
                {metrics.completedFlows}/{metrics.totalFlows} live Nym runs, 87 reads across 27 batches, 0 unexpected main-thread sockets. Predates body padding, jitter, and worker IPC instrumentation.
              </p>
              {LOCAL_REVIEW_VALIDATION.ok && LOCAL_REVIEW_PROOF && (
                <p className="evidence-lane-meta tabular">
                  Bundled B1 Offline Review (
                  {resolvedShaStatus === 'verified' && localReviewShaStatus === 'verified'
                    ? 'SHA-256 verified'
                    : resolvedShaStatus === 'mismatch' ||
                        resolvedShaStatus === 'error' ||
                        localReviewShaStatus === 'mismatch' ||
                        localReviewShaStatus === 'error'
                      ? `UNVERIFIED — SHA-256 ${
                          localReviewShaStatus === 'mismatch' || localReviewShaStatus === 'error'
                            ? localReviewShaStatus
                            : `parent ${resolvedShaStatus}`
                        }`
                      : 'verifying SHA-256'}
                  ): {LOCAL_REVIEW_PROOF.combinationsEvaluated} asset × threshold combinations,{' '}
                  {LOCAL_REVIEW_PROOF.postSelectionExtraRpcCalls} post-selection RPCs, positive control caught{' '}
                  {LOCAL_REVIEW_PROOF.positiveControl.observedExtraReads}/
                  {LOCAL_REVIEW_PROOF.combinationsEvaluated}.
                </p>
              )}
            </div>
            <div className="evidence-lane">
              <div className="evidence-lane-title">
                {customHardened.status === 'idle'
                  ? 'Offline Hardened Instrumentation (VeilRPC/Hardened/1)'
                  : `Provided File: ${customHardened.filename}`}
              </div>
              {customHardened.status === 'pending' ? (
                <p className="evidence-lane-copy" role="status">
                  Reading and hashing {customHardened.filename}…
                </p>
              ) : customHardened.status === 'error' ? (
                <p className="evidence-lane-copy" role="alert">
                  File read error: {customHardened.error}.
                </p>
              ) : activeHardenedEval?.ok && activeHardenedEval.document ? (
                <p className="evidence-lane-copy tabular">
                  {customHardened.status === 'idle'
                    ? activeHardenedEval.computedVerdict === 'PASS' &&
                      activeHardenedEval.consistentWithClaim
                      ? hardenedShaStatus === 'verified' && resolvedShaStatus === 'verified'
                        ? `Verified PASS (${activeHardenedEval.document.source})`
                        : hardenedShaStatus === 'mismatch'
                          ? `UNVERIFIED — bundled SHA-256 MISMATCH (internal check: PASS, ${activeHardenedEval.document.source})`
                          : hardenedShaStatus === 'error'
                            ? `UNVERIFIED — bundled SHA-256 error (internal check: PASS, ${activeHardenedEval.document.source})`
                            : resolvedShaStatus === 'mismatch'
                              ? `UNVERIFIED — parent proof SHA-256 MISMATCH (internal check: PASS, ${activeHardenedEval.document.source})`
                              : resolvedShaStatus === 'error'
                                ? `UNVERIFIED — parent proof SHA-256 error (internal check: PASS, ${activeHardenedEval.document.source})`
                                : `Internal PASS — verifying bundled SHA-256 (${activeHardenedEval.document.source})`
                      : `${activeHardenedEval.computedVerdict} (${activeHardenedEval.document.source})`
                    : `Internal ${activeHardenedEval.computedVerdict} (unpinned upload, ${activeHardenedEval.document.source})`}
                  , {activeHardenedEval.totalUniqueBatchReads} unique reads across{' '}
                  {activeHardenedEval.sentAttempts} sent POSTs,{' '}
                  {activeHardenedEval.allSent4096ZeroSpread
                    ? '4,096 B with 0 B spread'
                    : `spread ${activeHardenedEval.bodySizeSpreadBytes ?? 'unmeasured'} B`}
                  , {activeHardenedEval.forbiddenSocketCount} forbidden worker sockets.
                </p>
              ) : (
                <p className="evidence-lane-copy">
                  Rejected: {activeHardenedEval?.issues[0] ?? 'invalid VeilRPC/Hardened/1 file'}.
                </p>
              )}
              {customHardened.status === 'idle' && (
                <p className="evidence-lane-meta tabular">
                  {hardenedShaStatus === 'verified'
                    ? `Bundled receipt SHA-256: verified${
                        hardenedShaVerification?.digest
                          ? ` (${shortHex(hardenedShaVerification.digest, 8, 6)})`
                          : ''
                      }; ${
                        canExportHardenedVerified
                          ? 'export enabled, parent proof pinned.'
                          : isCheckingDigest
                            ? 'export pending parent proof SHA-256 check.'
                            : 'export locked until parent proof SHA-256 verifies.'
                      }`
                    : hardenedShaStatus === 'checking'
                      ? 'Bundled receipt SHA-256: checking — full verification and export pending.'
                      : hardenedShaStatus === 'mismatch'
                        ? `Bundled receipt SHA-256: MISMATCH${
                            hardenedShaVerification?.digest
                              ? ` (${shortHex(hardenedShaVerification.digest, 8, 6)})`
                              : ''
                          } — differs from pinned digest; verified export disabled.`
                        : 'Bundled receipt SHA-256: hash error — full verification unavailable; verified export disabled.'}
                </p>
              )}
              {customHardened.status === 'loaded' && (
                <p className="evidence-lane-meta tabular">
                  {customHardened.evalResult.ok &&
                  customHardened.evalResult.consistentWithClaim &&
                  customHardened.evalResult.computedVerdict === 'PASS'
                    ? 'Provided file internally consistent (unpinned source)'
                    : `Provided file check: ${customHardened.evalResult.computedVerdict}${customHardened.evalResult.issues[0] ? ` (${customHardened.evalResult.issues[0]})` : ''}`}
                  {customHardened.sha256 ? `, SHA-256 ${shortHex(customHardened.sha256, 8, 6)}` : ''}
                </p>
              )}
            </div>
          </div>

          <div className="dist-summary-row">
            <div className="dist-metric tabular">
              <span>Separable fraction</span>
              <strong>{distinguishability.label}</strong>
            </div>
            <div className="dist-groups">
              {distinguishability.groups.map((g) => (
                <span key={g.key} className="dist-group-pill tabular">
                  {g.key} ({g.flows.length})
                </span>
              ))}
            </div>
          </div>

          <p className="chart-footnote">
            {distinguishability.disclaimer} Live hardened execution and live IPR failover remain unmeasured until explicitly approved live runs.
          </p>

          <div className="hardened-file-row">
            <label htmlFor="hardened-json-upload" className="preset-link hardened-upload-label">
              Verify Hardened JSON File
            </label>
            <input
              id="hardened-json-upload"
              type="file"
              accept="application/json,.json"
              className="visually-hidden"
              onChange={(e) => void handleHardenedFileChange(e)}
            />
            {customHardened.status !== 'idle' && (
              <button
                type="button"
                className="preset-link preset-reset dist-pill"
                onClick={handleResetHardenedFile}
              >
                Reset Receipt
              </button>
            )}
          </div>
        </section>

        {/* Export Controls */}
        <div className="report-actions">
          <button
            type="button"
            className="btn-dark"
            onClick={handleExportMd}
            disabled={!canExportVerified}
            title="Includes saved Node audit, browser session receipts, and SHA-256 status"
          >
            <DownloadIcon className="btn-icon" />
            <span>Export Combined MD</span>
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={handleExportJson}
            disabled={!canExportVerified}
            title="Verbatim saved Node routing_proof.json proof bundle"
          >
            <span>Export Node Proof JSON</span>
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={handleExportHardenedJson}
            disabled={!canExportHardenedVerified}
            title="Verbatim verified bundled offline hardened.json (VeilRPC/Hardened/1)"
          >
            <span>Export Hardened JSON</span>
          </button>
          {!canExportVerified && (
            <span
              className={
                isCheckingExportDigests
                  ? 'download-note download-note-neutral'
                  : 'download-note download-note-warn'
              }
              role="status"
            >
              {exportPausedMessage}
            </span>
          )}
          {canExportVerified && downloadNote && (
            <span className="download-note" role="status">
              {downloadNote}
            </span>
          )}
        </div>

        {/* Clearnet Bootstrap Exceptions, Allowed Policy, Observed Sockets & Verification Hashes */}
        <details className="scope-details">
          <summary className="scope-summary">
            <span>Exceptions, Observed Sockets &amp; Verification Hashes</span>
            <ChevronRightIcon className="disclosure-chevron" />
          </summary>
          <div className="scope-body">
            <div className="hash-grid">
              <div>
                <span className="hash-label">Proof Bundle SHA-256 ({shaStatusLabel})</span>
                <code className="hash-code">
                  {sha256Hex ?? `Not computed (expected: ${EXPECTED_SSOT_SHA256})`}
                </code>
              </div>
              <div>
                <span className="hash-label">Bundled Hardened SHA-256 ({hardenedShaStatus})</span>
                <code className="hash-code">
                  {hardenedShaVerification?.digest ??
                    `Not computed (expected: ${PINNED_BUNDLE_DIGESTS.hardened})`}
                </code>
              </div>
              <div>
                <span className="hash-label">Bundled Local Review SHA-256 ({localReviewShaStatus})</span>
                <code className="hash-code">
                  {localReviewShaVerification?.digest ??
                    `Not computed (expected: ${PINNED_BUNDLE_DIGESTS.localReview})`}
                </code>
              </div>
              {resolvedShaStatus === 'mismatch' && (
                <div>
                  <span className="hash-label">Expected Proof Bundle SHA-256</span>
                  <code className="hash-code">{EXPECTED_SSOT_SHA256}</code>
                </div>
              )}
              {proof.ip && (
                <>
                  <div>
                    <span className="hash-label">Direct IP HMAC-SHA256 ({proof.ip.host})</span>
                    <code className="hash-code">{proof.ip.direct}</code>
                  </div>
                  <div>
                    <span className="hash-label">
                      Nym Exit IP HMAC-SHA256 (different: {String(proof.ip.different)})
                    </span>
                    <code className="hash-code">{proof.ip.viaNym}</code>
                  </div>
                </>
              )}
            </div>

            <div className="ledger-block">
              <span className="hash-label">
                Observed Node TCP Sockets ({proof.sockets.length} recorded, {metrics.appPhaseSocketCount} in app phase, Node {proof.node}, {proof.timestamp})
              </span>
              <ul className="ledger-list">
                {proof.sockets.map((sock, idx) => (
                  <li key={`${sock.phase}-${sock.host}-${sock.port}-${idx}`}>
                    <span className="route-tag route-clearnet">{sock.phase}</span>
                    <code>
                      {sock.host}:{sock.port}
                    </code>
                    <span className="ledger-reason">{sock.kind}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ledger-block">
              <span className="hash-label">
                Declared Route Policy (allowed candidates, setup {formatMs(proof.setupMs, 1)})
              </span>
              <ul className="ledger-list">
                {proof.ledger.map((item, idx) => (
                  <li key={`${item.route}-${item.kind}-${idx}`}>
                    <span
                      className={
                        item.route === 'mixnet'
                          ? 'route-tag route-mixnet'
                          : 'route-tag route-clearnet'
                      }
                    >
                      {item.route}
                    </span>
                    <code>{item.destination}</code>
                    <span className="ledger-reason">{item.reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </details>
      </div>
    </dialog>
  )
}
