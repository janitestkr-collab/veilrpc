# VeilRPC

**Nym Mixnet RPC Privacy Shield & Verifiable Routing Auditor for BNB Smart Chain (`56`) and opBNB (`204`).**

Every standard wallet lookup, DeFi quote, and contract safety check leaks your IP address alongside your on-chain addresses to JSON-RPC providers. **VeilRPC** routes read-only BNB Chain and opBNB JSON-RPC traffic through the Nym 5-hop Sphinx mixnet (`@nymproject/mix-fetch` + custom `viem` batch transport), enforces fail-closed clearnet leak prevention, and generates a tamper-evident routing proof verified end-to-end in Node.js and the browser studio.

- **Live Web Studio:** https://janitestkr-collab.github.io/veilrpc/
- **Source Repository:** https://github.com/janitestkr-collab/veilrpc
- **Track:** BNB Privacy Hackathon — **Nym Track** (*Network Privacy for Wallets, Apps and Agents*)
- **Verified Release:** Commit `3d8e171` · Stage 6 Blind G3 Audit **GO** (`2026-12-16`)

---

## Verified Proof Snapshot (`3d8e171`)

| Metric | Verified Measurement |
| --- | --- |
| **Live Mixnet Runs** | **9 / 9** completed (`3` runs × `3` BNB Chain flows, `Node v24.18.0`, `2026-12-16T07:13:28.615Z`) |
| **Real Nym JSON-RPC Calls** | **87** RPC calls across **27** HTTP `200` batches (`bsc` + `opbnb`, `0` errors) |
| **Unexpected TCP Sockets** | **0** (`6` observed setup/baseline sockets; `0` direct connections to configured RPC hosts) |
| **Source IP Comparison** | `api.ipify.org` (single run, HMAC-SHA256): **455.23 ms** clearnet vs **7,551.42 ms** Nym (`+7,096.19 ms`, distinct exit IP) |
| **Bypass Prevention** | Node fetch guard: `0.0558 ms` (BSC) / `0.0167 ms` (opBNB) · Browser guard: `8/8` (`fetch`, `XHR`, `sendBeacon`, `EventSource`) |
| **SSOT SHA-256 Digest** | `0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5` (`25,411 B`, byte-identical core & web) |
| **Test & Audit Gates** | Core **15/15** · Web **11/11** · `tsc --noEmit` **0** · Sloplint **0** · Chrome 3-Tier E2E **PASS** · Blind G3 **GO** |

---

## Judging Rubric Mapping (Nym Track)

### 1. Network-Flow Coverage & Clearnet Exceptions (30%)

VeilRPC enforces a strict route ledger in [`core/src/leakGuard.ts`](core/src/leakGuard.ts) and classifies every observed Node TCP socket (`setup`, `app`, `baseline`) against an explicit policy.

| Route | Kind | Destination | Purpose |
| --- | --- | --- | --- |
| **Mixnet** | `rpc` | `https://bsc-rpc.publicnode.com` | BNB Smart Chain (`56`) read-only JSON-RPC |
| **Mixnet** | `rpc` | `https://opbnb-mainnet-rpc.bnbchain.org` | opBNB (`204`) read-only JSON-RPC |
| **Mixnet** | `echo` | `api.ipify.org`, `checkip.amazonaws.com`, `icanhazip.com` | Observe Nym exit IP through tunnel |
| **Clearnet Exception** | `directory` | `validator.nymtech.net:443` | Discover Nym network topology & exits prior to tunnel setup |
| **Clearnet Exception** | `gateway` | Observed Nym entry WebSocket (`ecuador.nymgateway.com:9001`) | Carry encrypted Sphinx packets to the entry gateway |
| **Clearnet Exception** | `baseline` | `api.ipify.org:443` *(post-flow only)* | Direct IP comparison executed strictly *after* shielded RPC runs |

During the live audit run (tunnel setup `12,389.51 ms`), `net.client.socket` recorded exactly 6 sockets (`3× validator.nymtech.net:443`, `2× ecuador.nymgateway.com:9001`, `1× api.ipify.org:443`) and **0 unexpected sockets or direct RPC connections**.

---

### 2. Verifiable Routing Report: IP Comparison, Bypass Prevention & 3-Flow Latencies (25%)

Full machine-readable and human-readable artifacts are committed at [`core/exports/routing_proof.json`](core/exports/routing_proof.json) and [`core/exports/ROUTING_REPORT.md`](core/exports/ROUTING_REPORT.md), and cryptographically verified inside the web studio via Web Crypto SHA-256 + strict schema parity (`validateRoutingProof`).

#### Source IP Comparison (`https://api.ipify.org`, single run)
- **Direct (Clearnet):** `455.23 ms` · HMAC-SHA256 `3bfaf2d039e3a05ea4e51699edea0e309c7ad5aff3eee8e03990f2f86b44d218`
- **Nym Mixnet Exit:** `7,551.42 ms` · HMAC-SHA256 `b33fa48f68ae583c5d8faa2c8a1bc2d2667bc1a77aba64c43d5774cb1cd4796d`
- **Overhead (Nym − Direct):** `+7,096.19 ms` (`different: true`; per-run random HMAC key is discarded immediately so no raw IP is persisted)

#### Bypass Detection & Fail-Closed Prevention
- **Node Core (`core/src/leakGuard.ts`):** Wraps `globalThis.fetch` with `redirect: 'error'` and rejects direct requests to configured RPC hosts before socket creation (`bsc-rpc.publicnode.com` blocked in `0.0558 ms`, `opbnb-mainnet-rpc.bnbchain.org` blocked in `0.0167 ms`).
- **Browser Studio (`web/src/engine/browserLeakGuard.ts`):** Installs a live fail-closed egress guard wrapping `fetch`, `XMLHttpRequest`, `navigator.sendBeacon`, and `EventSource` across 8 default BSC/opBNB RPC hosts plus user-supplied custom hosts. Judges can trigger one-click **Simulate Clearnet Leak**, run the **8/8 Matrix Probe** (`2 hosts × 4 APIs`), and export combined `ROUTING_REPORT.md` + `routing_proof.json` artifacts.

#### 3-Flow Latency Measurements (Live Node Audit, `ms`)

| Flow | Runs | Real Nym RPC Calls (Batches) | p50 (ms) | p95 (ms) | Δ p95 − p50 (ms) |
| --- | :---: | :---: | ---: | ---: | ---: |
| `wallet_metadata_shield` | 3 / 3 | 33 (6 batches) | 8,408.76 | 13,071.35 | 4,662.60 |
| `defi_quote_simulation` | 3 / 3 | 18 (9 batches) | 3,940.28 | 7,737.69 | 3,797.41 |
| `contract_safety_agent` | 3 / 3 | 36 (12 batches) | 3,987.36 | 9,570.44 | 5,583.08 |
| **Total** | **9 / 9** | **87 (27 batches)** | — | — | — |

*Nearest-rank percentiles on completed runs only (with `n = 3`, p95 equals the maximum).*

---

### 3. End-to-End BNB Chain Functionality (25%)

All three flows run end-to-end against live BNB Smart Chain (`56`) and opBNB (`204`) state over `@nymproject/mix-fetch` with zero faucets, zero API keys, and zero private keys:

1. **Wallet Metadata Shield (`wallet_metadata_shield` — BSC `56`):** Fetches native BNB balance (`3.0992 BNB` across blocks `139,639,399–139,639,432`) and BEP-20 `balanceOf()` + `allowance()` against PancakeSwap V2 Router (`0x10ed43c7...`) for `WBNB`, `USDT`, `USDC`, and `CAKE`, classifying approval risk (`none`, `active`, `above current balance`, `unlimited`).
2. **DeFi Quote & Call Simulation (`defi_quote_simulation` — BSC `56`):** Queries PancakeSwap V2 Factory (`getPair`), Router (`getAmountsOut` for `0.01 WBNB -> USDT`), Pair (`getReserves` across blocks `139,639,444–139,639,469`), and `eth_estimateGas` (`32,273 gas`), verifies the exact 25 bps V2 constant-product invariant (`9975 / 10000`), and computes an offline unsigned **EIP-712 `QuotePreview`** digest (`signed: false`).
3. **Autonomous Contract Safety Agent (`contract_safety_agent` — BSC `56` + opBNB `204`):** Inspects `WBNB` on BSC (`0xbb4c...`, `3,124 B`) and opBNB's predeploy `WBNB` (`0x4200...0006`, `2,041 B`, blocks `217,153,359–217,153,383`) using `eth_getCode`, `eth_getStorageAt` for `EIP-1967` implementation and admin slots, and `eth_getLogs` (`Transfer` / `Approval` event counts).

---

### 4. Use of the BNB Stack (20%)

| Component | Usage in VeilRPC |
| --- | --- |
| **BNB Smart Chain (`56`) & opBNB (`204`)** | Dual-chain live reads via `viem/chains` (`bsc`, `opBNB`) over custom `nymTransport` JSON-RPC batching |
| **viem (`2.58.13`)** | `createPublicClient`, custom transport, ABI encoding/decoding (`erc20Abi`, `parseAbi`, `decodeEventLog`), `hashTypedData`, `keccak256` |
| **BEP-20** | Multi-asset `balanceOf`, `allowance`, and `Transfer` / `Approval` topic log inspection (`WBNB`, `USDT`, `USDC`, `CAKE`) |
| **PancakeSwap V2** | Live `getPair`, `getAmountsOut`, `getReserves`, `eth_estimateGas`, and local 25 bps AMM invariant verification |
| **EIP-712** | Deterministic offline `QuotePreview` typed-data hashing on `chainId: 56` (`signed: false`) |
| **EIP-1967** | Canonical proxy slot computation (`keccak256("eip1967.proxy.implementation" | "admin") - 1`) via `eth_getStorageAt` |

---

## Architecture

```text
veilrpc/
├── core/                         # Node.js 22+/24+ Nym mixnet transport, BNB flows & auditor
│   ├── src/
│   │   ├── leakGuard.ts          # Fail-closed global fetch guard + TCP socket classifier + ledger
│   │   ├── nymTransport.ts       # Custom viem transport over @nymproject/mix-fetch (8 read-only methods)
│   │   ├── bnbFlows.ts           # 3 live BNB/opBNB flows (Wallet Shield, DeFi Quote, Contract Agent)
│   │   └── routingAuditor.ts     # Live benchmark runner, Zod report schema & Markdown generator
│   ├── scripts/run-live-audit.ts # Reproducible CLI producing routing_proof.json + ROUTING_REPORT.md
│   ├── exports/                  # Verified SSOT JSON (25,411 B) & ROUTING_REPORT.md
│   └── tests/core.test.ts        # 15/15 unit & schema verification tests
└── web/                          # React 19 + Vite 6 static Privacy Studio (GitHub Pages)
    ├── src/engine/
    │   ├── browserLeakGuard.ts   # Live fail-closed fetch / XHR / sendBeacon / EventSource guard
    │   ├── ssotFormatters.ts     # Core-parity schema validation, metrics & combined MD exporter
    │   └── ssotLoader.ts         # Web Crypto SHA-256 verification against pinned SSOT digest
    ├── src/components/           # MixnetTopology, PrivateInspector, RoutingReportDialog
    ├── src/data/routingProof.json# Byte-identical verified SSOT copy (SHA-256 pinned)
    └── tests/veilrpc.test.ts     # 11/11 unit, adversarial schema & TSX render tests
```

---

## 30-Second Local Quickstart

**Requirements:** Node.js `>=22.17.0` (verified on `v24.18.0`) and `npm`. Zero API keys, zero faucets, zero tokens.

```bash
git clone https://github.com/janitestkr-collab/veilrpc.git
cd veilrpc

# 1. Verify core library & schema suite (15/15 tests)
cd core && npm ci && npm test

# 2. Verify web studio & launch local dev server (11/11 tests)
cd ../web && npm ci && npm test && npm run dev
# Open http://127.0.0.1:5174
```

**Reproduce a fresh live Nym mixnet audit against BSC & opBNB:**

```bash
cd core
npm run audit:live
# Outputs fresh core/exports/routing_proof.json and core/exports/ROUTING_REPORT.md
```

---

## Verification & Quality Gates

- **Core Suite (`core/`):** `npm test` → **15/15 passing**, `tsc --noEmit` exit `0`.
- **Web Suite (`web/`):** `npm test` → **11/11 passing**, `tsc --noEmit` exit `0`, `vite build` (`base: './'`) clean (`38` modules).
- **UI Craft (`Hallmark sloplint`):** `0` FAIL, `0` REFLEX, `0` WARN across 8 files (default + `--genre modern-minimal --scope app`).
- **Live Chrome 3-Tier E2E (`web/scripts/e2e-3tier.mjs`):** `ALL_3_TIERS_PASS: true` — `0` console/page/HTTP errors across `1440×900`, `390×844`, and `360×800`, including real CDP disk downloads of `ROUTING_REPORT.md` and `routing_proof.json`.
- **Independent Blind Audit:** Stage 6 Blind G3 Re-Audit R3 **GO** on commit `3d8e171`.

---

## Scope & Limitations

- **Saved Node audit vs. live browser guard:** The hosted web studio (`github.io/veilrpc`) renders and cryptographically verifies the saved Node.js live Nym mixnet proof (`routing_proof.json`) while executing a *live* local browser egress guard (`fetch`, `XHR`, `sendBeacon`, `EventSource`). It does not initiate a live browser Nym WASM tunnel from GitHub Pages; run `cd core && npm run audit:live` to execute a fresh live mixnet audit.
- **Single-run IP baseline & latency scope:** The direct vs. Nym source-IP comparison (`455.23 ms` vs. `7,551.42 ms`) reflects a single echo against `api.ipify.org` using a discarded random HMAC-SHA256 key. Direct clearnet RPC latencies were intentionally not measured so no BNB RPC metadata crossed clearnet; with 3 runs per flow, nearest-rank p95 equals the observed maximum.
- **Exit operator trust:** Nym exit gateway ownership is unverified; mixnet routing decouples client IP from destination RPC servers at the network layer without attesting to exit operator identity.
- **Socket monitoring boundary:** Node `net.client.socket` observes new TCP attempts on the main thread only. Reused sockets, worker threads, UDP, and OS-level DNS resolution fall outside that hook.
- **Read-only & unsigned scope:** `nymTransport` strictly allowlists 8 read-only JSON-RPC methods (`eth_chainId`, `eth_blockNumber`, `eth_getBalance`, `eth_call`, `eth_estimateGas`, `eth_getCode`, `eth_getStorageAt`, `eth_getLogs`). EIP-712 quote previews remain unsigned (`signed: false`). Private key handling, transaction broadcasting, MEV/grid trading, bulk uploads, B402 traffic, and on-chain address privacy are explicitly out of scope. Empty EIP-1967 proxy slots and 2-block event windows are point-in-time read snapshots and do not establish contract safety.

## License

[MIT](LICENSE)
