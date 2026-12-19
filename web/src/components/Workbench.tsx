import { useEffect, useMemo, useRef, useState } from 'react'
import { Glyph } from './Icons'
import { Copy } from './Copy'
import { controls, direct, examples, exportPolicy, inspect, risk, type Policy } from '../engine/leakLab'
import { clients, loopback, probe, setup, startCommand, type Chain, type Client } from '../engine/quickConnect'

function download(policy: Policy) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([exportPolicy(policy)], { type: 'application/json' }))
  a.download = 'veilrpc.policy.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

function Score({ baseline, score }: { baseline: number; score: number }) {
  return (
    <div className="risk-chart" role="status" aria-label="Risk score out of 100">
      <strong>{score}<small> / 100</small><span>Risk score</span></strong>
      <div>
        {[['Clearnet', baseline], ['Your policy', score]].map(([name, points]) => (
          <div key={name}><span>{name}</span><i><b style={{ transform: `scaleX(${Number(points) / 100})` }} /></i>{points}</div>
        ))}
      </div>
    </div>
  )
}

export function LeakLab() {
  const [text, setText] = useState(examples[0].text)
  const [policy, setPolicy] = useState<Policy>({ ...direct, sphinx: true, failClosed: true })
  const sample = useMemo(() => inspect(text), [text])
  const report = sample.error === undefined ? risk(sample, policy) : null
  const all = Object.values(policy).every(Boolean)

  return <>
    <div className="bench-intro">
      <div>
        <h1>RPC Leak Lab</h1>
        <p><span className="bench-kicker">Interactive Policy Simulation</span> · Compare defenses on a sample or your own request.</p>
      </div>
      {report && <Score baseline={report.baseline} score={report.score} />}
    </div>
    <div className="bench-split">
      <section className="bench-pane">
        <div className="bench-line">
          <h2><Glyph name="code" />JSON-RPC request</h2>
          <button className="bench-link" onClick={() => setText('')}>Clear</button>
        </div>
        <select aria-label="Request preset" value={examples.findIndex(e => e.text === text)}
          onChange={e => setText(examples[Number(e.target.value)].text)}>
          <option value="-1" disabled>Custom request</option>
          {examples.map((example, i) => <option key={i} value={i}>{example.name}</option>)}
        </select>
        <textarea aria-label="JSON-RPC request or batch" placeholder="Paste a JSON-RPC 2.0 request or batch"
          autoComplete="off" autoCorrect="off" spellCheck={false} autoCapitalize="none"
          value={text} onChange={e => setText(e.target.value)} />
        <p>Analyzed on this device. Use redacted data only. Never paste keys or signed transactions.</p>
        {sample.error !== undefined ? <p role="alert">{sample.error}</p> :
          <>
            <details className="bench-fields">
              <summary>{sample.calls} {sample.calls === 1 ? 'call' : 'calls'} · {sample.addresses} distinct {sample.addresses === 1 ? 'address' : 'addresses'} · Inspect fields</summary>
              {Array.from(sample.methods).slice(0, 12).map(([method, count]) => <code key={method}>{count} × {method}</code>)}
              {sample.methods.size > 12 && <p>First 12 methods shown.</p>}
              {sample.fields.map((field, i) => <code key={i}>{field}</code>)}
              {sample.addressFields > sample.fields.length && <p>First 12 of {sample.addressFields} address fields shown.</p>}
              <p>Counts explicit 20-byte hex strings in params. Encoded calldata and signed bytes may reveal more.</p>
            </details>
            {sample.broadcasts > 0 && <p className="bench-warn">Signing or transaction request detected. A signature can identify the sender. The read-only SDK rejects these calls.</p>}
          </>}
      </section>

      <section className="bench-pane">
        <div className="bench-line defense-head">
          <h2><Glyph name="sliders" />Exposure by field</h2>
          <button className="bench-link" disabled={!report} onClick={() => setPolicy(all ? direct :
            { sphinx: true, split: true, jitter: true, failClosed: true, scrub: true })}>
            {all ? 'Disable all' : 'Enable all'}
          </button>
          {report && <span className="mobile-score">Clearnet {report.baseline} / 100 &nbsp; Your policy {report.score} / 100</span>}
        </div>
        {report ? <>
          {report.factors.map(({ key, weight, reduction, name, detail }) => (
            <label key={key} className="risk-factor">
              <span><strong>{name}</strong><small>{detail}</small></span>
              <span className="risk-switch">{controls[key]}
                <input type="checkbox" role="switch" aria-label={controls[key]} checked={policy[key]}
                  onChange={() => setPolicy({ ...policy, [key]: !policy[key] })} />
              </span>
              <code>+{weight - (policy[key] ? reduction : 0)}</code>
            </label>
          ))}
          <div className="risk-factor residual">
            <span><strong>Request contents</strong><small>The provider can still read methods, IDs and parameters.</small></span>
            <code>+{report.payload}</code>
          </div>
          <div className="bench-line bench-actions">
            <details><summary>How scoring works</summary>
              <p>Sum the points per row. The score estimates exposure, not a probability. IP, timing, headers and retry behavior are assumptions. Split requests may add latency.</p>
            </details>
            <button className="btn-primary" onClick={() => download(policy)}><Glyph name="download" />Download policy</button>
          </div>
          <p>Exports simulation settings only. Your wallet and proxy stay unchanged.</p>
        </> : <p>Fix the request to see the score and export your policy.</p>}
      </section>
    </div>
  </>
}

function Snippet({ text }: { text: string }) {
  // Tokenize only the generated client example. Copy always uses the original string.
  return <pre><code>{text.split(/('[^'\n]*'|\b(?:const|import|from|await|throw|if|try|finally|cast)\b|#.*)/g)
    .map((part, i) => i % 2 === 0 ? part :
      <span key={i} className={part.startsWith("'") ? 'literal' : part.startsWith('#') ? 'comment' : 'keyword'}>{part}</span>)}</code></pre>
}

export function QuickConnect({ active }: { active: boolean }) {
  const [port, setPort] = useState('8545')
  const [chain, setChain] = useState<Chain>(56)
  const [client, setClient] = useState<Client>(clients[0])
  const [status, setStatus] = useState({ busy: false, message: '', error: false })
  const current = useRef<AbortController | null>(null)
  const url = loopback(port)
  const command = startCommand(port, chain)
  const snippet = setup(client, port, chain)

  useEffect(() => {
    setStatus({ busy: false, message: '', error: false })
    return () => {
      current.current?.abort()
      current.current = null
    }
  }, [port, chain, active])

  async function test() {
    if (!url || current.current) return
    const controller = new AbortController()
    current.current = controller
    const timeout = setTimeout(() => controller.abort(), 30000)
    setStatus({ busy: true, message: 'Waiting for local replies…', error: false })
    try {
      const result = await probe(port, chain, controller.signal)
      if (current.current === controller) setStatus({ busy: false, error: false,
        message: `Proxy replied · Chain ${result.chain} · Block ${result.block}` })
    } catch (error) {
      if (current.current === controller) setStatus({ busy: false, error: true,
        message: controller.signal.aborted ? 'No reply within 30 seconds. Check the local proxy.' :
          error instanceof TypeError ? 'Unreachable. Check the proxy, port, browser permissions and CORS.' :
          error instanceof Error ? error.message : 'Unable to verify the local proxy.' })
    } finally {
      clearTimeout(timeout)
      if (current.current === controller) current.current = null
    }
  }

  return <>
    <div className="bench-intro">
      <div>
        <h1>Quick Connect</h1>
        <p>Connect a dedicated client to your local proxy. Eight read methods are available. Signing and sending are disabled.</p>
      </div>
    </div>
    <div className="bench-split connect">
      <section className="bench-pane">
        <h2><Glyph name="server" />Local endpoint</h2>
        <div className="bench-config">
          <label>Network<select aria-label="Network" value={chain} onChange={e => setChain(Number(e.target.value) as Chain)}>
            <option value="56">BSC Mainnet (56)</option><option value="204">opBNB (204)</option>
            <option value="97">Testnet (97) · external only</option>
          </select></label>
          <label>Port<input inputMode="numeric" autoComplete="off" value={port}
            onChange={e => setPort(e.target.value)} aria-invalid={!url} /></label>
        </div>
        {chain === 97 ? <p className="bench-warn">External proxy only. VeilRPC does not serve testnet.</p> :
          <><p>In <code>core/</code>, run <code>npm ci</code> once. Start Nym and wait for chain verification.</p>
          {command && <div className="command-line"><code>{command}</code><Copy key={command} text={command} label="Copy command" /></div>}
          <details><summary>Supported reads · No direct retry</summary><p>eth_chainId, eth_blockNumber, eth_getBalance, eth_call, eth_estimateGas, eth_getCode, eth_getStorageAt and eth_getLogs. Send one request at a time. Browser access is limited to the two probe methods.</p></details></>}
        {url ? <div className="command-line"><code>{url}</code><Copy key={url} text={url} label="Copy URL" /></div> :
          <p role="alert">Enter a port from 1 to 65535 without leading zeros.</p>}
        <div className="bench-probe">
          <h2><Glyph name="pulse" />Live Local Proxy Probe</h2>
          <p>Send only <code>eth_chainId</code> and <code>eth_blockNumber</code> to this endpoint. The proxy may forward them upstream.</p>
          <div className="bench-line"><button className="btn-primary" disabled={status.busy || !url} onClick={test}>
            {status.busy ? 'Checking…' : 'Test Local Proxy'}
          </button>
          <p role="status" className={status.error ? 'bench-warn' : ''}>{status.message || 'Not tested yet.'}</p></div>
          <p>This checks connectivity and chain ID. It cannot verify Nym routing.</p>
        </div>
      </section>
      <section className="bench-pane">
        <div className="bench-line"><h2><Glyph name="code" />Integration</h2><Copy key={snippet} text={snippet} label="Copy setup" /></div>
        <select aria-label="Integration client" value={client} onChange={e => setClient(e.target.value as Client)}>
          {clients.map(name => <option key={name}>{name}</option>)}
        </select>
        <Snippet text={snippet || 'Choose a valid local port first.'} />
        <p>{client === 'Foundry cast' ? 'Run the commands one at a time. Verify the chain ID before reading a block.' :
          'Run as a Node.js ES module with the selected library installed. Node fetch uses the built-in client.'}</p>
        <p>Only this client uses the URL. Other apps and wallet services keep their own routes.</p>
      </section>
    </div>
  </>
}
