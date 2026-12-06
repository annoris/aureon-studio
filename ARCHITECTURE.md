# Aureon Studio — Architecture & Deployment Engineering

## 1. Deployment Topology

Aureon Studio uses a **two-branch GitHub showcase architecture**:

- **`main` branch** — Curated portfolio presentation (`README.md`, `ARCHITECTURE.md`, `aureon/logo.svg`, and `aureon/aureon-studio-linkedin-demo.gif`).
- **`gh-pages` branch** — Self-contained static production build deployed at `https://annoris.github.io/aureon-studio/` with `.nojekyll` and a `404.html` SPA fallback mirror of `index.html`.

```mermaid
flowchart TD
    A["Static Site Source"] --> B["Link & Telemetry Sanitization"]
    B --> C["BasePath Prefixing (/aureon-studio/)"]
    C --> D["Hydration-Safe Sponsor [SOL] Layer"]
    D --> E["Playwright Verification (1440x900 & 390x844)"]
    E --> F["gh-pages Branch (Live Production)"]
```

## 2. Static Subpath (`/aureon-studio/`) Runtime Patching

Because GitHub Pages project sites serve from `/<repo>/` rather than `/`, the static Next.js export is patched deterministically across all layers:

| Layer | Patch Applied |
| :--- | :--- |
| **HTML Routes (7 pages + `404.html`)** | Root-relative `href`, `src`, `srcSet`, and `poster` attributes prefixed with `/aureon-studio`; `__NEXT_DATA__` media/asset/brand paths prefixed; `sponsor-sol.css` & `sponsor-sol.js` injected. |
| **Stylesheets (`_next/static/css/*.css`)** | `url(/_next/static/media/...)`, `url(/assets/...)`, and `url(/media/...)` rewritten to `/aureon-studio/...`. |
| **Webpack Chunk (`webpack-*.js`)** | `r.p = "/aureon-studio/_next/"` public path and static no-op analytics stub `/aureon-studio/disabled-analytics.js`. |
| **Next.js Router (`main-*.js`)** | `addBasePath`, `removeBasePath`, `hasBasePath`, `this.basePath`, and `assetPrefix` bound to `/aureon-studio`. |
| **App Runtime (`pages/_app-*.js`)** | 3D Draco decoders, `.glb` models, textures, LUTs, audio, and video paths prefixed with `/aureon-studio`. |
| **SSG Data (`_next/data/**/*.json`)** | All media, asset, and brand references prefixed with `/aureon-studio`. |

## 3. Hydration-Safe Web3 Sponsorship Layer

To avoid any React reconciliation conflicts or loss of state during Next.js SPA route transitions, the **Sponsor [SOL]** UI (`brand/sponsor-sol.css` & `brand/sponsor-sol.js`) mounts directly onto `document.body` outside `#__next`:

- **Floating Header Trigger**: Aligned with Aureon's `--offset` and `--header-height` CSS variables on desktop (to the left of the `Nav` button) and positioned cleanly below the mobile header bar on `390px` viewports with zero overlap.
- **Split-Pane Solana Modal**:
  - **Left Pane**: `SOLANA MAINNET · SOL / USDC` badge, high-contrast white-framed QR code (`/aureon-studio/brand/solana-qr.png`), and wallet scan guidance.
  - **Right Pane**: Verified treasury address (`3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm`) with clipboard copy feedback (`Copy Address` → `Copied ✓`), Solana Pay URI launch, Solscan account verification, and a 3-step Base58 transaction proof form with live `https://solscan.io/tx/<sig>` preview and pre-filled GitHub Issue submission.
- **Accessibility & Motion**: Full `role="dialog"`, `aria-modal="true"`, Escape/backdrop dismissal, explicit `px` typography isolated from the `10px` root font-size scale, and `prefers-reduced-motion: reduce` support.

## 4. Quality & Verification Gates

Every build is verified against a strict static HTTP server that returns `404` for any request outside `/aureon-studio/`:

- **Legacy Link Audit**: Zero occurrences of legacy external domains, placeholder emails, or phone numbers across HTML, JSON, CSS, and JS.
- **Playwright E2E Matrix**: Verified across `/`, `/the-space/`, `/the-area/`, `/about/`, and `/contacts/` on both **Desktop (`1440×900`)** and **Mobile (`390×844`)** for HTTP `200`, `0` broken images, `0` HTTP `404` responses, `0` uncaught page errors, `0` horizontal overflow, and `0` UI overlap.
