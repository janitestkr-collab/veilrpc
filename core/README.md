# VeilRPC core

Node CLI and read-only viem transport for BSC and opBNB. No account, signer, faucet or payment is required. No browser app has been built.

## Reproduce in PowerShell

Run from the core directory on D. The npm cache, temp files and compiled output stay under the project. The CLI uses Node 22.17+ on 22.x or 24.2+ on 24.x for socket diagnostics. The measured runtime was Node 24.18.0.

```powershell
$env:npm_config_cache = 'D:\slave2-work\veilrpc\.npm-cache'
New-Item -ItemType Directory -Path $env:npm_config_cache -Force | Out-Null
$env:TEMP = $env:TMP = $env:npm_config_cache
$env:NODE_DISABLE_COMPILE_CACHE = '1'
npm.cmd --cache 'D:\slave2-work\veilrpc\.npm-cache' ci
npm.cmd test
npm.cmd run audit:live -- 3
```

The last command starts an isolated process, makes real network requests and replaces both [JSON evidence](exports/routing_proof.json) and [Markdown report](exports/ROUTING_REPORT.md). Exit 0 means all requested samples, IP comparison and local checks passed. Exit 1 means incomplete evidence. Exit 2 means the CLI failed before a valid export. Check the timestamp before using any previous export. One to ten rounds are supported. Tests use local ABI fixtures and verify the saved artifact when present.

## Library

```ts
import { connect, flows, installLeakGuard } from 'veilrpc-core'

const guard = installLeakGuard()
try {
  const clients = await connect()
  const result = await flows.defi_quote_simulation(clients)
  console.log(result.digest)
} finally {
  guard.restore()
}
```

Keep the guard installed throughout the protected session. Run the audit in a fresh process before unrelated network activity. The guard changes global fetch and disallows automatic redirects. It protects configured RPC hostnames only. It cannot block a previously saved fetch function, raw sockets, custom clients or other processes. Node diagnostics observe new TCP attempts on the main thread. The CLI recognizes the directory on 443 and one gateway on 9001 during isolated setup. Unexpected hosts or other gateway ports require investigation. See [Nym routing checks](https://nym.com/docs/developers/routing-report).

## Data interpretation

- The wallet sample uses a public BSC address, with allowances scoped to the [PancakeSwap V2 router](https://bscscan.com/address/0x10ED43C718714eb63d5aA57B78B54704E256024E). All four token balances and allowances are raw integers. The largest uint256 is marked unlimited. Zero allowance for this router says nothing about other spenders.
- The quote checks 0.01 WBNB against Binance-Peg USDT. It obtains the pair from the V2 factory, reads reserves, and verifies the router output with the V2 25 basis point formula at one block. Gas is estimated for the view call at latest. The EIP-712 digest is a local unsigned preview. No swap or approval is sent.
- Both chains use the tip minus two blocks for snapshot reads. The [BSC RPC documentation](https://docs.bnbchain.org/bnb-smart-chain/developers/json_rpc/json-rpc-endpoint/) lists a log restriction, so BSC uses PublicNode. The [opBNB endpoint](https://docs.bnbchain.org/bnb-opbnb/get-started/network-info/) and [WBNB predeploy](https://docs.bnbchain.org/bnb-opbnb/core-concepts/opbnb-protocol-addresses/) come from BNB Chain. WBNB bytecode hashes, two [EIP-1967](https://eips.ethereum.org/EIPS/eip-1967) slots and two blocks of event counts are observations only. Empty slots do not rule out all proxies. Recent blocks can reorganize.
- Timings include cold connections and batched RPCs. There is no direct RPC control arm. The per-flow delta is p95 minus p50. The IP echo alone has a direct latency delta. The IP comparison uses a fresh, discarded HMAC key to reduce offline guessing. The service sees the client IP on the direct control. The report cannot independently authenticate an exit operator or prove anonymity.

## SDK feasibility

The installed @nymproject/mix-fetch 3.1.2 exports setupMixTunnel, mixFetch, createMixFetch, mixGetUrl, getTunnelState and disconnectMixTunnel. Its @nymproject/mix-tunnel 0.3.7 Node entry loads the bundled WASM on the main thread with fake-indexeddb. Its browser entry uses a worker and IndexedDB. Browser transport, bundling, CSP, browser leak detection and UI remain untested. The Node CLI explicitly exits after synchronous export because the WASM runtime retains timers. An aborted mixFetch promise can leave an already dispatched request in flight.

An early Node probe became ready in 12.101 s. Another observed the SDK message `failed after 21.737428s: operation timed out; rotating` for the first IPR. Automatic rotation completed setup in 37.306 s. Both chains then returned valid chain IDs through the tunnel. No fallback to native RPC was used. These probes are separate from the saved three-round run. The CLI terminates setup after 100 seconds and applies a 35 second RPC deadline. Two identical consecutive flow failures stop that flow. Failed trials remain in the JSON and are excluded from percentiles.
