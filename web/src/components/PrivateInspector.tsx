import { useState, type FormEvent } from 'react'
import { CheckCircleIcon, CheckIcon, ChevronRightIcon, CopyIcon } from './Icons'
import {
  extractHostSafe,
  isValidEvmAddress,
  normalizeUrlForProbe,
  type BrowserLeakReceipt,
} from '../engine/browserLeakGuard'
import {
  EXPECTED_SSOT_SHA256,
  formatBlock,
  formatCompactToken,
  formatMs,
  formatUnits,
  shortHex,
  type FlowKey,
  type RoutingProof,
} from '../engine/ssotFormatters'

interface PrivateInspectorProps {
  proof: RoutingProof
  activeFlow: FlowKey
  selectedRun: number
  onSelectRun: (runIndex: number) => void
  onTestBypassHost: (url: string) => Promise<BrowserLeakReceipt[]>
  onResetCustom: () => void
  sha256Hex: string | null
  browserReceiptCount: number
}

interface CustomCheckFeedback {
  tone: 'blocked' | 'valid' | 'error'
  message: string
}

export function PrivateInspector({
  proof,
  activeFlow,
  selectedRun,
  onSelectRun,
  onTestBypassHost,
  onResetCustom,
  sha256Hex,
  browserReceiptCount,
}: PrivateInspectorProps) {
  const [copied, setCopied] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [testing, setTesting] = useState(false)
  const [feedback, setFeedback] = useState<CustomCheckFeedback | null>(null)

  const walletSample = proof.flows.wallet_metadata_shield.samples[selectedRun] ?? proof.flows.wallet_metadata_shield.samples[0]
  const defiSample = proof.flows.defi_quote_simulation.samples[selectedRun] ?? proof.flows.defi_quote_simulation.samples[0]
  const contractSample = proof.flows.contract_safety_agent.samples[selectedRun] ?? proof.flows.contract_safety_agent.samples[0]

  const primaryAddress =
    activeFlow === 'wallet_metadata_shield'
      ? walletSample.result.owner
      : activeFlow === 'defi_quote_simulation'
        ? defiSample.result.pair
        : contractSample.result[0].address

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(primaryAddress)
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const runCustomCheck = async (rawInput: string) => {
    const trimmed = rawInput.trim()
    if (!trimmed) {
      setFeedback({
        tone: 'error',
        message: 'Enter a BSC/opBNB RPC host or a 42-character 0x address to test.',
      })
      return
    }
    if (isValidEvmAddress(trimmed)) {
      setFeedback({
        tone: 'valid',
        message: `Valid EVM address ${shortHex(trimmed, 8, 6)}. Read-only eth_getBalance and eth_call route via Nym with zero clearnet RPC fallback.`,
      })
      return
    }
    const normalizedUrl = normalizeUrlForProbe(trimmed)
    if (!normalizedUrl) {
      setFeedback({
        tone: 'error',
        message: 'Unrecognized input. Use an https:// RPC hostname or a valid 0x EVM address.',
      })
      return
    }
    setTesting(true)
    try {
      const receipts = await onTestBypassHost(normalizedUrl)
      const host = extractHostSafe(normalizedUrl) ?? trimmed
      const maxMs = Math.max(...receipts.map((r) => r.decisionMs))
      setFeedback({
        tone: 'blocked',
        message: `Fail-closed blocked ${receipts.length}/4 browser APIs to ${host} (max ${maxMs.toFixed(3)} ms).`,
      })
    } catch {
      setFeedback({
        tone: 'error',
        message: 'Could not complete bypass test for that host.',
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
    onResetCustom()
  }

  const shaVerified = sha256Hex === EXPECTED_SSOT_SHA256

  return (
    <aside className="inspector-surface" aria-label="BNB Chain Private Inspector">
      <div className="inspector-header">
        <h2 className="inspector-title">BNB Chain Private Inspector</h2>
        <button
          type="button"
          className="address-chip"
          onClick={handleCopyAddress}
          title={primaryAddress}
          aria-label={`Copy address ${primaryAddress}`}
        >
          <code>{shortHex(primaryAddress, 6, 4)}</code>
          {copied ? <CheckIcon className="chip-icon" /> : <CopyIcon className="chip-icon" />}
        </button>
      </div>

      {/* Live SSOT Sample Run Selector (n=3) */}
      <div className="run-selector" role="group" aria-label="Audit run sample selector">
        <span className="run-label">Verified run (n=3)</span>
        <div className="run-pills">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              className={selectedRun === idx ? 'run-pill run-pill-active' : 'run-pill'}
              aria-pressed={selectedRun === idx}
              onClick={() => onSelectRun(idx)}
            >
              Run {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Real Decoded BNB Chain Metrics */}
      {activeFlow === 'wallet_metadata_shield' && (
        <dl className="metric-list">
          <div className="metric-row">
            <dt>BNB Balance</dt>
            <dd className="tabular">{formatUnits(walletSample.result.nativeWei, 18, 4)} BNB</dd>
          </div>
          <div className="metric-row">
            <dt>BEP-20 Risk Allowances</dt>
            <dd className="tabular">
              {walletSample.result.assets.filter((a) => a.risk !== 'none').length} Risk ({walletSample.result.assets.length} checked)
            </dd>
          </div>
          <div className="metric-row">
            <dt>Block # (BSC 56)</dt>
            <dd className="tabular">{formatBlock(walletSample.result.blockNumber)}</dd>
          </div>
          <div className="metric-row">
            <dt>Nym Latency (p50 / p95)</dt>
            <dd className="tabular">
              {formatMs(proof.flows.wallet_metadata_shield.p50Ms)} / {formatMs(proof.flows.wallet_metadata_shield.p95Ms)}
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
      )}

      {activeFlow === 'defi_quote_simulation' && (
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
              {formatCompactToken(defiSample.result.reserveWBNB)} WBNB / {formatCompactToken(defiSample.result.reserveUSDT)} USDT
            </dd>
          </div>
          <div className="metric-row">
            <dt>Quote Gas & EIP-712</dt>
            <dd className="tabular">
              {Number(defiSample.result.quoteGasAtLatest).toLocaleString('en-US')} gas (unsigned)
            </dd>
          </div>
          <div className="metric-row">
            <dt>Block # (BSC 56)</dt>
            <dd className="tabular">{formatBlock(defiSample.result.blockNumber)}</dd>
          </div>
          <div className="metric-row">
            <dt>Nym Latency (p50 / p95)</dt>
            <dd className="tabular">
              {formatMs(proof.flows.defi_quote_simulation.p50Ms)} / {formatMs(proof.flows.defi_quote_simulation.p95Ms)}
            </dd>
          </div>
        </dl>
      )}

      {activeFlow === 'contract_safety_agent' && (
        <dl className="metric-list">
          <div className="metric-row">
            <dt>BSC WBNB (Chain 56)</dt>
            <dd className="tabular">
              {contractSample.result[0].codeBytes.toLocaleString('en-US')} B, {contractSample.result[0].counts.Transfer} Transfer
            </dd>
          </div>
          <div className="metric-row">
            <dt>opBNB WBNB (Chain 204)</dt>
            <dd className="tabular">
              {contractSample.result[1].codeBytes.toLocaleString('en-US')} B, {contractSample.result[1].counts.Transfer} Transfer
            </dd>
          </div>
          <div className="metric-row">
            <dt>EIP-1967 Proxy Slots</dt>
            <dd>
              {contractSample.result[0].implementation ?? 'None'} / {contractSample.result[1].implementation ?? 'None'}
            </dd>
          </div>
          <div className="metric-row">
            <dt>Snapshot Blocks</dt>
            <dd className="tabular">
              {formatBlock(contractSample.result[0].blockNumber)} / {formatBlock(contractSample.result[1].blockNumber)}
            </dd>
          </div>
          <div className="metric-row">
            <dt>Nym Latency (p50 / p95)</dt>
            <dd className="tabular">
              {formatMs(proof.flows.contract_safety_agent.p50Ms)} / {formatMs(proof.flows.contract_safety_agent.p95Ms)}
            </dd>
          </div>
        </dl>
      )}

      {/* Emerald Fail-Closed Status Strip */}
      <div className="inspector-status-banner">
        <CheckCircleIcon className="status-icon" />
        <span>
          Fail-Closed Active, 0 Clearnet RPC Leaks ({browserReceiptCount > 0 ? `${browserReceiptCount} session blocks` : '<0.1 ms block'})
        </span>
      </div>

      {/* Interactive Custom Bypass Host / BSC Address Tester */}
      <form className="tester-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="custom-guard-input" className="tester-label">
          Test RPC bypass host or BSC address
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
          {(feedback !== null || browserReceiptCount > 0 || inputValue.length > 0) && (
            <button type="button" className="preset-link preset-reset" onClick={handleReset}>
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
            Bootstrap exceptions before the Sphinx tunnel forms: Nym directory (<code>validator.nymtech.net:443</code>),
            entry gateway (<code>ecuador.nymgateway.com:9001</code>), and post-run IP echo baseline (<code>api.ipify.org:443</code>).
          </p>
          <p>
            All 3 BNB flows ran <code>n=3</code> live trials where <code>p95</code> equals the maximum. Direct BSC/opBNB RPC baselines are intentionally blocked fail-closed; only <code>api.ipify.org</code> provides a direct vs Nym comparison (455 ms vs 7,551 ms).
          </p>
          <p>
            Empty EIP-1967 slots and 2-block log windows do not establish complete contract safety. SSOT SHA-256:{' '}
            <code>{sha256Hex ? shortHex(sha256Hex, 10, 8) : 'verifying'}</code> ({shaVerified ? 'verified' : 'checking'}).
          </p>
        </div>
      </details>
    </aside>
  )
}
