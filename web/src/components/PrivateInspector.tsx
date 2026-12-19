import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { ActivityIcon, BanIcon, CheckCircleIcon, CheckIcon, ChevronRightIcon, CopyIcon } from './Icons'
import { LocalReview } from './LocalReview'
import {
  isValidEvmAddress,
  normalizeUrlForProbe,
  parseUserHostInput,
  type BrowserLeakReceipt,
  type TargetLeakProbeReport,
} from '../engine/browserLeakGuard'
import { HARDENED_PROOF_EVAL } from '../engine/ssotLoader'
import {
  deriveProofMetrics,
  EXPECTED_SSOT_SHA256,
  formatBlock,
  formatCompactToken,
  formatDecisionMs,
  formatMs,
  formatUnits,
  shortHex,
  validateRoutingProof,
  type FlowKey,
  type RoutingProof,
  type ShaStatus,
} from '../engine/ssotFormatters'

interface PrivateInspectorProps {
  proof: RoutingProof
  activeFlow: FlowKey
  selectedRun: number
  onSelectRun: (runIndex: number) => void
  onTestBypassHost: (url: string) => Promise<TargetLeakProbeReport | BrowserLeakReceipt[]>
  onResetCustom: () => void
  onOpenReport?: () => void
  sha256Hex: string | null
  shaStatus?: ShaStatus
  hardenedShaStatus?: ShaStatus
  localReviewShaStatus?: ShaStatus
  ssotValid?: boolean
  browserReceiptCount: number
  totalSessionBlocks?: number
}

interface CustomCheckFeedback {
  tone: 'blocked' | 'valid' | 'error'
  message: string
}

type CopyState = 'idle' | 'copied' | 'manual'

function isTargetReport(
  value: TargetLeakProbeReport | BrowserLeakReceipt[],
): value is TargetLeakProbeReport {
  return !Array.isArray(value) && typeof value === 'object' && value !== null && 'outcomes' in value
}

export function PrivateInspector({
  proof,
  activeFlow,
  selectedRun,
  onSelectRun,
  onTestBypassHost,
  onResetCustom,
  onOpenReport,
  sha256Hex,
  shaStatus,
  hardenedShaStatus,
  localReviewShaStatus: _localReviewShaStatus,
  ssotValid = true,
  browserReceiptCount,
  totalSessionBlocks,
}: PrivateInspectorProps) {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const [inputValue, setInputValue] = useState('')
  const [testing, setTesting] = useState(false)
  const [feedback, setFeedback] = useState<CustomCheckFeedback | null>(null)
  const copyTimerRef = useRef<number | null>(null)
  const manualInputRef = useRef<HTMLInputElement | null>(null)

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
    shaStatus ?? (sha256Hex === null ? 'checking' : sha256Hex === EXPECTED_SSOT_SHA256 ? 'verified' : 'mismatch')
  const resolvedHardenedShaStatus: ShaStatus = hardenedShaStatus ?? 'checking'
  const sessionBlockCount = totalSessionBlocks ?? browserReceiptCount

  const activeFlowSummary = isProofValid ? proof.flows[activeFlow] : null
  const sampleCount = activeFlowSummary ? activeFlowSummary.samples.length : 0
  const safeRunIndex = sampleCount > 0 ? Math.min(Math.max(0, selectedRun), sampleCount - 1) : 0

  const walletSample = isProofValid
    ? (proof.flows.wallet_metadata_shield.samples[safeRunIndex] ??
      proof.flows.wallet_metadata_shield.samples[0])
    : undefined
  const defiSample = isProofValid
    ? (proof.flows.defi_quote_simulation.samples[safeRunIndex] ??
      proof.flows.defi_quote_simulation.samples[0])
    : undefined
  const contractSample = isProofValid
    ? (proof.flows.contract_safety_agent.samples[safeRunIndex] ??
      proof.flows.contract_safety_agent.samples[0])
    : undefined

  const primaryAddress: string | null = !isProofValid
    ? null
    : activeFlow === 'wallet_metadata_shield'
      ? (walletSample?.result?.owner ?? null)
      : activeFlow === 'defi_quote_simulation'
        ? (defiSample?.result?.pair ?? null)
        : (contractSample?.result?.[0]?.address ?? null)

  useEffect(() => {
    setCopyState('idle')
  }, [primaryAddress])

  useEffect(() => {
    if (copyState === 'manual' && manualInputRef.current) {
      manualInputRef.current.focus()
      manualInputRef.current.select()
    }
  }, [copyState])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopyAddress = async () => {
    if (!primaryAddress) return
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = null
    }
    const writeText = navigator.clipboard?.writeText
    if (typeof writeText !== 'function') {
      setCopyState('manual')
      return
    }
    try {
      await writeText.call(navigator.clipboard, primaryAddress)
      setCopyState('copied')
      copyTimerRef.current = window.setTimeout(() => {
        setCopyState('idle')
        copyTimerRef.current = null
      }, 1800)
    } catch {
      setCopyState('manual')
    }
  }

  const runCustomCheck = async (rawInput: string) => {
    const trimmed = rawInput.trim()
    setFeedback(null)
    if (!trimmed) {
      setFeedback({
        tone: 'error',
        message: 'Enter a BSC/opBNB RPC host to test the browser guard, or a 42-character 0x address for format check.',
      })
      return
    }
    if (isValidEvmAddress(trimmed)) {
      setFeedback({
        tone: 'valid',
        message: `Address format check only: valid EVM address ${shortHex(trimmed, 8, 6)}. No live RPC request was sent from this browser.`,
      })
      return
    }
    const normalizedUrl = normalizeUrlForProbe(trimmed)
    if (!normalizedUrl) {
      setFeedback({
        tone: 'error',
        message: 'Unrecognized input. Enter an https:// RPC hostname or a 42-character 0x EVM address.',
      })
      return
    }
    setTesting(true)
    try {
      const outcome = await onTestBypassHost(normalizedUrl)
      const host = parseUserHostInput(normalizedUrl) ?? trimmed
      if (isTargetReport(outcome)) {
        const msLabel = outcome.maxDecisionMs !== null ? ` (max ${formatDecisionMs(outcome.maxDecisionMs, 3)})` : ''
        if (outcome.status === 'verified') {
          setFeedback({
            tone: 'blocked',
            message: `Browser guard blocked ${outcome.blockedCount}/${outcome.totalChecks} APIs to ${host}${msLabel}.`,
          })
        } else if (outcome.status === 'partial') {
          setFeedback({
            tone: 'error',
            message: `Partial browser guard check for ${host}: ${outcome.blockedCount}/${outcome.totalChecks} blocked, ${outcome.unsupportedCount} unsupported${msLabel}.`,
          })
        } else if (outcome.status === 'unsupported') {
          setFeedback({
            tone: 'error',
            message: `Browser guard APIs unsupported in this runtime for ${host} (0/${outcome.totalChecks} available).`,
          })
        } else {
          setFeedback({
            tone: 'error',
            message: `Browser guard check failed for ${host}: ${outcome.errorCount} error(s), ${outcome.blockedCount}/${outcome.totalChecks} blocked.`,
          })
        }
      } else {
        const maxMs = outcome.length > 0 ? Math.max(...outcome.map((r) => r.decisionMs)) : null
        setFeedback({
          tone: outcome.length === 4 ? 'blocked' : 'error',
          message: `Browser guard blocked ${outcome.length}/4 APIs to ${host} (max ${formatDecisionMs(maxMs, 3)}).`,
        })
      }
    } catch {
      setFeedback({
        tone: 'error',
        message: 'Could not complete browser guard test for that host.',
      })
    } finally {
      setTesting(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    void runCustomCheck(inputValue)
  }

  const handleReset = () => {
    setInputValue('')
    setFeedback(null)
    setCopyState('idle')
    onResetCustom()
  }

  if (!isProofValid || !metrics || !activeFlowSummary) {
    return (
      <aside className="inspector-surface" aria-label="BNB Chain Private Inspector">
        <div className="inspector-header">
          <h2 className="inspector-title">BNB Chain Private Inspector</h2>
        </div>
        <div className="inspector-status-banner inspector-status-banner-warn" role="alert">
          <BanIcon className="status-icon" />
          <span>Proof Bundle validation failed: saved Node proof cannot be verified</span>
        </div>
        <ul className="invalid-ssot-list">
          {proofValidation.issues.map((issue, idx) => (
            <li key={`${idx}-${issue}`}>{issue}</li>
          ))}
        </ul>
      </aside>
    )
  }

  const integrityVerified =
    isProofValid &&
    proof.verdict === 'PASS' &&
    metrics.isCompletePass &&
    resolvedShaStatus === 'verified'

  const offlineProofHasFailure =
    resolvedShaStatus === 'mismatch' ||
    resolvedShaStatus === 'error' ||
    resolvedHardenedShaStatus === 'mismatch' ||
    resolvedHardenedShaStatus === 'error'

  const offlineProofVerified =
    integrityVerified &&
    resolvedHardenedShaStatus === 'verified' &&
    HARDENED_PROOF_EVAL.ok &&
    HARDENED_PROOF_EVAL.consistentWithClaim &&
    HARDENED_PROOF_EVAL.computedVerdict === 'PASS'

  const isCheckingDigest =
    isProofValid &&
    proof.verdict === 'PASS' &&
    metrics.isCompletePass &&
    resolvedShaStatus === 'checking'

  const shaLabel =
    resolvedShaStatus === 'verified'
      ? 'verified'
      : resolvedShaStatus === 'mismatch'
        ? 'SHA-256 mismatch'
        : resolvedShaStatus === 'error'
          ? 'hash unavailable'
          : 'checking'

  const activeFlowStat = metrics.flowStats[activeFlow]
  const sessionBlockLabel =
    sessionBlockCount > 0
      ? sessionBlockCount > browserReceiptCount
        ? `${sessionBlockCount} session blocks, ${browserReceiptCount} recent retained`
        : `${sessionBlockCount} session blocks`
      : `${formatDecisionMs(metrics.maxNodeDecisionMs, 2)} Node block`

  const bannerMessage =
    resolvedShaStatus === 'mismatch'
      ? 'Proof Bundle SHA-256 mismatch: saved Node proof digest differs from expected'
      : resolvedShaStatus === 'error'
        ? 'Proof Bundle SHA-256 unavailable: digest could not be verified in browser'
        : !metrics.isCompletePass || proof.verdict !== 'PASS'
          ? `Saved Node run ${proof.verdict} (${metrics.completedFlows}/${metrics.totalFlows} flows, ${metrics.unexpectedSockets.length} unexpected sockets)`
          : isCheckingDigest
            ? `Verifying saved Node Proof Bundle SHA-256 digest (${sessionBlockLabel})`
            : `Browser Guard Active, 0 Observed Node RPC Leaks (${sessionBlockLabel})`

  return (
    <aside className="inspector-surface" aria-label="BNB Chain Private Inspector">
      <div className="inspector-grid">
        <div className="inspector-primary-col">
          <div className="inspector-header">
            <h2 className="inspector-title">BNB Chain Private Inspector</h2>
            {primaryAddress && (
              <button
                type="button"
                className="address-chip"
                onClick={() => void handleCopyAddress()}
                title={primaryAddress}
                aria-label={`Copy address ${primaryAddress}`}
              >
                <code>{shortHex(primaryAddress, 6, 4)}</code>
                {copyState === 'copied' ? (
                  <CheckIcon className="chip-icon" />
                ) : (
                  <CopyIcon className="chip-icon" />
                )}
              </button>
            )}
          </div>

          {copyState === 'manual' && primaryAddress && (
            <div className="manual-copy-box" role="status">
              <label htmlFor="manual-address-copy" className="manual-copy-label">
                Clipboard unavailable. Select and copy address:
              </label>
              <div className="manual-copy-row">
                <input
                  ref={manualInputRef}
                  id="manual-address-copy"
                  type="text"
                  readOnly
                  className="manual-copy-input"
                  value={primaryAddress}
                  onFocus={(e) => e.currentTarget.select()}
                />
                <button
                  type="button"
                  className="preset-link"
                  onClick={() => setCopyState('idle')}
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {/* Saved Node Audit Run Selector */}
          <div className="run-selector" role="group" aria-label="Saved Node audit run selector">
            <span className="run-label">
              Saved Node run ({activeFlowStat.completed}/{proof.targetRuns})
            </span>
            <div className="run-pills">
              {activeFlowSummary.samples.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={safeRunIndex === idx ? 'run-pill run-pill-active' : 'run-pill'}
                  aria-pressed={safeRunIndex === idx}
                  onClick={() => onSelectRun(idx)}
                  title={
                    sample.error
                      ? `Run ${idx + 1} error: ${sample.error}`
                      : `Saved Node run ${idx + 1}`
                  }
                >
                  Run {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Real Decoded BNB Chain Metrics from Saved Node Audit */}
          {activeFlow === 'wallet_metadata_shield' &&
            (walletSample?.result ? (
              <dl className="metric-list">
                <div className="metric-row">
                  <dt>BNB Balance</dt>
                  <dd className="tabular">{formatUnits(walletSample.result.nativeWei, 18, 4)} BNB</dd>
                </div>
                <div className="metric-row">
                  <dt>BEP-20 Risk Allowances</dt>
                  <dd className="tabular">
                    {walletSample.result.assets.filter((a) => a.risk !== 'none').length} Risk (
                    {walletSample.result.assets.length} checked)
                  </dd>
                </div>
                <div className="metric-row">
                  <dt>Block # (BSC 56)</dt>
                  <dd className="tabular">{formatBlock(walletSample.result.blockNumber)}</dd>
                </div>
                <div className="metric-row">
                  <dt>Nym Latency (p50 / p95)</dt>
                  <dd className="tabular">
                    {formatMs(proof.flows.wallet_metadata_shield.p50Ms)} /{' '}
                    {formatMs(proof.flows.wallet_metadata_shield.p95Ms)}
                  </dd>
                </div>
                <div className="token-strip" aria-label="Checked BEP-20 tokens">
                  {walletSample.result.assets.map((asset) => (
                    <div key={asset.symbol} className="token-item">
                      <span className="token-symbol">{asset.symbol}</span>
                      <span className="token-val tabular">{formatCompactToken(asset.balance)}</span>
                    </div>
                  ))}
                </div>
              </dl>
            ) : (
              <p className="tester-feedback tester-feedback-error" role="status">
                Saved Wallet Shield sample unavailable
                {walletSample?.error ? `: ${walletSample.error}` : '.'}
              </p>
            ))}

          {activeFlow === 'defi_quote_simulation' &&
            (defiSample?.result ? (
              <dl className="metric-list">
                <div className="metric-row">
                  <dt>Swap Quote (0.01 WBNB)</dt>
                  <dd className="tabular">
                    {formatUnits(defiSample.result.typedData.message.amountOut, 18, 4)} USDT
                  </dd>
                </div>
                <div className="metric-row">
                  <dt>Pool Reserves</dt>
                  <dd className="tabular">
                    {formatCompactToken(defiSample.result.reserveWBNB)} WBNB /{' '}
                    {formatCompactToken(defiSample.result.reserveUSDT)} USDT
                  </dd>
                </div>
                <div className="metric-row">
                  <dt>Latest-State Gas Est. &amp; EIP-712</dt>
                  <dd className="tabular">
                    {Number(defiSample.result.quoteGasAtLatest).toLocaleString('en-US')} gas
                    (latest, unsigned)
                  </dd>
                </div>
                <div className="metric-row">
                  <dt>Block # (BSC 56)</dt>
                  <dd className="tabular">{formatBlock(defiSample.result.blockNumber)}</dd>
                </div>
                <div className="metric-row">
                  <dt>Nym Latency (p50 / p95)</dt>
                  <dd className="tabular">
                    {formatMs(proof.flows.defi_quote_simulation.p50Ms)} /{' '}
                    {formatMs(proof.flows.defi_quote_simulation.p95Ms)}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="tester-feedback tester-feedback-error" role="status">
                Saved DeFi Quote sample unavailable
                {defiSample?.error ? `: ${defiSample.error}` : '.'}
              </p>
            ))}

          {activeFlow === 'contract_safety_agent' &&
            (contractSample?.result ? (
              <dl className="metric-list">
                <div className="metric-row">
                  <dt>BSC WBNB (Chain 56)</dt>
                  <dd className="tabular">
                    {contractSample.result[0].codeBytes.toLocaleString('en-US')} B,{' '}
                    {contractSample.result[0].counts.Transfer} Transfer
                  </dd>
                </div>
                <div className="metric-row">
                  <dt>opBNB WBNB (Chain 204)</dt>
                  <dd className="tabular">
                    {contractSample.result[1].codeBytes.toLocaleString('en-US')} B,{' '}
                    {contractSample.result[1].counts.Transfer} Transfer
                  </dd>
                </div>
                <div className="metric-row">
                  <dt>Implementation Slot (BSC / opBNB)</dt>
                  <dd>
                    {contractSample.result[0].implementation ?? 'None'} /{' '}
                    {contractSample.result[1].implementation ?? 'None'}
                  </dd>
                </div>
                <div className="metric-row">
                  <dt>Snapshot Blocks</dt>
                  <dd className="tabular">
                    {formatBlock(contractSample.result[0].blockNumber)} /{' '}
                    {formatBlock(contractSample.result[1].blockNumber)}
                  </dd>
                </div>
                <div className="metric-row">
                  <dt>Nym Latency (p50 / p95)</dt>
                  <dd className="tabular">
                    {formatMs(proof.flows.contract_safety_agent.p50Ms)} /{' '}
                    {formatMs(proof.flows.contract_safety_agent.p95Ms)}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="tester-feedback tester-feedback-error" role="status">
                Saved Contract Agent sample unavailable
                {contractSample?.error ? `: ${contractSample.error}` : '.'}
              </p>
            ))}

          {/* Integrity-gated Fail-Closed Status Strip */}
          <div
            className={
              integrityVerified
                ? 'inspector-status-banner'
                : isCheckingDigest
                  ? 'inspector-status-banner inspector-status-banner-neutral'
                  : 'inspector-status-banner inspector-status-banner-warn'
            }
          >
            {integrityVerified ? (
              <CheckCircleIcon className="status-icon" />
            ) : isCheckingDigest ? (
              <ActivityIcon className="status-icon" />
            ) : (
              <BanIcon className="status-icon" />
            )}
            <span>{bannerMessage}</span>
          </div>

          {/* Interactive Custom Bypass Host Tester & Local Address Format Check */}
          <form className="tester-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="custom-guard-input" className="tester-label">
              Test browser leak guard host or 0x format
            </label>
            <div className="tester-controls">
              <input
                id="custom-guard-input"
                type="text"
                className="tester-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="bsc-dataseed.bnbchain.org or 0x..."
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="btn-secondary" disabled={testing}>
                {testing ? 'Testing' : 'Test Guard'}
              </button>
            </div>
            <div className="preset-row">
              <button
                type="button"
                className="preset-link"
                onClick={() => {
                  setInputValue('https://bsc-dataseed.bnbchain.org')
                  void runCustomCheck('https://bsc-dataseed.bnbchain.org')
                }}
              >
                BSC Dataseed
              </button>
              <button
                type="button"
                className="preset-link"
                onClick={() => {
                  setInputValue('https://opbnb-mainnet-rpc.bnbchain.org')
                  void runCustomCheck('https://opbnb-mainnet-rpc.bnbchain.org')
                }}
              >
                opBNB RPC
              </button>
              {(feedback !== null || sessionBlockCount > 0 || inputValue.length > 0) && (
                <button
                  type="button"
                  className="preset-link preset-reset"
                  onClick={handleReset}
                >
                  Reset
                </button>
              )}
            </div>
            {feedback && (
              <p className={`tester-feedback tester-feedback-${feedback.tone}`} role="status">
                {feedback.message}
              </p>
            )}
          </form>

          {/* Quiet Collapsed Scope & Caveats Disclosure */}
          <details className="scope-details">
            <summary className="scope-summary">
              <span>Clearnet Exceptions &amp; Scope</span>
              <ChevronRightIcon className="disclosure-chevron" />
            </summary>
            <div className="scope-body">
              <p>
                Pre-tunnel bootstrap exceptions (setup phase before Sphinx tunnel forms): Nym
                directory (<code>{metrics.setupDirectorySockets.join(', ') || 'none'}</code>) and
                entry gateway (<code>{metrics.setupGatewaySockets.join(', ') || 'none'}</code>).
              </p>
              <p>
                Post-run IP comparison (baseline phase after all shielded BNB flows complete):
                direct echo (<code>{metrics.postRunBaselineSockets.join(', ') || 'none'}</code>)
                {proof.ip
                  ? ` measured ${formatMs(proof.ip.directMs)} direct vs ${formatMs(proof.ip.viaNymMs)} single Nym run (n=1).`
                  : '.'}
              </p>
              <p>
                Saved Node audit targeted <code>n={proof.targetRuns}</code> per flow (
                {metrics.completedFlows}/{metrics.totalFlows} completed; for n=3, <code>p95</code>{' '}
                equals the maximum). Direct BSC/opBNB RPC baselines were blocked fail-closed. Empty
                EIP-1967 slots and 2-block log windows do not establish complete contract safety.
                Proof Bundle SHA-256:{' '}
                <code>{sha256Hex ? shortHex(sha256Hex, 10, 8) : 'unavailable'}</code> ({shaLabel}
                ).
              </p>
            </div>
          </details>
        </div>

        <div className="inspector-secondary-col">
          {walletSample?.result && activeFlow === 'wallet_metadata_shield' ? (
            <LocalReview
              wallet={walletSample.result}
              timestamp={proof.timestamp}
              browserSessionGuardBlocks={sessionBlockCount}
            />
          ) : (
            <section
              className="hardening-summary-panel"
              aria-label="Offline hardening receipt summary"
            >
              <div className="hardening-summary-head">
                <h3 className="local-review-title">Offline Hardening Receipt (Separate Provenance)</h3>
                <span className="local-zero-badge tabular">
                  {offlineProofVerified && HARDENED_PROOF_EVAL.allSent4096ZeroSpread
                    ? '4,096 B, 0 B spread'
                    : offlineProofHasFailure
                      ? 'Unverified offline proof'
                      : 'Checking offline proof'}
                </span>
              </div>
              <p className="local-review-proof-note">
                {offlineProofVerified
                  ? 'Verified offline across isolated Node worker threads (never merged with the 2026-12-16 live Nym capture).'
                  : offlineProofHasFailure
                    ? 'Unverified offline proof: SHA-256 verification failed or is unavailable (never merged with the 2026-12-16 live Nym capture).'
                    : 'Checking offline proof SHA-256 across isolated Node worker threads (never merged with the 2026-12-16 live Nym capture).'}
              </p>
              <dl className="local-review-summary">
                <div className="local-review-row">
                  <dt>Schema &amp; source</dt>
                  <dd className="tabular">
                    VeilRPC/Hardened/1 ({HARDENED_PROOF_EVAL.document?.source ?? 'offline-scripted'})
                  </dd>
                </div>
                <div className="local-review-row">
                  <dt>Padded POSTs / reads</dt>
                  <dd className="tabular">
                    {HARDENED_PROOF_EVAL.sentAttempts} isolated workers /{' '}
                    {HARDENED_PROOF_EVAL.totalUniqueBatchReads} unique reads
                  </dd>
                </div>
                <div className="local-review-row">
                  <dt>Request body floor</dt>
                  <dd className="tabular">
                    {offlineProofVerified && HARDENED_PROOF_EVAL.allSent4096ZeroSpread
                      ? '4,096 B (0 B spread)'
                      : offlineProofHasFailure
                        ? 'Unverified offline proof'
                        : 'Checking offline proof'}
                  </dd>
                </div>
                <div className="local-review-row">
                  <dt>Forbidden worker sockets</dt>
                  <dd className="tabular">{HARDENED_PROOF_EVAL.forbiddenSocketCount}</dd>
                </div>
              </dl>
              {onOpenReport && (
                <button type="button" className="btn-secondary" onClick={onOpenReport}>
                  Verify Hardened JSON
                </button>
              )}
            </section>
          )}
        </div>
      </div>
    </aside>
  )
}
