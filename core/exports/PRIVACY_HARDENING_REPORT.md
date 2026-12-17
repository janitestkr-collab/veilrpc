# VeilRPC privacy hardening

**Offline result** — All nine request bodies from three BNB flows were 4,096 bytes. Four individual RPC methods also had a **0-byte spread**. The offline failover matrix observed zero direct RPC calls. Live failover, end-to-end timing resistance and packet sizes remain unmeasured.

## Evidence boundary

| Evidence | What it establishes |
| --- | --- |
| [Original routing proof](routing_proof.json) and [routing report](ROUTING_REPORT.md) | On 2026-12-16 the Node audit completed three runs per flow through Nym. The IP echo fingerprints differed. The observed sockets showed no direct connections to the configured RPC hosts. This run predates hardening. |
| [Hardening proof](privacy_hardening_proof.json) | Local ABI responses, the actual flow functions, viem batching, UTF-8 request bodies and a scripted Nym adapter. No live gateway, chain or IP echo was contacted for this proof. |

The original routing proof has SHA-256 `0541805715a2e24e3ba931a9300a8fcaaa0994e2d83a414ef6f13fddac38f8f5`. The exporter hashes its raw bytes and refuses a mismatch. The original audit allowed directory and entry connections for Nym setup and a direct IP echo for comparison. Its socket observations covered the audited thread only.

## Request shaping

VeilRPC serializes a single read or a same-turn batch, measures its UTF-8 byte length and appends ASCII spaces after the JSON value (RFC 8259 §2). Strict JSON parsing preserves the request IDs, methods, parameters and order. The padding helper starts at 512 bytes. The transport uses a 4,096-byte floor to keep realistic multi-read batches in one bucket, with power-of-two growth above it. Larger requests remain complete and can reveal their bucket.

| Offline input | Reads | POST bodies | Compact bytes per body | Padded bytes per body |
| --- | ---: | ---: | ---: | ---: |
| Wallet metadata shield | 11 | 2 | 125–1,965 | 4,096 |
| DeFi quote simulation | 6 | 3 | 125–1,174 | 4,096 |
| Contract safety agent | 12 | 4 | 125–785 | 4,096 |

The four individual probes were `eth_blockNumber`, `eth_getBalance`, `eth_call` and `eth_estimateGas`. Their compact lengths were 63, 115, 136 and 134 bytes respectively. The padded population variance was 0 B². These sizes apply at the HTTP request-body boundary. Nym handles Sphinx packet sizing separately. TLS framing, fragmentation, responses, request counts and timing can still distinguish flows. The RPC endpoint can read the JSON.

Before each send, including a retry, Node's `crypto.randomInt(20, 121)` selects a delay from 20 through 120 ms by default. An injected deterministic sweep covered all 101 integers. A separate test checks the production sampler's bounds. The sweep measures requested delays only. Event-loop scheduling, tunnel setup and network latency can extend actual intervals. No correlation classifier, anonymity score or entropy estimate was measured.

## Ordered IPR failover

Supply Nym IP router recipient addresses in priority order. These are exit preferences, distinct from entry WebSocket gateways. This example assumes trusted recipient strings `primary` and `backup` and uses an optional caller-maintained health map.

```ts
import { connect, IprFailoverRouter, type Health, type Trace } from 'veilrpc-core'

const trace: Trace[] = []
const health = new Map<string, Health>([[primary, 'healthy'], [backup, 'healthy']])
const router = new IprFailoverRouter({ gateways: [primary, backup], health, timeoutMs: 35000 })
const clients = await connect(trace, { router, jitter: { minMs: 20, maxMs: 120 } })
```

Without a router, `connect()` keeps Nym's automatic tunnel selection and applies request shaping. With a router, each attempt uses a fresh Node worker because the installed Nym SDK shares one WASM tunnel per isolate. The worker installs LeakGuard, sets `preferredIpr` and `iprMaxAttempts: 1`, checks for a ready tunnel, and sends through `mixFetch` to a fixed chain endpoint with redirects disabled. Fresh tunnels incur setup overhead. The SDK's ready state does not independently attest the exit's identity. No live IPR pinning was verified.

Each distinct recipient is tried at most once per batch. Stale or unhealthy entries are skipped. The deadline covers worker startup, tunnel setup and response handling after jitter. Expiry aborts the attempt and requests worker termination. A read already delivered to a remote endpoint cannot be recalled. Only allowlisted reads may be replayed. A successful HTTP response still has to pass viem transport checks for JSON-RPC version, IDs, results and errors.

| Offline case | Ordered outcome |
| --- | --- |
| Healthy | A returns 200 |
| Timeout, 502, transport failure or tunnel not ready | A fails, B returns 200 in each of four cases |
| Stale A | Skip A, B returns 200 |
| Mixed | A returns 502, skip stale B, C returns 200 |
| All down | A times out, B returns 502, C fails transport, then `FailClosedExhaustedError` |
| All stale | Skip both, throw `FailClosedExhaustedError` without sending |
| HTTP 400 | Stop after A, propagate the HTTP failure without a retry |

The fixture deadline is 10 ms. A non-settling adapter exercises the deadline even when it ignores abort. Telemetry records per-attempt outcomes and elapsed times, skipped entries, rotations and total elapsed time. The JSON omits wall-clock durations for reproducibility. The router has no direct-RPC branch, so `clearnetAttempts` is zero by construction. The proof separately traps native fetch and counts `net.client.socket` events and LeakGuard blocks on the fixture thread. All three counts were zero. A separate negative test deliberately calls direct fetch inside the SDK adapter and confirms that LeakGuard blocks it before native fetch.

## Reproduce offline

From `core` with the locked dependencies installed, run `npx tsc --noEmit`, `npm run build` and `npm test`. The tests reconstruct the companion proof in memory and compare it with the saved JSON. To regenerate only the companion JSON, run `npm run proof:privacy`. These commands leave both original audit artifacts intact.

## Version bridge (2026-12-17 offline instrumentation update)

This report documents the `privacy_hardening_proof.json` companion (`SHA-256: c2c122c14a0b40a6d910cc127f5f001bdb7a49213836ff6f9e9107cc562beb58`). Subsequent offline verification artifacts extend this baseline without altering either locked file:
- **B1 offline post-fetch asset review:** [`local_review.json`](local_review.json) (`VeilRPC/LocalReview/1`, 12 asset × threshold combinations, 0 post-selection RPC calls, positive control caught).
- **B3 per-attempt body-byte & isolated worker socket instrumentation:** [`runs/offline-scripted/hardened.json`](runs/offline-scripted/hardened.json) (`VeilRPC/Hardened/1`, `SHA-256: e8c036c2fba43e104b05c37de984bda61b9de3300f44af14ada6f85cb7d1bc2f`, `28,942 B`, offline-scripted across 27 real isolated Node `worker_threads` with an offline ABI responder and real `20–120 ms` `waitForJitterMeasured` timers: 87 unique reads across 27 padded POST attempts, 0 forbidden worker sockets, parent-verified exit code `0`). Live Nym hardened execution and live IPR rotation remain unmeasured until explicitly approved.
- **Integrity ledger:** verified via `node core/scripts/check-release.mjs` against `web/src/data/evidence.json` (pinning all 5 release artifacts and validating schema, parent hashes, and semantics).
