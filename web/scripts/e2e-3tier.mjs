import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync, spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const WEB_DIR = resolve(process.cwd())
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PROFILE_DIR = resolve(WEB_DIR, '.e2e-chrome-profile')
const DOWNLOAD_DIR = resolve(WEB_DIR, '.e2e-downloads')
const PREVIEW_PORT = 4174
const CDP_PORT = 9226
const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}/`
const EXPECTED_SSOT_SHA256 = '0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5'
const EXPECTED_HARDENED_SHA256 = 'e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function waitForHttp(url, timeoutMs = 15000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // retry
    }
    await sleep(200)
  }
  throw new Error(`Timeout waiting for ${url}`)
}

async function waitForFile(filePath, timeoutMs = 8000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    if (existsSync(filePath)) {
      const data = readFileSync(filePath)
      if (data.length > 0) return data
    }
    await sleep(120)
  }
  throw new Error(`Timeout waiting for downloaded file: ${filePath}`)
}

class CdpClient {
  constructor(ws) {
    this.ws = ws
    this.nextId = 1
    this.pending = new Map()
    this.listeners = new Map()
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data))
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve: res, reject: rej } = this.pending.get(msg.id)
        this.pending.delete(msg.id)
        if (msg.error) rej(new Error(msg.error.message || JSON.stringify(msg.error)))
        else res(msg.result)
      } else if (msg.method) {
        const list = this.listeners.get(msg.method) || []
        for (const fn of list) fn(msg.params)
      }
    })
  }

  send(method, params = {}) {
    const id = this.nextId++
    return new Promise((res, rej) => {
      this.pending.set(id, { resolve: res, reject: rej })
      this.ws.send(JSON.stringify({ id, method, params }))
    })
  }

  on(method, fn) {
    const list = this.listeners.get(method) || []
    list.push(fn)
    this.listeners.set(method, list)
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    })
    if (res.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(res.exceptionDetails)}`)
    }
    return res.result?.value
  }

  async screenshot(outPath) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' })
    writeFileSync(outPath, Buffer.from(data, 'base64'))
  }
}

async function main() {
  rmSync(PROFILE_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 })
  rmSync(DOWNLOAD_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 })
  mkdirSync(PROFILE_DIR, { recursive: true })
  mkdirSync(DOWNLOAD_DIR, { recursive: true })

  // Start Vite preview server on built dist/
  const server = spawn(
    'npx.cmd',
    ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT), '--strictPort'],
    {
      cwd: WEB_DIR,
      stdio: 'pipe',
      shell: true,
    },
  )

  // Start headless Chrome
  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${PROFILE_DIR}`,
      '--window-size=1440,900',
      'about:blank',
    ],
    { stdio: 'pipe' },
  )

  const summary = {
    ALL_3_TIERS_PASS: false,
    pass1: {},
    pass2: {},
    pass3: {},
    consoleErrors: [],
    pageErrors: [],
    httpErrors: [],
    screenshots: [],
  }

  try {
    await waitForHttp(BASE_URL, 15000)
    await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/version`, 15000)

    const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json()
    const pageTarget = targets.find((t) => t.type === 'page')
    assert.ok(pageTarget?.webSocketDebuggerUrl, 'No Chrome page target found')

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl)
    await new Promise((res, rej) => {
      ws.addEventListener('open', res)
      ws.addEventListener('error', rej)
    })
    const cdp = new CdpClient(ws)

    await cdp.send('Page.enable')
    await cdp.send('Runtime.enable')
    await cdp.send('Network.enable')
    await cdp.send('DOM.enable')
    await cdp.send('Browser.setDownloadBehavior', {
      behavior: 'allow',
      downloadPath: DOWNLOAD_DIR,
      eventsEnabled: true,
    })

    cdp.on('Runtime.exceptionThrown', (p) => {
      summary.pageErrors.push(p.exceptionDetails?.text || JSON.stringify(p))
    })
    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') {
        summary.consoleErrors.push(p.args.map((a) => a.value ?? a.description).join(' '))
      }
    })
    cdp.on('Network.responseReceived', (p) => {
      if (p.response.status >= 400) {
        summary.httpErrors.push(`${p.response.status} ${p.response.url}`)
      }
    })

    const setViewport = async (width, height, mobile = false) => {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: mobile ? 2 : 1,
        mobile,
      })
      await sleep(250)
    }

    const checkLayout = async (label) => {
      return cdp.eval(`(() => {
        const vw = window.innerWidth;
        const sw = document.documentElement.scrollWidth;
        const buttons = [...document.querySelectorAll('button, input')].filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        });
        const clipped = buttons.filter(el => {
          const r = el.getBoundingClientRect();
          return r.right > vw + 1 || r.left < -1;
        }).map(el => el.textContent?.trim() || el.id || el.tagName);
        return { label: ${JSON.stringify(label)}, vw, sw, overflowX: sw > vw, clippedCount: clipped.length, clipped };
      })()`)
    }

    // ==================== PASS 1: MACRO (1440x900) ====================
    await setViewport(1440, 900, false)
    await cdp.send('Page.navigate', { url: BASE_URL })
    const waitStart = Date.now()
    while (Date.now() - waitStart < 6000) {
      const ready = await cdp.eval(`Boolean(document.body?.innerText?.includes('3.0992 BNB'))`)
      if (ready) break
      await sleep(150)
    }
    await sleep(300)

    const initialCheck = await cdp.eval(`(() => {
      const h1 = document.querySelector('h1')?.textContent?.trim();
      const body = document.body.innerText;
      const svgText = document.querySelector('.topology-svg')?.textContent || '';
      const topoCaption = document.querySelector('.topology-caption')?.textContent || '';
      const jargonRe = /\\b(Blind G3|sloplint|Hallmark|SSOT|ATTACK-FIRST|ratchet|Stage 6)\\b/i;
      return {
        h1,
        hasBnbBalance: body.includes('3.0992 BNB'),
        hasClearnetHash: body.includes('3bfaf2d0...4d218'),
        hasNymHash: body.includes('b33fa48f...4796d'),
        hasBlock: body.includes('139,639,432'),
        hasLiveP50: topoCaption.includes('p50 8.41s') && topoCaption.includes('2026-12-16 live capture'),
        hasFiveHops: svgText.includes('Entry Gateway') && svgText.includes('Mix L1') && svgText.includes('Mix L3') && svgText.includes('Exit / IPR'),
        noFakeConnected: !svgText.includes('Connected'),
        walletNoOpbnb: svgText.includes('BSC 56 RPC') && !svgText.includes('opBNB'),
        zeroJargon: !jargonRe.test(body),
        hasConstellationMark: Boolean(document.querySelector('.brand-lockup .constellation-edge')),
      };
    })()`)
    assert.equal(initialCheck.h1, 'Zero-Leak BNB Chain RPC over Nym Mixnet')
    assert.equal(initialCheck.hasBnbBalance, true, 'Missing real 3.0992 BNB balance')
    assert.equal(initialCheck.hasClearnetHash, true, 'Missing Clearnet IP hash')
    assert.equal(initialCheck.hasNymHash, true, 'Missing Nym IP hash')
    assert.equal(initialCheck.hasBlock, true, 'Missing real BSC block number')
    assert.equal(initialCheck.hasLiveP50, true, 'Missing active-tab 8.41s live capture caption')
    assert.equal(initialCheck.hasFiveHops, true, 'Missing 5-hop Sphinx mixnet topology nodes')
    assert.equal(initialCheck.noFakeConnected, true, 'Topology still falsely claims Connected')
    assert.equal(initialCheck.walletNoOpbnb, true, 'Wallet Shield topology must not show opBNB')
    assert.equal(initialCheck.zeroJargon, true, 'Rendered UI contains internal QA/harness jargon')
    assert.equal(initialCheck.hasConstellationMark, true, 'Topbar missing 3-node routing constellation SVG')

    const layout1440 = await checkLayout('1440x900')
    assert.equal(layout1440.overflowX, false, `Overflow at 1440: ${JSON.stringify(layout1440)}`)
    assert.equal(layout1440.clippedCount, 0, `Clipped controls at 1440: ${JSON.stringify(layout1440)}`)

    const shot1440 = resolve(WEB_DIR, 'preview-veilrpc-1440.png')
    await cdp.screenshot(shot1440)
    summary.screenshots.push(shot1440)

    // P0-2 check: Open Routing Report BEFORE any browser check runs and verify Not Run state (never Verified!)
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Routing Report');
      btn.click();
    })()`)
    await sleep(300)
    const unrunDialogCheck = await cdp.eval(`(() => {
      const d = document.querySelector('dialog');
      const banner = d?.querySelector('.proof-banner')?.textContent?.trim() || '';
      const chips = [...(d?.querySelectorAll('.api-status-chip') || [])].map(c => c.textContent?.trim());
      return { open: Boolean(d?.open), banner, chips };
    })()`)
    assert.equal(unrunDialogCheck.open, true)
    assert.ok(unrunDialogCheck.banner.includes('Not Run'), `Unrun banner must show Not Run: ${unrunDialogCheck.banner}`)
    assert.equal(unrunDialogCheck.chips.length, 4)
    assert.ok(
      unrunDialogCheck.chips.every((c) => c.includes('Not Run')),
      `All 4 API chips must be Not Run before probe: ${JSON.stringify(unrunDialogCheck.chips)}`,
    )
    await cdp.eval(`document.querySelector('.dialog-close-btn').click()`)
    await sleep(200)

    // Click Simulate Leak
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Simulate Leak'));
      btn.click();
    })()`)
    await sleep(450)
    const leakState = await cdp.eval(`(() => {
      const txt = document.body.innerText;
      return {
        blockedText: txt.includes('Direct Clearnet RPC — Blocked') && txt.includes('4 session blocks'),
        svgText: document.querySelector('.svg-blocked-text')?.textContent?.trim() || '',
      };
    })()`)
    assert.equal(leakState.blockedText, true, `Leak simulation state failed: ${JSON.stringify(leakState)}`)

    const shotLeak = resolve(WEB_DIR, 'preview-veilrpc-leak.png')
    await cdp.screenshot(shotLeak)
    summary.screenshots.push(shotLeak)

    // Click Run Guard Check (2 targets x 4 APIs = 8 checks)
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Run Guard Check'));
      btn.click();
    })()`)
    await sleep(500)
    const probeText = await cdp.eval(`document.querySelector('.probe-status')?.textContent?.trim() || ''`)
    assert.ok(
      probeText.includes('8/8 calls blocked across 2 RPC hosts') &&
        probeText.includes('Proof Bundle SHA-256 verified'),
      `Probe status failed: ${probeText}`,
    )

    // Open Routing Report Dialog & inspect post-check state + details + real downloads
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Routing Report');
      btn.click();
    })()`)
    await sleep(350)
    const dialogCheck = await cdp.eval(`(() => {
      const d = document.querySelector('dialog');
      const txt = d?.innerText || '';
      const chips = [...(d?.querySelectorAll('.api-status-chip') || [])].map(c => c.textContent?.trim());
      return {
        open: Boolean(d?.open),
        hasShielded: txt.includes('3/3 Flows Shielded, 0 Observed Node Leaks'),
        hasSingleRunIp: txt.includes('455 ms clearnet') && txt.includes('7,551 ms Nym (single run)'),
        hasMatrixVerified: txt.includes('Browser guard matrix verified: 8/8 calls blocked'),
        hasNodeReceipt: txt.includes('bsc-rpc.publicnode.com'),
        hasSessionBlocks12: txt.includes('Browser guard blocked 12 session calls'),
        chips,
      };
    })()`)
    assert.equal(dialogCheck.open, true)
    assert.equal(dialogCheck.hasShielded, true)
    assert.equal(dialogCheck.hasSingleRunIp, true)
    assert.equal(dialogCheck.hasMatrixVerified, true)
    assert.equal(dialogCheck.hasNodeReceipt, true)
    assert.equal(dialogCheck.hasSessionBlocks12, true)
    assert.ok(
      dialogCheck.chips.every((c) => c.includes('Verified')),
      `All 4 API chips should be Verified after 8/8 matrix: ${JSON.stringify(dialogCheck.chips)}`,
    )

    // B3 distinguishability toggle check inside live Chrome Routing Report Dialog
    const distCheck = await cdp.eval(`(async () => {
      const d = document.querySelector('dialog');
      const before = d.querySelector('.dist-metric strong')?.textContent?.trim();
      const btn = [...d.querySelectorAll('.dist-toggle button')].find(b => b.textContent.includes('Request Count Included'));
      btn.click();
      await new Promise(r => setTimeout(r, 80));
      const after = d.querySelector('.dist-metric strong')?.textContent?.trim();
      const backBtn = [...d.querySelectorAll('.dist-toggle button')].find(b => b.textContent.includes('Body Size Only'));
      backBtn.click();
      await new Promise(r => setTimeout(r, 60));
      return { before, after, hasOfflineReceipt: d.innerText.includes('4,096 B with 0 B spread') };
    })()`)
    assert.equal(distCheck.before, '1/3', `Expected initial 1/3 distinguishability: ${JSON.stringify(distCheck)}`)
    assert.equal(distCheck.after, '3/3', `Expected 3/3 with request count: ${JSON.stringify(distCheck)}`)
    assert.equal(distCheck.hasOfflineReceipt, true, 'Missing offline hardened 4,096 B summary in dialog')

    // Capture crisp report screenshot before expanding details
    const shotReport = resolve(WEB_DIR, 'preview-veilrpc-report.png')
    await cdp.screenshot(shotReport)
    summary.screenshots.push(shotReport)

    // Expand details inside dialog and verify P1-2 (Observed Sockets vs Declared Policy) & P2-2 (no duplicate ISO timestamp)
    await cdp.eval(`document.querySelector('dialog .scope-summary').click()`)
    await sleep(150)
    const detailsCheck = await cdp.eval(`(() => {
      const txt = document.querySelector('dialog .scope-body')?.innerText || '';
      const isoMatches = txt.match(/2026-12-16T07:13:28/g) || [];
      return {
        hasObservedSockets: txt.includes('Observed Node TCP Sockets (6 recorded'),
        hasDeclaredPolicy: txt.includes('Declared Route Policy (allowed candidates'),
        isoOccurrences: isoMatches.length,
        hasExactIso: txt.includes('2026-12-16T07:13:28.615Z'),
        noDuplicateIso: !txt.includes('2026-12-16T07:13:28...2026-12-16'),
      };
    })()`)
    assert.equal(detailsCheck.hasObservedSockets, true)
    assert.equal(detailsCheck.hasDeclaredPolicy, true)
    assert.equal(detailsCheck.hasExactIso, true)
    assert.equal(detailsCheck.noDuplicateIso, true)
    assert.equal(detailsCheck.isoOccurrences, 1)

    // P1-5: Real file download verification via CDP download path!
    await cdp.eval(`(() => {
      const mdBtn = [...document.querySelectorAll('dialog button')].find(b => b.textContent.includes('Export Combined MD'));
      mdBtn.click();
    })()`)
    const mdFilePath = resolve(DOWNLOAD_DIR, 'ROUTING_REPORT.md')
    const mdBytes = await waitForFile(mdFilePath)
    const mdContent = mdBytes.toString('utf8')
    assert.ok(mdContent.includes('Proof Bundle SHA-256:'), 'Exported MD missing Proof Bundle SHA-256 label')
    assert.ok(!/\b(Blind G3|sloplint|Hallmark|SSOT|ATTACK-FIRST|ratchet|Stage 6)\b/i.test(mdContent), 'Exported MD contains internal jargon')
    assert.ok(mdContent.includes(EXPECTED_SSOT_SHA256), 'Exported MD missing Proof Bundle SHA-256')
    assert.ok(mdContent.includes('(verified match in browser)'), 'Exported MD missing verified match label')
    assert.ok(mdContent.includes('| wallet_metadata_shield | 3 / 3 | 8408.76 | 13071.35 | 4662.60 |'), 'Exported MD missing Wallet latency row')
    assert.ok(mdContent.includes('| defi_quote_simulation | 3 / 3 | 3940.28 | 7737.69 | 3797.41 |'), 'Exported MD missing DeFi latency row')
    assert.ok(mdContent.includes('| contract_safety_agent | 3 / 3 | 3987.36 | 9570.44 | 5583.08 |'), 'Exported MD missing Contract latency row')
    assert.ok(mdContent.includes('Total browser session blocks: 12'), 'Exported MD missing exact 12 browser session blocks')
    assert.ok(mdContent.includes('Browser matrix check status: **verified** (8/8 blocked'), 'Exported MD missing verified 8/8 matrix summary')

    await cdp.eval(`(() => {
      const jsonBtn = [...document.querySelectorAll('dialog button')].find(b => b.textContent.includes('Export Node Proof JSON'));
      jsonBtn.click();
    })()`)
    const jsonFilePath = resolve(DOWNLOAD_DIR, 'routing_proof.json')
    const jsonBytes = await waitForFile(jsonFilePath)
    const jsonSha256 = createHash('sha256').update(jsonBytes).digest('hex')
    assert.equal(jsonBytes.length, 25411, `Exported JSON byte length mismatch: ${jsonBytes.length}`)
    assert.equal(jsonSha256, EXPECTED_SSOT_SHA256, `Exported JSON SHA-256 mismatch: ${jsonSha256}`)
    const parsedExportedJson = JSON.parse(jsonBytes.toString('utf8'))
    assert.equal(parsedExportedJson.verdict, 'PASS')
    assert.equal(parsedExportedJson.receipts.length, 2)
    assert.equal(parsedExportedJson.sockets.length, 6)

    // Export Hardened JSON verification (P1-2)
    await cdp.eval(`(() => {
      const hBtn = [...document.querySelectorAll('dialog button')].find(b => b.textContent.includes('Export Hardened JSON'));
      hBtn.click();
    })()`)
    const hardenedFilePath = resolve(DOWNLOAD_DIR, 'hardened.json')
    const hardenedBytes = await waitForFile(hardenedFilePath)
    const hardenedSha256 = createHash('sha256').update(hardenedBytes).digest('hex')
    assert.equal(hardenedBytes.length, 28942, `Exported hardened.json byte length mismatch: ${hardenedBytes.length}`)
    assert.equal(hardenedSha256, EXPECTED_HARDENED_SHA256, `Exported hardened.json SHA-256 mismatch: ${hardenedSha256}`)

    // Close dialog via Close button
    await cdp.eval(`document.querySelector('.dialog-close-btn').click()`)
    await sleep(200)
    const dialogClosed = await cdp.eval(`Boolean(document.querySelector('dialog')?.open)`)
    assert.equal(dialogClosed, false)

    summary.pass1 = {
      initialCheck,
      layout1440,
      unrunDialogVerified: true,
      leakState,
      probeText,
      dialogCheck,
      detailsCheck,
      exportsVerified: {
        mdBytes: mdBytes.length,
        jsonBytes: jsonBytes.length,
        jsonSha256,
      },
    }

    // ==================== PASS 2: MESO ====================
    const flowResults = {}
    const topologyByFlow = {}
    for (const label of ['DeFi Quote', 'Contract Agent', 'Wallet Shield']) {
      await cdp.eval(`(() => {
        const btn = [...document.querySelectorAll('.flow-tab')].find(b => b.textContent.trim() === ${JSON.stringify(label)});
        btn.click();
      })()`)
      await sleep(150)
      flowResults[label] = await cdp.eval(`document.querySelector('.inspector-surface').innerText`)
      topologyByFlow[label] = await cdp.eval(`document.querySelector('.topology-svg').textContent || ''`)
    }
    assert.ok(flowResults['DeFi Quote'].includes('4.2791 USDT'), 'DeFi Quote missing real USDT amount')
    assert.ok(flowResults['DeFi Quote'].includes('Latest-State Gas Est.') && flowResults['DeFi Quote'].includes('32,273 gas (latest, unsigned)'), 'DeFi Quote missing latest-state gas label (P2-3)')
    assert.ok(!topologyByFlow['DeFi Quote'].includes('opBNB'), 'DeFi Quote topology must not include opBNB (P1-2)')

    assert.ok(flowResults['Contract Agent'].includes('3,124 B') && flowResults['Contract Agent'].includes('2,041 B'), 'Contract Agent missing real codeBytes')
    assert.ok(flowResults['Contract Agent'].includes('Implementation Slot (BSC / opBNB)'), 'Contract Agent missing Implementation Slot label (P2-3)')
    assert.equal((topologyByFlow['Contract Agent'].match(/opBNB/g) || []).length, 1, 'Contract Agent topology must show opBNB once (P1-2)')

    assert.ok(flowResults['Wallet Shield'].includes('3.0992 BNB'), 'Wallet Shield restoration failed')

    // B1 Offline Asset Review interactive check (Saved vs Synthetic, 4 assets x thresholds, 0 extra requests)
    const b1Check = await cdp.eval(`(async () => {
      const panel = document.querySelector('.local-review-panel');
      const synthBtn = [...panel.querySelectorAll('button')].find(b => b.textContent.includes('Synthetic Approval Case'));
      synthBtn.click();
      await new Promise(r => setTimeout(r, 60));
      const cakeBtn = [...panel.querySelectorAll('.local-chip')].find(b => b.textContent.trim() === 'CAKE');
      cakeBtn.click();
      await new Promise(r => setTimeout(r, 60));
      const cakeText = panel.innerText;
      const usdcBtn = [...panel.querySelectorAll('.local-chip')].find(b => b.textContent.trim() === 'USDC');
      usdcBtn.click();
      await new Promise(r => setTimeout(r, 60));
      const zeroBtn = [...panel.querySelectorAll('.local-threshold-row button')].find(b => b.textContent.trim() === '0%');
      zeroBtn.click();
      await new Promise(r => setTimeout(r, 60));
      const usdcZeroText = panel.innerText;
      const savedBtn = [...panel.querySelectorAll('button')].find(b => b.textContent.includes('Saved Snapshot'));
      savedBtn.click();
      await new Promise(r => setTimeout(r, 60));
      return {
        hasSavedNodeProof: cakeText.includes('Saved Node proof: 0 post-fetch RPCs across 12 combinations'),
        hasBrowserSessionCounter:
          cakeText.includes('Current browser session:') && cakeText.includes('0 browser-guard RPC blocks'),
        hasUnlimitedCake: cakeText.includes('Unlimited approval') && cakeText.includes('uint256.max'),
        hasAboveAtZero: usdcZeroText.includes('Above threshold'),
        hasTradeoff: cakeText.includes('exposes the 4-token bundle up front'),
      };
    })()`)
    assert.equal(b1Check.hasSavedNodeProof, true, `B1 saved Node proof copy failed: ${JSON.stringify(b1Check)}`)
    assert.equal(b1Check.hasBrowserSessionCounter, true, `B1 browser session counter failed: ${JSON.stringify(b1Check)}`)
    assert.equal(b1Check.hasUnlimitedCake, true, `B1 synthetic unlimited CAKE failed: ${JSON.stringify(b1Check)}`)
    assert.equal(b1Check.hasAboveAtZero, true, `B1 USDC at 0% threshold failed: ${JSON.stringify(b1Check)}`)
    assert.equal(b1Check.hasTradeoff, true, `B1 tradeoff disclosure missing: ${JSON.stringify(b1Check)}`)

    // Switch Run 1 -> Run 2 -> Run 3
    await cdp.eval(`document.querySelectorAll('.run-pill')[0].click()`)
    await sleep(120)
    const run1Text = await cdp.eval(`document.querySelector('.inspector-surface').innerText`)
    assert.ok(run1Text.includes('139,639,399'), 'Run 1 block mismatch')
    await cdp.eval(`document.querySelectorAll('.run-pill')[1].click()`)
    await sleep(120)
    const run2Text = await cdp.eval(`document.querySelector('.inspector-surface').innerText`)
    assert.ok(run2Text.includes('139,639,412'), 'Run 2 block mismatch')
    await cdp.eval(`document.querySelectorAll('.run-pill')[2].click()`)
    await sleep(120)

    const setInputAndSubmit = async (val) => {
      await cdp.eval(`(() => {
        const input = document.getElementById('custom-guard-input');
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, ${JSON.stringify(val)});
        input.dispatchEvent(new Event('input', { bubbles: true }));
      })()`)
      await sleep(60)
      await cdp.eval(`document.querySelector('.tester-form button[type="submit"]').click()`)
      await sleep(220)
      return cdp.eval(`document.querySelector('.tester-feedback')?.textContent?.trim() || ''`)
    }

    const customHostFb = await setInputAndSubmit('https://rpc.ankr.com/bsc')
    assert.ok(customHostFb.includes('Browser guard blocked 4/4 APIs to rpc.ankr.com'), `Custom host test failed: ${customHostFb}`)

    const validAddrFb = await setInputAndSubmit('0x10ed43c718714eb63d5aa57b78b54704e256024e')
    assert.ok(
      validAddrFb.includes('Address format check only') && validAddrFb.includes('No live RPC request was sent'),
      `Valid EVM format check failed: ${validAddrFb}`,
    )

    // P2-1: Clipboard unavailable fallback check
    const manualCopyCheck = await cdp.eval(`(async () => {
      const orig = navigator.clipboard;
      Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
      document.querySelector('.address-chip').click();
      await new Promise(r => setTimeout(r, 80));
      const manualInput = document.getElementById('manual-address-copy');
      const val = manualInput ? manualInput.value : '';
      const hasCheckPath = Boolean(document.querySelector('.address-chip path[d*="m5 12.5"]'));
      Object.defineProperty(navigator, 'clipboard', { value: orig, configurable: true });
      return { hasManualInput: Boolean(manualInput), val, hasCheckPath };
    })()`)
    assert.equal(manualCopyCheck.hasManualInput, true, 'Manual copy fallback input did not render when clipboard unavailable')
    assert.equal(manualCopyCheck.val, '0x8894e0a0c962cb723c1976a4421c95949be2d4e3')
    assert.equal(manualCopyCheck.hasCheckPath, false, 'Checkmark must NOT render when clipboard write fails/unavailable')

    // Toggle Inspector <details> and verify P1-2 separation
    await cdp.eval(`document.querySelector('.inspector-surface summary').click()`)
    await sleep(120)
    const inspectorScopeText = await cdp.eval(`document.querySelector('.inspector-surface .scope-body')?.innerText || ''`)
    assert.ok(inspectorScopeText.includes('Pre-tunnel bootstrap exceptions'), 'Missing pre-tunnel bootstrap section')
    assert.ok(inspectorScopeText.includes('Post-run IP comparison'), 'Missing post-run IP comparison section')
    await cdp.eval(`document.querySelector('.inspector-surface summary').click()`)
    await sleep(100)

    // Click Reset
    await cdp.eval(`document.querySelector('.preset-reset').click()`)
    await sleep(150)
    const afterReset = await cdp.eval(`document.getElementById('custom-guard-input').value`)
    assert.equal(afterReset, '')

    summary.pass2 = {
      flowsVerified: true,
      runSwitchingVerified: true,
      customHostFb,
      validAddrFb,
      manualCopyCheck,
      resetVerified: true,
    }

    // ==================== PASS 3: MICRO / ADVERSARIAL + 390x844 + 360x800 ====================
    const adversarialCases = [
      '',
      '   ',
      '%E0%A4%A',
      '<img src=x onerror=alert(1)>',
      'javascript:alert(1)',
      '/relative/path',
    ]
    const adversarialFeedback = []
    for (const payload of adversarialCases) {
      const fb = await setInputAndSubmit(payload)
      assert.ok(fb.length > 0, `Expected validation feedback for payload: ${payload}`)
      adversarialFeedback.push({ payload, fb })
    }

    // Keyboard Escape closes native modal dialog
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Routing Report');
      btn.click();
    })()`)
    await sleep(180)
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 })
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 })
    await sleep(180)
    const escClosed = await cdp.eval(`!document.querySelector('dialog')?.open`)
    assert.equal(escClosed, true, 'Escape key did not close native <dialog>')

    // Mobile 390x844
    await setViewport(390, 844, true)
    await cdp.send('Page.reload', { ignoreCache: true })
    await sleep(800)
    const layout390 = await checkLayout('390x844')
    assert.equal(layout390.overflowX, false, `Overflow at 390: ${JSON.stringify(layout390)}`)
    assert.equal(layout390.clippedCount, 0, `Clipped controls at 390: ${JSON.stringify(layout390)}`)

    const shot390 = resolve(WEB_DIR, 'preview-veilrpc-390.png')
    await cdp.screenshot(shot390)
    summary.screenshots.push(shot390)

    // Mobile 360x800
    await setViewport(360, 800, true)
    await sleep(300)
    const layout360 = await checkLayout('360x800')
    assert.equal(layout360.overflowX, false, `Overflow at 360: ${JSON.stringify(layout360)}`)
    assert.equal(layout360.clippedCount, 0, `Clipped controls at 360: ${JSON.stringify(layout360)}`)

    summary.pass3 = { adversarialCount: adversarialFeedback.length, escClosed, layout390, layout360 }

    assert.equal(summary.consoleErrors.length, 0, `Console errors: ${JSON.stringify(summary.consoleErrors)}`)
    assert.equal(summary.pageErrors.length, 0, `Page errors: ${JSON.stringify(summary.pageErrors)}`)
    assert.equal(summary.httpErrors.length, 0, `HTTP errors: ${JSON.stringify(summary.httpErrors)}`)

    summary.ALL_3_TIERS_PASS = true
    console.log(JSON.stringify(summary, null, 2))
    ws.close()
  } finally {
    const killTree = (pid) => {
      if (!pid) return
      try {
        execFileSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' })
      } catch {
        // already exited
      }
    }
    killTree(chrome.pid)
    killTree(server.pid)
    await sleep(300)
    try { rmSync(PROFILE_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 }) } catch {}
    try { rmSync(DOWNLOAD_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 }) } catch {}
  }
  process.exit(0)
}

main().catch((err) => {
  console.error('E2E FAILED:', err)
  process.exit(1)
})
