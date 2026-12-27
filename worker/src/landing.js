export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Lekha — The pause button before your UPI PIN</title>
<meta name="description" content="Before you tap Buy Now, speak to Lekha for three seconds. Hear what it really costs in hours of your life and park impulses in a 24-hour Cool-Off Vault." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --paper: #FAF8F5;
    --sand: #F2EEE8;
    --hairline: #E6E0D6;
    --ink: #141413;
    --stone: #635E57;
    --terracotta: #D95D39;
    --terracotta-soft: #FDF0EC;
    --sage: #1F6E5C;
    --sage-soft: #EAF4F1;
    --gold: #C89B3C;
    --serif: 'Instrument Serif', Georgia, 'Times New Roman', serif;
    --sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
    --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
    --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html {
    scroll-behavior: smooth;
    background: var(--paper);
    color: var(--ink);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: clip;
  }

  body {
    background:
      radial-gradient(ellipse 80% 50% at 50% 0%, rgba(31, 110, 92, 0.045), transparent 65%),
      radial-gradient(ellipse 60% 40% at 85% 22%, rgba(217, 93, 57, 0.035), transparent 60%),
      var(--paper);
    color: var(--ink);
    min-height: 100vh;
    line-height: 1.55;
    overflow-x: clip;
  }

  .mono {
    font-family: var(--mono);
    font-variant-numeric: tabular-nums;
  }

  .serif {
    font-family: var(--serif);
    font-weight: 400;
  }

  .container {
    width: 100%;
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 24px;
  }

  /* ── Top Editorial Nav ─────────────────────────────────────────── */
  .topbar {
    position: sticky;
    top: 0;
    z-index: 40;
    background: rgba(250, 248, 245, 0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--hairline);
  }

  .topbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
    gap: 16px;
  }

  .wordmark {
    font-family: var(--serif);
    font-size: 30px;
    line-height: 1;
    letter-spacing: -0.02em;
    color: var(--ink);
    text-decoration: none;
    display: inline-flex;
    align-items: baseline;
    flex-shrink: 0;
  }

  .wordmark .dot {
    color: var(--terracotta);
  }

  .nav-right {
    display: flex;
    align-items: center;
    gap: 24px;
    flex-shrink: 0;
  }

  .nav-link {
    font-size: 14px;
    font-weight: 500;
    color: var(--stone);
    text-decoration: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px 0;
    transition: color 0.2s ease;
    font-family: var(--sans);
    white-space: nowrap;
  }

  .nav-link:hover { color: var(--ink); }

  .nav-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 38px;
    padding: 0 18px;
    border-radius: 999px;
    background: var(--ink);
    color: var(--paper);
    font-size: 13.5px;
    font-weight: 600;
    border: 1px solid var(--ink);
    cursor: pointer;
    font-family: var(--sans);
    white-space: nowrap;
    transition: transform 0.2s var(--ease-spring), background 0.2s ease, box-shadow 0.2s ease;
  }

  .nav-pill:hover {
    background: #262523;
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(20, 20, 19, 0.14);
  }

  .nav-pill:active { transform: translateY(0) scale(0.98); }

  @media (max-width: 680px) {
    .container { padding: 0 18px; }
    .nav-hide-mobile { display: none; }
    .nav-right { gap: 14px; }
    .wordmark { font-size: 27px; }
    .nav-pill { height: 36px; padding: 0 14px; font-size: 13px; }
  }

  /* ── Hero — The Pause Button ───────────────────────────────────── */
  .hero {
    padding: 36px 0 80px;
  }

  .hero-header {
    text-align: center;
    max-width: 780px;
    margin: 0 auto 28px;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 20px;
  }

  .eyebrow-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--sage);
    box-shadow: 0 0 0 4px rgba(31, 110, 92, 0.15);
    animation: dotPulse 2.8s ease-in-out infinite;
  }

  .hero-title {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(46px, 7.2vw, 84px);
    line-height: 0.98;
    letter-spacing: -0.025em;
    color: var(--ink);
    margin-bottom: 22px;
  }

  .hero-title em {
    font-style: italic;
    color: var(--terracotta);
  }

  .hero-sub {
    font-size: clamp(15.5px, 1.8vw, 18px);
    line-height: 1.62;
    color: var(--stone);
    max-width: 620px;
    margin: 0 auto;
  }

  /* ── Sculptural Breathing Voice Orb Stage ──────────────────────── */
  .pause-stage {
    max-width: 920px;
    margin: 0 auto;
    border-top: 1px solid var(--hairline);
    border-bottom: 1px solid var(--hairline);
    padding: 26px 0 32px;
    position: relative;
  }

  .stage-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 18px;
    gap: 12px;
    flex-wrap: wrap;
  }

  .stage-status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .stage-status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--sage);
    transition: background 0.35s ease, box-shadow 0.35s ease;
  }

  .pause-stage[data-state="impulse"] .stage-status-dot {
    background: var(--terracotta);
    box-shadow: 0 0 0 5px rgba(217, 93, 57, 0.18);
  }

  .pause-stage[data-state="locked"] .stage-status-dot {
    background: var(--sage);
    box-shadow: 0 0 0 5px rgba(31, 110, 92, 0.2);
  }

  .orb-arena {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    padding: 4px 0 20px;
  }

  .orb-shell {
    position: relative;
    width: 216px;
    height: 216px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  .orb-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 1px solid rgba(31, 110, 92, 0.22);
    transition: border-color 0.5s ease, transform 0.6s var(--ease-spring), opacity 0.4s ease;
    animation: orbRingBreath 5.2s ease-in-out infinite;
  }

  .orb-ring-2 {
    inset: -16px;
    border-style: dashed;
    border-color: rgba(20, 20, 19, 0.09);
    animation: orbSpinSlow 42s linear infinite;
  }

  .orb-halo {
    position: absolute;
    inset: 14px;
    border-radius: 50%;
    background: radial-gradient(circle at 38% 35%, rgba(31, 110, 92, 0.32), rgba(31, 110, 92, 0.09) 62%, transparent 75%);
    filter: blur(14px);
    transition: background 0.55s ease, transform 0.55s var(--ease-spring);
    animation: orbBreath 4.6s ease-in-out infinite;
  }

  .orb-core {
    position: relative;
    width: 152px;
    height: 152px;
    border-radius: 50%;
    background:
      radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.92), rgba(234, 244, 241, 0.88) 42%, rgba(31, 110, 92, 0.26) 100%);
    border: 1px solid rgba(31, 110, 92, 0.32);
    box-shadow:
      inset 0 2px 14px rgba(255, 255, 255, 0.9),
      0 18px 42px rgba(31, 110, 92, 0.14);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: all 0.55s var(--ease-spring);
    animation: orbCoreBreath 4.6s ease-in-out infinite;
  }

  .orb-shell:hover .orb-core {
    transform: scale(1.03);
  }

  /* Impulse state (Terracotta Heat) */
  .pause-stage[data-state="impulse"] .orb-ring {
    border-color: rgba(217, 93, 57, 0.38);
    animation: orbRingImpulse 1.6s ease-in-out infinite;
  }

  .pause-stage[data-state="impulse"] .orb-halo {
    background: radial-gradient(circle at 40% 35%, rgba(217, 93, 57, 0.42), rgba(217, 93, 57, 0.12) 62%, transparent 76%);
    transform: scale(1.12);
  }

  .pause-stage[data-state="impulse"] .orb-core {
    background:
      radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.92), rgba(253, 240, 236, 0.92) 44%, rgba(217, 93, 57, 0.34) 100%);
    border-color: rgba(217, 93, 57, 0.45);
    box-shadow:
      inset 0 2px 14px rgba(255, 255, 255, 0.85),
      0 20px 46px rgba(217, 93, 57, 0.2);
  }

  /* Locked state (Deep Forest Sage Halo) */
  .pause-stage[data-state="locked"] .orb-ring {
    border-color: rgba(31, 110, 92, 0.55);
    transform: scale(1.04);
  }

  .pause-stage[data-state="locked"] .orb-halo {
    background: radial-gradient(circle at 38% 35%, rgba(31, 110, 92, 0.46), rgba(31, 110, 92, 0.14) 64%, transparent 76%);
    transform: scale(1.08);
  }

  .pause-stage[data-state="locked"] .orb-core {
    background:
      radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.96), rgba(234, 244, 241, 0.96) 48%, rgba(31, 110, 92, 0.4) 100%);
    border-color: rgba(31, 110, 92, 0.6);
    box-shadow:
      inset 0 2px 16px rgba(255, 255, 255, 0.95),
      0 22px 50px rgba(31, 110, 92, 0.24);
  }

  /* 9-bar organic voice wave inside the orb */
  .orb-wave {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    height: 44px;
    transition: opacity 0.25s ease;
  }

  .orb-bar {
    width: 3.5px;
    height: 10px;
    border-radius: 99px;
    background: var(--sage);
    transition: background 0.35s ease, height 0.25s ease;
    opacity: 0.72;
  }

  .pause-stage[data-state="impulse"] .orb-bar {
    background: var(--terracotta);
    opacity: 0.95;
  }

  .pause-stage[data-speaking="true"] .orb-bar {
    animation: voiceBar 0.75s ease-in-out infinite alternate;
  }

  .orb-bar:nth-child(1) { height: 10px; animation-delay: 0.05s; }
  .orb-bar:nth-child(2) { height: 18px; animation-delay: 0.16s; }
  .orb-bar:nth-child(3) { height: 26px; animation-delay: 0.28s; }
  .orb-bar:nth-child(4) { height: 34px; animation-delay: 0.08s; }
  .orb-bar:nth-child(5) { height: 40px; animation-delay: 0.22s; }
  .orb-bar:nth-child(6) { height: 34px; animation-delay: 0.34s; }
  .orb-bar:nth-child(7) { height: 24px; animation-delay: 0.14s; }
  .orb-bar:nth-child(8) { height: 16px; animation-delay: 0.26s; }
  .orb-bar:nth-child(9) { height: 10px; animation-delay: 0.04s; }

  .orb-lock-view {
    display: none;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    color: var(--sage);
  }

  .pause-stage[data-state="locked"] .orb-wave { display: none; }
  .pause-stage[data-state="locked"] .orb-lock-view { display: flex; animation: popIn 0.45s var(--ease-bounce); }

  .orb-countdown {
    font-family: var(--mono);
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--sage);
  }

  .orb-caption {
    margin-top: 14px;
    font-family: var(--mono);
    font-size: 11.5px;
    color: var(--stone);
    letter-spacing: 0.02em;
    text-align: center;
    min-height: 18px;
  }

  /* ── Impulse Pills & Persona Segmented Control ─────────────────── */
  .controls-stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    margin-bottom: 32px;
  }

  .impulse-pills {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }

  .impulse-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    border-radius: 999px;
    background: var(--paper);
    border: 1px solid var(--hairline);
    color: var(--ink);
    font-family: var(--sans);
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.24s var(--ease-spring);
  }

  .impulse-pill .amt {
    font-family: var(--mono);
    font-size: 13px;
    font-weight: 600;
    color: var(--terracotta);
  }

  .impulse-pill:hover {
    border-color: var(--terracotta);
    background: var(--terracotta-soft);
    transform: translateY(-1px);
  }

  .impulse-pill.active {
    background: var(--ink);
    color: var(--paper);
    border-color: var(--ink);
    box-shadow: 0 8px 20px rgba(20, 20, 19, 0.14);
  }

  .impulse-pill.active .amt {
    color: #F4A288;
  }

  .persona-seg {
    display: inline-flex;
    flex-wrap: wrap;
    justify-content: center;
    padding: 4px;
    border-radius: 999px;
    background: var(--sand);
    border: 1px solid var(--hairline);
    gap: 4px;
  }

  .persona-btn {
    padding: 7px 14px;
    border-radius: 999px;
    border: none;
    background: transparent;
    color: var(--stone);
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.22s var(--ease-spring);
  }

  .persona-btn:hover { color: var(--ink); }

  .persona-btn.active {
    background: var(--paper);
    color: var(--ink);
    box-shadow: 0 2px 8px rgba(20, 20, 19, 0.08);
    font-weight: 600;
  }

  /* ── 3 Reality Numbers (Editorial Hairline Strip) ──────────────── */
  .reality-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid var(--hairline);
    border-bottom: 1px solid var(--hairline);
    margin-bottom: 28px;
  }

  .reality-cell {
    padding: 22px 16px;
    text-align: center;
    position: relative;
  }

  .reality-cell + .reality-cell {
    border-left: 1px solid var(--hairline);
  }

  .reality-num {
    font-family: var(--mono);
    font-size: clamp(24px, 3.6vw, 38px);
    font-weight: 600;
    letter-spacing: -0.03em;
    color: var(--ink);
    line-height: 1.1;
    margin-bottom: 6px;
  }

  .reality-num.heat { color: var(--terracotta); }
  .reality-num.sage { color: var(--sage); }

  .reality-label {
    font-size: 12.5px;
    color: var(--stone);
  }

  @media (max-width: 640px) {
    .reality-grid {
      grid-template-columns: 1fr;
    }
    .reality-cell + .reality-cell {
      border-left: none;
      border-top: 1px solid var(--hairline);
    }
    .reality-cell {
      padding: 16px 12px;
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      text-align: left;
    }
    .reality-num { margin-bottom: 0; font-size: 24px; }
  }

  /* ── Spoken Persona Transcript & Vault Action ──────────────────── */
  .voice-readout {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 24px;
    align-items: center;
  }

  .voice-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }

  .voice-tag {
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--terracotta);
    background: var(--terracotta-soft);
    padding: 3px 9px;
    border-radius: 999px;
  }

  .pause-stage[data-state="locked"] .voice-tag {
    color: var(--sage);
    background: var(--sage-soft);
  }

  .replay-btn {
    background: none;
    border: none;
    font-family: var(--mono);
    font-size: 11.5px;
    color: var(--stone);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 2px 6px;
    border-radius: 6px;
    transition: color 0.2s ease, background 0.2s ease;
  }

  .replay-btn:hover { color: var(--ink); background: var(--sand); }

  .voice-local {
    font-family: var(--serif);
    font-size: clamp(22px, 2.7vw, 29px);
    line-height: 1.28;
    color: var(--ink);
    margin-bottom: 6px;
  }

  .voice-gloss {
    font-size: 13.5px;
    color: var(--stone);
    line-height: 1.5;
  }

  .vault-action-col {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
    min-width: 240px;
  }

  .lock-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 14px 24px;
    border-radius: 999px;
    background: var(--terracotta);
    color: #FFFFFF;
    font-family: var(--sans);
    font-size: 14.5px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 10px 26px rgba(217, 93, 57, 0.26);
    transition: transform 0.22s var(--ease-spring), background 0.25s ease, box-shadow 0.25s ease;
  }

  .lock-btn:hover {
    background: #C44E2C;
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(217, 93, 57, 0.32);
  }

  .lock-btn:active { transform: translateY(0) scale(0.98); }

  .lock-btn.is-locked {
    background: var(--sage);
    box-shadow: 0 10px 26px rgba(31, 110, 92, 0.24);
  }

  .lock-btn.is-locked:hover {
    background: #185A4B;
  }

  .xp-badge {
    display: none;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 999px;
    background: var(--sage-soft);
    border: 1px solid rgba(31, 110, 92, 0.25);
    color: var(--sage);
    font-family: var(--mono);
    font-size: 12.5px;
    font-weight: 600;
  }

  .xp-badge.show {
    display: inline-flex;
    animation: popIn 0.45s var(--ease-bounce);
  }

  @media (max-width: 820px) {
    .voice-readout {
      grid-template-columns: 1fr;
      gap: 20px;
    }
    .vault-action-col {
      align-items: stretch;
      min-width: 0;
    }
    .lock-btn { width: 100%; }
    .xp-badge { justify-content: center; }
  }

  /* ── Editorial Manifesto Band (Zero Cards) ─────────────────────── */
  .manifesto {
    background: var(--sand);
    border-top: 1px solid var(--hairline);
    border-bottom: 1px solid var(--hairline);
    padding: 88px 0;
  }

  .manifesto-head {
    max-width: 780px;
    margin-bottom: 52px;
  }

  .manifesto-title {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(42px, 6vw, 72px);
    line-height: 1.02;
    letter-spacing: -0.02em;
    color: var(--ink);
  }

  .manifesto-title em {
    font-style: italic;
    color: var(--terracotta);
  }

  .contrast-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-top: 1px solid var(--hairline);
  }

  .contrast-col {
    padding: 36px 40px 8px 0;
  }

  .contrast-col + .contrast-col {
    padding: 36px 0 8px 40px;
    border-left: 1px solid var(--hairline);
  }

  .contrast-kicker {
    font-family: var(--mono);
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 14px;
    color: var(--stone);
  }

  .contrast-kicker.sage { color: var(--sage); }

  .contrast-heading {
    font-family: var(--serif);
    font-size: clamp(28px, 3vw, 36px);
    line-height: 1.15;
    color: var(--ink);
    margin-bottom: 18px;
  }

  .contrast-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .contrast-list li {
    font-size: 15.5px;
    line-height: 1.6;
    color: var(--stone);
    padding-left: 20px;
    position: relative;
  }

  .contrast-list li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 10px;
    width: 8px;
    height: 1px;
    background: var(--stone);
  }

  .contrast-list.sage li { color: var(--ink); }
  .contrast-list.sage li::before {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    top: 9px;
    background: var(--sage);
  }

  @media (max-width: 760px) {
    .manifesto { padding: 64px 0; }
    .contrast-grid { grid-template-columns: 1fr; }
    .contrast-col { padding: 28px 0; }
    .contrast-col + .contrast-col {
      padding: 28px 0 8px;
      border-left: none;
      border-top: 1px solid var(--hairline);
    }
  }

  /* ── Zero-Form Living Runway Showcase ──────────────────────────── */
  .runway-section {
    padding: 96px 0;
  }

  .section-head {
    max-width: 680px;
    margin-bottom: 52px;
  }

  .section-title {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(38px, 5.4vw, 64px);
    line-height: 1.04;
    letter-spacing: -0.02em;
    margin-bottom: 14px;
  }

  .section-title em {
    font-style: italic;
    color: var(--sage);
  }

  .section-sub {
    font-size: 16px;
    color: var(--stone);
    line-height: 1.6;
  }

  .instruments-grid {
    display: grid;
    grid-template-columns: 1fr 1.15fr;
    border-top: 1px solid var(--hairline);
    border-bottom: 1px solid var(--hairline);
  }

  .instrument-panel {
    padding: 40px 36px 40px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .instrument-panel + .instrument-panel {
    padding: 40px 0 40px 40px;
    border-left: 1px solid var(--hairline);
    align-items: stretch;
    justify-content: space-between;
  }

  /* Precision SVG Runway Dial */
  .dial-wrap {
    position: relative;
    width: 268px;
    height: 268px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .dial-svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .dial-track {
    fill: none;
    stroke: var(--hairline);
    stroke-width: 8;
  }

  .dial-arc {
    fill: none;
    stroke: var(--sage);
    stroke-width: 8;
    stroke-linecap: round;
    transition: stroke-dashoffset 0.7s var(--ease-spring), stroke 0.4s ease;
  }

  .dial-arc.low { stroke: var(--terracotta); }

  .dial-center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 20px;
  }

  .dial-kicker {
    font-family: var(--mono);
    font-size: 10.5px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--stone);
    margin-bottom: 6px;
  }

  .dial-amount {
    font-family: var(--mono);
    font-size: 44px;
    font-weight: 600;
    letter-spacing: -0.04em;
    line-height: 1;
    color: var(--ink);
    margin-bottom: 6px;
  }

  .dial-sub {
    font-size: 12.5px;
    color: var(--stone);
  }

  .dial-footer {
    margin-top: 20px;
    font-family: var(--mono);
    font-size: 12px;
    color: var(--stone);
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .reset-link {
    background: none;
    border: none;
    color: var(--ink);
    font-family: var(--mono);
    font-size: 11.5px;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }

  /* Voice-Note Chips + Liquid-Wave Monthly Savings Vault */
  .voice-chips-label {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--stone);
    margin-bottom: 12px;
  }

  .voice-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 20px;
  }

  .voice-chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 15px;
    border-radius: 999px;
    background: var(--paper);
    border: 1px solid var(--hairline);
    color: var(--ink);
    font-family: var(--sans);
    font-size: 13.5px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.22s var(--ease-spring);
  }

  .voice-chip:hover {
    border-color: var(--ink);
    background: var(--sand);
    transform: translateY(-1px);
  }

  .voice-chip.save-chip {
    border-color: rgba(31, 110, 92, 0.35);
    background: var(--sage-soft);
    color: var(--sage);
  }

  .voice-chip.save-chip:hover {
    border-color: var(--sage);
    background: #DCEEE8;
  }

  .voice-chip:active { transform: scale(0.98); }

  .voice-log-feed {
    min-height: 54px;
    border-top: 1px solid var(--hairline);
    padding: 12px 0 18px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .log-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--mono);
    font-size: 12px;
    color: var(--stone);
    gap: 12px;
    animation: fadeSlide 0.35s var(--ease-spring);
  }

  .log-row .delta-spend { color: var(--terracotta); font-weight: 600; }
  .log-row .delta-save { color: var(--sage); font-weight: 600; }

  /* Sculpted Liquid-Wave Monthly Savings Vault */
  .vault-vessel {
    position: relative;
    height: 152px;
    border-radius: 20px;
    border: 1px solid var(--hairline);
    background: var(--paper);
    overflow: hidden;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 20px 22px;
  }

  .vault-liquid-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .wave-group {
    transition: transform 0.85s var(--ease-spring);
  }

  .wave-back {
    fill: rgba(31, 110, 92, 0.14);
    animation: waveDrift 7s linear infinite;
  }

  .wave-front {
    fill: rgba(31, 110, 92, 0.24);
    animation: waveDriftReverse 5.2s linear infinite;
  }

  .vault-info {
    position: relative;
    z-index: 2;
  }

  .vault-kicker {
    font-family: var(--mono);
    font-size: 10.5px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--sage);
    margin-bottom: 4px;
  }

  .vault-amount {
    font-family: var(--mono);
    font-size: 30px;
    font-weight: 600;
    letter-spacing: -0.03em;
    color: var(--ink);
    line-height: 1.05;
  }

  .vault-pct {
    position: relative;
    z-index: 2;
    font-family: var(--mono);
    font-size: 12.5px;
    font-weight: 600;
    color: var(--sage);
    background: rgba(250, 248, 245, 0.88);
    padding: 5px 11px;
    border-radius: 999px;
    border: 1px solid rgba(31, 110, 92, 0.22);
  }

  @media (max-width: 860px) {
    .runway-section { padding: 72px 0; }
    .instruments-grid { grid-template-columns: 1fr; }
    .instrument-panel { padding: 36px 0; }
    .instrument-panel + .instrument-panel {
      padding: 32px 0 36px;
      border-left: none;
      border-top: 1px solid var(--hairline);
    }
  }

  /* ── Editorial Close & Quiet Footer ────────────────────────────── */
  .close-band {
    padding: 88px 0 96px;
    text-align: center;
    background: var(--sand);
    border-top: 1px solid var(--hairline);
  }

  .close-title {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(42px, 6.2vw, 76px);
    line-height: 1.02;
    letter-spacing: -0.025em;
    max-width: 780px;
    margin: 0 auto 30px;
    color: var(--ink);
  }

  .close-title em {
    font-style: italic;
    color: var(--sage);
  }

  .close-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 14px;
    margin-bottom: 20px;
  }

  .btn-charcoal {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 50px;
    padding: 0 28px;
    border-radius: 999px;
    background: var(--ink);
    color: var(--paper);
    font-family: var(--sans);
    font-size: 15px;
    font-weight: 600;
    border: 1px solid var(--ink);
    cursor: pointer;
    transition: transform 0.22s var(--ease-spring), box-shadow 0.22s ease, background 0.2s ease;
  }

  .btn-charcoal:hover {
    background: #262523;
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(20, 20, 19, 0.16);
  }

  .btn-hairline {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 50px;
    padding: 0 26px;
    border-radius: 999px;
    background: var(--paper);
    color: var(--ink);
    font-family: var(--sans);
    font-size: 15px;
    font-weight: 600;
    border: 1px solid var(--hairline);
    cursor: pointer;
    transition: border-color 0.2s ease, background 0.2s ease, transform 0.22s var(--ease-spring);
  }

  .btn-hairline:hover {
    border-color: var(--ink);
    transform: translateY(-1px);
  }

  .walkthrough-link {
    background: none;
    border: none;
    font-family: var(--sans);
    font-size: 14px;
    font-weight: 500;
    color: var(--stone);
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
    padding: 6px 10px;
    transition: color 0.2s ease;
  }

  .walkthrough-link:hover { color: var(--ink); }

  .site-footer {
    border-top: 1px solid var(--hairline);
    background: var(--paper);
    padding: 28px 0;
  }

  .footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    font-size: 13px;
    color: var(--stone);
  }

  .footer-right {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .footer-api-link {
    color: var(--stone);
    text-decoration: underline;
    text-underline-offset: 3px;
    transition: color 0.2s ease;
  }

  .footer-api-link:hover { color: var(--ink); }

  /* ── Spring Modals (Auth + Video) ──────────────────────────────── */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 80;
    background: rgba(20, 20, 19, 0.42);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.28s ease;
  }

  .modal-backdrop.open {
    opacity: 1;
    pointer-events: auto;
  }

  .modal-sheet {
    width: 100%;
    max-width: 440px;
    background: var(--paper);
    border: 1px solid var(--hairline);
    border-radius: 24px;
    padding: 28px;
    box-shadow: 0 28px 70px rgba(20, 20, 19, 0.18);
    transform: translateY(16px) scale(0.96);
    transition: transform 0.34s var(--ease-spring);
  }

  .modal-backdrop.open .modal-sheet {
    transform: translateY(0) scale(1);
  }

  .modal-sheet.video-sheet {
    max-width: 760px;
    padding: 20px;
  }

  .modal-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
  }

  .modal-close {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid var(--hairline);
    background: var(--paper);
    color: var(--stone);
    font-size: 18px;
    line-height: 1;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .modal-close:hover { background: var(--sand); color: var(--ink); }

  .auth-tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: var(--sand);
    padding: 4px;
    border-radius: 999px;
    border: 1px solid var(--hairline);
    margin-bottom: 20px;
  }

  .auth-tab {
    padding: 8px 12px;
    border-radius: 999px;
    border: none;
    background: transparent;
    font-family: var(--sans);
    font-size: 13.5px;
    font-weight: 600;
    color: var(--stone);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .auth-tab.active {
    background: var(--paper);
    color: var(--ink);
    box-shadow: 0 2px 6px rgba(20, 20, 19, 0.08);
  }

  .field { margin-bottom: 14px; }
  .field label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: var(--stone);
    margin-bottom: 6px;
  }

  .field input, .field select {
    width: 100%;
    height: 44px;
    padding: 0 14px;
    border-radius: 12px;
    border: 1px solid var(--hairline);
    background: #FFFFFF;
    color: var(--ink);
    font-family: var(--sans);
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s ease;
  }

  .field input:focus, .field select:focus { border-color: var(--ink); }

  .auth-err {
    display: none;
    font-size: 13px;
    color: var(--terracotta);
    background: var(--terracotta-soft);
    border: 1px solid rgba(217, 93, 57, 0.25);
    border-radius: 10px;
    padding: 10px 12px;
    margin-bottom: 14px;
  }

  .auth-err.show { display: block; }

  .auth-submit {
    width: 100%;
    height: 46px;
    border-radius: 999px;
    border: none;
    background: var(--ink);
    color: var(--paper);
    font-family: var(--sans);
    font-size: 14.5px;
    font-weight: 600;
    cursor: pointer;
    margin-top: 4px;
    transition: background 0.2s ease;
  }

  .auth-submit:hover { background: #262523; }

  .auth-demo-divider {
    text-align: center;
    font-size: 12px;
    color: var(--stone);
    margin: 14px 0 10px;
  }

  .auth-demo-btn {
    width: 100%;
    height: 42px;
    border-radius: 999px;
    border: 1px solid var(--hairline);
    background: var(--sand);
    color: var(--ink);
    font-family: var(--sans);
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  .auth-demo-btn:hover { border-color: var(--ink); }

  .video-frame {
    width: 100%;
    border-radius: 16px;
    background: #141413;
    display: block;
    max-height: 70vh;
  }

  /* ── Confetti Canvas ───────────────────────────────────────────── */
  #confettiCanvas {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 95;
  }

  /* ── Scroll Reveal ─────────────────────────────────────────────── */
  .reveal {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.65s var(--ease-spring), transform 0.65s var(--ease-spring);
  }
  .reveal.in {
    opacity: 1;
    transform: translateY(0);
  }

  /* ── Keyframes ─────────────────────────────────────────────────── */
  @keyframes dotPulse {
    0%, 100% { box-shadow: 0 0 0 4px rgba(31, 110, 92, 0.15); }
    50% { box-shadow: 0 0 0 8px rgba(31, 110, 92, 0.06); }
  }

  @keyframes orbBreath {
    0%, 100% { transform: scale(0.96); opacity: 0.85; }
    50% { transform: scale(1.07); opacity: 1; }
  }

  @keyframes orbCoreBreath {
    0%, 100% { transform: scale(0.985); }
    50% { transform: scale(1.02); }
  }

  @keyframes orbRingBreath {
    0%, 100% { transform: scale(0.98); opacity: 0.6; }
    50% { transform: scale(1.05); opacity: 1; }
  }

  @keyframes orbRingImpulse {
    0%, 100% { transform: scale(0.98); opacity: 0.85; }
    50% { transform: scale(1.1); opacity: 0.35; }
  }

  @keyframes orbSpinSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @keyframes voiceBar {
    0% { transform: scaleY(0.32); }
    100% { transform: scaleY(1.18); }
  }

  @keyframes popIn {
    0% { opacity: 0; transform: scale(0.84); }
    100% { opacity: 1; transform: scale(1); }
  }

  @keyframes fadeSlide {
    0% { opacity: 0; transform: translateY(-6px); }
    100% { opacity: 1; transform: translateY(0); }
  }

  @keyframes waveDrift {
    0% { transform: translateX(0); }
    100% { transform: translateX(-200px); }
  }

  @keyframes waveDriftReverse {
    0% { transform: translateX(-200px); }
    100% { transform: translateX(0); }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
    .reveal { opacity: 1; transform: none; }
  }
</style>
</head>
<body>
<canvas id="confettiCanvas" aria-hidden="true"></canvas>

<header class="topbar">
  <div class="container topbar-inner">
    <a href="#pause" class="wordmark" aria-label="Lekha Home">Lekha<span class="dot">.</span></a>
    <nav class="nav-right" aria-label="Primary">
      <a href="#manifesto" class="nav-link nav-hide-mobile">Manifesto</a>
      <a href="#pause" class="nav-link nav-hide-mobile">Try the Pause</a>
      <button type="button" class="nav-link" data-action="open-login">Sign in</button>
      <button type="button" class="nav-pill" data-action="demo">Open Lekha</button>
    </nav>
  </div>
</header>

<main>
  <!-- ── HERO: THE PAUSE BUTTON ──────────────────────────────────── -->
  <section id="pause" class="hero">
    <div class="container">
      <div class="hero-header">
        <div class="eyebrow"><span class="eyebrow-dot"></span>THE 3-SECOND PAUSE · INDIA</div>
        <h1 class="hero-title">The pause button between your <em>impulse</em> and your UPI PIN.</h1>
        <p class="hero-sub">Before you tap Buy Now, speak to Lekha for three seconds. Hear what it really costs in hours of your life — in your mother’s voice, your friend’s honesty, or your coach’s calm — and park it for 24 hours.</p>
      </div>

      <div id="pauseStage" class="pause-stage" data-state="calm" data-speaking="false">
        <div class="stage-meta">
          <div class="stage-status">
            <span class="stage-status-dot"></span>
            <span id="stageStatusText">CALM · READY TO PAUSE</span>
          </div>
          <span>INSTRUMENT 01 · VOICE INTERCEPTOR</span>
        </div>

        <div class="orb-arena">
          <div id="orbShell" class="orb-shell" role="button" tabindex="0" aria-label="Speak to Lekha Pause Orb">
            <div class="orb-ring orb-ring-2"></div>
            <div class="orb-ring"></div>
            <div class="orb-halo"></div>
            <div class="orb-core">
              <div class="orb-wave" aria-hidden="true">
                <span class="orb-bar"></span>
                <span class="orb-bar"></span>
                <span class="orb-bar"></span>
                <span class="orb-bar"></span>
                <span class="orb-bar"></span>
                <span class="orb-bar"></span>
                <span class="orb-bar"></span>
                <span class="orb-bar"></span>
                <span class="orb-bar"></span>
              </div>
              <div class="orb-lock-view">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2.5"></rect>
                  <path d="M8 11V7.5a4 4 0 0 1 8 0V11"></path>
                </svg>
                <span id="orbCountdown" class="orb-countdown">23:59:59</span>
              </div>
            </div>
          </div>
          <div id="orbCaption" class="orb-caption">Tap any impulse below or click the orb to hear Lekha</div>
        </div>

        <div class="controls-stack">
          <div class="impulse-pills" role="group" aria-label="Try an impulse purchase">
            <button type="button" class="impulse-pill active" data-impulse="sneakers" aria-pressed="true"><span class="amt">₹4,999</span> Sneakers</button>
            <button type="button" class="impulse-pill" data-impulse="swiggy" aria-pressed="false"><span class="amt">₹680</span> Late-night Swiggy</button>
            <button type="button" class="impulse-pill" data-impulse="gadgets" aria-pressed="false"><span class="amt">₹2,499</span> Impulse Gadgets</button>
          </div>

          <div class="persona-seg" role="group" aria-label="Choose spoken voice persona">
            <button type="button" class="persona-btn active" data-persona="marathi_aai" aria-pressed="true">Strict Marathi Aai</button>
            <button type="button" class="persona-btn" data-persona="puneri_friend" aria-pressed="false">Blunt Puneri Friend</button>
            <button type="button" class="persona-btn" data-persona="wealth_coach" aria-pressed="false">Calm Wealth Coach</button>
          </div>
        </div>

        <div class="reality-grid" aria-live="polite">
          <div class="reality-cell">
            <div id="realityHours" class="reality-num heat">11.1 hrs</div>
            <div class="reality-label">of your working life</div>
          </div>
          <div class="reality-cell">
            <div id="realityDays" class="reality-num">+9 days</div>
            <div class="reality-label">added to your goal</div>
          </div>
          <div class="reality-cell">
            <div id="realitySip" class="reality-num sage">₹8,810</div>
            <div class="reality-label">in a 5-year 12% SIP</div>
          </div>
        </div>

        <div class="voice-readout">
          <div>
            <div class="voice-meta">
              <span id="voiceTag" class="voice-tag">Strict Marathi Aai · Marathi</span>
              <button type="button" id="replayVoiceBtn" class="replay-btn">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                Replay voice
              </button>
            </div>
            <p id="voiceLocal" class="voice-local">“अरे, घरात चार जोड्या आधीच पडल्या आहेत! ४,९९९ म्हणजे तुझे ११ तास मेहनत. २४ तास थांब, उद्या आठवेल का बघ!”</p>
            <p id="voiceGloss" class="voice-gloss">“You already have four pairs at home! ₹4,999 is 11 hours of your hard work. Wait 24 hours and see if you even care tomorrow.”</p>
          </div>

          <div class="vault-action-col">
            <button type="button" id="lockVaultBtn" class="lock-btn">Lock in 24h Cool-Off Vault →</button>
            <div id="xpBadge" class="xp-badge" aria-live="polite">₹4,999 Parked · +250 XP</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ── EDITORIAL MANIFESTO BAND (ZERO CARDS) ───────────────────── -->
  <section id="manifesto" class="manifesto">
    <div class="container">
      <div class="manifesto-head reveal">
        <div class="eyebrow">THE MANIFESTO</div>
        <h2 class="manifesto-title">Every finance app is an <em>autopsy</em>.</h2>
      </div>

      <div class="contrast-grid reveal">
        <div class="contrast-col">
          <div class="contrast-kicker">01 · Day-30 Guilt</div>
          <h3 class="contrast-heading">Traditional Trackers</h3>
          <ul class="contrast-list">
            <li>Colourful pie charts delivered thirty days after the money is gone.</li>
            <li>Endless categories and manual forms nobody opens past week one.</li>
            <li>Polite notifications that tell you what you already regret.</li>
          </ul>
        </div>

        <div class="contrast-col">
          <div class="contrast-kicker sage">02 · Second-0 Intervention</div>
          <h3 class="contrast-heading">Lekha</h3>
          <ul class="contrast-list sage">
            <li>A 3-second spoken pause right before your thumb hits the UPI PIN.</li>
            <li>Your real cost in life-hours and 5-year compounding, spoken in a voice you actually listen to.</li>
            <li>A 24-hour Cool-Off Vault where 80% of impulses quietly expire — and stay in your bank.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- ── ZERO-FORM LIVING RUNWAY SHOWCASE ────────────────────────── -->
  <section id="runway" class="runway-section">
    <div class="container">
      <div class="section-head reveal">
        <div class="eyebrow">INSTRUMENT 02 · LIVING RUNWAY</div>
        <h2 class="section-title">No forms. Just <em>speak</em> your day.</h2>
        <p class="section-sub">Tap a Hinglish or Marathi voice note below. Watch your safe-to-spend daily runway adjust on the spot — and your Monthly Savings Vault rise every time you walk away.</p>
      </div>

      <div class="instruments-grid reveal">
        <div class="instrument-panel">
          <div class="dial-wrap" aria-live="polite">
            <svg class="dial-svg" viewBox="0 0 240 240" aria-hidden="true">
              <circle class="dial-track" cx="120" cy="120" r="108"></circle>
              <circle id="dialArc" class="dial-arc" cx="120" cy="120" r="108" stroke-dasharray="678.6" stroke-dashoffset="215"></circle>
            </svg>
            <div class="dial-center">
              <span class="dial-kicker">Daily Runway</span>
              <span id="dialAmount" class="dial-amount">₹820</span>
              <span class="dial-sub">safe to spend today</span>
            </div>
          </div>
          <div class="dial-footer">
            <span>Daily cap: ₹1,200</span>
            <button type="button" id="resetRunwayBtn" class="reset-link">Reset day</button>
          </div>
        </div>

        <div class="instrument-panel">
          <div>
            <div class="voice-chips-label">Tap a voice note to log</div>
            <div class="voice-chips">
              <button type="button" class="voice-chip" data-chip="swiggy_chai">“₹380 Swiggy, ₹120 chai”</button>
              <button type="button" class="voice-chip save-chip" data-chip="skip_cart">“Skipped ₹500 impulse cart!”</button>
              <button type="button" class="voice-chip" data-chip="auto_chai">“₹240 auto + ₹60 cutting chai”</button>
            </div>
            <div id="voiceLogFeed" class="voice-log-feed" aria-live="polite"></div>
          </div>

          <div class="vault-vessel" aria-live="polite">
            <svg class="vault-liquid-svg" viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
              <g id="vaultWaveGroup" class="wave-group" transform="translate(0, 82)">
                <path class="wave-back" d="M0,18 Q50,2 100,18 T200,18 T300,18 T400,18 T500,18 T600,18 L600,220 L0,220 Z"></path>
                <path class="wave-front" d="M0,24 Q50,38 100,24 T200,24 T300,24 T400,24 T500,24 T600,24 L600,220 L0,220 Z"></path>
              </g>
            </svg>
            <div class="vault-info">
              <div class="vault-kicker">Monthly Savings Vault</div>
              <div id="vaultAmount" class="vault-amount">₹6,400</div>
            </div>
            <div id="vaultPct" class="vault-pct">53% of ₹12k goal</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ── EDITORIAL CLOSE ─────────────────────────────────────────── -->
  <section class="close-band">
    <div class="container reveal">
      <h2 class="close-title">Give yourself <em>24 hours</em> before your next UPI PIN.</h2>
      <div class="close-actions">
        <button type="button" class="btn-charcoal" data-action="demo">Launch Lekha</button>
        <button type="button" class="btn-hairline" data-action="open-signup">Create free account</button>
      </div>
      <div>
        <button type="button" class="walkthrough-link" data-action="open-video">Watch 20s walkthrough</button>
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <a href="#pause" class="wordmark" style="font-size:24px;">Lekha<span class="dot">.</span></a>
    <div class="footer-right">
      <span>Powered by Sarvam AI across 11 Indian languages</span>
      <a href="/.well-known/mcp.json" class="footer-api-link">Developer &amp; API</a>
    </div>
  </div>
</footer>

<!-- ── AUTH MODAL ────────────────────────────────────────────────── -->
<div id="authModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
  <div class="modal-sheet">
    <div class="modal-top">
      <span id="authModalTitle" class="wordmark" style="font-size:26px;">Lekha<span class="dot">.</span></span>
      <button type="button" id="closeAuthBtn" class="modal-close" aria-label="Close">×</button>
    </div>

    <div class="auth-tabs">
      <button type="button" id="tabLogin" class="auth-tab active">Sign in</button>
      <button type="button" id="tabSignup" class="auth-tab">Create account</button>
    </div>

    <form id="authForm">
      <div id="fieldName" class="field" style="display:none;">
        <label for="authName">Full Name</label>
        <input id="authName" type="text" placeholder="Ranjeet Dhumal" autocomplete="name" />
      </div>
      <div class="field">
        <label for="authEmail">Email</label>
        <input id="authEmail" type="email" required placeholder="you@example.com" autocomplete="email" />
      </div>
      <div class="field">
        <label for="authPassword">Password</label>
        <input id="authPassword" type="password" required minlength="6" placeholder="••••••••" autocomplete="current-password" />
      </div>
      <div id="fieldLang" class="field" style="display:none;">
        <label for="authLang">Preferred Language</label>
        <select id="authLang">
          <option value="hi-IN">Hindi (हिन्दी)</option>
          <option value="mr-IN">Marathi (मराठी)</option>
          <option value="en-IN">English</option>
          <option value="ta-IN">Tamil (தமிழ்)</option>
          <option value="te-IN">Telugu (తెలుగు)</option>
          <option value="bn-IN">Bengali (বাংলা)</option>
          <option value="gu-IN">Gujarati (ગુજરાતી)</option>
          <option value="kn-IN">Kannada (ಕನ್ನಡ)</option>
          <option value="ml-IN">Malayalam (മലയാളം)</option>
          <option value="pa-IN">Punjabi (ਪੰਜਾਬੀ)</option>
          <option value="od-IN">Odia (ଓଡ଼ିଆ)</option>
          <option value="as-IN">Assamese (অসমীয়া)</option>
          <option value="ur-IN">Urdu (اردو)</option>
        </select>
      </div>
      <div id="authErr" class="auth-err"></div>
      <button type="submit" id="authSubmitBtn" class="auth-submit">Sign in to Lekha</button>
    </form>

    <div class="auth-demo-divider">or explore immediately</div>
    <button type="button" class="auth-demo-btn" data-action="demo">Launch Instant Demo →</button>
  </div>
</div>

<!-- ── WALKTHROUGH VIDEO MODAL ───────────────────────────────────── -->
<div id="videoModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="videoModalTitle">
  <div class="modal-sheet video-sheet">
    <div class="modal-top">
      <span id="videoModalTitle" class="serif" style="font-size:24px;">Lekha · 20s Walkthrough</span>
      <button type="button" id="closeVideoBtn" class="modal-close" aria-label="Close video">×</button>
    </div>
    <video id="walkthroughVideo" class="video-frame" src="/assets/demo.mp4" controls playsinline preload="metadata"></video>
  </div>
</div>

<script>
(function () {
  var IMPULSES = {
    sneakers: {
      id: "sneakers",
      label: "₹4,999 Sneakers",
      item: "Limited-edition Sneakers",
      amount: 4999,
      xp: 250,
      workHours: 11.1,
      goalDays: 9,
      sip5yr: 8810,
      personas: {
        marathi_aai: {
          tag: "Strict Marathi Aai · Marathi",
          lang: "mr-IN",
          local: "“अरे, घरात चार जोड्या आधीच पडल्या आहेत! ४,९९९ म्हणजे तुझे ११ तास मेहनत. २४ तास थांब, उद्या आठवेल का बघ!”",
          gloss: "“You already have four pairs at home! ₹4,999 is 11 hours of your hard work. Wait 24 hours and see if you even care tomorrow.”"
        },
        puneri_friend: {
          tag: "Blunt Puneri Friend · Marathi",
          lang: "mr-IN",
          local: "“भाऊ, Instagram वर छान दिसतात म्हणून ५ हजार उडवतोयस? हेच SIP मध्ये टाकलेस तर ५ वर्षांत ८,८१० होतील!”",
          gloss: "“Bro, dropping ₹5k just because they looked good on Instagram? Put that in an SIP and it becomes ₹8,810 in 5 years.”"
        },
        wealth_coach: {
          tag: "Calm Wealth Coach · Hindi",
          lang: "hi-IN",
          local: "“रुकिए — ₹4,999 अभी खर्च करने से आपका गोवा गोल 9 दिन पीछे चला जाएगा। इसे 24 घंटे के लिए वॉल्ट में पार्क करें।”",
          gloss: "“Pause — spending ₹4,999 today pushes your Goa goal back by 9 days. Park it in your 24-hour vault first.”"
        }
      }
    },
    swiggy: {
      id: "swiggy",
      label: "₹680 Late-night Swiggy",
      item: "Late-night Swiggy order",
      amount: 680,
      xp: 120,
      workHours: 1.5,
      goalDays: 2,
      sip5yr: 1198,
      personas: {
        marathi_aai: {
          tag: "Strict Marathi Aai · Marathi",
          lang: "mr-IN",
          local: "“रात्री बारा वाजता ६८० रुपयांचं बाहेरचं? फ्रिजमध्ये भाजी-पोळी आहे, उगाच पोट आणि पैसे दोन्ही खराब करू नकोस!”",
          gloss: "“₹680 on delivery at midnight? There is fresh food in the fridge — do not ruin both your stomach and your wallet!”"
        },
        puneri_friend: {
          tag: "Blunt Puneri Friend · Marathi",
          lang: "mr-IN",
          local: "“अरे ६८० मध्ये डिलिव्हरी फीच १२० आहे! मॅगी बनव आणि हे पैसे वॉल्टमध्ये टाक, सकाळी स्वतःचे आभार मानशील.”",
          gloss: "“₹120 of that ₹680 is just fees! Make Maggi, park the money in the vault, and thank yourself tomorrow morning.”"
        },
        wealth_coach: {
          tag: "Calm Wealth Coach · Hindi",
          lang: "hi-IN",
          local: "“देर रात के छोटे ऑर्डर साल में ₹20,000 बन जाते हैं। ₹680 को अभी 24 घंटे के लिए लॉक करें और आराम से सोचें।”",
          gloss: "“Small late-night orders quietly add up to ₹20,000 a year. Lock ₹680 for 24 hours and decide with a clear head.”"
        }
      }
    },
    gadgets: {
      id: "gadgets",
      label: "₹2,499 Impulse Gadgets",
      item: "Impulse desk gadgets",
      amount: 2499,
      xp: 180,
      workHours: 5.6,
      goalDays: 5,
      sip5yr: 4404,
      personas: {
        marathi_aai: {
          tag: "Strict Marathi Aai · Marathi",
          lang: "mr-IN",
          local: "“अजून एक गॅझेट? मागच्या महिन्याचा डबा अजून उघडला नाहीस! २४ तास शांत बस, मग ठरव.”",
          gloss: "“Another gadget? You have not even used last month’s box! Sit with this for 24 hours before tapping pay.”"
        },
        puneri_friend: {
          tag: "Blunt Puneri Friend · Marathi",
          lang: "mr-IN",
          local: "“अरे सेल संपत नाही कधीच! २,४९९ वाचवलेस तर ५ वर्षांत ४,४०४ होतील — फक्त एक दिवस थांबून बघ.”",
          gloss: "“The sale never really ends! Save ₹2,499 today and it grows to ₹4,404 in 5 years — just wait one day.”"
        },
        wealth_coach: {
          tag: "Calm Wealth Coach · Hindi",
          lang: "hi-IN",
          local: "“यह ₹2,499 आपकी 5.6 घंटे की कमाई है। 80% इम्पल्स कार्ट 24 घंटे में अपने आप ठंडे पड़ जाते हैं।”",
          gloss: "“This ₹2,499 is 5.6 hours of your work. 80% of impulse carts quietly expire after a 24-hour cool-off.”"
        }
      }
    }
  };

  var VOICE_CHIPS = {
    swiggy_chai: {
      text: "₹380 Swiggy, ₹120 chai",
      kind: "spend",
      amount: 500,
      summary: "Logged ₹380 Swiggy + ₹120 chai"
    },
    skip_cart: {
      text: "Skipped ₹500 impulse cart!",
      kind: "save",
      amount: 500,
      summary: "Banked ₹500 skipped impulse into Vault"
    },
    auto_chai: {
      text: "₹240 auto + ₹60 cutting chai",
      kind: "spend",
      amount: 300,
      summary: "Logged ₹240 auto + ₹60 cutting chai"
    }
  };

  var state = {
    impulseId: "sneakers",
    persona: "marathi_aai",
    locked: false,
    countdownSec: 86399,
    countdownTimer: null,
    speakTimer: null,
    activeAudio: null,
    lastAudioSrc: null,
    dailyBudget: 1200,
    runway: 820,
    vault: 6400,
    vaultGoal: 12000,
    logs: []
  };

  function byId(id) { return document.getElementById(id); }

  function fmtInr(n) {
    var v = Math.round(Number(n) || 0);
    try { return "₹" + v.toLocaleString("en-IN"); } catch (e) { return "₹" + v; }
  }

  function animateValue(el, start, end, duration, formatter) {
    if (!el) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || duration <= 0) {
      el.textContent = formatter(end);
      return;
    }
    var t0 = performance.now();
    function step(now) {
      var p = Math.min(1, (now - t0) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var cur = start + (end - start) * eased;
      el.textContent = formatter(cur);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function fetchWithTimeout(url, options, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (!done) {
          done = true;
          if (ctrl) try { ctrl.abort(); } catch (e) {}
          reject(new Error("timeout"));
        }
      }, ms || 3800);
      var opts = options || {};
      if (ctrl) opts.signal = ctrl.signal;
      fetch(url, opts).then(function (resp) {
        clearTimeout(timer);
        if (!done) { done = true; resolve(resp); }
      }).catch(function (err) {
        clearTimeout(timer);
        if (!done) { done = true; reject(err); }
      });
    });
  }

  function stopAudio() {
    if (state.speakTimer) { clearTimeout(state.speakTimer); state.speakTimer = null; }
    if (state.activeAudio) {
      try { state.activeAudio.pause(); state.activeAudio.currentTime = 0; } catch (e) {}
      state.activeAudio = null;
    }
    var stage = byId("pauseStage");
    if (stage) stage.setAttribute("data-speaking", "false");
  }

  function playVoiceFeedback(audioSrc, captionText) {
    stopAudio();
    var stage = byId("pauseStage");
    var cap = byId("orbCaption");
    if (stage) stage.setAttribute("data-speaking", "true");
    if (cap && captionText) cap.textContent = captionText;

    if (audioSrc) {
      try {
        var audio = new Audio(audioSrc);
        state.activeAudio = audio;
        audio.onended = function () {
          if (stage) stage.setAttribute("data-speaking", "false");
          if (cap) cap.textContent = "Pause complete · Lock it for 24h or switch voice";
        };
        audio.onerror = function () {
          state.speakTimer = setTimeout(function () {
            if (stage) stage.setAttribute("data-speaking", "false");
            if (cap) cap.textContent = "Pause complete · Lock it for 24h or switch voice";
          }, 3600);
        };
        var p = audio.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            state.speakTimer = setTimeout(function () {
              if (stage) stage.setAttribute("data-speaking", "false");
              if (cap) cap.textContent = "Pause complete · Lock it for 24h or switch voice";
            }, 3600);
          });
        }
        return;
      } catch (e) {}
    }

    state.speakTimer = setTimeout(function () {
      if (stage) stage.setAttribute("data-speaking", "false");
      if (cap && !state.locked) cap.textContent = "Pause complete · Lock it for 24h or switch voice";
    }, 3600);
  }

  function extractAudioSrc(data) {
    if (!data || typeof data !== "object") return null;
    if (data.audio_url && typeof data.audio_url === "string") return data.audio_url;
    var b64 = data.audio_base64 || data.audio_b64 || data.audio;
    if (b64 && typeof b64 === "string" && b64.length > 32) {
      if (b64.indexOf("data:audio/") === 0) return b64;
      var mime = data.audio_mime || data.mime_type || "audio/wav";
      return "data:" + mime + ";base64," + b64;
    }
    return null;
  }

  function clearCountdown() {
    if (state.countdownTimer) {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
    }
  }

  function formatTimer(sec) {
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return (h < 10 ? "0" + h : "" + h) + ":" + (m < 10 ? "0" + m : "" + m) + ":" + (s < 10 ? "0" + s : "" + s);
  }

  function renderReality(workHours, goalDays, sip5yr) {
    var elH = byId("realityHours");
    var elD = byId("realityDays");
    var elS = byId("realitySip");
    animateValue(elH, 0, Number(workHours) || 0, 520, function (v) { return v.toFixed(1) + " hrs"; });
    animateValue(elD, 0, Number(goalDays) || 0, 520, function (v) { return "+" + Math.round(v) + " days"; });
    animateValue(elS, 0, Number(sip5yr) || 0, 560, function (v) { return fmtInr(v); });
  }

  function updatePillsUI() {
    var pills = document.querySelectorAll(".impulse-pill");
    for (var i = 0; i < pills.length; i++) {
      var isAct = pills[i].getAttribute("data-impulse") === state.impulseId;
      pills[i].classList.toggle("active", isAct);
      pills[i].setAttribute("aria-pressed", isAct ? "true" : "false");
    }
    var pbtns = document.querySelectorAll(".persona-btn");
    for (var j = 0; j < pbtns.length; j++) {
      var pAct = pbtns[j].getAttribute("data-persona") === state.persona;
      pbtns[j].classList.toggle("active", pAct);
      pbtns[j].setAttribute("aria-pressed", pAct ? "true" : "false");
    }
  }

  function runIntercept(impulseId, personaId, triggerLive) {
    state.impulseId = impulseId || state.impulseId;
    state.persona = personaId || state.persona;
    state.locked = false;
    state.lastAudioSrc = null;
    clearCountdown();
    updatePillsUI();

    var imp = IMPULSES[state.impulseId] || IMPULSES.sneakers;
    var pData = imp.personas[state.persona] || imp.personas.marathi_aai;
    var stage = byId("pauseStage");
    var statusText = byId("stageStatusText");
    var lockBtn = byId("lockVaultBtn");
    var xpBadge = byId("xpBadge");

    if (xpBadge) xpBadge.classList.remove("show");
    if (lockBtn) {
      lockBtn.classList.remove("is-locked");
      lockBtn.textContent = "Lock in 24h Cool-Off Vault →";
    }

    if (stage) stage.setAttribute("data-state", triggerLive ? "impulse" : "calm");
    if (statusText) statusText.textContent = triggerLive ? "IMPULSE INTERCEPTED · SPEAKING" : "CALM · READY TO PAUSE";

    byId("voiceTag").textContent = pData.tag;
    byId("voiceLocal").textContent = pData.local;
    byId("voiceGloss").textContent = pData.gloss;
    renderReality(imp.workHours, imp.goalDays, imp.sip5yr);

    if (!triggerLive) {
      byId("orbCaption").textContent = "Tap any impulse below or click the orb to hear Lekha";
      return;
    }

    playVoiceFeedback(null, "Speaking as " + pData.tag + "…");

    fetchWithTimeout("/api/intercept", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        item: imp.item,
        amount_inr: imp.amount,
        persona: state.persona,
        language: pData.lang,
        text: imp.label
      })
    }, 3800).then(function (resp) {
      if (!resp.ok) throw new Error("status " + resp.status);
      return resp.json();
    }).then(function (data) {
      if (!data || typeof data !== "object") return;
      if (state.impulseId !== imp.id || state.persona !== personaId || state.locked) return;
      var r = data.reality || data;
      var hrs = r.work_hours || r.hours_of_work || imp.workHours;
      var days = r.goal_delay_days || r.days_to_goal || imp.goalDays;
      var sip = r.sip_5yr_inr || r.five_year_sip_inr || r.future_value_5yr || imp.sip5yr;
      renderReality(hrs, days, sip);

      var localMsg = data.spoken_local || data.reply_local || data.message_local || data.script_local || data.reply;
      var enMsg = data.spoken_en || data.reply_en || data.english_gloss || data.translation_en;
      if (localMsg && typeof localMsg === "string") byId("voiceLocal").textContent = localMsg;
      if (enMsg && typeof enMsg === "string") byId("voiceGloss").textContent = enMsg;

      var src = extractAudioSrc(data);
      if (src) {
        state.lastAudioSrc = src;
        playVoiceFeedback(src, "Playing live voice · " + pData.tag);
      }
    }).catch(function () {
      // Graceful local fallback already active
    });
  }

  function fireConfetti() {
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    var canvas = byId("confettiCanvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width = window.innerWidth;
    var h = canvas.height = window.innerHeight;
    var colors = ["#1F6E5C", "#D95D39", "#C89B3C", "#2D8A73", "#141413"];
    var pieces = [];
    for (var i = 0; i < 64; i++) {
      var angle = (Math.random() * Math.PI * 1.4) - Math.PI * 1.2;
      var speed = 4 + Math.random() * 9;
      pieces.push({
        x: w * 0.5 + (Math.random() - 0.5) * 140,
        y: h * 0.48,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 5 + Math.random() * 6,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 10,
        color: colors[i % colors.length],
        life: 1
      });
    }
    var frame = 0;
    function tick() {
      ctx.clearRect(0, 0, w, h);
      var alive = false;
      for (var i = 0; i < pieces.length; i++) {
        var p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 0.015;
        if (p.life > 0 && p.y < h + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      frame++;
      if (alive && frame < 110) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(tick);
  }

  function lockInVault() {
    var imp = IMPULSES[state.impulseId] || IMPULSES.sneakers;
    stopAudio();
    state.locked = true;
    state.countdownSec = 86399;
    clearCountdown();

    var stage = byId("pauseStage");
    var statusText = byId("stageStatusText");
    var lockBtn = byId("lockVaultBtn");
    var xpBadge = byId("xpBadge");
    var timerEl = byId("orbCountdown");
    var cap = byId("orbCaption");

    if (stage) stage.setAttribute("data-state", "locked");
    if (statusText) statusText.textContent = "LOCKED IN 24H COOL-OFF VAULT";
    if (timerEl) timerEl.textContent = formatTimer(state.countdownSec);
    if (cap) cap.textContent = fmtInr(imp.amount) + " cooled off · 80% of parked carts expire untouched";
    if (lockBtn) {
      lockBtn.classList.add("is-locked");
      lockBtn.textContent = "Locked in 24h Vault ✓";
    }
    if (xpBadge) {
      xpBadge.textContent = fmtInr(imp.amount) + " Parked · +" + imp.xp + " XP";
      xpBadge.classList.remove("show");
      void xpBadge.offsetWidth;
      xpBadge.classList.add("show");
    }

    state.countdownTimer = setInterval(function () {
      if (state.countdownSec > 0) state.countdownSec -= 1;
      if (timerEl) timerEl.textContent = formatTimer(state.countdownSec);
    }, 1000);

    fireConfetti();
  }

  /* ── Living Runway Dial & Liquid-Wave Vault ────────────────────── */
  function updateRunwayUI(prevRunway, prevVault) {
    var arc = byId("dialArc");
    var amtEl = byId("dialAmount");
    var pctEl = byId("vaultPct");
    var vaultAmtEl = byId("vaultAmount");
    var waveGroup = byId("vaultWaveGroup");

    var circ = 2 * Math.PI * 108;
    var ratio = Math.max(0, Math.min(1, state.runway / state.dailyBudget));
    if (arc) {
      arc.setAttribute("stroke-dasharray", circ.toFixed(1));
      arc.setAttribute("stroke-dashoffset", (circ * (1 - ratio)).toFixed(1));
      arc.classList.toggle("low", ratio < 0.35);
    }

    animateValue(amtEl, prevRunway, state.runway, 520, function (v) { return fmtInr(v); });
    animateValue(vaultAmtEl, prevVault, state.vault, 560, function (v) { return fmtInr(v); });

    var vRatio = Math.max(0.12, Math.min(0.96, state.vault / state.vaultGoal));
    if (pctEl) pctEl.textContent = Math.round(vRatio * 100) + "% of ₹12k goal";
    if (waveGroup) {
      // SVG viewBox height is 160; y=160 is empty, y=12 is nearly full
      var translateY = Math.round(148 - vRatio * 124);
      waveGroup.setAttribute("transform", "translate(0," + translateY + ")");
    }

    var feed = byId("voiceLogFeed");
    if (feed) {
      if (!state.logs.length) {
        feed.innerHTML = '<div class="log-row"><span>Tap any Hinglish or Marathi chip above to speak your day.</span><span>Live</span></div>';
      } else {
        var html = "";
        for (var i = 0; i < state.logs.length; i++) {
          var row = state.logs[i];
          var cls = row.kind === "save" ? "delta-save" : "delta-spend";
          var sign = row.kind === "save" ? "+" : "−";
          html += '<div class="log-row"><span>' + row.summary + '</span><span class="' + cls + '">' + sign + fmtInr(row.amount) + '</span></div>';
        }
        feed.innerHTML = html;
      }
    }
  }

  function applyVoiceChip(chipId) {
    var chip = VOICE_CHIPS[chipId];
    if (!chip) return;
    var prevRunway = state.runway;
    var prevVault = state.vault;

    function applyResult(kind, amount, summary) {
      if (kind === "save" || kind === "skip" || kind === "saved") {
        state.vault = Math.min(state.vaultGoal * 1.25, state.vault + amount);
      } else {
        state.runway = Math.max(0, state.runway - amount);
      }
      state.logs.unshift({ kind: kind === "spend" ? "spend" : "save", amount: amount, summary: summary });
      if (state.logs.length > 3) state.logs.length = 3;
      updateRunwayUI(prevRunway, prevVault);
    }

    fetchWithTimeout("/api/voice-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: chip.text, transcript: chip.text, language: "hi-IN" })
    }, 3200).then(function (resp) {
      if (!resp.ok) throw new Error("status " + resp.status);
      return resp.json();
    }).then(function (data) {
      if (!data || typeof data !== "object") {
        applyResult(chip.kind, chip.amount, chip.summary);
        return;
      }
      var kind = data.type || data.kind || data.action || chip.kind;
      var amt = Number(data.amount_inr || data.total_inr || data.saved_inr || data.vault_added_inr || chip.amount);
      var sum = data.summary || data.reply || data.message || chip.summary;
      applyResult(kind, amt > 0 ? amt : chip.amount, sum);
    }).catch(function () {
      applyResult(chip.kind, chip.amount, chip.summary);
    });
  }

  function resetRunway() {
    var prevR = state.runway;
    var prevV = state.vault;
    state.runway = 820;
    state.vault = 6400;
    state.logs = [];
    updateRunwayUI(prevR, prevV);
  }

  /* ── Instant Demo & Modals ─────────────────────────────────────── */
  function launchDemo(btn) {
    var orig = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "Opening Lekha…"; }
    fetch("/api/auth/demo", { method: "POST", credentials: "same-origin" })
      .then(function (r) {
        if (r.ok) { window.location.href = "/app"; return; }
        throw new Error("demo failed");
      })
      .catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = orig; }
        openAuthModal("signup");
      });
  }

  var authMode = "login";
  function setAuthMode(mode) {
    authMode = mode === "signup" ? "signup" : "login";
    var isUp = authMode === "signup";
    byId("tabLogin").classList.toggle("active", !isUp);
    byId("tabSignup").classList.toggle("active", isUp);
    byId("fieldName").style.display = isUp ? "block" : "none";
    byId("fieldLang").style.display = isUp ? "block" : "none";
    byId("authSubmitBtn").textContent = isUp ? "Create free account" : "Sign in to Lekha";
    var err = byId("authErr");
    if (err) { err.textContent = ""; err.classList.remove("show"); }
  }

  function openAuthModal(mode) {
    setAuthMode(mode || "login");
    var m = byId("authModal");
    if (m) m.classList.add("open");
  }

  function closeAuthModal() {
    var m = byId("authModal");
    if (m) m.classList.remove("open");
  }

  function openVideoModal() {
    var m = byId("videoModal");
    if (m) m.classList.add("open");
    var v = byId("walkthroughVideo");
    if (v) { try { v.currentTime = 0; var vp = v.play(); if (vp && typeof vp.catch === "function") vp.catch(function () {}); } catch (e) {} }
  }

  function closeVideoModal() {
    var m = byId("videoModal");
    if (m) m.classList.remove("open");
    var v = byId("walkthroughVideo");
    if (v) { try { v.pause(); v.currentTime = 0; } catch (e) {} }
  }

  function bindEvents() {
    var pills = document.querySelectorAll(".impulse-pill");
    for (var i = 0; i < pills.length; i++) {
      pills[i].addEventListener("click", function () {
        runIntercept(this.getAttribute("data-impulse"), state.persona, true);
      });
    }

    var pbtns = document.querySelectorAll(".persona-btn");
    for (var j = 0; j < pbtns.length; j++) {
      pbtns[j].addEventListener("click", function () {
        runIntercept(state.impulseId, this.getAttribute("data-persona"), true);
      });
    }

    var orb = byId("orbShell");
    if (orb) {
      orb.addEventListener("click", function () {
        if (state.locked) {
          runIntercept(state.impulseId, state.persona, true);
        } else {
          runIntercept(state.impulseId, state.persona, true);
        }
      });
    }

    var replay = byId("replayVoiceBtn");
    if (replay) {
      replay.addEventListener("click", function () {
        var imp = IMPULSES[state.impulseId] || IMPULSES.sneakers;
        var pData = imp.personas[state.persona] || imp.personas.marathi_aai;
        playVoiceFeedback(state.lastAudioSrc, "Replaying · " + pData.tag);
      });
    }

    var lockBtn = byId("lockVaultBtn");
    if (lockBtn) lockBtn.addEventListener("click", lockInVault);

    var chips = document.querySelectorAll(".voice-chip");
    for (var k = 0; k < chips.length; k++) {
      chips[k].addEventListener("click", function () {
        applyVoiceChip(this.getAttribute("data-chip"));
      });
    }

    var resetBtn = byId("resetRunwayBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetRunway);

    var demoBtns = document.querySelectorAll("[data-action='demo']");
    for (var d = 0; d < demoBtns.length; d++) {
      demoBtns[d].addEventListener("click", function () { launchDemo(this); });
    }

    var openLoginBtns = document.querySelectorAll("[data-action='open-login']");
    for (var l = 0; l < openLoginBtns.length; l++) {
      openLoginBtns[l].addEventListener("click", function () { openAuthModal("login"); });
    }

    var openSignupBtns = document.querySelectorAll("[data-action='open-signup']");
    for (var s = 0; s < openSignupBtns.length; s++) {
      openSignupBtns[s].addEventListener("click", function () { openAuthModal("signup"); });
    }

    var openVidBtns = document.querySelectorAll("[data-action='open-video']");
    for (var v = 0; v < openVidBtns.length; v++) {
      openVidBtns[v].addEventListener("click", openVideoModal);
    }

    byId("tabLogin").addEventListener("click", function () { setAuthMode("login"); });
    byId("tabSignup").addEventListener("click", function () { setAuthMode("signup"); });
    byId("closeAuthBtn").addEventListener("click", closeAuthModal);
    byId("closeVideoBtn").addEventListener("click", closeVideoModal);

    byId("authModal").addEventListener("click", function (e) { if (e.target === this) closeAuthModal(); });
    byId("videoModal").addEventListener("click", function (e) { if (e.target === this) closeVideoModal(); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAuthModal();
        closeVideoModal();
      }
    });

    byId("authForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var err = byId("authErr");
      var btn = byId("authSubmitBtn");
      err.classList.remove("show");
      btn.disabled = true;
      var isUp = authMode === "signup";
      var payload = {
        email: (byId("authEmail").value || "").trim(),
        password: byId("authPassword").value || ""
      };
      if (isUp) {
        payload.name = (byId("authName").value || "").trim();
        payload.preferred_lang = byId("authLang").value || "hi-IN";
      }
      fetch(isUp ? "/api/auth/signup" : "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(payload)
      }).then(function (resp) {
        return resp.json().catch(function () { return {}; }).then(function (data) {
          if (resp.ok) { window.location.href = "/app"; return; }
          err.textContent = (data && data.error) || "Could not sign in. Please check your details.";
          err.classList.add("show");
          btn.disabled = false;
        });
      }).catch(function () {
        err.textContent = "Network error. Please try again.";
        err.classList.add("show");
        btn.disabled = false;
      });
    });
  }

  function initReveals() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add("in");
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("in");
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08 });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  }

  bindEvents();
  runIntercept("sneakers", "marathi_aai", false);
  updateRunwayUI(820, 6400);
  initReveals();
})();
</script>
</body>
</html>`;

export function authPageHtml(mode = "login") {
  const isSignup = mode === "signup";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${isSignup ? "Create Account" : "Sign In"} — Lekha</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com"></script>
<style>
  body { font-family: 'Inter', system-ui, sans-serif; background: #FAFAFA; color: #111827; }
</style>
</head>
<body class="min-h-screen flex items-center justify-center p-4 antialiased">
  <div class="w-full max-w-md bg-white rounded-2xl border border-gray-200 p-7 sm:p-8 shadow-sm space-y-6">
    <div class="text-center space-y-2">
      <a href="/" class="inline-flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-lg bg-[#059669] flex items-center justify-center text-white font-bold text-base">ले</div>
        <span class="font-bold text-lg tracking-tight text-gray-900">Lekha</span>
      </a>
      <h1 class="text-xl font-bold text-gray-900 pt-1">${isSignup ? "Create your workspace" : "Sign in to Lekha"}</h1>
      <p class="text-xs text-gray-500">${isSignup ? "Audit bills, track subscriptions &amp; negotiate refunds in 22 Indian languages." : "Access your Cloud D1 spend ledger, bots, and dispute center."}</p>
    </div>

    <form id="authForm" class="space-y-4">
      ${isSignup ? `<div><label class="block text-xs font-medium text-gray-700 mb-1.5">Full Name</label><input id="nameInput" required placeholder="Ranjeet Dhumal" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" /></div>` : ""}
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-1.5">Email</label>
        <input id="emailInput" type="email" required placeholder="you@example.com" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" />
      </div>
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-1.5">Password</label>
        <input id="passInput" type="password" required minlength="6" placeholder="••••••••" class="w-full rounded-xl bg-white border border-gray-300 focus:border-[#059669] focus:outline-none px-3.5 py-2.5 text-sm text-gray-900" />
      </div>
      ${isSignup ? `<div><label class="block text-xs font-medium text-gray-700 mb-1.5">Preferred Language</label><select id="langInput" class="w-full rounded-xl bg-white border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900"><option value="hi-IN">Hindi (हिन्दी)</option><option value="mr-IN">Marathi (मराठी)</option><option value="en-IN">English</option><option value="ta-IN">Tamil (தமிழ்)</option><option value="te-IN">Telugu (తెలుగు)</option><option value="bn-IN">Bengali (বাংলা)</option><option value="gu-IN">Gujarati (ગુજરાતી)</option><option value="kn-IN">Kannada (ಕನ್ನಡ)</option><option value="ml-IN">Malayalam (മലയാളം)</option><option value="pa-IN">Punjabi (ਪੰਜਾਬੀ)</option><option value="od-IN">Odia (ଓଡ଼ିଆ)</option><option value="as-IN">Assamese (অসমীয়া)</option><option value="ur-IN">Urdu (اردو)</option></select></div>` : ""}
      <div id="errMsg" class="hidden p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700"></div>
      <button id="submitBtn" type="submit" class="w-full py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm transition">${isSignup ? "Create Free Account" : "Sign In"}</button>
    </form>

    <div class="relative flex items-center justify-center">
      <div class="border-t border-gray-200 w-full"></div>
      <span class="px-3 text-[11px] font-mono text-gray-400 bg-white">OR</span>
      <div class="border-t border-gray-200 w-full"></div>
    </div>

    <button id="demoBtn" class="w-full py-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-900 transition">Try Instant Demo Account</button>

    <p class="text-center text-xs text-gray-500">
      ${isSignup
        ? 'Already have an account? <a href="/login" class="text-[#059669] font-semibold hover:underline">Sign In</a>'
        : 'New to Lekha? <a href="/signup" class="text-[#059669] font-semibold hover:underline">Create Free Account</a>'}
    </p>
  </div>

<script>
document.getElementById("authForm").onsubmit = async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("errMsg");
  errEl.classList.add("hidden");
  const btn = document.getElementById("submitBtn");
  btn.disabled = true;
  try {
    const payload = {
      email: document.getElementById("emailInput").value.trim(),
      password: document.getElementById("passInput").value,
      ${isSignup ? 'name: document.getElementById("nameInput").value.trim(), preferred_lang: document.getElementById("langInput").value,' : ""}
    };
    const resp = await fetch("${isSignup ? "/api/auth/signup" : "/api/auth/login"}", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || "Authentication failed");
    window.location.href = "/app";
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove("hidden");
    btn.disabled = false;
  }
};

document.getElementById("demoBtn").onclick = async () => {
  const btn = document.getElementById("demoBtn");
  btn.disabled = true;
  btn.textContent = "Opening demo...";
  const resp = await fetch("/api/auth/demo", { method: "POST" });
  if (resp.ok) window.location.href = "/app";
  else { btn.disabled = false; btn.textContent = "Try Instant Demo Account"; }
};
</script>
</body>
</html>`;
}
