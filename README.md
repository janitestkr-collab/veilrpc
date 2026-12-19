# VeilRPC

**BNB Chain Privacy Workbench · Read-only Nym SDK and routing auditor for BNB Smart Chain (`56`) and opBNB (`204`).**

## Try the workbench locally

Run `cd web`, `npm ci` and `npm run dev`, then open the local URL printed by Vite. The hosted studio may still show the earlier release.

### Lookup · Check token approvals

From `core/`, run `npm ci` once, then `npm run lookup` in an interactive terminal. Enter a public address and review the scope before typing `LOOKUP`. The BSC RPC sees the address and the WBNB, USDT, USDC and CAKE bundle through Nym. The 12 reads cover chain checks, a block number, native balance, token balances and allowances for **only** the PancakeSwap V2 router. Other spenders are outside this check.

Use **Open My Lookup** to inspect the private JSON from `~/.veilrpc/`. The app reads it in memory. Local files are self-reported and excluded from public exports. Switch tokens and thresholds without querying again. The CLI counts extra reader calls during its 12 comparisons. The browser separately counts fetch and XHR resource entries while the review is visible. **View Stored Live Proof** opens the archived public audit.

### RPC Leak Lab · Interactive Policy Simulation

Start with **MetaMask Portfolio Batch**, **DEX Quote + Approval**, **Signed Tx Broadcast** or **Agent Multi-Contract Poll**. These are illustrative requests. Edit a preset or paste a redacted [JSON-RPC 2.0](https://www.jsonrpc.org/specification) request or nonempty batch. The editor analyzes text in memory and never sends it to the proxy. Keep secrets and real signed payloads out of the editor. Inspect fields to see method counts and explicit 20-byte address paths in positional or named parameters. Encoded arguments and signed bytes are opaque.

Compare the direct baseline with a simulated policy. The heuristic adds up to 100 points. IP correlation contributes 25, batch linkage 0/10/20 depending on batch size and address diversity, timing 10/15 for unique/repeated methods, possible fallback 15, headers 10 and visible content 5/10/15 for basic requests, addresses or signing and transaction methods. Each switch removes its modeled exposure except jitter, which retains 5 points. Content remains visible. Transport conditions are assumptions, and the score is neither a probability nor a measurement. Download `veilrpc.policy.json` to share the five settings. This simulation file contains no request data and does not configure the SDK, wallet or proxy.

### Quick Connect · Live Local Proxy Probe

From `core/` after `npm ci`, start `npm run serve-rpc -- 56 8545` for BSC Mainnet or `npm run serve-rpc -- 204 8545` for opBNB. Wait for chain verification before using the matching viem, cast, ethers or Node example. The server binds only to `127.0.0.1`, accepts single read requests up to 64 KiB and stops with Ctrl+C. Local programs can use it without authentication. Browser calls are limited to chain and block probes from the studio (local ports 5174 and 4174 or the hosted origin). Testnet 97 requires a separate external proxy. The archived source digest covers the original SDK, excluding these new CLI and HTTP adapters.

**Test Local Proxy** sends only `eth_chainId` followed by `eth_blockNumber` on a chain match to `http://127.0.0.1:<port>`. It refuses redirects, omits credentials and times out after 30 seconds. The proxy may forward reads upstream. If unavailable, check the port, browser local network permissions and the proxy’s allowed origins for this page. A matching response establishes connectivity and reported chain ID only. Check proxy routing and wallet fallback settings separately.

### Proof · Pinned Measured Proof

Open **Proof** for the saved mainnet capture, its browser guard and the offline comparisons. **Routing Report** retains separate digest checks on the bundled receipts. Neither workbench tool updates those receipts.

Standard JSON-RPC wallet lookups, DeFi quotes, and contract safety checks leak your IP address alongside your on-chain addresses—and, whenever a wallet issues follow-up RPC queries per selection, your post-fetch asset choices—to RPC providers. **VeilRPC** routes read-only BNB Chain and opBNB JSON-RPC traffic through the Nym 5-hop Sphinx mixnet (`@nymproject/mix-fetch` + `viem` batch transport), lets wallets fetch once and inspect 4 assets strictly offline with 0 extra network emissions, provides a drop-in read-only EIP-1193/`viem` SDK (`createVeilReader`), and pairs per-attempt body-byte & isolated worker socket instrumentation with an interactive browser verification studio.

- **Live Web Studio:** https://janitestkr-collab.github.io/veilrpc/ (dark obsidian-slate telemetry studio inspecting the pinned `2026-12-16` live Nym capture alongside the live browser egress guard & offline hardening proofs)
- **Source Repository:** https://github.com/janitestkr-collab/veilrpc
- **Track:** BNB Privacy Hackathon — **Nym Track** (*Network Privacy for Wallets, Apps and Agents*)
- **Evidence Ledger:** [`web/src/data/evidence.json`](web/src/data/evidence.json) verified by [`core/scripts/check-release.mjs`](core/scripts/check-release.mjs)

---

## Evidence Boundary (Separate Provenance)

VeilRPC strictly separates three classes of evidence and never combines offline fixture measurements with earlier pre-hardening live measurements:

| Artifact | Source & Date | SHA-256 (Integrity Only) | What It Establishes |
| --- | --- | --- | --- |
| [`core/exports/routing_proof.json`](core/exports/routing_proof.json) & [`core/exports/ROUTING_REPORT.md`](core/exports/ROUTING_REPORT.md) | **Live Node (`v24.18.0`, `2026-12-16`)** · pre-hardening | `0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5` (`25,411 B`, byte-identical web mirror) | **9 / 9** completed live Nym runs (`87` reads across `27` HTTP `200` batches, `0` errors), `0` unexpected main-thread TCP sockets (`6` setup/baseline sockets), single-run `api.ipify.org` IP comparison (`455.23 ms` clearnet vs `7,551.42 ms` Nym, distinct HMAC-SHA256 exit IP), Node fetch guard `<0.06 ms`. |
| [`core/exports/privacy_hardening_proof.json`](core/exports/privacy_hardening_proof.json) & [`core/exports/PRIVACY_HARDENING_REPORT.md`](core/exports/PRIVACY_HARDENING_REPORT.md) | **Offline fixtures (`2026-12-17`)** · zero live network | `c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58` (`6,802 B`) | 4,096 B UTF-8 request-body floor (0 B spread across 9 flow bodies & 4 single-method probes), deterministic 20–120 ms jitter sweep (101 samples), and 10-case ordered IPR failover matrix. |
| [`core/exports/local_review.json`](core/exports/local_review.json) | **Offline scripted (`2026-12-17`)** · B1 falsification | `c7c7925a2c1fed317877ec190443e5ea9d39e30c46499045cdbc9251aff33f18` (`1,152 B`, byte-identical web mirror) | Fetch once (`11` reads / `2` batches) then evaluate all **12 combinations** (`4` assets × `3` thresholds: `0`, `5,000`, `10,000` bps) with **0** post-selection RPC/adapter/socket emissions, plus positive control (`1` injected read/selection) caught (`12/12` extra reads). |
| [`core/exports/runs/offline-scripted/hardened.json`](core/exports/runs/offline-scripted/hardened.json) | **Offline scripted (`2026-12-17`)** · `VeilRPC/Hardened/1` (B3) | `e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f` (`28,942 B`, byte-identical web mirror) | Per-attempt `init.body` UTF-8 byte measurements (`87` unique batch reads across `27` padded `4,096 B` POST attempts, `0 B` spread) executed across **27 isolated Node `worker_threads`** (`workerThreadId 1..27`) with real `20–120 ms` `waitForJitterMeasured` timers, structured worker IPC (`start/send/attempt/final/reply`), parent-verified exit code `0`, and offline scripted ABI responder (`0` forbidden worker sockets). **Uses an offline responder (zero live Nym WASM/network); live hardened execution & live IPR rotation remain unmeasured until explicitly approved.** |

*SHA-256 digests confirm local file integrity and parity between `core/exports/` and `web/src/data/`. They are not cryptographic signatures and do not independently prove live network execution.*

---

## Key Capabilities (B1 · B2 · B3)

### B1 · Fetch Once, Compare 4 Assets Offline (`core/src/localReview.ts`, `web/src/components/LocalReview.tsx`)
- `walletMetadataShield` fetches native BNB plus `balanceOf` and PancakeSwap V2 Router `allowance` for `WBNB`, `USDT`, `USDC`, and `CAKE` at one snapshot block (`head - 2`, `11` reads across `2` batches).
- Pure offline `review(snapshot, symbol, thresholdBps)` (accepting zero network handles and integer `0..10000` bps) classifies allowance exposure in deterministic branch order: `none` (`0`), `unlimited` (`uint256.max`), `zero-balance-exposure` (`balance === 0 && allowance > 0`), `above-threshold` (`allowance * 10000 > balance * thresholdBps`), and `within-threshold`.
- Switching assets and thresholds emits **0 additional RPC or browser egress requests** within the instrumented boundary.
- **Honest trade-off:** Fetching all 4 tokens up front reveals the 4-token bundle to the RPC provider (more upfront scope than a single-token lookup) in exchange for keeping post-fetch asset interest strictly on-device. No revoke transaction is sent.

### B2 · Drop-In Read-Only SDK (`createVeilReader` in `core/src/readProvider.ts`)
Replace an existing `viem` HTTP transport in one line without running a local proxy server:

```ts
import { createPublicClient, custom } from 'viem'
import { bsc } from 'viem/chains'
import { createVeilReader } from 'veilrpc-core'

const reader = await createVeilReader({
  network: 'bsc', // or 'opbnb'
  route: { mode: 'auto' }, // or { mode: 'ordered', gateways: [primaryIpr, backupIpr], timeoutMs: 35000 }
})

try {
  const client = createPublicClient({
    chain: bsc,
    cacheTime: 0,
    transport: custom(reader.provider, { retryCount: 0 }),
  })
  const blockNumber = await client.getBlockNumber()
} finally {
  await reader.close()
}
```

- Shares **one** request queue, read-only method allowlist (strictly 8 read methods: `eth_chainId`, `eth_blockNumber`, `eth_getBalance`, `eth_call`, `eth_estimateGas`, `eth_getCode`, `eth_getStorageAt`, `eth_getLogs`), method-specific parameter validation (`validateReadParams` validates array structure, arity, 20-byte hex addresses, storage slot hex, block tags/quantities, and object type for `eth_call`/`eth_estimateGas`/`eth_getLogs` without deep-validating every nested call/filter field; post-serialization `encodeReads` re-verifies JSON-RPC `2.0`, allowlisted method, numeric ID, and ordering without re-validating serialized `params`), UTF-8 body padding, jitter, and strict JSON-RPC ID matching (`===` numeric IDs, reordered response recovery, duplicate/dual-field rejection, whole-batch atomic failure).
- Rejects signing, sending, and account methods (`eth_sendRawTransaction`, `eth_sign`, `personal_sign`, `eth_accounts`, etc.) **before** queueing or touching Nym, has **zero** clearnet HTTP fallback, verifies `eth_chainId` (`56`/`204`) over the route by default (`verifyChainId: true`, configurable to `false`), reference-counts a process-shared `globalThis.fetch` `LeakGuard` across concurrent open sessions (freezing each session's accumulated receipt snapshot on `close()` so later activity or closing sibling sessions never mutates a closed session's receipts), and cleanly cancels pending/late responses on `close()`.
- Verified via [`core/scripts/consumer.ts`](core/scripts/consumer.ts) importing strictly from public `'veilrpc-core'` exports in offline mode.

### B3 · Per-Attempt Body-Byte & Worker Socket Instrumentation (`core/src/attemptEvidence.ts`, `iprWorker.ts`, `iprTunnel.ts`)
- Measures actual UTF-8 `init.body` length immediately before `mixFetch` across both automatic and isolated IPR worker routes (`4095 B -> 4096 B`, `4096 B -> 4096 B`, `4097 B -> 8192 B`, multibyte UTF-8 verified).
- `iprWorker.ts` installs `LeakGuard` and subscribes to `net.client.socket` **before** SDK initialization, switches to `phase = 'app'` and streams a pre-send `send` IPC event immediately before `mixFetch`, and streams `start | socketClass | send | attempt | final | reply` IPC events to `iprTunnel.ts` (where the parent—not the worker—determines `workerCleanExit` from actual exit code `0`, leaves unread/non-OK HTTP response sizes as `null`, and awaits worker cleanup + partial metrics before `IprFailoverRouter` rotates to a backup gateway).
- Hardened socket classification never treats port `9001` alone as a verified gateway; unapproved destinations are classified as `unknown` (`FAIL`). `IprFailoverRouter.clearnetAttempts = 0` is documented strictly as a static policy invariant, never mixed with observed worker socket counts. Standalone RPC/HTTP failures, failed prior attempts before a retry, incomplete `complete`-coverage claims, missing `socketCounts` keys, parent SHA mismatches, and run-count arithmetic mismatches all fail verification (`FAIL`) in both core and web.
- Web Studio (`RoutingReportDialog.tsx` + `web/src/engine/attempts.ts`) single-parses raw bytes for all bundled artifacts, verifies pinned SHA-256 digests and parent hashes, separates the `2026-12-16` pre-hardening live run from offline `VeilRPC/Hardened/1` receipts, computes dynamic **Body Size Only vs Request Count Included** finite-sample distinguishability labels (explicitly disclaimed as a finite-sample summary, not real network classifier accuracy), hashes uploaded files directly from raw `ArrayBuffer` bytes with an immediate `pending` state, supports exporting verified `hardened.json`, and labels arbitrary uploaded JSON files strictly as *"Provided file internally consistent (unpinned source)"*.

---

## Judging Rubric Mapping (Nym Track)

### 1. Network-Flow Coverage & Clearnet Exceptions (30%)
- Full route ledger in [`core/src/leakGuard.ts`](core/src/leakGuard.ts) separating mixnet routes (`bsc-rpc.publicnode.com`, `opbnb-mainnet-rpc.bnbchain.org`, IP echo) from explicit clearnet exceptions (`validator.nymtech.net:443` directory, observed entry gateway WebSocket during setup, and post-flow `api.ipify.org:443` baseline).
- During the `2026-12-16` live audit (`setupMs: 12,389.51 ms`), `net.client.socket` recorded 6 sockets and **0 unexpected sockets or direct RPC connections**.
- New `iprWorker.ts` structured IPC adds worker-isolate `LeakGuard` and `net.client.socket` collection so missing observations surface as `UNKNOWN` and forbidden sockets surface as `FAIL`.

### 2. Verifiable Routing Report: IP Comparison, Bypass Prevention & 3-Flow Latencies (25%)
- **2026-12-16 Live Source IP Comparison (`api.ipify.org`, `n = 1`):** `455.23 ms` clearnet vs `7,551.42 ms` Nym (`+7,096.19 ms`, distinct discarded-key HMAC-SHA256 digests).
- **Bypass Prevention:** Node fetch guard blocks direct BSC/opBNB RPCs in `0.0558 ms` / `0.0167 ms`; live Browser Studio guard intercepts `fetch`, `XHR`, `sendBeacon`, and `EventSource` (`8/8` matrix check + custom host testing).
- **2026-12-16 Live 3-Flow Latencies (`ms`, `n = 3` per flow, nearest-rank `p95 = max`):**

| Flow | Completed Runs | Real Nym RPC Calls (Batches) | p50 (ms) | p95 (ms) | Δ p95 − p50 (ms) |
| --- | :---: | :---: | ---: | ---: | ---: |
| `wallet_metadata_shield` | 3 / 3 | 33 (6 batches) | 8,408.76 | 13,071.35 | 4,662.60 |
| `defi_quote_simulation` | 3 / 3 | 18 (9 batches) | 3,940.28 | 7,737.69 | 3,797.41 |
| `contract_safety_agent` | 3 / 3 | 36 (12 batches) | 3,987.36 | 9,570.44 | 5,583.08 |
| **Total** | **9 / 9** | **87 (27 batches)** | — | — | — |

### 3. End-to-End BNB Chain Functionality (25%) & BNB Stack (20%)
1. **Wallet Metadata Shield (`BSC 56`) + Offline Local Review:** Native BNB + `WBNB`/`USDT`/`USDC`/`CAKE` `balanceOf` & PancakeSwap V2 Router `allowance` at `head - 2`, followed by 0-emission offline asset/threshold inspection.
2. **DeFi Quote & Call Simulation (`BSC 56`):** PancakeSwap V2 `getPair`, `getAmountsOut` (`0.01 WBNB -> USDT`), `getReserves` at `head - 2`, `eth_estimateGas` at `latest`, local 25 bps invariant verification, and unsigned **EIP-712 `QuotePreview`** digest (`signed: false`).
3. **Autonomous Contract Safety Agent (`BSC 56` + `opBNB 204`):** Dual-chain `eth_getCode`, canonical **EIP-1967** `eth_getStorageAt` slots, and `eth_getLogs` (`Transfer`/`Approval` counts).

---

## 30-Second Local Quickstart (Offline, `₩0`, Zero API Keys)

**Requirements:** Node.js `^22.17.0 || >=24.2.0` (verified on `v24.18.0`, matching `core/package.json`) and `npm`.

```bash
git clone https://github.com/janitestkr-collab/veilrpc.git
cd veilrpc

# 1. Verify core library, B1/B2/B3 suites (63/63 tests) & release evidence lock
cd core && npm ci && npm test && npm run check:release

# 2. Run offline drop-in SDK consumer demo (imports only public 'veilrpc-core' exports)
npm run demo:consumer

# 3. Verify web studio (17/17 tests), build, and launch local dev server
cd ../web && npm ci && npm test && npm run build && npm run dev
# Open http://127.0.0.1:5174
```

**Reproducing offline hardened & local-review receipts (never overwrites locked 2026-12-16 or pinned release artifacts by default):**

```bash
cd core
npm run proof:review      # Regenerates core/exports/local_review.json (offline, deterministic)
npm run audit:hardened    # Writes a fresh offline worker receipt to a unique core/exports/runs/offline-scripted-<timestamp>-<id>/hardened.json (wx, refuses --live without --confirm-live-send)
```

*Note: Both `npm run audit:live` and default `npm run audit:hardened` write into unique run directories with exclusive create (`wx`) so pinned release artifacts and `npm run check:release` digests are never broken by regeneration. Passing `--write-pinned` to `audit:hardened` updates `core/exports/runs/offline-scripted/hardened.json` with fresh timestamps/timings, which intentionally invalidates the pinned ledger until mirrored to `web/src/data/hardenedProof.json` and re-pinned in `web/src/data/evidence.json`, `web/src/engine/attempts.ts`, and `core/scripts/check-release.mjs`.*

---

## Verification & Quality Gates

- **Core Suite (`core/`):** `npx tsc --noEmit` exit `0` · `npm run build` clean · `npm test` → **63 / 63 passing** (39 baseline + 24 B1/B2/B3 tests) · `node scripts/check-release.mjs` → **PASS**.
- **Web Suite (`web/`):** `npx tsc --noEmit` exit `0` · `npm test` → **17 / 17 passing** (11 baseline + 6 B1/B3 tests) · `vite build` (`base: './'`) clean (`42` modules).
- **UI Craft (Automated UI quality lint):** `0` FAIL, `0` REFLEX, `0` WARN across both default and `--genre modern-minimal --scope app` modes.
- **Live Chrome 3-Tier E2E (`web/scripts/e2e-3tier.mjs`):** `ALL_3_TIERS_PASS: true` across `1440×900`, `390×844`, and `360×800` with `0` console/page/HTTP errors and verified CDP downloads.

---

## Scope & Limitations

- **Saved live audit vs. offline hardened receipts vs. live browser guard:** The `2026-12-16` live Nym proof (`routing_proof.json`) predates body padding, jitter, and worker IPC instrumentation. All B1 (`local_review.json`), B2 (`consumer.ts`), and B3 (`runs/offline-scripted/hardened.json`) proofs in this update were verified offline with zero live network traffic. Live hardened execution and live IPR rotation remain unmeasured until explicitly approved live runs.
- **Traffic-analysis limits:** Padding normalizes HTTP request-body lengths to `4,096 B` (or `4096 * 2^k` above 4,096 B) at the application boundary. Request counts (`2` / `3` / `4` POSTs across the three example flows), response sizes, timing, TLS framing, and Nym Sphinx packetization remain separate layers; `1/3` vs `3/3` is a finite-sample summary over those three flows, not a real classifier accuracy or anonymity guarantee.
- **Observation & trust boundaries:** Node `net.client.socket` covers new TCP attempts inside instrumented threads/workers only; OS DNS, UDP, reused connections, and non-Node runtimes fall outside that hook. Nym exit gateway ownership is unverified. `createVeilReader` is strictly read-only (8 allowlisted JSON-RPC methods) and does not provide full wallet signing or MetaMask/Foundry compatibility.

## License

[MIT](LICENSE)
