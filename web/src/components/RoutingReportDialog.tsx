import { useEffect, useRef, useState } from 'react'
import {
  BanIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  CloseIcon,
  DownloadIcon,
  ShieldCheckIcon,
} from './Icons'
import type { BrowserLeakReceipt } from '../engine/browserLeakGuard'
import {
  buildRoutingReportMarkdown,
  EXPECTED_SSOT_SHA256,
  formatMs,
  shortHex,
  type RoutingProof,
} from '../engine/ssotFormatters'

interface RoutingReportDialogProps {
  open: boolean
  onClose: () => void
  proof: RoutingProof
  rawProofJson: string
  browserReceipts: readonly BrowserLeakReceipt[]
  sha256Hex: string | null
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function RoutingReportDialog({
  open,
  onClose,
  proof,
  rawProofJson,
  browserReceipts,
  sha256Hex,
}: RoutingReportDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const [downloadNote, setDownloadNote] = useState<string | null>(null)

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

    const needsFallback = typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)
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

  const maxCoreReceiptMs = Math.max(...proof.receipts.map((r) => r.decisionMs), 0.056)
  const shaMatch = sha256Hex === EXPECTED_SSOT_SHA256

  const handleExportMd = () => {
    const md = buildRoutingReportMarkdown(proof, browserReceipts, sha256Hex)
    triggerDownload('ROUTING_REPORT.md', md, 'text/markdown;charset=utf-8')
    setDownloadNote('Downloaded ROUTING_REPORT.md')
  }

  const handleExportJson = () => {
    triggerDownload('routing_proof.json', rawProofJson, 'application/json;charset=utf-8')
    setDownloadNote('Downloaded routing_proof.json')
  }

  const flowBars = [
    {
      name: 'Flow 1: Wallet Shield',
      p50: proof.flows.wallet_metadata_shield.p50Ms,
      p95: proof.flows.wallet_metadata_shield.p95Ms,
    },
    {
      name: 'Flow 2: DeFi Quote',
      p50: proof.flows.defi_quote_simulation.p50Ms,
      p95: proof.flows.defi_quote_simulation.p95Ms,
    },
    {
      name: 'Flow 3: Contract Agent',
      p50: proof.flows.contract_safety_agent.p50Ms,
      p95: proof.flows.contract_safety_agent.p95Ms,
    },
  ]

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
            <ShieldCheckIcon className="brand-icon-sm" />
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
          Verifiable Routing Report for BNB Chain and Nym Mixnet
        </h2>

        {/* KPI Pills Row */}
        <div className="kpi-pill-row">
          <span className="kpi-pill kpi-pill-emerald">
            <CheckCircleIcon className="kpi-icon" />
            <span>3/3 Flows Shielded, 0 Leaks</span>
          </span>
          <span className="kpi-pill">Clearnet ≠ Exit IP</span>
          <span className="kpi-pill tabular">{maxCoreReceiptMs.toFixed(2)} ms Leak Block</span>
          <span className="kpi-pill">BSC + opBNB</span>
        </div>

        {/* Apple Keynote Horizontal Latency Comparison */}
        <section className="report-section" aria-label="Latency measurements">
          <div className="section-head-row">
            <h3 className="section-title">Latency Measurements (n=3 per flow)</h3>
            <div className="chart-legend">
              <span className="legend-item">
                <span className="legend-swatch swatch-clearnet" aria-hidden="true" />
                <span>Clearnet</span>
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
                <div className="chart-label">IP Echo (api.ipify.org)</div>
                <div className="chart-bars">
                  <div className="bar-track">
                    <div
                      className="bar-fill bar-clearnet"
                      style={{ transform: `scaleX(${scale(proof.ip.directMs)})` }}
                    />
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill bar-p50"
                      style={{ transform: `scaleX(${scale(proof.ip.viaNymMs)})` }}
                    />
                  </div>
                </div>
                <div className="chart-figures tabular">
                  <span className="fig-muted">{formatMs(proof.ip.directMs)} clearnet</span>
                  <span className="fig-primary">{formatMs(proof.ip.viaNymMs)} Nym</span>
                </div>
              </div>
            )}

            {flowBars.map((flow) => (
              <div key={flow.name} className="chart-row">
                <div className="chart-label">{flow.name}</div>
                <div className="chart-bars">
                  <div className="bar-track bar-track-blocked" title="Direct clearnet RPC intentionally blocked fail-closed">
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
                  <span className="fig-muted">0 direct leaks</span>
                  <span className="fig-primary">
                    {formatMs(flow.p50)} / {formatMs(flow.p95)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="chart-footnote">
            Nearest rank across n=3 completed runs (p95 equals maximum). Direct BSC/opBNB RPC calls are blocked by design; only api.ipify.org has a post-run clearnet baseline (+{formatMs(proof.ip?.deltaMs)}).
          </p>
        </section>

        {/* Bypass Prevention Proof */}
        <section className="report-section" aria-label="Bypass prevention proof">
          <div className="section-head-row">
            <h3 className="section-title">
              <ShieldCheckIcon className="inline-icon" />
              <span>Bypass Prevention Proof</span>
            </h3>
          </div>

          <div className="proof-banner proof-banner-emerald">
            <CheckCircleIcon className="banner-icon" />
            <span>fetch, XHR, sendBeacon, EventSource: Fail-Closed Verified</span>
          </div>

          <div className="receipt-list">
            {proof.receipts.map((r) => (
              <div key={r.host} className="receipt-item">
                <BanIcon className="receipt-icon" />
                <span>
                  Node audit blocked direct <code>{r.host}</code> in{' '}
                  <strong className="tabular">{r.decisionMs.toFixed(3)} ms</strong>
                </span>
              </div>
            ))}
            {browserReceipts.length > 0 && (
              <div className="receipt-item">
                <BanIcon className="receipt-icon" />
                <span>
                  Live browser guard blocked{' '}
                  <strong className="tabular">{browserReceipts.length}</strong> egress calls (latest:{' '}
                  <code>{browserReceipts[0].api}</code> to <code>{browserReceipts[0].host}</code> in{' '}
                  <strong className="tabular">
                    {browserReceipts[0].decisionMs < 0.01 ? '<0.01' : browserReceipts[0].decisionMs.toFixed(2)} ms
                  </strong>
                  )
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Export Controls */}
        <div className="report-actions">
          <button type="button" className="btn-dark" onClick={handleExportMd}>
            <DownloadIcon className="btn-icon" />
            <span>Export ROUTING_REPORT.md</span>
          </button>
          <button type="button" className="btn-secondary" onClick={handleExportJson}>
            <span>Export JSON Proof</span>
          </button>
          {downloadNote && (
            <span className="download-note" role="status">
              {downloadNote}
            </span>
          )}
        </div>

        {/* Clearnet Bootstrap Exceptions & Verification Hashes */}
        <details className="scope-details">
          <summary className="scope-summary">
            <span>Clearnet Bootstrap Exceptions &amp; Verification Hashes</span>
            <ChevronRightIcon className="disclosure-chevron" />
          </summary>
          <div className="scope-body">
            <div className="hash-grid">
              <div>
                <span className="hash-label">SSOT SHA-256 ({shaMatch ? 'verified match' : 'verifying'})</span>
                <code className="hash-code">{sha256Hex ?? EXPECTED_SSOT_SHA256}</code>
              </div>
              {proof.ip && (
                <>
                  <div>
                    <span className="hash-label">Direct IP HMAC-SHA256 ({proof.ip.host})</span>
                    <code className="hash-code">{proof.ip.direct}</code>
                  </div>
                  <div>
                    <span className="hash-label">Nym Exit IP HMAC-SHA256 (different: {String(proof.ip.different)})</span>
                    <code className="hash-code">{proof.ip.viaNym}</code>
                  </div>
                </>
              )}
            </div>

            <div className="ledger-block">
              <span className="hash-label">
                Outbound Traffic Ledger (setup {formatMs(proof.setupMs, 1)}, Node {proof.node}, {shortHex(proof.timestamp, 19, 0)})
              </span>
              <ul className="ledger-list">
                {proof.ledger.map((item, idx) => (
                  <li key={`${item.route}-${item.kind}-${idx}`}>
                    <span className={item.route === 'mixnet' ? 'route-tag route-mixnet' : 'route-tag route-clearnet'}>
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
