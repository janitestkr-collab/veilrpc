# Design: VeilRPC Privacy Studio (Apple Pro × Linear Daylight Studio)

The locked design system for the VeilRPC interactive web studio (`web/`) built for the BNB Privacy Hackathon — Nym Track. Anchored 1:1 to the approved Stage 2.5 daylight mockups (`design-mockups/stage25-veilrpc-s1-hero.jpg` and `design-mockups/stage25-veilrpc-s2-report.jpg`): calm `#f5f5f7` studio canvas (`>= 75%` open breathing room), crisp `#ffffff` floating hairline surfaces (`1px solid #e0e0e0`), `#1d1d1f` ink hierarchy, single `#0066cc` Action Blue primary CTA, and strictly semantic emerald (shielded) / crimson (blocked) signals. Zero dark cyberpunk themes, zero neon gradients, zero glassmorphism.

## System

- **Genre**: `modern-minimal` (App Screen: Light Daylight Network Privacy Studio)
- **Layout Architecture**:
  1. **Floating Top Studio Bar**: Edge-aligned `#ffffff` bar with hairline bottom rule (`#e5e5ea`), centered `1380px` track containing the `VeilRPC` geometric shield wordmark, segmented 3-flow switcher (`Wallet Shield`, `DeFi Quote`, `Contract Agent`), quiet `Routing Report` dialog trigger, and single `#0066cc` Action Blue primary CTA (`Simulate Clearnet Leak`).
  2. **Attack-First Interactive Topology Stage (Left / Center)**:
     - Live 60fps SVG 5-Hop Sphinx Mixnet topology (`Browser Wallet / viem` -> `Fail-Closed Leak Guard` -> `Nym 5-Hop Sphinx Mixnet [Entry, Mix 1, Mix 2, Mix 3, Exit Gateway]` -> `BNB Smart Chain / opBNB RPC`) with live crimson bypass deflection branch (`Clearnet Bypass Blocked`).
     - Privacy Delta comparison pill strip directly below topology showing anonymized HMAC-SHA256 source IP fingerprints (`Clearnet IP Exposed` vs `Nym Exit IP Shielded`).
     - Compact studio utility strip with `Run Live Browser Mixnet Probe` (executes live 4-API browser egress blocking verification + live Web Crypto SHA-256 SSOT verification + honest browser mixnet capability report).
  3. **BNB Chain Private Inspector Card (Right Floating Surface, `360px`)**:
     - Header with copyable real on-chain address chip for the selected flow.
     - Real decoded BNB Smart Chain / opBNB data from `core/exports/routing_proof.json` with run selector (`Run 1 / 2 / 3`) and token/contract breakdown.
     - Live Fail-Closed Leak Guard status strip.
     - Interactive custom bypass-host & EVM address tester (tests `fetch`, `XHR`, `sendBeacon`, and `EventSource` against custom or preset RPC hosts with instant `<1 ms` receipts and `Reset` control).
     - Quiet collapsed native `<details>` (`Clearnet Exceptions & Scope`) containing honest Nym bootstrap caveats and SHA-256 SSOT status.
  4. **Verifiable Routing Report Native `<dialog>`**:
     - Native modal `<dialog>` (`showModal()`, `closedby="any"` + click-outside fallback, `overscroll-behavior: contain` on dialog and backdrop).
     - Top emerald summary badge (`3/3 Flows Shielded`, `0 Leaks`) plus three KPI badges (`Clearnet ≠ Exit IP`, `<0.1 ms Leak Block`, `BSC + opBNB`).
     - Apple Keynote horizontal latency bars comparing real `api.ipify.org` clearnet (`455 ms`) vs Nym mixnet (`7,551 ms`) alongside all three BNB Chain flows (`n=3`, `p50` and `p95=max` with honest direct-RPC-blocked explanation).
     - Bypass Prevention Proof section showing `fetch`, `XHR`, `sendBeacon`, and `EventSource` verification plus live Node & browser blocked receipts.
     - 1-click downloads (`Export ROUTING_REPORT.md` and `Export JSON Proof`) plus collapsed `<details>` (`Clearnet Bootstrap Exceptions & Verification Hashes`).
- **Theme**: `custom` (vibe: "Apple Pro daylight gallery meets Linear precision network inspector")
- **Posture**: `restrained`

## Tokens

`web/src/styles.css` (`@layer tokens`) is the single source of truth. No raw color or `font-family` literals are permitted past the `:root` block.

```css
:root {
  color-scheme: light;

  /* Daylight Studio Surfaces */
  --bg-canvas: #f5f5f7;
  --surface-card: #fcfcfd;
  --surface-track: #f0f1f5;
  --surface-subtle: #f8f9fb;
  --surface-hover: #eceef3;
  --surface-dark: #1d1d1f;
  --surface-dark-hover: #2f2f33;

  /* Structural Hairlines */
  --hairline: #e0e0e0;
  --hairline-soft: #ebebef;
  --hairline-strong: #c8c8ce;
  --hairline-dashed: #c7c7cc;

  /* Ink Hierarchy (WCAG >= 4.5:1) */
  --ink-primary: #1d1d1f;
  --ink-secondary: #3a3a3c;
  --ink-muted: #58585d;
  --ink-subtle: #66666b;
  --ink-inverse: #f8fafe;

  /* Single Primary Signature Accent: Action Blue */
  --accent: #0066cc;
  --accent-hover: #0055b3;
  --accent-soft: #edf4fc;
  --accent-border: #99c2f0;
  --accent-bar-tail: #93c5fd;

  /* Semantic Security States */
  --emerald: #137333;
  --emerald-stroke: #1e8e3e;
  --emerald-soft: #eaf6ee;
  --emerald-border: #a8dab5;

  --crimson: #c5221f;
  --crimson-stroke: #d93025;
  --crimson-soft: #fceceb;
  --crimson-border: #f2b8b5;

  /* BNB Chain Brand Mark Accent (Icon only) */
  --bnb-gold: #f0b90b;

  /* Neutral Chart Bar */
  --bar-clearnet: #d2d2d7;
  --bar-track: #f2f2f7;

  /* Typography */
  --font-sans: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI', sans-serif;
  --font-display: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', 'Segoe UI', sans-serif;
  --font-mono: ui-monospace, 'SFMono-Regular', 'JetBrains Mono', Menlo, Consolas, monospace;

  /* Radii */
  --radius-xs: 6px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 999px;
}
```

## Controls, Accessibility & Motion

- **Focus & Keyboard**: Instant `2px solid var(--accent)` `:focus-visible` outline (`outline-offset: 2px`) on all interactive controls. Full keyboard navigation across flow pills, inspector controls, and native modal `<dialog>`.
- **Motion**: GPU-composited 60fps packet routing along the 5-hop Sphinx path and instant crimson deflection feedback on leak simulation (`transform` and `opacity` only; never `transition: all`, never animating `width`, `height`, `top`, or `left`). Complete static halt under `@media (prefers-reduced-motion: reduce)`.
- **Responsive**: `overflow-x: clip` on `html`, `body`, and root shell. Clean zero-overflow layouts verified at `1440x900`, `390x844`, and `360x800`.
