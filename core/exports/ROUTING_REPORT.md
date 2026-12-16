# VeilRPC routing report

**PASS** · 2026-12-16T07:13:28.615Z · Node v24.18.0

Tunnel setup took 12389.51 ms. 

## Outbound traffic

- clearnet · validator.nymtech.net — Discover network topology and exits before a tunnel exists
- clearnet · Observed Nym entry WebSocket during isolated setup — Transport encrypted packets to the entry gateway
- clearnet · api.ipify.org, checkip.amazonaws.com, icanhazip.com — IP comparison only, after shielded requests
- mixnet · api.ipify.org, checkip.amazonaws.com, icanhazip.com — Observe the exit IP
- mixnet · https://bsc-rpc.publicnode.com — bsc read-only JSON-RPC
- mixnet · https://opbnb-mainnet-rpc.bnbchain.org — opbnb read-only JSON-RPC

## Source IP comparison

Same service at https://api.ipify.org · addresses differ
- Direct 455.23 ms · 3bfaf2d039e3a05ea4e51699edea0e309c7ad5aff3eee8e03990f2f86b44d218
- Nym 7551.42 ms · b33fa48f68ae583c5d8faa2c8a1bc2d2667bc1a77aba64c43d5774cb1cd4796d
- Nym minus direct 7096.19 ms

Fingerprints use HMAC-SHA256 with one discarded random key per run. Repeat the check to verify. Exit ownership is unverified.

## Bypass checks

- bypass-blocked · bsc-rpc.publicnode.com · 0.0558 ms decision
- bypass-blocked · opbnb-mainnet-rpc.bnbchain.org · 0.0167 ms decision
- setup · validator.nymtech.net:443 · directory
- setup · ecuador.nymgateway.com:9001 · gateway
- setup · validator.nymtech.net:443 · directory
- setup · validator.nymtech.net:443 · directory
- setup · ecuador.nymgateway.com:9001 · gateway
- baseline · api.ipify.org:443 · baseline

Global fetch blocks configured RPC hosts. net.client.socket observes new TCP attempts on this thread. Reused sockets, other threads, UDP and OS DNS are outside this check.

## Successful flow latency in ms

| Flow | Completed / requested | p50 | p95 | Δ p95 − p50 |
|---|---:|---:|---:|---:|
| wallet_metadata_shield | 3 / 3 | 8408.76 | 13071.35 | 4662.60 |
| defi_quote_simulation | 3 / 3 | 3940.28 | 7737.69 | 3797.41 |
| contract_safety_agent | 3 / 3 | 3987.36 | 9570.44 | 5583.08 |

Nearest rank on completed runs only. With three runs p95 is the maximum. In this Node audit run, the monitored sockets showed no direct connections to the configured RPC hosts. Only the IP echo had a direct comparison. No direct RPC latency was measured.

The JSON contains individual request batches, read-only snapshots and exact timings. Empty proxy slots and short log windows do not establish contract safety.
