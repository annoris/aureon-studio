<p align="center">
  <img src="aureon/logo.svg" alt="Aureon Studio" width="320" />
</p>

<h1 align="center">Aureon Studio</h1>

<p align="center">
  <strong>Architectural WebGL &amp; Motion Showcase — Interactive 3D Spatial Storytelling with Web3 Solana Sponsorship</strong>
</p>

<p align="center">
  <a href="https://annoris.github.io/aureon-studio/">
    <img src="https://img.shields.io/badge/%F0%9F%9A%80%20Launch%20Live%20Interactive%20Demo-%E2%86%92%20annoris.github.io%2Faureon--studio-ff785a?style=for-the-badge&labelColor=140d26" alt="Launch Live Interactive Demo" />
  </a>
</p>

<p align="center">
  <a href="https://annoris.github.io/aureon-studio/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-ff785a?style=flat-square&logo=githubpages&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/WebGL-Three.js%20%2B%20GLB%20%2B%20Draco-38254f?style=flat-square" alt="WebGL Three.js" />
  <img src="https://img.shields.io/badge/Motion-Lenis%20%2B%20GSAP%20Scroll-140d26?style=flat-square" alt="Motion Engineering" />
  <img src="https://img.shields.io/badge/Sponsor-Solana%20SOL%20%2F%20USDC-9945FF?style=flat-square&logo=solana&logoColor=white" alt="Solana Sponsorship" />
  <img src="https://img.shields.io/badge/Verified-Playwright%201440px%20%26%20390px-22D3EE?style=flat-square" alt="Playwright Verified" />
</p>

<p align="center">
  <a href="https://annoris.github.io/aureon-studio/"><strong>🚀 Launch Live Interactive Demo → https://annoris.github.io/aureon-studio/</strong></a>
</p>

---

## Interactive Showcase Preview

<p align="center">
  <img src="aureon/aureon-studio-linkedin-demo.gif" alt="Aureon Studio Interactive 3D Walkthrough & Solana Sponsorship Modal" width="100%" />
</p>

---

## Highlights & Experience Engineering

- **Real-Time 3D Architectural Canvas** — Draco-compressed `.glb` architectural models (`the-space.glb`, `the-area.glb`, `about.glb`), custom LUT color grading (`lut.cube` / `lut.png`), and scroll-synchronized camera choreography.
- **Kinetic Typography & Fluid Motion** — Smooth inertia scrolling, bespoke cursor telemetry, editorial reveal transitions, and full `prefers-reduced-motion` accessibility support.
- **Multi-Route Static SPA Architecture** — Seamless client-side routing across **Intro (`/`)**, **The Space (`/the-space/`)**, **The Area (`/the-area/`)**, **About (`/about/`)**, and **Contacts (`/contacts/`)** served statically under `/aureon-studio/` with zero external backend dependencies.
- **Standout `Sponsor [SOL]` Web3 Integration** — Hydration-safe floating pill mounted outside `#__next` with a 3.6s animated diagonal glass shimmer sweep and a split-pane Solana Sponsorship & Contribution Verification Modal (Solana Mainnet QR, verified treasury address with one-click copy, Solana Pay deep link, Solscan verification, and a 3-step live Tx-to-GitHub proof workflow).
- **Playwright-Verified Cross-Device Polish** — Audited at Desktop (`1440×900`) and Mobile (`390×844`) across all core routes with **0 broken images**, **0 HTTP 404s**, **0 page errors**, and **0 horizontal overflow**.

---

## System Architecture

```mermaid
flowchart LR
    U["Visitor Browser (Desktop 1440px / Mobile 390px)"] --> GHP["GitHub Pages (/aureon-studio/)"]
    GHP --> HTML["Static Pre-Rendered Routes (/, /the-space/, /the-area/, /about/, /contacts/)"]
    GHP --> RUNTIME["Next.js Client Runtime + BasePath Router (/aureon-studio)"]
    RUNTIME --> DATA["Static JSON Payloads (_next/data/*.json)"]
    RUNTIME --> WEBGL["WebGL 3D Pipeline (Draco + GLB Models + LUT Shaders)"]
    GHP --> SOL["Standalone Hydration-Safe Overlay (brand/sponsor-sol.js & .css)"]
    SOL --> QR["Solana Mainnet QR + Treasury Copy"]
    SOL --> VERIFY["Live Solscan Tx Preview → GitHub Verification Issue"]
```

For full runtime, asset-prefixing, and verification details, see [`ARCHITECTURE.md`](ARCHITECTURE.md).

---

## Curated Showcase Note

This `main` branch hosts the curated documentation, brand assets, architecture overview, and interactive walkthrough preview for **Aureon Studio**. The compiled, basePath-patched static production bundle is published separately on the `gh-pages` branch and served live at **[https://annoris.github.io/aureon-studio/](https://annoris.github.io/aureon-studio/)**.
