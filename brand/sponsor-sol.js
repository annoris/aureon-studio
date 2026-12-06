/* Aureon Studio — Standout Sponsor [SOL] Trigger & Split-Pane Solana Modal
 * Mounts directly onto document.body (outside #__next) so React hydration
 * and Next.js client-side routing never touch or unmount it.
 */
(function () {
  "use strict";

  if (window.__AUREON_SPONSOR_SOL_MOUNTED__) return;
  window.__AUREON_SPONSOR_SOL_MOUNTED__ = true;

  const WALLET = "3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm";
  const SOLSCAN_ACCOUNT = "https://solscan.io/account/" + WALLET;
  const SOLANA_PAY_URI =
    "solana:" +
    WALLET +
    "?label=Aureon%20Studio&message=Aureon%20Studio%20Open-Source%20Sponsorship";
  const GITHUB_ISSUES_NEW = "https://github.com/annoris/aureon-studio/issues/new";
  const QR_PATH = "/aureon-studio/brand/solana-qr.png";

  function extractTxSignature(raw) {
    const val = (raw || "").trim();
    if (!val) return "";
    // Match Solscan / Solana Explorer / SolanaFM URLs
    const urlMatch = val.match(/\/tx\/([1-9A-HJ-NP-Za-km-z]{32,120})/);
    if (urlMatch) return urlMatch[1];
    // Match raw Base58 signature (typically 87-88 chars, allow 32-120 for testing/shorter hashes)
    const clean = val.replace(/\s+/g, "");
    if (/^[1-9A-HJ-NP-Za-km-z]{32,120}$/.test(clean)) return clean;
    return "";
  }

  function mount() {
    if (!document.body || document.getElementById("aureon-sol-trigger")) return;

    // 1. Standout Sponsor [SOL] Trigger Button
    const trigger = document.createElement("button");
    trigger.id = "aureon-sol-trigger";
    trigger.type = "button";
    trigger.className = "aureon-sol-trigger";
    trigger.setAttribute("aria-label", "Sponsor Aureon Studio with Solana");
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", "aureon-sol-modal");
    trigger.setAttribute("data-cursor-prevent", "true");
    trigger.innerHTML =
      '<svg class="aureon-sol-trigger__icon" viewBox="0 0 397.7 311.7" aria-hidden="true" focusable="false">' +
      "<defs>" +
      '<linearGradient id="aureonSolGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#ff785a"/>' +
      '<stop offset="52%" stop-color="#22D3EE"/>' +
      '<stop offset="100%" stop-color="#9945FF"/>' +
      "</linearGradient>" +
      "</defs>" +
      '<path fill="url(#aureonSolGrad)" d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z"/>' +
      '<path fill="url(#aureonSolGrad)" d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z"/>' +
      '<path fill="url(#aureonSolGrad)" d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z"/>' +
      "</svg>" +
      '<span class="aureon-sol-trigger__label">Sponsor</span>' +
      '<span class="aureon-sol-trigger__pill">SOL</span>';

    // 2. Split-Pane Solana Modal Backdrop
    const backdrop = document.createElement("div");
    backdrop.id = "aureon-sol-backdrop";
    backdrop.className = "aureon-sol-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.setAttribute("data-cursor-prevent", "true");
    backdrop.innerHTML =
      '<div id="aureon-sol-modal" class="aureon-sol-modal" role="dialog" aria-modal="true" aria-labelledby="aureon-sol-title">' +
      '<button type="button" class="aureon-sol-close" id="aureon-sol-close" aria-label="Close Solana sponsorship modal">&times;</button>' +
      // Left Column
      '<div class="aureon-sol-left">' +
      '<div class="aureon-sol-network-badge">' +
      '<svg width="13" height="11" viewBox="0 0 397.7 311.7" aria-hidden="true">' +
      '<path fill="#22D3EE" d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z"/>' +
      '<path fill="#ff785a" d="M64.6 3.8C67.1 1.4 70.4 0 73.8 0h317.4c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z"/>' +
      '<path fill="#9945FF" d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z"/>' +
      "</svg>" +
      "<span>SOLANA MAINNET · SOL / USDC</span>" +
      "</div>" +
      '<div class="aureon-sol-qr-card">' +
      '<img id="aureon-sol-qr-img" src="' +
      QR_PATH +
      '" alt="Aureon Studio Solana Treasury QR Code" width="224" height="224" loading="eager"/>' +
      "</div>" +
      '<p class="aureon-sol-scan-help">Scan with Phantom, Solflare, Backpack, or any Solana Pay compatible wallet to sponsor directly on-chain.</p>' +
      "</div>" +
      // Right Column
      '<div class="aureon-sol-right">' +
      "<div>" +
      '<p class="aureon-sol-eyebrow">WEB3 SPONSORSHIP &amp; OPEN-SOURCE ACCESS</p>' +
      '<h2 id="aureon-sol-title" class="aureon-sol-title">SUPPORT AUREON STUDIO WITH SOLANA</h2>' +
      '<p class="aureon-sol-subtitle">Back interactive 3D architectural web engineering and unlock direct contributor recognition in the Aureon Studio repository.</p>' +
      "</div>" +
      // Verified Wallet Card
      '<div class="aureon-sol-wallet-box">' +
      '<div class="aureon-sol-wallet-meta">' +
      '<span class="aureon-sol-wallet-label">Official Solana Treasury</span>' +
      '<span class="aureon-sol-verified-badge">&#10003; VERIFIED</span>' +
      "</div>" +
      '<div class="aureon-sol-wallet-row">' +
      '<code id="aureon-sol-address" class="aureon-sol-address">' +
      WALLET +
      "</code>" +
      '<button type="button" id="aureon-sol-copy" class="aureon-sol-copy-btn">Copy Address</button>' +
      "</div>" +
      "</div>" +
      // Primary Actions
      '<div class="aureon-sol-actions">' +
      '<a class="aureon-sol-btn-primary" href="' +
      SOLANA_PAY_URI +
      '">Open in Solana Wallet &rarr;</a>' +
      '<a class="aureon-sol-btn-secondary" href="' +
      SOLSCAN_ACCOUNT +
      '" target="_blank" rel="noopener noreferrer">Verify on Solscan &#8599;</a>' +
      "</div>" +
      // 3-Step Contribution Verification Flow
      '<div class="aureon-sol-verify">' +
      '<div class="aureon-sol-steps">' +
      '<div class="aureon-sol-step"><strong>01 · Transfer</strong>Send SOL or USDC to the verified address.</div>' +
      '<div class="aureon-sol-step"><strong>02 · Paste Tx</strong>Paste your signature or Solscan URL below.</div>' +
      '<div class="aureon-sol-step"><strong>03 · Verify</strong>Open a pre-filled GitHub verification issue.</div>' +
      "</div>" +
      '<div class="aureon-sol-form" id="aureon-sol-form">' +
      '<div class="aureon-sol-form-grid">' +
      '<div class="aureon-sol-field">' +
      '<label for="aureon-sol-gh">GitHub Username (optional)</label>' +
      '<input id="aureon-sol-gh" type="text" placeholder="@yourhandle" autocomplete="off"/>' +
      "</div>" +
      '<div class="aureon-sol-field">' +
      '<label for="aureon-sol-tx">Solana Tx Signature or Solscan URL *</label>' +
      '<input id="aureon-sol-tx" type="text" placeholder="5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp..." autocomplete="off"/>' +
      "</div>" +
      "</div>" +
      '<div id="aureon-sol-tx-preview" class="aureon-sol-tx-preview">' +
      "<span>Live Solscan Proof:</span>" +
      '<a id="aureon-sol-tx-link" href="#" target="_blank" rel="noopener noreferrer"></a>' +
      "</div>" +
      '<p id="aureon-sol-error" class="aureon-sol-error" role="alert"></p>' +
      '<button type="button" id="aureon-sol-submit" class="aureon-sol-submit">Submit Contribution Proof on GitHub &rarr;</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";

    document.body.appendChild(trigger);
    document.body.appendChild(backdrop);

    const closeBtn = document.getElementById("aureon-sol-close");
    const copyBtn = document.getElementById("aureon-sol-copy");
    const ghInput = document.getElementById("aureon-sol-gh");
    const txInput = document.getElementById("aureon-sol-tx");
    const txPreview = document.getElementById("aureon-sol-tx-preview");
    const txLink = document.getElementById("aureon-sol-tx-link");
    const errEl = document.getElementById("aureon-sol-error");
    const submitBtn = document.getElementById("aureon-sol-submit");

    function openModal() {
      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.documentElement.style.overflow = "hidden";
      setTimeout(function () {
        if (closeBtn) closeBtn.focus();
      }, 60);
    }

    function closeModal() {
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
      document.documentElement.style.overflow = "";
      trigger.focus();
    }

    trigger.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });

    // Copy Address -> Copied ✓
    let copyTimer = null;
    copyBtn.addEventListener("click", function () {
      function markCopied() {
        copyBtn.textContent = "Copied \u2713";
        copyBtn.classList.add("is-copied");
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          copyBtn.textContent = "Copy Address";
          copyBtn.classList.remove("is-copied");
        }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(WALLET).then(markCopied).catch(function () {
          fallbackCopy(WALLET);
          markCopied();
        });
      } else {
        fallbackCopy(WALLET);
        markCopied();
      }
    });

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch (_) {}
      document.body.removeChild(ta);
    }

    // Live Solscan Tx Preview
    function updateTxPreview() {
      errEl.textContent = "";
      const sig = extractTxSignature(txInput.value);
      if (sig) {
        const url = "https://solscan.io/tx/" + sig;
        txLink.href = url;
        txLink.textContent = url;
        txPreview.classList.add("is-visible");
      } else {
        txPreview.classList.remove("is-visible");
        txLink.href = "#";
        txLink.textContent = "";
      }
    }

    txInput.addEventListener("input", updateTxPreview);

    function handleProofSubmit() {
      const sig = extractTxSignature(txInput.value);
      if (!sig) {
        errEl.textContent = "Please enter a valid Solana transaction signature or Solscan URL.";
        txInput.focus();
        return;
      }
      const ghRaw = (ghInput.value || "").trim().replace(/^@/, "");
      const ghDisplay = ghRaw ? "@" + ghRaw : "Not provided";
      const solscanTxUrl = "https://solscan.io/tx/" + sig;

      const title = encodeURIComponent(
        "[Solana Sponsorship Verification] " + (ghRaw ? "@" + ghRaw : sig.slice(0, 10) + "...")
      );
      const body = encodeURIComponent(
        "### Aureon Studio — Solana Sponsorship Verification\n\n" +
          "- **GitHub Username:** " +
          ghDisplay +
          "\n" +
          "- **Treasury Address:** `" +
          WALLET +
          "`\n" +
          "- **Solana Transaction Signature:** `" +
          sig +
          "`\n" +
          "- **Solscan Proof:** " +
          solscanTxUrl +
          "\n\n" +
          "_Submitted via Aureon Studio Web3 Sponsorship Modal._\n"
      );

      const issueUrl = GITHUB_ISSUES_NEW + "?title=" + title + "&body=" + body;
      window.open(issueUrl, "_blank", "noopener,noreferrer");
    }

    submitBtn.addEventListener("click", handleProofSubmit);
    txInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleProofSubmit();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
