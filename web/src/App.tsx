import { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIcon, ChevronRightIcon, ShieldCheckIcon } from './components/Icons'
import { MixnetTopology } from './components/MixnetTopology'
import { PrivateInspector } from './components/PrivateInspector'
import { RoutingReportDialog } from './components/RoutingReportDialog'
import {
  createInitialMatrixStatus,
  DEFAULT_PROBE_TARGETS,
  installBrowserLeakGuard,
  type BrowserGuardHandle,
  type BrowserLeakReceipt,
  type MatrixProbeStatus,
  type TargetLeakProbeReport,
} from './engine/browserLeakGuard'
import {
  computeSha256Hex,
  deriveProofMetrics,
  EXPECTED_SSOT_SHA256,
  formatDecisionMs,
  type FlowKey,
  type ShaVerification,
} from './engine/ssotFormatters'
import {
  RAW_ROUTING_PROOF_JSON,
  ROUTING_PROOF,
  ROUTING_PROOF_VALIDATION,
} from './engine/ssotLoader'

const FLOW_TABS: ReadonlyArray<{ key: FlowKey; label: string }> = [
  { key: 'wallet_metadata_shield', label: 'Wallet Shield' },
  { key: 'defi_quote_simulation', label: 'DeFi Quote' },
  { key: 'contract_safety_agent', label: 'Contract Agent' },
]

interface ProbeResult {
  tone: 'ok' | 'warn'
  summary: string
}

export function App() {
  const [activeFlow, setActiveFlow] = useState<FlowKey>('wallet_metadata_shield')
  const [selectedRun, setSelectedRun] = useState<number>(2)
  const [reportOpen, setReportOpen] = useState<boolean>(false)
  const [leakFlashKey, setLeakFlashKey] = useState<number>(0)
  const [browserReceipts, setBrowserReceipts] = useState<BrowserLeakReceipt[]>([])
  const [totalSessionBlocks, setTotalSessionBlocks] = useState<number>(0)
  const [shaVerification, setShaVerification] = useState<ShaVerification>({
    status: 'checking',
    digest: null,
    expected: EXPECTED_SSOT_SHA256,
    error: null,
  })
  const [probeBusy, setProbeBusy] = useState<boolean>(false)
  const [probeResult, setProbeResult] = useState<ProbeResult | null>(null)
  const [matrixStatus, setMatrixStatus] = useState<MatrixProbeStatus>(() =>
    createInitialMatrixStatus(DEFAULT_PROBE_TARGETS.length),
  )
  const [lastTargetReport, setLastTargetReport] = useState<TargetLeakProbeReport | null>(null)
  const [simulating, setSimulating] = useState<boolean>(false)

  const guardRef = useRef<BrowserGuardHandle | null>(null)
  const proofMetrics = deriveProofMetrics(ROUTING_PROOF)

  useEffect(() => {
    const guard = installBrowserLeakGuard(window)
    guardRef.current = guard
    const unsub = guard.subscribe(() => {
      setBrowserReceipts(guard.receipts())
      setTotalSessionBlocks(guard.totalSessionBlocks())
    })
    return () => {
      unsub()
      guard.restore()
      guardRef.current = null
    }
  }, [])

  useEffect(() => {
    let active = true
    computeSha256Hex(RAW_ROUTING_PROOF_JSON)
      .then((digest) => {
        if (!active) return
        if (digest === EXPECTED_SSOT_SHA256) {
          setShaVerification({
            status: 'verified',
            digest,
            expected: EXPECTED_SSOT_SHA256,
            error: null,
          })
        } else {
          setShaVerification({
            status: 'mismatch',
            digest,
            expected: EXPECTED_SSOT_SHA256,
            error: 'Computed SHA-256 differs from expected SSOT digest',
          })
        }
      })
      .catch((err: unknown) => {
        if (!active) return
        setShaVerification({
          status: 'error',
          digest: null,
          expected: EXPECTED_SSOT_SHA256,
          error: err instanceof Error ? err.message : 'Unable to compute SHA-256 in browser',
        })
      })
    return () => {
      active = false
    }
  }, [])

  const handleSimulateLeak = useCallback(async () => {
    const guard = guardRef.current
    if (!guard || simulating) return
    setSimulating(true)
    try {
      const targetUrl =
        activeFlow === 'contract_safety_agent'
          ? 'https://opbnb-mainnet-rpc.bnbchain.org/'
          : 'https://bsc-rpc.publicnode.com/'
      const report = await guard.probeTarget(targetUrl)
      setLastTargetReport(report)
      setBrowserReceipts(guard.receipts())
      setTotalSessionBlocks(guard.totalSessionBlocks())
      if (report.blockedCount > 0) {
        setLeakFlashKey((k) => k + 1)
      }
      if (report.status === 'error') {
        setProbeResult({
          tone: 'warn',
          summary: `Browser guard simulation error on ${report.targetHost}: ${report.errorCount} API check(s) failed (${report.blockedCount}/${report.totalChecks} blocked).`,
        })
      }
    } catch (err: unknown) {
      setProbeResult({
        tone: 'warn',
        summary: `Browser leak simulation failed: ${err instanceof Error ? err.message : 'unknown error'}.`,
      })
    } finally {
      setSimulating(false)
    }
  }, [activeFlow, simulating])

  const handleTestBypassHost = useCallback(async (url: string): Promise<TargetLeakProbeReport> => {
    const guard = guardRef.current
    if (!guard) {
      throw new Error('Browser leak guard not initialized')
    }
    guard.addBlockedHost(url)
    const report = await guard.probeTarget(url)
    setLastTargetReport(report)
    setBrowserReceipts(guard.receipts())
    setTotalSessionBlocks(guard.totalSessionBlocks())
    if (report.blockedCount > 0) {
      setLeakFlashKey((k) => k + 1)
    }
    return report
  }, [])

  const handleResetCustom = useCallback(() => {
    const guard = guardRef.current
    if (!guard) return
    guard.resetCustomHosts()
    guard.clearReceipts()
    setBrowserReceipts([])
    setTotalSessionBlocks(0)
    setLeakFlashKey(0)
    setProbeResult(null)
    setMatrixStatus(createInitialMatrixStatus(DEFAULT_PROBE_TARGETS.length))
    setLastTargetReport(null)
  }, [])

  const handleRunBrowserGuardCheck = useCallback(async () => {
    const guard = guardRef.current
    if (!guard || probeBusy) return
    setProbeBusy(true)
    // Always clear any prior passing result before executing a fresh check
    setProbeResult(null)
    setMatrixStatus(createInitialMatrixStatus(DEFAULT_PROBE_TARGETS.length))

    try {
      const matrix = await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
      setMatrixStatus(matrix)
      setBrowserReceipts(guard.receipts())
      setTotalSessionBlocks(guard.totalSessionBlocks())
      if (matrix.blockedCalls > 0) {
        setLeakFlashKey((k) => k + 1)
      }

      let nextSha: ShaVerification
      try {
        const liveSha = await computeSha256Hex(RAW_ROUTING_PROOF_JSON)
        nextSha =
          liveSha === EXPECTED_SSOT_SHA256
            ? { status: 'verified', digest: liveSha, expected: EXPECTED_SSOT_SHA256, error: null }
            : {
                status: 'mismatch',
                digest: liveSha,
                expected: EXPECTED_SSOT_SHA256,
                error: 'Computed SHA-256 differs from expected SSOT digest',
              }
      } catch (err: unknown) {
        nextSha = {
          status: 'error',
          digest: null,
          expected: EXPECTED_SSOT_SHA256,
          error: err instanceof Error ? err.message : 'Unable to compute SHA-256 in browser',
        }
      }
      setShaVerification(nextSha)

      const wasmReady = typeof WebAssembly === 'object' && typeof WebSocket === 'function'
      const maxLabel =
        matrix.maxDecisionMs !== null ? ` (max ${formatDecisionMs(matrix.maxDecisionMs, 3)})` : ''
      const shaLabel =
        nextSha.status === 'verified'
          ? 'SSOT SHA-256 verified'
          : nextSha.status === 'mismatch'
            ? 'SSOT SHA-256 MISMATCH'
            : 'SSOT SHA-256 computation error'
      const ssotOk = ROUTING_PROOF_VALIDATION.ok && proofMetrics.isCompletePass

      if (matrix.overall === 'verified' && nextSha.status === 'verified' && ssotOk) {
        setProbeResult({
          tone: 'ok',
          summary: `Browser guard & SSOT check verified: ${matrix.blockedCalls}/${matrix.totalChecks} calls blocked across ${matrix.targets.length} RPC hosts${maxLabel}, ${shaLabel}, ${wasmReady ? 'WASM/WS APIs present' : 'WASM/WS unavailable'} (no live browser Nym tunnel; on-chain data from saved Node audit).`,
        })
      } else if (matrix.overall === 'error') {
        setProbeResult({
          tone: 'warn',
          summary: `Browser guard check failed: ${matrix.errorCalls} API error(s), ${matrix.blockedCalls}/${matrix.totalChecks} blocked${maxLabel}, ${shaLabel}.`,
        })
      } else if (matrix.overall === 'unsupported') {
        setProbeResult({
          tone: 'warn',
          summary: `Browser guard APIs unsupported in this runtime (0/${matrix.totalChecks} available), ${shaLabel}.`,
        })
      } else if (matrix.overall === 'partial') {
        setProbeResult({
          tone: 'warn',
          summary: `Partial browser guard check: ${matrix.blockedCalls}/${matrix.totalChecks} blocked, ${matrix.unsupportedCalls} unsupported${maxLabel}, ${shaLabel}.`,
        })
      } else {
        setProbeResult({
          tone: 'warn',
          summary: `Blocked ${matrix.blockedCalls}/${matrix.totalChecks} browser egress calls${maxLabel}, but ${!ssotOk ? 'saved Node SSOT proof is incomplete or invalid' : shaLabel}.`,
        })
      }
    } catch (err: unknown) {
      setProbeResult({
        tone: 'warn',
        summary: `Browser guard & SSOT check failed: ${err instanceof Error ? err.message : 'unexpected error'}.`,
      })
    } finally {
      setProbeBusy(false)
    }
  }, [probeBusy, proofMetrics.isCompletePass])

  const lastReceipt = browserReceipts[0] ?? null
  const totalBlockedCount = ROUTING_PROOF.receipts.length + totalSessionBlocks

  const hintText = !ROUTING_PROOF_VALIDATION.ok
    ? 'Saved Node SSOT failed structural validation. Review report details before trusting metrics.'
    : shaVerification.status === 'mismatch'
      ? 'Saved Node SSOT SHA-256 mismatch detected in browser. Verified status is disabled.'
      : shaVerification.status === 'error'
        ? 'Browser SHA-256 verification could not run in this environment.'
        : `Inspecting saved Node audit run (${ROUTING_PROOF.timestamp.slice(0, 10)}, ${ROUTING_PROOF.verdict}). Run the local browser guard & SHA-256 file check.`

  return (
    <div className="app-shell">
      <header className="studio-topbar">
        <div className="topbar-inner">
          <div className="brand-lockup">
            <ShieldCheckIcon className="brand-icon" />
            <span className="brand-name">VeilRPC</span>
          </div>

          <nav className="flow-segmented" aria-label="BNB Chain private flows">
            {FLOW_TABS.map((tab) => {
              const active = activeFlow === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  className={active ? 'flow-tab flow-tab-active' : 'flow-tab'}
                  aria-pressed={active}
                  onClick={() => setActiveFlow(tab.key)}
                >
                  {tab.label}
                </button>
              )
            })}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="report-trigger"
              onClick={() => setReportOpen(true)}
            >
              Routing Report
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => void handleSimulateLeak()}
              disabled={simulating}
            >
              <span>Simulate Clearnet Leak</span>
              <ChevronRightIcon className="cta-chevron" />
            </button>
          </div>
        </div>
      </header>

      <main className="studio-main">
        <div className="studio-container">
          <section className="stage-column" aria-label="Conceptual mixnet routing topology">
            <div className="hero-heading-group">
              <h1 className="hero-title">Private BNB Chain RPC over Nym Mixnet</h1>
              <p className="hero-subtitle">
                Inspect saved Node audit snapshots from Nym mixnet runs alongside this browser&apos;s fail-closed clearnet leak guard.
              </p>
            </div>

            <MixnetTopology
              proof={ROUTING_PROOF}
              activeFlow={activeFlow}
              leakFlashKey={leakFlashKey}
              lastReceipt={lastReceipt}
              totalBlockedCount={totalBlockedCount}
              ssotValid={ROUTING_PROOF_VALIDATION.ok}
              shaStatus={shaVerification.status}
            />

            <div className="probe-bar">
              <button
                type="button"
                className="btn-secondary probe-btn"
                onClick={() => void handleRunBrowserGuardCheck()}
                disabled={probeBusy}
              >
                <ActivityIcon className="btn-icon" />
                <span>{probeBusy ? 'Running Guard Check' : 'Run Browser Guard & SSOT Check'}</span>
              </button>
              {probeResult ? (
                <p className={`probe-status probe-status-${probeResult.tone}`} role="status">
                  {probeResult.summary}
                </p>
              ) : (
                <p className="probe-hint">{hintText}</p>
              )}
            </div>
          </section>

          <PrivateInspector
            proof={ROUTING_PROOF}
            activeFlow={activeFlow}
            selectedRun={selectedRun}
            onSelectRun={setSelectedRun}
            onTestBypassHost={handleTestBypassHost}
            onResetCustom={handleResetCustom}
            sha256Hex={shaVerification.digest}
            shaStatus={shaVerification.status}
            ssotValid={ROUTING_PROOF_VALIDATION.ok}
            browserReceiptCount={browserReceipts.length}
            totalSessionBlocks={totalSessionBlocks}
          />
        </div>
      </main>

      <RoutingReportDialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        proof={ROUTING_PROOF}
        rawProofJson={RAW_ROUTING_PROOF_JSON}
        browserReceipts={browserReceipts}
        sha256Hex={shaVerification.digest}
        shaStatus={shaVerification.status}
        ssotValid={ROUTING_PROOF_VALIDATION.ok}
        totalSessionBlocks={totalSessionBlocks}
        matrixStatus={matrixStatus}
        lastTargetReport={lastTargetReport}
      />
    </div>
  )
}

export default App
