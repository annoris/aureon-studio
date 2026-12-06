<p align="center">
  <img src="aureon/logo.svg" alt="Aureon Studio" width="320" />
</p>

<h1 align="center">Aureon Studio</h1>

<p align="center">
  <strong>Real-Time 3D WebGL Architectural Storytelling &amp; Spatial Motion Engineering — Built for Aureon One</strong>
</p>

<p align="center">
  <a href="https://annoris.github.io/aureon-studio/">
    <img src="https://img.shields.io/badge/%F0%9F%9A%80%20Launch%20Live%20Interactive%203D%20Experience-%E2%86%92%20annoris.github.io%2Faureon--studio-ff785a?style=for-the-badge&labelColor=140d26" alt="Launch Live Interactive 3D Experience" />
  </a>
</p>

<p align="center">
  <a href="https://annoris.github.io/aureon-studio/"><img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-ff785a?style=flat-square&logo=githubpages&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/WebGL-Three.js%20%2B%20R3F%20%2B%20Draco-38254f?style=flat-square" alt="WebGL Three.js" />
  <img src="https://img.shields.io/badge/Motion-Lenis%20%2B%20GSAP%20Scroll-140d26?style=flat-square" alt="Motion Engineering" />
  <img src="https://img.shields.io/badge/Sponsor-Solana%20SOL%20%2F%20USDC-9945FF?style=flat-square&logo=solana&logoColor=white" alt="Solana Sponsorship" />
  <img src="https://img.shields.io/badge/QA%20Verified-Playwright%201440px%20%26%20390px-22D3EE?style=flat-square" alt="Playwright Verified" />
</p>

<p align="center">
  <a href="https://annoris.github.io/aureon-studio/"><strong>🚀 Launch Live Interactive 3D Experience → https://annoris.github.io/aureon-studio/</strong></a>
</p>

---

## Live Motion Preview

<p align="center">
  <img src="aureon/aureon-studio-linkedin-demo.gif" alt="Aureon Studio Interactive 3D Walkthrough & Solana Sponsorship Modal" width="100%" />
</p>

---

## Why I Built This

Most architectural showcases still ship as 40 MB PDF brochures or static hero carousels that flatten a building into a slideshow. When I sat down to build the digital flagship for **Aureon One** — a 28-story, 130-meter architectural landmark divided into three cantilevered volumes — I wanted visitors to *feel* the verticality, massing, and urban context directly in the browser, with zero plugins and zero backend servers.

Two craft decisions shaped almost everything you see:

1. **Spatial choreography over page-by-page layouts.** Instead of bolting a 3D embed onto a traditional marketing site, the WebGL canvas *is* the stage. Scroll velocity drives camera paths, volume reveals, and urban district flyovers via Lenis inertia scrolling and GSAP timelines, while each route swaps Draco-compressed `.glb` geometry seamlessly behind a stepped architectural curtain.
2. **Dark violet-obsidian (`#140d26`) + warm coral (`#ff785a`) color grading.** Architectural WebGL scenes often look clinical and flat under default sRGB tone mapping. Pairing a deep violet-obsidian canvas with coral rim lighting (`#ff785a`) and a custom post-processing LUT (`lut.png` / `lut.cube`) gave the glass facades, wireframe volumes, and arterial city roads a cohesive nocturnal warmth without crushing legibility on smaller laptop and phone displays.

Shipping it cleanly to static GitHub Pages under a subpath (`/aureon-studio/`) — and layering in a hydration-safe Web3 Solana sponsorship flow without breaking a single React tree or dropping a frame — turned into a fun systems-engineering puzzle. Everything below is captured straight from the live deployment.

---

## Visual Walkthrough (Live Screenshots)

All six screenshots below were captured directly from the live production site at `https://annoris.github.io/aureon-studio/` via Playwright after WebGL scenes, custom fonts, and intro camera animations settled.

| 01 · Homepage 3D Landmark Hero (`1440×900`) | 02 · The Space — Three Volumes (`1440×900`) |
| :---: | :---: |
| <img src="aureon/01-hero-3d-landmark.png" alt="Homepage 3D WebGL Landmark Hero" width="100%" /> | <img src="aureon/02-the-space-3d.png" alt="The Space 3D Architectural Volumes" width="100%" /> |
| **Landing canvas (`/`):** Real-time 3D lit tower silhouette with coral edge bloom, kinetic `Change is Aureon One` typography, scroll cue, and the floating `Sponsor [SOL]` trigger aligned with the `NAV` header. | **Spatial breakdown (`/the-space/`):** Loads `the-space.glb` to showcase the tower's three stacked architectural volumes (Podium, Interlayer, View) as luminous 3D wireframes with 360° panoramic narrative copy. |

| 03 · The Area — Urban District (`1440×900`) | 04 · About — Vision & Architecture (`1440×900`) |
| :---: | :---: |
| <img src="aureon/03-the-area-3d.png" alt="The Area 3D Urban District Map" width="100%" /> | <img src="aureon/04-about-architecture.png" alt="About Aureon Architectural Grid" width="100%" /> |
| **Urban network (`/the-area/`):** Renders `the-area.glb` — an extruded 3D city massing model threaded with coral arterial transit corridors showing how Aureon One anchors the surrounding district. | **Design philosophy (`/about/`):** Switches to `about.glb` with crisp architectural perspective lines, subtle red core accents, and editorial storytelling around longevity and sustainable design. |

| 05 · Solana Sponsorship Modal (`1440×900`) | 06 · Mobile Responsive View (`390×844`) |
| :---: | :---: |
| <img src="aureon/05-solana-sponsorship-modal.png" alt="Solana Sponsorship Split-Pane Modal" width="100%" /> | <img src="aureon/06-mobile-responsive.png" alt="Mobile Responsive 390x844 Layout" width="230" /> |
| **Web3 sponsorship overlay:** Clicking `Sponsor [SOL]` opens a hydration-safe split-pane modal over the live 3D scene — Solana Mainnet QR (`SOL / USDC`), verified treasury address with one-click copy, Solana Pay URI, Solscan check, and a 3-step Tx proof workflow. | **Mobile polish (`390×844`):** On narrow touch viewports, `Sponsor [SOL]` tucks cleanly beneath the `NAV` bars with zero logo collision, `0px` horizontal overflow, and full 3D tower rendering underneath. |

---

## Under the Hood — Real Engineering Notes

These are the actual technical trade-offs and debugging stories behind keeping a heavy 3D Next.js site fast, static, and error-free on GitHub Pages.

<details>
<summary><strong>1. 3D WebGL, Draco Geometry &amp; LUT Color Pipeline</strong></summary>

- **Three.js + React Three Fiber + Draco decoding:** Each major narrative route loads its own Draco-compressed `.glb` scene (`the-space.glb`, `the-area.glb`, `about.glb`) so visitors don't pay the full geometry download cost up front on `/`. Local Draco WASM/JS decoders are bundled inside the static export rather than fetched from a third-party CDN, eliminating external CORS or availability failures.
- **Custom LUT color grading (`lut.png` / `lut.cube`):** Post-processing runs a dedicated color lookup table to lock the `#140d26` obsidian shadows and `#ff785a` coral highlights consistently across hardware GPUs and software WebGL fallbacks.
- **Ambient spatial audio (`music.mp3`) &amp; motion respect:** Stereo ambient sound is user-togglable from the bottom-right equalizer bars (never auto-blasting on load), and all scroll/shimmer transitions honor `prefers-reduced-motion: reduce`.

</details>

<details>
<summary><strong>2. Shipping a Pre-Rendered Next.js 3D App to Static GitHub Pages (<code>/aureon-studio/</code>)</strong></summary>

GitHub Pages project sites serve from `/<repo>/` rather than `/`, which normally breaks pre-rendered Next.js bundles in five different places at once. Rather than standing up a Node server, I built a deterministic post-export patching pipeline that rewrites every runtime layer to `/aureon-studio/`:

| Runtime Layer | What Broke at `/` → How It Was Fixed |
| :--- | :--- |
| **Webpack Chunk (`webpack-*.js`)** | Dynamic chunks tried to fetch from `/_next/` → Patched Webpack's runtime public path `r.p = "/aureon-studio/_next/"` and stubbed legacy analytics to `/aureon-studio/disabled-analytics.js`. |
| **Next.js Router (`main-*.js`)** | Client-side route transitions stripped the repo prefix → Bound `addBasePath`, `removeBasePath`, `hasBasePath`, `this.basePath`, and `assetPrefix` directly to `/aureon-studio`. |
| **App Runtime (`pages/_app-*.js`)** | Draco decoders, `.glb` models, textures, LUTs, and audio 404'd → Prefixed all WebGL/media asset resolvers with `/aureon-studio`. |
| **CSS (`_next/static/css/*.css`)** | `@font-face` and background `url(...)` rules resolved against domain root → Rewrote `/_next/static/media/...`, `/assets/...`, and `/media/...` URLs. |
| **GitHub Pages Quirks** | Jekyll silently strips underscore-prefixed `_next/` folders and breaks deep-link refreshes → Added `.nojekyll` at root plus a `404.html` SPA fallback mirror of `index.html`. |

The result: **0 HTTP 404s** across all five routes on a 100% static CDN with zero server maintenance.

</details>

<details>
<summary><strong>3. Why the <code>Sponsor [SOL]</code> Layer Lives Outside <code>#__next</code></strong></summary>

Injecting custom interactive UI directly into a pre-rendered Next.js tree is a classic trap: the moment React hydrates or you navigate between `/`, `/the-space/`, and `/the-area/`, React either throws a hydration mismatch error or unmounts your widget.

To make `Sponsor [SOL]` bulletproof:
- **Isolated vanilla JS/CSS island (`brand/sponsor-sol.js` &amp; `brand/sponsor-sol.css`):** Mounts directly onto `document.body` outside `#__next`. React never touches it, hydration stays 100% clean, and the trigger + modal survive every client-side route transition intact.
- **Explicit `px` scale isolation:** Aureon's root stylesheet uses a responsive `10px` `rem` scaling strategy for fluid architectural typography. The sponsorship pill and modal declare explicit `px` typography and spacing so the modal never shrinks or balloons on ultrawide or mobile screens.
- **Crafted micro-interactions &amp; real Web3 utility:** Features the authentic 3-bar Solana SVG mark, a 3.6s diagonal glass shimmer sweep (`prefers-reduced-motion` safe), a high-contrast white-framed Mainnet QR code, one-click clipboard copy (`Copy Address` → `Copied ✓`) for `3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm`, a `solana:` Wallet Pay deep link, and a 3-step Base58 transaction verification form that previews `https://solscan.io/tx/<sig>` and opens a pre-filled GitHub verification issue.

</details>

<details>
<summary><strong>4. Responsive Layout &amp; Automated Playwright QA Scorecard</strong></summary>

Every deployment is audited end-to-end with Playwright across Desktop (`1440×900`) and Mobile (`390×844`) against a strict subpath server that returns `404` for any stray root-relative asset request:

| Verification Gate | Desktop (`1440×900`) | Mobile (`390×844`) | Status |
| :--- | :---: | :---: | :---: |
| **Core Routes Tested** (`/`, `/the-space/`, `/the-area/`, `/about/`, `/contacts/`) | `5 / 5` (`HTTP 200`) | `5 / 5` (`HTTP 200`) | **PASS** |
| **Broken Images (`naturalWidth === 0`)** | `0` | `0` | **PASS** |
| **HTTP 404 Asset / Chunk Errors** | `0` | `0` | **PASS** |
| **Uncaught Page / Console Errors** | `0` | `0` | **PASS** |
| **Horizontal Scroll Overflow** | `0px` | `0px` | **PASS** |
| **Header / Logo / `Sponsor [SOL]` Overlap** | `0` collisions | `0` collisions | **PASS** |
| **Modal Accessibility (`role="dialog"`, `Esc`, QR load)** | Verified | Verified | **PASS** |

</details>

---

## System Architecture

```mermaid
flowchart LR
    U["Visitor Browser<br/>Desktop 1440px / Mobile 390px"] --> GHP["GitHub Pages<br/>/aureon-studio/ (.nojekyll + 404.html)"]
    GHP --> HTML["Pre-Rendered Static Routes<br/>/, /the-space/, /the-area/, /about/, /contacts/"]
    GHP --> RUNTIME["Patched Next.js Client Runtime<br/>Webpack r.p + BasePath Router"]
    RUNTIME --> DATA["Static SSG Payloads<br/>_next/data/*.json"]
    RUNTIME --> WEBGL["3D WebGL Pipeline<br/>Three.js + Draco GLB + LUT + Audio"]
    GHP --> SOL["Hydration-Safe Web3 Island<br/>brand/sponsor-sol.js & .css (outside #__next)"]
    SOL --> QR["Solana Mainnet QR +<br/>Treasury Copy & Solana Pay"]
    SOL --> VERIFY["3-Step Base58 Tx Proof →<br/>Solscan Preview + GitHub Issue"]
```

For the full file-by-file patching table and QA gate specifications, see [`ARCHITECTURE.md`](ARCHITECTURE.md).

---

## Routes & Experience Map

| Route | Live URL | 3D Asset & Focus |
| :--- | :--- | :--- |
| **Intro / Hero** | [`/aureon-studio/`](https://annoris.github.io/aureon-studio/) | Illuminated 3D tower reveal, kinetic hero typography, scroll-to-explore entry |
| **The Space** | [`/aureon-studio/the-space/`](https://annoris.github.io/aureon-studio/the-space/) | `the-space.glb` — Three architectural volumes (Podium, Interlayer, View) |
| **The Area** | [`/aureon-studio/the-area/`](https://annoris.github.io/aureon-studio/the-area/) | `the-area.glb` — Extruded 3D urban district massing & coral transit arteries |
| **About** | [`/aureon-studio/about/`](https://annoris.github.io/aureon-studio/about/) | `about.glb` — Architectural vision, perspective grid & sustainability narrative |
| **Contacts** | [`/aureon-studio/contacts/`](https://annoris.github.io/aureon-studio/contacts/) | Direct studio inquiries & Aureon One project details |

---

## Public Showcase vs. Production Bundle

This repository uses a clean two-branch publishing model:

- **`main` branch (you are here)** — Curated engineering documentation (`README.md`, `ARCHITECTURE.md`), brand mark (`aureon/logo.svg`), animated demo (`aureon/aureon-studio-linkedin-demo.gif`), and all 6 live HD screenshots (`aureon/01-*.png`–`06-*.png`).
- **`gh-pages` branch** — Self-contained, basePath-patched static production build served live at **[https://annoris.github.io/aureon-studio/](https://annoris.github.io/aureon-studio/)**.

---

## Support & Contributing

If you enjoyed the 3D spatial engineering or the static-deployment patterns here and want to back open-source creative WebGL work:

- **Sponsor via Solana (`SOL` / `USDC`):** Click the **`Sponsor [SOL]`** button anywhere on the [live site](https://annoris.github.io/aureon-studio/), or send directly to the verified Solana Mainnet treasury:
  ```text
  3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm
  ```
  You can verify on [Solscan](https://solscan.io/account/3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm) and submit your transaction signature through the modal's 3-step verification flow to be credited in the repository.
- **Feedback & Bug Reports:** Found a WebGL edge case on a specific GPU/browser or have a suggestion for the motion pipeline? Open an issue in [`annoris/aureon-studio`](https://github.com/annoris/aureon-studio/issues).
