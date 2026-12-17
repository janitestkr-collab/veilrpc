import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIcon, BanIcon, ChevronRightIcon, ShieldCheckIcon } from './components/Icons'
import { MixnetTopology } from './components/MixnetTopology'
import { PrivateInspector } from './components/PrivateInspector'
import { RoutingReportDialog } from './components/RoutingReportDialog'
import {
  applySingleTargetProbeToMatrix,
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
  validateRoutingProof,
  type FlowKey,
  type RoutingProof,
  type ShaVerification,
  type SsotValidationResult,
} from './engine/ssotFormatters'
import {
  PINNED_BUNDLE_DIGESTS,
  RAW_HARDENED_PROOF_JSON,
  RAW_LOCAL_REVIEW_JSON,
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

export interface AppProps {
  proofInput?: unknown
  rawProofJson?: string
  rawHardenedJson?: string
  validation?: SsotValidationResult
  initialShaVerification?: ShaVerification
}

function jsonValuesEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (typeof a !== typeof b || a === null || b === null) return false
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false
    for (let i = 0; i < a.length; i++) {
      if (!jsonValuesEqual(a[i], b[i])) return false
    }
    return true
  }
  if (typeof a === 'object' && typeof b === 'object') {
    const aObj = a as Record<string, unknown>
    const bObj = b as Record<string, unknown>
    const aKeys = Object.keys(aObj)
    const bKeys = Object.keys(bObj)
    if (aKeys.length !== bKeys.length) return false
    for (const key of aKeys) {
      if (!Object.prototype.hasOwnProperty.call(bObj, key)) return false
      if (!jsonValuesEqual(aObj[key], bObj[key])) return false
    }
    return true
  }
  return false
}

function formatSingleTargetFailure(report: TargetLeakProbeReport): ProbeResult {
  if (report.status === 'error') {
    return {
      tone: 'warn',
      summary: `Browser guard check failed on ${report.targetHost}: ${report.errorCount} API check(s) failed (${report.blockedCount}/${report.totalChecks} blocked; prior matrix invalidated).`,
    }
  }
  if (report.status === 'unsupported') {
    return {
      tone: 'warn',
      summary: `Browser guard APIs unsupported on ${report.targetHost}: 0/${report.totalChecks} available (prior matrix invalidated).`,
    }
  }
  return {
    tone: 'warn',
    summary: `Partial browser guard check on ${report.targetHost}: ${report.blockedCount}/${report.totalChecks} blocked, ${report.unsupportedCount} unsupported (prior matrix invalidated).`,
  }
}

export function App({
  proofInput,
  rawProofJson,
  rawHardenedJson = RAW_HARDENED_PROOF_JSON,
  validation,
  initialShaVerification,
}: AppProps = {}) {
  const [activeFlow, setActiveFlow] = useState<FlowKey>('wallet_metadata_shield')
  const [selectedRun, setSelectedRun] = useState<number>(2)
  const [reportOpen, setReportOpen] = useState<boolean>(false)
  const [leakFlashKey, setLeakFlashKey] = useState<number>(0)
  const [browserReceipts, setBrowserReceipts] = useState<BrowserLeakReceipt[]>([])
  const [totalSessionBlocks, setTotalSessionBlocks] = useState<number>(0)
  const [shaVerification, setShaVerification] = useState<ShaVerification>(
    () =>
      initialShaVerification ?? {
        status: 'checking',
        digest: null,
        expected: EXPECTED_SSOT_SHA256,
        error: null,
      },
  )
  const [hardenedShaVerification, setHardenedShaVerification] = useState<ShaVerification>(() => ({
    status: 'checking',
    digest: null,
    expected: PINNED_BUNDLE_DIGESTS.hardened,
    error: null,
  }))
  const [localReviewShaVerification, setLocalReviewShaVerification] = useState<ShaVerification>(
    () => ({
      status: 'checking',
      digest: null,
      expected: PINNED_BUNDLE_DIGESTS.localReview,
      error: null,
    }),
  )
  const [probeBusy, setProbeBusy] = useState<boolean>(false)
  const [probeResult, setProbeResult] = useState<ProbeResult | null>(null)
  const [matrixStatus, setMatrixStatus] = useState<MatrixProbeStatus>(() =>
    createInitialMatrixStatus(DEFAULT_PROBE_TARGETS.length),
  )
  const [lastTargetReport, setLastTargetReport] = useState<TargetLeakProbeReport | null>(null)
  const [simulating, setSimulating] = useState<boolean>(false)

  const guardRef = useRef<BrowserGuardHandle | null>(null)
  const probeSeqRef = useRef<number>(0)
  const fullCheckSeqRef = useRef<number>(0)
  const simSeqRef = useRef<number>(0)

  // Single-source-of-truth resolution so display, validation, SHA-256 verification,
  // and downloads can NEVER diverge. When rawProofJson is supplied alongside a conflicting
  // proofInput, fail closed instead of displaying one while hashing/exporting the other.
  const proofSource = useMemo<{ raw: string; value: unknown; parseError: string | null }>(() => {
    if (rawProofJson !== undefined) {
      let parsedRaw: unknown
      if (rawProofJson === RAW_ROUTING_PROOF_JSON) {
        parsedRaw = ROUTING_PROOF
      } else {
        try {
          parsedRaw = JSON.parse(rawProofJson)
        } catch {
          return {
            raw: rawProofJson,
            value: null,
            parseError: 'Raw routing proof JSON could not be parsed',
          }
        }
      }
      if (proofInput !== undefined && !jsonValuesEqual(parsedRaw, proofInput)) {
        return {
          raw: rawProofJson,
          value: null,
          parseError:
            'Conflicting proofInput and rawProofJson supplied; refusing divergent proof sources',
        }
      }
      return { raw: rawProofJson, value: parsedRaw, parseError: null }
    }

    if (proofInput === undefined) {
      return { raw: RAW_ROUTING_PROOF_JSON, value: ROUTING_PROOF, parseError: null }
    }

    try {
      const serialized = JSON.stringify(proofInput)
      if (typeof serialized !== 'string') {
        return {
          raw: '',
          value: null,
          parseError: 'Injected proofInput could not be serialized to JSON',
        }
      }
      return { raw: serialized, value: JSON.parse(serialized), parseError: null }
    } catch {
      return {
        raw: '',
        value: null,
        parseError: 'Injected proofInput could not be serialized to JSON',
      }
    }
  }, [proofInput, rawProofJson])

  const effectiveRawProofJson = proofSource.raw
  const resolvedProofInput = proofSource.value

  const proofValidation = useMemo<SsotValidationResult>(() => {
    if (proofSource.parseError) {
      return { ok: false, issues: [proofSource.parseError] }
    }
    if (validation && !validation.ok) return validation
    if (resolvedProofInput === ROUTING_PROOF && !validation) return ROUTING_PROOF_VALIDATION
    return validateRoutingProof(resolvedProofInput)
  }, [resolvedProofInput, proofSource.parseError, validation])

  // P1-1B: Short-circuit BEFORE deriveProofMetrics when SSOT fails validation
  const proofMetrics = useMemo(
    () => (proofValidation.ok ? deriveProofMetrics(resolvedProofInput as RoutingProof) : null),
    [resolvedProofInput, proofValidation.ok],
  )

  useEffect(() => {
    const guard = installBrowserLeakGuard(window)
    guardRef.current = guard
    const unsub = guard.subscribe(() => {
      setBrowserReceipts(guard.receipts())
      setTotalSessionBlocks(guard.totalSessionBlocks())
    })
    return () => {
      probeSeqRef.current += 1
      unsub()
      guard.restore()
      guardRef.current = null
    }
  }, [])

  useEffect(() => {
    if (initialShaVerification) return
    let active = true
    computeSha256Hex(effectiveRawProofJson)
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
  }, [initialShaVerification, effectiveRawProofJson])

  useEffect(() => {
    let active = true
    computeSha256Hex(rawHardenedJson)
      .then((digest) => {
        if (!active) return
        setHardenedShaVerification(
          digest === PINNED_BUNDLE_DIGESTS.hardened
            ? { status: 'verified', digest, expected: PINNED_BUNDLE_DIGESTS.hardened, error: null }
            : {
                status: 'mismatch',
                digest,
                expected: PINNED_BUNDLE_DIGESTS.hardened,
                error: 'Computed SHA-256 differs from pinned hardened receipt digest',
              },
        )
      })
      .catch((err: unknown) => {
        if (!active) return
        setHardenedShaVerification({
          status: 'error',
          digest: null,
          expected: PINNED_BUNDLE_DIGESTS.hardened,
          error: err instanceof Error ? err.message : 'Unable to compute SHA-256 in browser',
        })
      })

    computeSha256Hex(RAW_LOCAL_REVIEW_JSON)
      .then((digest) => {
        if (!active) return
        setLocalReviewShaVerification(
          digest === PINNED_BUNDLE_DIGESTS.localReview
            ? {
                status: 'verified',
                digest,
                expected: PINNED_BUNDLE_DIGESTS.localReview,
                error: null,
              }
            : {
                status: 'mismatch',
                digest,
                expected: PINNED_BUNDLE_DIGESTS.localReview,
                error: 'Computed SHA-256 differs from pinned local-review digest',
              },
        )
      })
      .catch((err: unknown) => {
        if (!active) return
        setLocalReviewShaVerification({
          status: 'error',
          digest: null,
          expected: PINNED_BUNDLE_DIGESTS.localReview,
          error: err instanceof Error ? err.message : 'Unable to compute SHA-256 in browser',
        })
      })

    return () => {
      active = false
    }
  }, [rawHardenedJson])

  const handleSimulateLeak = useCallback(async () => {
    const guard = guardRef.current
    if (!guard || simulating) return
    const seq = ++probeSeqRef.current
    simSeqRef.current = seq
    setSimulating(true)
    try {
      const targetUrl =
        activeFlow === 'contract_safety_agent'
          ? 'https://opbnb-mainnet-rpc.bnbchain.org/'
          : 'https://bsc-rpc.publicnode.com/'
      const report = await guard.probeTarget(targetUrl)
      if (probeSeqRef.current !== seq) return
      setLastTargetReport(report)
      setMatrixStatus((prev) => applySingleTargetProbeToMatrix(prev, report))
      setBrowserReceipts(guard.receipts())
      setTotalSessionBlocks(guard.totalSessionBlocks())
      if (report.blockedCount > 0) {
        setLeakFlashKey((k) => k + 1)
      }
      if (report.status !== 'verified') {
        setProbeResult(formatSingleTargetFailure(report))
      }
    } catch (err: unknown) {
      if (probeSeqRef.current !== seq) return
      setMatrixStatus(createInitialMatrixStatus(DEFAULT_PROBE_TARGETS.length))
      setLastTargetReport(null)
      setProbeResult({
        tone: 'warn',
        summary: `Browser leak simulation failed: ${err instanceof Error ? err.message : 'unknown error'}.`,
      })
    } finally {
      if (simSeqRef.current === seq) {
        setSimulating(false)
      }
    }
  }, [activeFlow, simulating])

  const handleTestBypassHost = useCallback(async (url: string): Promise<TargetLeakProbeReport> => {
    const guard = guardRef.current
    if (!guard) {
      throw new Error('Browser leak guard not initialized')
    }
    const seq = ++probeSeqRef.current
    guard.addBlockedHost(url)
    const report = await guard.probeTarget(url)
    if (probeSeqRef.current !== seq) {
      return report
    }
    setLastTargetReport(report)
    setMatrixStatus((prev) => applySingleTargetProbeToMatrix(prev, report))
    setBrowserReceipts(guard.receipts())
    setTotalSessionBlocks(guard.totalSessionBlocks())
    if (report.blockedCount > 0) {
      setLeakFlashKey((k) => k + 1)
    }
    if (report.status !== 'verified') {
      setProbeResult(formatSingleTargetFailure(report))
    }
    return report
  }, [])

  const handleResetCustom = useCallback(() => {
    const guard = guardRef.current
    if (!guard) return
    probeSeqRef.current += 1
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
    const seq = ++probeSeqRef.current
    fullCheckSeqRef.current = seq
    setProbeBusy(true)
    // Always clear any prior passing or single-target result before executing a fresh check
    setProbeResult(null)
    setLastTargetReport(null)
    setMatrixStatus(createInitialMatrixStatus(DEFAULT_PROBE_TARGETS.length))

    try {
      const matrix = await guard.probeMatrix(DEFAULT_PROBE_TARGETS)
      if (probeSeqRef.current !== seq) return
      setMatrixStatus(matrix)
      setBrowserReceipts(guard.receipts())
      setTotalSessionBlocks(guard.totalSessionBlocks())
      if (matrix.blockedCalls > 0) {
        setLeakFlashKey((k) => k + 1)
      }

      let nextSha: ShaVerification
      try {
        const liveSha = await computeSha256Hex(effectiveRawProofJson)
        if (probeSeqRef.current !== seq) return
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
        if (probeSeqRef.current !== seq) return
        nextSha = {
          status: 'error',
          digest: null,
          expected: EXPECTED_SSOT_SHA256,
          error: err instanceof Error ? err.message : 'Unable to compute SHA-256 in browser',
        }
      }
      if (probeSeqRef.current !== seq) return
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
      const ssotOk = proofValidation.ok && Boolean(proofMetrics?.isCompletePass)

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
      if (probeSeqRef.current !== seq) return
      setProbeResult({
        tone: 'warn',
        summary: `Browser guard & SSOT check failed: ${err instanceof Error ? err.message : 'unexpected error'}.`,
      })
    } finally {
      if (fullCheckSeqRef.current === seq) {
        setProbeBusy(false)
      }
    }
  }, [probeBusy, proofMetrics, proofValidation.ok, effectiveRawProofJson])

  // Fail-closed fallback when SSOT fails core-parity structural validation
  if (!proofValidation.ok || !proofMetrics) {
    return (
      <div className="app-shell">
        <header className="studio-topbar">
          <div className="topbar-inner">
            <div className="brand-lockup">
              <ShieldCheckIcon className="brand-icon" />
              <span className="brand-name">VeilRPC</span>
            </div>
          </div>
        </header>
        <main className="studio-main">
          <section
            className="invalid-ssot-card"
            role="alert"
            aria-label="Invalid saved Node SSOT proof"
          >
            <div className="inspector-status-banner inspector-status-banner-warn">
              <BanIcon className="status-icon" />
              <span>Fail-closed: saved Node SSOT proof failed structural validation.</span>
            </div>
            <h1 className="invalid-ssot-title">Saved Node Proof Rejected</h1>
            <p className="invalid-ssot-copy">
              Topology metrics, inspector rendering, and verified report exports are halted because the loaded routing proof does not satisfy core audit schema invariants.
            </p>
            <ul className="invalid-ssot-list">
              {proofValidation.issues.map((issue, idx) => (
                <li key={`${idx}-${issue}`}>{issue}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    )
  }

  const validProof = resolvedProofInput as RoutingProof
  const lastReceipt = browserReceipts[0] ?? null
  const totalBlockedCount = validProof.receipts.length + totalSessionBlocks

  const hintText =
    shaVerification.status === 'checking'
      ? 'Verifying saved Node SSOT SHA-256 digest in browser...'
      : shaVerification.status === 'mismatch'
        ? 'Saved Node SSOT SHA-256 mismatch detected in browser. Verified status is disabled.'
        : shaVerification.status === 'error'
          ? 'Browser SHA-256 verification could not run in this environment.'
          : `Inspecting saved Node audit run (${validProof.timestamp.slice(0, 10)}, ${validProof.verdict}). Run the local browser guard & SHA-256 file check.`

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
              proof={validProof}
              activeFlow={activeFlow}
              leakFlashKey={leakFlashKey}
              lastReceipt={lastReceipt}
              totalBlockedCount={totalBlockedCount}
              ssotValid={proofValidation.ok}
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
            proof={validProof}
            activeFlow={activeFlow}
            selectedRun={selectedRun}
            onSelectRun={setSelectedRun}
            onTestBypassHost={handleTestBypassHost}
            onResetCustom={handleResetCustom}
            sha256Hex={shaVerification.digest}
            shaStatus={shaVerification.status}
            ssotValid={proofValidation.ok}
            browserReceiptCount={browserReceipts.length}
            totalSessionBlocks={totalSessionBlocks}
          />
        </div>
      </main>

      <RoutingReportDialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        proof={validProof}
        rawProofJson={effectiveRawProofJson}
        rawHardenedJson={rawHardenedJson}
        browserReceipts={browserReceipts}
        sha256Hex={shaVerification.digest}
        shaStatus={shaVerification.status}
        hardenedShaVerification={hardenedShaVerification}
        localReviewShaVerification={localReviewShaVerification}
        ssotValid={proofValidation.ok}
        totalSessionBlocks={totalSessionBlocks}
        matrixStatus={matrixStatus}
        lastTargetReport={lastTargetReport}
      />
    </div>
  )
}

export default App
