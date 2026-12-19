import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BanIcon, RoutingConstellationIcon } from './components/Icons'
import { MixnetTopology } from './components/MixnetTopology'
import { PrivateInspector } from './components/PrivateInspector'
import { RoutingReportDialog } from './components/RoutingReportDialog'
import { Lookup } from './components/Lookup'
import { LeakLab, QuickConnect } from './components/Workbench'
import './workbench.css'
import {
  ALL_EGRESS_APIS,
  applySingleTargetProbeToMatrix,
  createInitialMatrixStatus,
  DEFAULT_PROBE_TARGETS,
  installBrowserLeakGuard,
  type AggregatedGuardStatus,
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
  formatSeconds,
  resolveBrowserGuardDisplay,
  shortHex,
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
  initialHardenedShaVerification?: ShaVerification
  initialLocalReviewShaVerification?: ShaVerification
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

function formatGuardRowStatus(status: AggregatedGuardStatus): {
  label: string
  tone: 'ok' | 'partial' | 'warn' | 'idle'
} {
  switch (status) {
    case 'verified':
      return { label: 'Blocked', tone: 'ok' }
    case 'partial':
      return { label: 'Blocked (1 host)', tone: 'partial' }
    case 'error':
      return { label: 'Error', tone: 'warn' }
    case 'unsupported':
      return { label: 'Unsupported', tone: 'warn' }
    default:
      return { label: 'Armed', tone: 'idle' }
  }
}

export function App({
  proofInput,
  rawProofJson,
  rawHardenedJson = RAW_HARDENED_PROOF_JSON,
  validation,
  initialShaVerification,
  initialHardenedShaVerification,
  initialLocalReviewShaVerification,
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
  const [hardenedShaVerification, setHardenedShaVerification] = useState<ShaVerification>(
    () =>
      initialHardenedShaVerification ?? {
        status: 'checking',
        digest: null,
        expected: PINNED_BUNDLE_DIGESTS.hardened,
        error: null,
      },
  )
  const [localReviewShaVerification, setLocalReviewShaVerification] = useState<ShaVerification>(
    () =>
      initialLocalReviewShaVerification ?? {
        status: 'checking',
        digest: null,
        expected: PINNED_BUNDLE_DIGESTS.localReview,
        error: null,
      },
  )
  const [probeBusy, setProbeBusy] = useState<boolean>(false)
  const [probeResult, setProbeResult] = useState<ProbeResult | null>(null)
  const [matrixStatus, setMatrixStatus] = useState<MatrixProbeStatus>(() =>
    createInitialMatrixStatus(DEFAULT_PROBE_TARGETS.length),
  )
  const [lastTargetReport, setLastTargetReport] = useState<TargetLeakProbeReport | null>(null)
  const [simulating, setSimulating] = useState<boolean>(false)
  const [view, setView] = useState('Lookup')

  const guardRef = useRef<BrowserGuardHandle | null>(null)
  const probeSeqRef = useRef<number>(0)
  const fullCheckSeqRef = useRef<number>(0)
  const simSeqRef = useRef<number>(0)

  // Single-source resolution so display, validation, SHA-256 verification,
  // and downloads can NEVER diverge.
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

  // Short-circuit before deriveProofMetrics when proof bundle fails validation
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
            error: 'Computed SHA-256 differs from expected Proof Bundle digest',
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
    if (!initialHardenedShaVerification) {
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
    }

    if (!initialLocalReviewShaVerification) {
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
    }

    return () => {
      active = false
    }
  }, [rawHardenedJson, initialHardenedShaVerification, initialLocalReviewShaVerification])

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
                error: 'Computed SHA-256 differs from expected Proof Bundle digest',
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
          ? 'Proof Bundle SHA-256 verified'
          : nextSha.status === 'mismatch'
            ? 'Proof Bundle SHA-256 MISMATCH'
            : 'Proof Bundle SHA-256 computation error'
      const bundleOk = proofValidation.ok && Boolean(proofMetrics?.isCompletePass)

      if (matrix.overall === 'verified' && nextSha.status === 'verified' && bundleOk) {
        setProbeResult({
          tone: 'ok',
          summary: `Browser guard & proof bundle verified: ${matrix.blockedCalls}/${matrix.totalChecks} calls blocked across ${matrix.targets.length} RPC hosts${maxLabel}, ${shaLabel}, ${wasmReady ? 'WASM/WS APIs present' : 'WASM/WS unavailable'}.`,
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
          summary: `Blocked ${matrix.blockedCalls}/${matrix.totalChecks} browser egress calls${maxLabel}, but ${!bundleOk ? 'saved Node proof bundle is incomplete or invalid' : shaLabel}.`,
        })
      }
    } catch (err: unknown) {
      if (probeSeqRef.current !== seq) return
      setProbeResult({
        tone: 'warn',
        summary: `Browser guard & proof bundle check failed: ${err instanceof Error ? err.message : 'unexpected error'}.`,
      })
    } finally {
      if (fullCheckSeqRef.current === seq) {
        setProbeBusy(false)
      }
    }
  }, [probeBusy, proofMetrics, proofValidation.ok, effectiveRawProofJson])

  // Fail-closed fallback when proof bundle fails core-parity structural validation
  if (!proofValidation.ok || !proofMetrics) {
    return (
      <div className="app-shell">
        <header className="studio-topbar">
          <div className="topbar-inner">
            <div className="brand-lockup">
              <RoutingConstellationIcon className="brand-icon" />
              <span className="brand-name">VeilRPC</span>
            </div>
          </div>
        </header>
        <main className="studio-main">
          <div className="studio-container">
            <section
              className="invalid-ssot-card"
              role="alert"
              aria-label="Invalid saved Node proof bundle"
            >
              <div className="inspector-status-banner inspector-status-banner-warn">
                <BanIcon className="status-icon" />
                <span>Fail-closed: saved Node proof bundle failed structural validation.</span>
              </div>
              <h1 className="invalid-ssot-title">Saved Node Proof Rejected</h1>
              <p className="invalid-ssot-copy">
                Topology metrics, inspector rendering, and verified report exports are halted
                because the loaded routing proof does not satisfy core audit schema invariants.
              </p>
              <ul className="invalid-ssot-list">
                {proofValidation.issues.map((issue, idx) => (
                  <li key={`${idx}-${issue}`}>{issue}</li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    )
  }

  const validProof = resolvedProofInput as RoutingProof
  const lastReceipt = browserReceipts[0] ?? null
  const totalBlockedCount = validProof.receipts.length + totalSessionBlocks
  const guardDisplay = resolveBrowserGuardDisplay(matrixStatus, lastTargetReport)

  const integrityVerified =
    proofValidation.ok &&
    validProof.verdict === 'PASS' &&
    proofMetrics.isCompletePass &&
    shaVerification.status === 'verified'

  const maxFlowP50Ms = Math.max(
    validProof.flows.wallet_metadata_shield.p50Ms ?? 0,
    validProof.flows.defi_quote_simulation.p50Ms ?? 0,
    validProof.flows.contract_safety_agent.p50Ms ?? 0,
    1,
  )

  const latencyRows: ReadonlyArray<{ key: FlowKey; label: string; p50Ms: number | null }> = [
    {
      key: 'wallet_metadata_shield',
      label: 'Wallet Shield',
      p50Ms: validProof.flows.wallet_metadata_shield.p50Ms,
    },
    {
      key: 'defi_quote_simulation',
      label: 'DeFi Quote',
      p50Ms: validProof.flows.defi_quote_simulation.p50Ms,
    },
    {
      key: 'contract_safety_agent',
      label: 'Contract Agent',
      p50Ms: validProof.flows.contract_safety_agent.p50Ms,
    },
  ]

  const clearnetHash = validProof.ip ? shortHex(validProof.ip.direct, 8, 5) : 'unrecorded'
  const nymHash = validProof.ip ? shortHex(validProof.ip.viaNym, 8, 5) : 'unrecorded'

  const ipStatusLabel =
    shaVerification.status === 'mismatch'
      ? 'Digest Mismatch'
      : shaVerification.status === 'error'
        ? 'Hash Error'
        : shaVerification.status === 'checking'
          ? 'Verifying'
          : integrityVerified && proofMetrics.ipDifferent
            ? 'Distinct Exit'
            : 'Unverified'

  const metricStripAriaLabel =
    shaVerification.status === 'verified'
      ? 'Verified live run metrics'
      : shaVerification.status === 'checking'
        ? 'Live run metrics (verifying)'
        : 'Unverified live run metrics'

  const footerShaStatusCopy =
    shaVerification.status === 'verified'
      ? 'SHA-256 verified'
      : shaVerification.status === 'checking'
        ? 'Verifying SHA-256'
        : shaVerification.status === 'mismatch'
          ? 'SHA-256 mismatch — exports locked'
          : 'SHA-256 check unavailable'

  const footerHardeningCopy =
    shaVerification.status === 'mismatch' ||
    shaVerification.status === 'error' ||
    hardenedShaVerification.status === 'mismatch' ||
    hardenedShaVerification.status === 'error'
      ? 'B1/B2/B3 offline hardening proofs unverified.'
      : shaVerification.status === 'verified' && hardenedShaVerification.status === 'verified'
        ? 'B1/B2/B3 hardening proofs verified offline.'
        : 'B1/B2/B3 offline hardening proofs checking.'

  return (
    <div className="app-shell">
      <header className="studio-topbar">
        <div className="topbar-inner">
          <div className="brand-lockup">
            <RoutingConstellationIcon className="brand-icon" />
            <span className="brand-name">VeilRPC</span>
          </div>

          <nav className="flow-tabs bench-nav" aria-label="Privacy workbench">
            {['Lookup', 'Quick Connect', 'RPC Leak Lab', 'Proof'].map(name => (
              <button key={name} className={view === name ? 'flow-tab flow-tab-active' : 'flow-tab'}
                aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>
            ))}
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="btn-secondary report-trigger"
              onClick={() => setReportOpen(true)}
            >
              Routing Report
            </button>
          </div>
        </div>
      </header>

      <main className="studio-main">
        <div className="studio-container bench" hidden={view !== 'Lookup'}>
          <Lookup proof={validProof} active={view === 'Lookup'} showProof={() => setView('Proof')} />
        </div>
        <div className="studio-container bench" hidden={view !== 'RPC Leak Lab'}>
          <LeakLab />
        </div>
        <div className="studio-container bench" hidden={view !== 'Quick Connect'}>
          <QuickConnect active={view === 'Quick Connect'} />
        </div>
        <div className="studio-container" hidden={view !== 'Proof'}>
          <div className="proof-tools">
            <span className="bench-kicker">Pinned Stored Live Proof · 2026-12-16</span>
            <nav className="flow-tabs" aria-label="BNB Chain private flows">
              {FLOW_TABS.map(tab => (
                <button key={tab.key} type="button" aria-pressed={activeFlow === tab.key}
                  className={activeFlow === tab.key ? 'flow-tab flow-tab-active' : 'flow-tab'}
                  onClick={() => setActiveFlow(tab.key)}>{tab.label}</button>
              ))}
            </nav>
            <button type="button" className="btn-primary" onClick={() => void handleSimulateLeak()} disabled={simulating}>
              <span>{simulating ? 'Simulating' : 'Simulate Leak'}</span>
            </button>
          </div>
          {/* Compact Hero Header & Inline Tabular Metric Strip */}
          <section className="hero-header" aria-label="Live mainnet proof overview">
            <h1 className="hero-title">Zero-Leak BNB Chain RPC over Nym Mixnet</h1>
            <div className="metric-strip tabular" aria-label={metricStripAriaLabel}>
              <div className="metric-strip-item">
                <strong className="metric-strip-value">
                  {proofMetrics.completedRuns} / {proofMetrics.totalTargetRuns}
                </strong>
                <span className="metric-strip-label">Live Mainnet Runs</span>
              </div>
              <div className="metric-strip-item">
                <strong className="metric-strip-value">{proofMetrics.totalRpcCalls}</strong>
                <span className="metric-strip-label">RPC Calls</span>
              </div>
              <div className="metric-strip-item">
                <strong className="metric-strip-value">
                  {proofMetrics.unexpectedSockets.length}
                </strong>
                <span className="metric-strip-label">Unexpected Sockets</span>
              </div>
              <div className="metric-strip-item">
                <strong className="metric-strip-value">
                  {formatDecisionMs(proofMetrics.maxNodeDecisionMs, 3)}
                </strong>
                <span className="metric-strip-label">Leak Block</span>
              </div>
            </div>
          </section>

          {/* Full-Width 5-Hop Sphinx Mixnet Topology */}
          <section className="topology-section" aria-label="5-hop Nym Sphinx mixnet routing topology">
            <MixnetTopology
              proof={validProof}
              activeFlow={activeFlow}
              leakFlashKey={leakFlashKey}
              lastReceipt={lastReceipt}
              totalBlockedCount={totalBlockedCount}
              ssotValid={proofValidation.ok}
              shaStatus={shaVerification.status}
            />
          </section>

          {/* Balanced 2-Column Lower Telemetry Strip */}
          <section className="telemetry-grid" aria-label="Flow latencies and live browser egress guard">
            <div className="telemetry-card">
              <div className="latency-rows">
                {latencyRows.map((row) => {
                  const active = activeFlow === row.key
                  const ratio =
                    row.p50Ms && row.p50Ms > 0
                      ? Math.min(1, Math.max(0.06, row.p50Ms / maxFlowP50Ms))
                      : 0
                  return (
                    <button
                      key={row.key}
                      type="button"
                      className={active ? 'latency-row latency-row-active' : 'latency-row'}
                      onClick={() => setActiveFlow(row.key)}
                      aria-pressed={active}
                    >
                      <div className="latency-row-head">
                        <span className="latency-row-name">{row.label}</span>
                        <span className="latency-row-stat tabular">
                          {row.p50Ms !== null ? `${formatSeconds(row.p50Ms, 2)} p50` : 'No run'}
                        </span>
                      </div>
                      <div className="latency-bar-track" aria-hidden="true">
                        <div
                          className="latency-bar-fill"
                          style={{ transform: `scaleX(${ratio})` }}
                        />
                      </div>
                    </button>
                  )
                })}

                <div className="ip-delta-row">
                  <div className="latency-row-head">
                    <span className="latency-row-name">Clearnet vs Nym IP</span>
                    <span
                      className={
                        integrityVerified && proofMetrics.ipDifferent
                          ? 'ip-status-ok'
                          : shaVerification.status === 'checking'
                            ? 'ip-status-muted'
                            : 'ip-status-warn'
                      }
                    >
                      {ipStatusLabel}
                    </span>
                  </div>
                  <div className="ip-hash-line tabular">
                    <code>{clearnetHash}</code>
                    <span className="ip-hash-sep">vs</span>
                    <code>{nymHash}</code>
                  </div>
                </div>
              </div>
            </div>

            <div className="telemetry-card guard-card">
              <div className="guard-card-head">
                <h2 className="guard-card-title">Browser Egress Guard</h2>
                <button
                  type="button"
                  className="btn-secondary guard-probe-btn"
                  onClick={() => void handleRunBrowserGuardCheck()}
                  disabled={probeBusy}
                >
                  <span>{probeBusy ? 'Running Guard Check' : 'Run Guard Check'}</span>
                </button>
              </div>

              <ul className="guard-probe-list" aria-label="Browser egress API guard states">
                {ALL_EGRESS_APIS.map((api) => {
                  const st = formatGuardRowStatus(guardDisplay.apiStates[api])
                  return (
                    <li key={api} className="guard-probe-row">
                      <code className="guard-api-name">{api}</code>
                      <span className={`guard-api-status guard-api-status-${st.tone}`}>
                        {st.label}
                      </span>
                    </li>
                  )
                })}
              </ul>

              {probeResult && (
                <p className={`probe-status probe-status-${probeResult.tone}`} role="status">
                  {probeResult.summary}
                </p>
              )}
            </div>
          </section>

          {/* Full On-Chain Proof Workbench, Offline 4-Asset Review & Custom Bypass Tester */}
          <PrivateInspector
            proof={validProof}
            activeFlow={activeFlow}
            selectedRun={selectedRun}
            onSelectRun={setSelectedRun}
            onTestBypassHost={handleTestBypassHost}
            onResetCustom={handleResetCustom}
            onOpenReport={() => setReportOpen(true)}
            sha256Hex={shaVerification.digest}
            shaStatus={shaVerification.status}
            hardenedShaStatus={hardenedShaVerification.status}
            localReviewShaStatus={localReviewShaVerification.status}
            ssotValid={proofValidation.ok}
            browserReceiptCount={browserReceipts.length}
            totalSessionBlocks={totalSessionBlocks}
          />
        </div>
      </main>

      <footer className="studio-footer" hidden={view !== 'Proof'}>
        <div className="studio-footer-inner">
          <p className="studio-footer-copy">
            2026-12-16 live Nym mainnet capture ({footerShaStatusCopy}) + live browser egress guard.
            No live browser Nym tunnel; {footerHardeningCopy}
          </p>
        </div>
      </footer>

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
