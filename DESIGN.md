# Design: VeilRPC Privacy Studio (Dark Obsidian-Slate Telemetry)

The design system for the VeilRPC interactive web studio (`web/`) built for the BNB Privacy Hackathon — Nym Track. Anchored to a calm dark obsidian-slate telemetry aesthetic: `#0a0f14` canvas, elevated `#111821` cards with crisp `1px solid #1f2b38` hairlines, high-contrast `#f1f5f9` / `#94a3b8` ink hierarchy, single `#10b981` emerald primary accent (`#34d399` ink highlight), and muted rose `#f43f5e` reserved strictly for the severed direct-clearnet bypass path and error/block signals.

## System

- **Genre**: `modern-minimal` (App Screen: Dark Obsidian-Slate Network Privacy Studio)
- **Brand Mark**: Minimalist 3-node interconnected routing constellation SVG (`RoutingConstellationIcon`) representing multi-hop Sphinx mixnet routing, with zero shield or padlock clichés and zero neon glow/blur.
- **Layout Architecture**:
  1. **Slim Underline Studio Topbar**: Full-width `#0c1219` bar with `1px solid #1f2b38` bottom hairline, centered `1220px` track containing the `VeilRPC` constellation wordmark, underline 3-flow switcher (`Wallet Shield`, `DeFi Quote`, `Contract Agent`), secondary `Routing Report` dialog trigger, and single `#10b981` emerald CTA (`Simulate Leak`).
  2. **Compact Hero Header & Inline Tabular Metric Strip**:
     - Headline: `Zero-Leak BNB Chain RPC over Nym Mixnet`.
     - Inline tabular metric strip derived directly from the verified proof bundle: `9 / 9 Live Mainnet Runs | 87 RPC Calls | 0 Unexpected Sockets | 0.056 ms Leak Block`.
  3. **Full-Width 5-Hop Sphinx Mixnet Topology**:
     - Active-tab accurate live `p50` caption (`8.41s` Wallet Shield, `3.94s` DeFi Quote, `3.99s` Contract Agent) strictly labeled with `2026-12-16 live capture` provenance (never merged with offline `4,096 B` hardening proofs).
     - 7 circular emerald-ringed nodes (`Client App -> Entry Gateway -> Mix L1 -> Mix L2 -> Mix L3 -> Exit / IPR -> BSC 56 RPC` / `BSC + opBNB RPC`) with 60fps GPU-composited Sphinx packet traversal.
     - Severed dashed muted-rose bypass path (`Direct Clearnet RPC — Blocked in 0.056 ms`) with interactive rose deflection pulse on leak simulation.
  4. **Balanced 2-Column Telemetry Strip**:
     - Left: Live flow latency comparison bars (`Wallet Shield 8.41s p50`, `DeFi Quote 3.94s p50`, `Contract Agent 3.99s p50`) and `Clearnet vs Nym IP` (`Distinct Exit` with anonymized HMAC-SHA256 fingerprints).
     - Right: `Browser Egress Guard` card with `Run Guard Check` 8-probe matrix trigger and live per-API status rows (`fetch`, `XHR`, `sendBeacon`, `EventSource`).
  5. **Below-the-Fold On-Chain Workbench & Offline Asset Review**:
     - 2-column `#111821` workbench combining the `BNB Chain Private Inspector` (copyable address chip, `Run 1 / 2 / 3` selector, real decoded on-chain data, custom bypass-host & `0x` format tester, collapsed `Clearnet Exceptions & Scope`) with the B1 `Offline Asset Review` 4-token panel (`Saved Snapshot` vs `Synthetic Approval Case`, `0` post-fetch RPCs) and offline hardening summary.
  6. **Whisper-Quiet Provenance Footer & Native `<dialog>` Routing Report**:
     - Quiet bottom provenance footer clarifying live `2026-12-16` capture + live browser guard vs offline hardening proofs.
     - Native modal `<dialog>` (`showModal()`, `closedby="any"` + click-outside fallback) with latency bars, bypass proof, finite-sample flow distinguishability toggle (`1/3` vs `3/3`), `hardened.json` upload verifier, and verified Markdown/JSON exports.

## Tokens

`web/src/styles.css` (`@layer tokens`) is the single source of tokens. No raw color or `font-family` literals are permitted past the `:root` block.

```css
:root {
  color-scheme: dark;

  --bg-canvas: #0a0f14;
  --surface-topbar: #0c1219;
  --surface-card: #111821;
  --surface-subtle: #0e141c;
  --surface-track: #17212d;
  --surface-hover: #1b2736;

  --hairline: #1f2b38;
  --hairline-soft: #182330;
  --hairline-strong: #2d3e52;

  --ink-primary: #f1f5f9;
  --ink-secondary: #cbd5e1;
  --ink-muted: #94a3b8;
  --ink-subtle: #8b9cb2;
  --ink-on-accent: #051610;

  --accent: #10b981;
  --accent-hover: #059669;
  --accent-ink: #34d399;
  --accent-soft: #0c241d;
  --accent-border: #175442;

  --rose: #f43f5e;
  --rose-ink: #fb7185;
  --rose-soft: #261219;
  --rose-border: #5c2132;
}
```

## Controls, Accessibility & Motion

- **Focus & Keyboard**: Instant `2px solid var(--accent)` `:focus-visible` outline (`outline-offset: 2px`) on all interactive controls. Full keyboard navigation across flow tabs, inspector controls, and native modal `<dialog>`.
- **Motion**: GPU-composited 60fps packet routing along the 5-hop Sphinx path and instant rose deflection feedback on leak simulation (`transform` and `opacity` only; never `transition: all`, never animating `width`, `height`, `top`, or `left`). Complete static halt under `@media (prefers-reduced-motion: reduce)`.
- **Responsive**: `overflow-x: clip` on `html`, `body`, and root shell. Clean zero-overflow layouts verified at `1440x900`, `390x844`, and `360x800`.
