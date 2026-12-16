import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const WEB_DIR = resolve(process.cwd())
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PROFILE_DIR = resolve(WEB_DIR, '.e2e-chrome-profile')
const PREVIEW_PORT = 4174
const CDP_PORT = 9226
const BASE_URL = `http://127.0.0.1:${PREVIEW_PORT}/`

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
  rmSync(PROFILE_DIR, { recursive: true, force: true })
  mkdirSync(PROFILE_DIR, { recursive: true })

  // Start Vite preview server on built dist/
  const server = spawn('npx.cmd', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT), '--strictPort'], {
    cwd: WEB_DIR,
    stdio: 'pipe',
    shell: true,
  })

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

    // ==================== PASS 1: MACRO (1440x900 + 390x844) ====================
    await setViewport(1440, 900, false)
    await cdp.send('Page.navigate', { url: BASE_URL })
    await sleep(900)

    const initialCheck = await cdp.eval(`(() => {
      const h1 = document.querySelector('h1')?.textContent?.trim();
      const body = document.body.innerText;
      return {
        h1,
        hasBnbBalance: body.includes('3.0992 BNB'),
        hasClearnetHash: body.includes('3bfaf2d0...4d218'),
        hasNymHash: body.includes('b33fa48f...4796d'),
        hasBlock: body.includes('139,639,432'),
      };
    })()`)
    assert.equal(initialCheck.hasBnbBalance, true, 'Missing real 3.0992 BNB balance')
    assert.equal(initialCheck.hasClearnetHash, true, 'Missing Clearnet IP hash')
    assert.equal(initialCheck.hasNymHash, true, 'Missing Nym IP hash')
    assert.equal(initialCheck.hasBlock, true, 'Missing real BSC block number')

    const layout1440 = await checkLayout('1440x900')
    assert.equal(layout1440.overflowX, false, `Overflow at 1440: ${JSON.stringify(layout1440)}`)
    assert.equal(layout1440.clippedCount, 0, `Clipped controls at 1440: ${JSON.stringify(layout1440)}`)

    const shot1440 = resolve(WEB_DIR, 'preview-veilrpc-1440.png')
    await cdp.screenshot(shot1440)
    summary.screenshots.push(shot1440)

    // Click Simulate Clearnet Leak
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Simulate Clearnet Leak'));
      btn.click();
    })()`)
    await sleep(450)
    const leakState = await cdp.eval(`(() => {
      const txt = document.body.innerText;
      return {
        blockedText: txt.includes('Bypass Blocked') && txt.includes('4 session blocks'),
        svgText: document.querySelector('.svg-blocked-text')?.textContent?.trim() || '',
      };
    })()`)
    assert.equal(leakState.blockedText, true, `Leak simulation state failed: ${JSON.stringify(leakState)}`)

    const shotLeak = resolve(WEB_DIR, 'preview-veilrpc-leak.png')
    await cdp.screenshot(shotLeak)
    summary.screenshots.push(shotLeak)

    // Run Live Browser Mixnet Probe
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Run Live Browser Mixnet Probe'));
      btn.click();
    })()`)
    await sleep(450)
    const probeText = await cdp.eval(`document.querySelector('.probe-status')?.textContent?.trim() || ''`)
    assert.ok(probeText.includes('8/8 egress calls blocked') && probeText.includes('SSOT SHA-256 verified'), `Probe failed: ${probeText}`)

    // Open Routing Report Dialog & test exports
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Routing Report');
      btn.click();
    })()`)
    await sleep(350)
    const dialogCheck = await cdp.eval(`(() => {
      const d = document.querySelector('dialog');
      const txt = d?.innerText || '';
      return {
        open: Boolean(d?.open),
        hasShielded: txt.includes('3/3 Flows Shielded'),
        hasIpEcho: txt.includes('455 ms clearnet') && txt.includes('7,551 ms Nym'),
        hasBypassProof: txt.includes('fetch, XHR, sendBeacon, EventSource'),
        hasNodeReceipt: txt.includes('bsc-rpc.publicnode.com'),
      };
    })()`)
    assert.equal(dialogCheck.open, true)
    assert.equal(dialogCheck.hasShielded, true)
    assert.equal(dialogCheck.hasIpEcho, true)
    assert.equal(dialogCheck.hasBypassProof, true)
    assert.equal(dialogCheck.hasNodeReceipt, true)

    const shotReport = resolve(WEB_DIR, 'preview-veilrpc-report.png')
    await cdp.screenshot(shotReport)
    summary.screenshots.push(shotReport)

    // Click Export ROUTING_REPORT.md and Export JSON Proof
    await cdp.eval(`(() => {
      const mdBtn = [...document.querySelectorAll('dialog button')].find(b => b.textContent.includes('Export ROUTING_REPORT.md'));
      mdBtn.click();
    })()`)
    await sleep(150)
    const mdExportNote = await cdp.eval(`document.querySelector('.download-note')?.textContent?.trim() || ''`)
    assert.equal(mdExportNote, 'Downloaded ROUTING_REPORT.md')

    await cdp.eval(`(() => {
      const jsonBtn = [...document.querySelectorAll('dialog button')].find(b => b.textContent.includes('Export JSON Proof'));
      jsonBtn.click();
    })()`)
    await sleep(150)
    const jsonExportNote = await cdp.eval(`document.querySelector('.download-note')?.textContent?.trim() || ''`)
    assert.equal(jsonExportNote, 'Downloaded routing_proof.json')

    // Close dialog via Close button
    await cdp.eval(`document.querySelector('.dialog-close-btn').click()`)
    await sleep(200)
    const dialogClosed = await cdp.eval(`Boolean(document.querySelector('dialog')?.open)`)
    assert.equal(dialogClosed, false)

    summary.pass1 = { initialCheck, layout1440, leakState, probeText, dialogCheck, exportsVerified: true }

    // ==================== PASS 2: MESO (Flow transitions, Run 1/2/3, Custom Host, Address, Details, Reset) ====================
    const flowResults = {}
    for (const label of ['DeFi Quote', 'Contract Agent', 'Wallet Shield']) {
      await cdp.eval(`(() => {
        const btn = [...document.querySelectorAll('.flow-tab')].find(b => b.textContent.trim() === ${JSON.stringify(label)});
        btn.click();
      })()`)
      await sleep(150)
      flowResults[label] = await cdp.eval(`document.querySelector('.inspector-surface').innerText`)
    }
    assert.ok(flowResults['DeFi Quote'].includes('4.2791 USDT'), 'DeFi Quote missing real USDT amount')
    assert.ok(flowResults['Contract Agent'].includes('3,124 B') && flowResults['Contract Agent'].includes('2,041 B'), 'Contract Agent missing real codeBytes')
    assert.ok(flowResults['Wallet Shield'].includes('3.0992 BNB'), 'Wallet Shield restoration failed')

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

    // Test custom bypass host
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
    assert.ok(customHostFb.includes('Fail-closed blocked 4/4 browser APIs to rpc.ankr.com'), `Custom host test failed: ${customHostFb}`)

    const validAddrFb = await setInputAndSubmit('0x10ed43c718714eb63d5aa57b78b54704e256024e')
    assert.ok(validAddrFb.includes('Valid EVM address'), `Valid EVM test failed: ${validAddrFb}`)

    // Toggle Inspector <details>
    await cdp.eval(`document.querySelector('.inspector-surface summary').click()`)
    await sleep(120)
    const detailsOpen = await cdp.eval(`document.querySelector('.inspector-surface details').open`)
    assert.equal(detailsOpen, true)
    await cdp.eval(`document.querySelector('.inspector-surface summary').click()`)
    await sleep(100)

    // Click Reset
    await cdp.eval(`document.querySelector('.preset-reset').click()`)
    await sleep(150)
    const afterReset = await cdp.eval(`document.getElementById('custom-guard-input').value`)
    assert.equal(afterReset, '')

    summary.pass2 = { flowsVerified: true, runSwitchingVerified: true, customHostFb, validAddrFb, resetVerified: true }

    // ==================== PASS 3: MICRO / ADVERSARIAL + 390x844 + 360x800 ====================
    const adversarialCases = ['', '   ', '%E0%A4%A', '<img src=x onerror=alert(1)>', 'javascript:alert(1)']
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
    try { rmSync(PROFILE_DIR, { recursive: true, force: true }) } catch {}
  }
  process.exit(0)
}

main().catch((err) => {
  console.error('E2E FAILED:', err)
  process.exit(1)
})
