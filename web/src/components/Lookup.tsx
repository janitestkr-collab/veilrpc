import { useEffect, useRef, useState } from 'react'
import { parseLookup, type LookupReceipt } from '../engine/lookup'
import { LOCAL_REVIEW_SYMBOLS, LOCAL_REVIEW_THRESHOLDS, reviewSnapshotAsset } from '../engine/review'
import type { RoutingProof, WalletShieldResult } from '../engine/ssotFormatters'

function units(raw: string) {
  const digits = raw.padStart(19, '0')
  const fraction = digits.slice(-18).replace(/0+$/, '')
  return digits.slice(0, -18) + (fraction ? '.' + fraction : '')
}

function Allowances({ wallet, active }: { wallet: WalletShieldResult; active: boolean }) {
  const [symbol, setSymbol] = useState<string>('WBNB')
  const [threshold, setThreshold] = useState(5000)
  const [requests, setRequests] = useState<number | null>(null)
  const result = reviewSnapshotAsset(wallet, symbol, threshold)
  useEffect(() => {
    if (!active || !window.PerformanceObserver?.supportedEntryTypes.includes('resource')) return
    const observer = new PerformanceObserver(list => {
      const entries = list.getEntries() as PerformanceResourceTiming[]
      const extra = entries.filter(e => ['fetch', 'xmlhttprequest'].includes(e.initiatorType)).length
      if (extra) setRequests(n => (n ?? 0) + extra)
    })
    observer.observe({ type: 'resource' })
    setRequests(n => n ?? 0)
    return () => observer.disconnect()
  }, [active])
  return <section className="bench-pane allowances">
    <div className="bench-line"><h2>Token allowances</h2><span>Block {wallet.blockNumber}</span></div>
    <div className="lookup-selects">
      <label>Asset<select value={symbol} onChange={e => setSymbol(e.target.value)}>
        {LOCAL_REVIEW_SYMBOLS.map(name => <option key={name}>{name}</option>)}
      </select></label>
      <label>Flag above<select value={threshold} onChange={e => setThreshold(+e.target.value)}>
        {LOCAL_REVIEW_THRESHOLDS.map(n => <option key={n} value={n}>{n / 100}% of balance</option>)}
      </select></label>
    </div>
    <div role="status">
      <strong className={result.flagged ? 'bench-warn' : 'bench-kicker'}>{result.statusLabel}</strong>
      <p>{result.reason}</p>
      <dl className="amounts">
        <dt>Approved</dt><dd>{units(result.allowance)} {symbol}</dd>
        <dt>Balance</dt><dd>{units(result.balance)} {symbol}</dd>
      </dl>
    </div>
    <p>Owner <code>{wallet.owner}</code></p>
    <p>Only spender · PancakeSwap V2 <code>{wallet.spender}</code></p>
    <p>Token <code>{result.address}</code></p>
    <p>Extra requests observed here · {requests ?? 'Unavailable'}<br/>Browser fetch and XHR while this review is visible.</p>
  </section>
}

export function Lookup({ proof, active, showProof }: {
  proof: RoutingProof; active: boolean; showProof: () => void
}) {
  const [local, setLocal] = useState<LookupReceipt | null>(null)
  const [message, setMessage] = useState('')
  const file = useRef<HTMLInputElement>(null)
  const version = useRef(0)
  const sample = proof.flows.wallet_metadata_shield.samples[0]
  const wallet = local ? local.snapshot : sample.result
  const latency = local ? local.latencyMs : sample.elapsedMs
  const failure = local ? local.failure : sample.error
  const metrics = [
    ['Chain check', (local ? local.chain === 56 : !!wallet && !failure) ? '56 matched' : 'Unverified'],
    ['Send attempts', local ? local.attempts : sample.requests.length],
    ['Request bytes', local?.bytes?.toLocaleString('en-US')],
    [local ? 'Total time' : 'Read time', (latency / 1000).toFixed(2) + ' s'],
    ['Failed at', failure ?? 'No failure'],
  ]
  async function open(input: HTMLInputElement) {
    const chosen = input.files?.[0]
    if (!chosen) return
    input.value = ''
    const id = ++version.current
    setMessage('Reading locally…')
    setLocal(null)
    try {
      if (chosen.size > 65536) throw Error()
      const data = parseLookup(await chosen.text())
      if (id === version.current) { setLocal(data); setMessage('') }
    } catch {
      if (id === version.current) setMessage('Could not open this file. Choose a lookup JSON from npm run lookup (up to 64 KB). Showing the stored sample.')
    }
  }
  return <>
    <div className="bench-intro">
      <div><h1>Check token approvals</h1>
        <p>Read four BSC balances and approvals through Nym. Compare them offline.</p></div>
      <div className="lookup-actions">
        <button className="btn-primary" onClick={() => file.current?.click()}>Open My Lookup</button>
        <input hidden type="file" ref={file} accept=".json,application/json" onChange={e => open(e.currentTarget)} />
        <button className="btn-secondary" onClick={showProof}>View Stored Live Proof</button>
      </div>
    </div>
    {message && <p role="alert">{message}</p>}
    <section className="bench-pane lookup-route">
      <div className="bench-line">
        <h2>{local ? 'Local file · Unverified' : 'Stored Nym lookup · Sample 1'}</h2>
        {local && <button className="bench-link" onClick={() => setLocal(null)}>Close file</button>}
        <span>{(local?.timestamp ?? proof.timestamp).replace('T', ' ').slice(0,19)} UTC</span>
      </div>
      <dl className="lookup-metrics">
        {metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value ?? 'Unrecorded'}</dd></div>)}
      </dl>
      <p>Route policy · Nym only for RPC, no direct retry</p>
      <p>{local ? 'This run' : 'Entire stored audit, including test blocks'} · {local ? local.blocked ?? 'Unknown' : proof.receipts.length} blocked fetch attempts · {local ? local.sockets : proof.sockets.length} new TCP sockets observed</p>
      <details><summary>What was measured</summary>
        <p>{local ? 'The file reports padded request bytes and elapsed time including setup. Values are self-reported.' :
          'The original capture recorded batches and read time. It predates request byte tracking.'} One send can contain several reads. Node counts the first connection attempt per new socket on this thread, excluding reused sockets and other threads. These counts cannot prove a route.</p>
      </details>
    </section>
    <div className="bench-split lookup-body">
      {wallet ? <Allowances key={local ? local.timestamp : 'saved'} wallet={wallet} active={active} /> :
        <section className="bench-pane"><h2>Lookup stopped</h2><p role="alert">No approval data. Check the failure stage above before retrying.</p></section>}
      <section className="bench-pane">
        <h2>{local ? 'About this lookup' : 'Look up your own address'}</h2>
        {local && local.extraReads !== null && <p className="bench-kicker">CLI review · {local.extraReads} extra RPC reads across 12 asset and threshold combinations.</p>}
        <p>In the <code>core/</code> folder, run <code>npm ci</code> once, then run</p>
        <code className="lookup-command">npm run lookup</code>
        <p>Enter a public address only. Check the scope and type <code>LOOKUP</code> to confirm.</p>
        <p>The RPC sees your address, four tokens and one spender together. The initial lookup uses 12 reads including chain checks.</p>
        <p>Open the JSON saved in <code>~/.veilrpc</code>. It stays in this tab and never enters the public routing report.</p>
      </section>
    </div>
  </>
}
