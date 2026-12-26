export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#FFFFFF" />
<meta name="description" content="Lekha v3 finds illegal charges on your bills, tracks what you recover, and protects your family in 10+ Indian languages. Powered by Sarvam AI." />
<title>Lekha v3 — Find the charges you can get back</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg: #FFFFFF;
    --band: #FAFAFA;
    --well: #F8FAFC;
    --chip: #F1F5F9;
    --ink: #0F172A;
    --ink-2: #475569;
    --muted: #64748B;
    --line: #E2E8F0;
    --line-soft: rgba(15, 23, 42, 0.08);
    --em: #059669;
    --em-h: #047857;
    --em-t: #ECFDF5;
    --em-b: #A7F3D0;
    --rose: #DC2626;
    --rose-t: #FEF2F2;
    --rose-b: #FECACA;
    --sh-1: 0 1px 2px rgba(15, 23, 42, 0.04);
    --sh-2: 0 12px 32px -12px rgba(15, 23, 42, 0.08);
    --sans: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body {
    margin: 0;
    font-family: var(--sans);
    background: var(--bg);
    color: var(--ink);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    overflow-x: hidden;
  }
  ::selection { background: var(--em-t); color: var(--em-h); }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; cursor: pointer; }
  img, svg, video { display: block; max-width: 100%; }
  .mono { font-family: var(--mono); font-variant-numeric: tabular-nums; }
  .wrap { width: 100%; max-width: 1160px; margin: 0 auto; padding: 0 20px; }
  :focus-visible { outline: 2px solid var(--em); outline-offset: 2px; border-radius: 8px; }

  /* ---------- Nav ---------- */
  .nav {
    position: sticky; top: 0; z-index: 40;
    background: rgba(255, 255, 255, 0.9);
    -webkit-backdrop-filter: saturate(180%) blur(14px);
    backdrop-filter: saturate(180%) blur(14px);
    border-bottom: 1px solid var(--line);
  }
  .nav-in { height: 60px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .brand { display: inline-flex; align-items: center; gap: 9px; min-width: 0; }
  .brand-mark { width: 30px; height: 30px; flex: none; }
  .brand-name { font-weight: 800; font-size: 17px; letter-spacing: -0.03em; }
  .brand-ver {
    font-family: var(--mono); font-size: 10.5px; font-weight: 500; color: var(--em-h);
    background: var(--em-t); border: 1px solid var(--em-b); border-radius: 999px; padding: 2px 7px;
  }
  .nav-links { display: none; gap: 28px; font-size: 13.5px; font-weight: 500; color: var(--ink-2); }
  .nav-links a:hover { color: var(--ink); }
  .nav-actions { display: flex; align-items: center; gap: 6px; flex: none; }
  .nav-signin { font-size: 13.5px; font-weight: 600; color: var(--ink-2); padding: 9px 10px; border-radius: 10px; white-space: nowrap; background: none; border: 0; }
  .nav-signin:hover { color: var(--ink); background: var(--well); }

  /* ---------- Buttons ---------- */
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    border-radius: 12px; font-weight: 600; font-size: 14.5px; line-height: 1;
    padding: 0 18px; height: 46px; border: 1px solid transparent; white-space: nowrap;
    transition: background 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease, color 160ms ease;
  }
  .btn:active { transform: translateY(1px); }
  .btn[disabled] { opacity: 0.7; cursor: progress; }
  .btn-primary { background: var(--em); color: #FFFFFF; box-shadow: 0 1px 2px rgba(5, 150, 105, 0.25), 0 8px 20px -10px rgba(5, 150, 105, 0.55); }
  .btn-primary:hover { background: var(--em-h); }
  .btn-secondary { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: var(--sh-1); }
  .btn-secondary:hover { border-color: #CBD5E1; background: var(--band); }
  .btn-sm { height: 38px; padding: 0 14px; font-size: 13px; border-radius: 10px; }
  .btn-block { width: 100%; }
  .spin { width: 15px; height: 15px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.45); border-top-color: #FFFFFF; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ---------- Hero ---------- */
  .hero { position: relative; padding: 28px 0 40px; }
  .hero::before {
    content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 0;
    background-image: linear-gradient(var(--line-soft) 1px, transparent 1px), linear-gradient(90deg, var(--line-soft) 1px, transparent 1px);
    background-size: 44px 44px;
    -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #FFFFFF 0%, transparent 75%);
    mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #FFFFFF 0%, transparent 75%);
    opacity: 0.7;
  }
  .hero-grid { position: relative; z-index: 1; display: grid; gap: 28px; }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    font-family: var(--mono); font-size: 11px; font-weight: 500; letter-spacing: 0.04em;
    color: var(--em-h); background: #FFFFFF; border: 1px solid var(--em-b);
    border-radius: 999px; padding: 6px 11px 6px 9px; box-shadow: var(--sh-1);
  }
  .eyebrow .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--em); box-shadow: 0 0 0 3px var(--em-t); }
  h1 {
    margin: 16px 0 12px; font-weight: 800; letter-spacing: -0.045em; line-height: 1.04;
    font-size: clamp(34px, 9.6vw, 44px); color: var(--ink);
  }
  h1 .accent { color: var(--em); }
  .sub { margin: 0; font-size: 16px; line-height: 1.55; color: var(--ink-2); max-width: 34em; }
  .hero-cta { display: grid; gap: 10px; margin-top: 22px; }
  .hero-cta-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .btn-text { background: none; border: 0; color: var(--ink-2); font-weight: 600; font-size: 14px; padding: 4px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
  .btn-text:hover { color: var(--em-h); }
  .hero-note { margin: 12px 0 0; font-size: 12.5px; color: var(--muted); display: flex; align-items: center; gap: 6px; }
  .hero-err { margin: 8px 0 0; font-size: 13px; color: var(--rose); min-height: 0; }
  .hero-err:empty { display: none; }

  /* ---------- Receipt X-Ray ---------- */
  .xray { display: grid; gap: 12px; }
  .presets {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
    padding: 4px; background: var(--chip); border: 1px solid var(--line); border-radius: 14px;
  }
  .preset {
    border: 1px solid transparent; background: transparent; border-radius: 10px;
    padding: 8px 6px; min-height: 48px; color: var(--ink-2);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
    transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease, border-color 160ms ease;
  }
  .preset .p-name { font-size: 12px; font-weight: 600; line-height: 1.2; text-align: center; }
  .only-d { display: none; }
  .preset .p-name, .preset .p-sub { white-space: nowrap; }
  .preset .p-sub { font-family: var(--mono); font-size: 10px; color: var(--muted); line-height: 1.2; }
  .preset:hover { color: var(--ink); }
  .preset[aria-selected="true"] { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: var(--sh-1), 0 4px 12px -6px rgba(15,23,42,0.10); }
  .preset[aria-selected="true"] .p-sub { color: var(--em-h); }

  .receipt-well {
    position: relative; background: var(--well); border: 1px solid var(--line); border-radius: 22px;
    padding: 18px 14px 20px;
  }
  .receipt {
    position: relative; background: #FFFFFF; border: 1px solid var(--line); border-radius: 6px;
    box-shadow: var(--sh-2), var(--sh-1);
    padding: 22px 18px 18px; overflow: hidden;
    --perf: 7px;
  }
  .receipt::before, .receipt::after {
    content: ""; position: absolute; left: 0; right: 0; height: 8px; pointer-events: none;
    background: radial-gradient(circle at 7px 0, var(--well) 4px, transparent 4.5px) 0 0 / 14px 8px repeat-x;
  }
  .receipt::before { top: -1px; }
  .receipt::after { bottom: -1px; transform: rotate(180deg); }
  .scan {
    position: absolute; left: 0; right: 0; top: 0; height: 64px; pointer-events: none; z-index: 3;
    background: linear-gradient(to bottom, rgba(5, 150, 105, 0) 0%, rgba(5, 150, 105, 0.10) 80%, rgba(5, 150, 105, 0.85) 100%);
    opacity: 0; transform: translateY(-64px);
  }
  .receipt.scanning .scan { animation: scan 1.05s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
  @keyframes scan {
    0% { opacity: 0; transform: translateY(-64px); }
    12% { opacity: 1; }
    88% { opacity: 1; }
    100% { opacity: 0; transform: translateY(var(--scan-h, 520px)); }
  }
  .r-head { text-align: center; padding-bottom: 12px; border-bottom: 1px dashed #CBD5E1; }
  .r-merchant { font-family: var(--mono); font-weight: 600; font-size: 13.5px; letter-spacing: 0.06em; text-transform: uppercase; }
  .r-meta { margin-top: 4px; font-family: var(--mono); font-size: 10.5px; color: var(--muted); letter-spacing: 0.04em; }
  .r-lines { list-style: none; margin: 0; padding: 8px 0; }
  .r-line {
    position: relative; display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: baseline;
    padding: 8px 8px; border-radius: 8px; margin: 2px 0;
    font-family: var(--mono); font-size: 12.5px; color: var(--ink-2); font-variant-numeric: tabular-nums;
    opacity: 0; transform: translateY(4px);
    transition: opacity 320ms ease, transform 320ms ease, background 200ms ease;
  }
  .r-line.in { opacity: 1; transform: none; }
  .r-line .amt { color: var(--ink); font-weight: 500; white-space: nowrap; }
  .r-line.total { border-top: 1px dashed #CBD5E1; border-radius: 0; margin-top: 6px; padding-top: 11px; color: var(--ink); font-weight: 600; }
  .r-line.total .amt { font-weight: 600; }
  .r-line.flag {
    background: var(--rose-t); color: #7F1D1D;
    box-shadow: inset 3px 0 0 var(--rose);
    padding-left: 12px;
  }
  .r-line.flag .amt { color: var(--rose); font-weight: 600; }
  .r-line .lbl { min-width: 0; overflow-wrap: anywhere; }
  .r-tag {
    grid-column: 1 / -1; display: inline-flex; align-items: center; gap: 5px; justify-self: start;
    font-family: var(--sans); font-size: 11px; font-weight: 600; color: var(--rose);
    margin-top: 2px;
  }
  .r-foot { border-top: 1px dashed #CBD5E1; padding-top: 14px; display: grid; gap: 10px; }
  .cite {
    display: flex; align-items: flex-start; gap: 8px;
    font-size: 11.5px; line-height: 1.45; color: var(--ink-2);
    background: var(--band); border: 1px solid var(--line); border-radius: 10px; padding: 8px 10px;
  }
  .cite svg { flex: none; margin-top: 1px; color: var(--em); }
  .cite b { font-family: var(--mono); font-weight: 500; color: var(--ink); font-size: 11px; }
  .recover-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .recover {
    display: inline-flex; align-items: baseline; gap: 8px;
    background: var(--em-t); border: 1px solid var(--em-b); color: var(--em-h);
    border-radius: 12px; padding: 8px 12px;
  }
  .recover .k { font-size: 11.5px; font-weight: 600; letter-spacing: 0.01em; }
  .recover .v { font-family: var(--mono); font-weight: 600; font-size: 20px; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
  .recover.pop .v { animation: pop 420ms cubic-bezier(0.2, 0.9, 0.3, 1.3); }
  @keyframes pop { 0% { transform: scale(0.86); opacity: 0.4; } 100% { transform: scale(1); opacity: 1; } }
  .recover-link {
    background: none; border: 0; padding: 6px 0; font-size: 13px; font-weight: 600; color: var(--em-h);
    display: inline-flex; align-items: center; gap: 4px;
  }
  .recover-link:hover { color: var(--em); text-decoration: underline; text-underline-offset: 3px; }
  .xray-status { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-family: var(--mono); font-size: 10.5px; color: var(--muted); padding: 0 4px; }
  .xray-status .live { display: inline-flex; align-items: center; gap: 6px; }
  .xray-status .live i { width: 6px; height: 6px; border-radius: 50%; background: var(--em); display: inline-block; }

  /* ---------- Sections ---------- */
  section.band { background: var(--band); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
  .sec { padding: 64px 0; }
  .sec-head { max-width: 620px; margin-bottom: 28px; }
  .kicker { font-family: var(--mono); font-size: 11px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--em-h); }
  h2 { margin: 10px 0 0; font-size: clamp(26px, 6.4vw, 38px); line-height: 1.1; letter-spacing: -0.04em; font-weight: 800; }
  .sec-head p { margin: 10px 0 0; color: var(--ink-2); font-size: 15.5px; line-height: 1.55; }

  .pillars { display: grid; gap: 14px; }
  .pillar {
    background: #FFFFFF; border: 1px solid var(--line); border-radius: 20px; padding: 22px 20px 20px;
    box-shadow: var(--sh-1); display: flex; flex-direction: column; gap: 14px;
    transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
  }
  .pillar:hover { transform: translateY(-3px); box-shadow: var(--sh-2); border-color: #CBD5E1; }
  .pillar-top { display: flex; align-items: center; justify-content: space-between; }
  .pico { width: 42px; height: 42px; border-radius: 12px; background: var(--em-t); border: 1px solid var(--em-b); display: grid; place-items: center; color: var(--em-h); }
  .pnum { font-family: var(--mono); font-size: 11px; color: var(--muted); }
  .pillar h3 { margin: 0; font-size: 19px; letter-spacing: -0.03em; font-weight: 700; }
  .pillar h3 small { display: block; margin-top: 3px; font-size: 12.5px; font-weight: 600; color: var(--em-h); letter-spacing: 0; }
  .pillar p { margin: 0; font-size: 14px; line-height: 1.55; color: var(--ink-2); }
  .micro { margin-top: auto; background: var(--well); border: 1px solid var(--line); border-radius: 14px; padding: 12px; }

  .flow { display: grid; gap: 6px; }
  .flow-step { display: flex; align-items: center; gap: 10px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 10px; padding: 8px 10px; font-size: 12.5px; font-weight: 600; }
  .flow-step .n { font-family: var(--mono); font-size: 10.5px; color: var(--em-h); background: var(--em-t); border-radius: 6px; padding: 2px 6px; }
  .flow-step .r { margin-left: auto; font-family: var(--mono); font-size: 11.5px; color: var(--ink-2); font-variant-numeric: tabular-nums; }
  .flow-step.good .r { color: var(--em-h); font-weight: 600; }
  .flow-arrow { height: 8px; margin-left: 20px; border-left: 1px dashed #CBD5E1; }

  .langs { display: flex; flex-wrap: wrap; gap: 6px; }
  .lang { font-size: 12.5px; font-weight: 600; background: #FFFFFF; border: 1px solid var(--line); border-radius: 999px; padding: 5px 10px; color: var(--ink); }
  .lang.more { color: var(--em-h); background: var(--em-t); border-color: var(--em-b); font-family: var(--mono); font-size: 11.5px; }
  .voice { margin-top: 10px; display: flex; align-items: center; gap: 10px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 12px; padding: 9px 11px; }
  .voice .who { width: 28px; height: 28px; border-radius: 50%; background: var(--em-t); border: 1px solid var(--em-b); color: var(--em-h); display: grid; place-items: center; font-size: 12px; font-weight: 700; flex: none; }
  .wave { display: flex; align-items: center; gap: 2.5px; height: 22px; flex: 1; }
  .wave i { display: block; width: 3px; border-radius: 2px; background: var(--em); opacity: 0.85; transform-origin: center; animation: wv 1.4s ease-in-out infinite; }
  @keyframes wv { 0%, 100% { transform: scaleY(0.45); } 50% { transform: scaleY(1); } }
  .voice .vl { font-family: var(--mono); font-size: 10.5px; color: var(--muted); }

  .brief { background: #FFFFFF; border: 1px solid var(--line); border-radius: 12px; padding: 11px 12px; }
  .brief-top { display: flex; justify-content: space-between; align-items: center; font-family: var(--mono); font-size: 10.5px; color: var(--muted); }
  .brief-top b { color: var(--em-h); font-weight: 500; }
  .player { display: flex; align-items: center; gap: 10px; margin-top: 10px; }
  .play { width: 32px; height: 32px; border-radius: 50%; background: var(--em); display: grid; place-items: center; flex: none; }
  .track { flex: 1; height: 4px; border-radius: 4px; background: var(--chip); position: relative; overflow: hidden; }
  .track i { position: absolute; left: 0; top: 0; bottom: 0; width: 38%; background: var(--em); border-radius: 4px; }
  .dur { font-family: var(--mono); font-size: 10.5px; color: var(--muted); }
  .brief-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 10px; }
  .brief-stats div { background: var(--well); border: 1px solid var(--line); border-radius: 9px; padding: 7px 9px; }
  .brief-stats span { display: block; font-size: 10.5px; color: var(--muted); }
  .brief-stats b { font-family: var(--mono); font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .brief-stats b.g { color: var(--em-h); }

  /* ---------- Sarvam strip ---------- */
  .sarvam { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .sv {
    display: flex; flex-direction: column; gap: 3px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 14px;
    padding: 12px 13px; box-shadow: var(--sh-1);
    transition: border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;
  }
  .sv:hover { border-color: var(--em-b); transform: translateY(-2px); box-shadow: var(--sh-2); }
  .sv b { font-size: 13.5px; font-weight: 700; letter-spacing: -0.01em; display: flex; align-items: center; gap: 7px; }
  .sv b::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--em); flex: none; }
  .sv span { font-family: var(--mono); font-size: 10.5px; color: var(--muted); padding-left: 13px; }

  /* ---------- Closing CTA ---------- */
  .cta-card {
    background: #FFFFFF; border: 1px solid var(--line); border-radius: 24px; padding: 32px 22px;
    text-align: center; box-shadow: var(--sh-2); position: relative; overflow: hidden;
  }
  .cta-card::before {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 60% 70% at 50% 0%, var(--em-t) 0%, transparent 70%);
  }
  .cta-card > * { position: relative; }
  .cta-card h2 { margin-top: 0; }
  .cta-card p { margin: 10px auto 0; color: var(--ink-2); font-size: 15px; max-width: 30em; }
  .cta-actions { display: grid; gap: 10px; margin: 22px auto 0; max-width: 420px; }

  /* ---------- Footer ---------- */
  footer { border-top: 1px solid var(--line); background: var(--bg); padding: 28px 0 32px; }
  .foot { display: flex; flex-direction: column; gap: 14px; align-items: flex-start; }
  .foot-note { font-size: 12.5px; color: var(--muted); }
  .foot-links { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; font-weight: 500; color: var(--ink-2); }
  .foot-links a:hover, .foot-links button:hover { color: var(--ink); }
  .foot-links button { background: none; border: 0; padding: 0; font-size: 13px; font-weight: 500; color: var(--ink-2); }

  /* ---------- Modals ---------- */
  .overlay {
    position: fixed; inset: 0; z-index: 60; display: none; align-items: flex-end; justify-content: center;
    background: rgba(15, 23, 42, 0.22); padding: 0;
  }
  .overlay.open { display: flex; animation: fade 180ms ease; }
  @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    width: 100%; max-width: 440px; background: #FFFFFF; border: 1px solid var(--line);
    border-radius: 22px 22px 0 0; box-shadow: 0 24px 60px -20px rgba(15, 23, 42, 0.25);
    padding: 22px 20px calc(22px + env(safe-area-inset-bottom)); position: relative;
    animation: up 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
    max-height: 92vh; overflow: auto;
  }
  @keyframes up { from { transform: translateY(18px); opacity: 0; } to { transform: none; opacity: 1; } }
  .modal-x {
    position: absolute; top: 14px; right: 14px; width: 34px; height: 34px; border-radius: 10px;
    border: 1px solid var(--line); background: #FFFFFF; color: var(--ink-2); display: grid; place-items: center;
  }
  .modal-x:hover { background: var(--well); color: var(--ink); }
  .modal h2 { font-size: 21px; margin: 12px 0 4px; }
  .modal .m-sub { margin: 0 0 16px; font-size: 13.5px; color: var(--ink-2); }
  .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; background: var(--chip); border: 1px solid var(--line); border-radius: 12px; margin-top: 6px; }
  .tab { border: 1px solid transparent; background: transparent; border-radius: 9px; height: 38px; font-size: 13.5px; font-weight: 600; color: var(--ink-2); }
  .tab[aria-selected="true"] { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: var(--sh-1); }
  .field { display: grid; gap: 6px; margin-bottom: 12px; }
  .field label { font-size: 12.5px; font-weight: 600; color: var(--ink); }
  .field input, .field select {
    height: 46px; width: 100%; border-radius: 11px; border: 1px solid var(--line); background: #FFFFFF;
    padding: 0 13px; font: inherit; font-size: 15px; color: var(--ink);
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .field input:focus, .field select:focus { outline: none; border-color: var(--em); box-shadow: 0 0 0 3px var(--em-t); }
  .form-err { margin: 0 0 12px; font-size: 13px; color: var(--rose); background: var(--rose-t); border: 1px solid var(--rose-b); border-radius: 10px; padding: 9px 11px; }
  .form-err:empty, .form-err[hidden] { display: none; }
  .divider { display: flex; align-items: center; gap: 10px; margin: 16px 0 12px; color: var(--muted); font-size: 12px; }
  .divider::before, .divider::after { content: ""; flex: 1; height: 1px; background: var(--line); }
  .video-modal { max-width: 860px; }
  .video-frame { margin-top: 14px; background: var(--well); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; }
  .video-frame video { width: 100%; height: auto; max-height: 72vh; background: var(--well); }
  [hidden] { display: none !important; }

  /* ---------- Entrance ---------- */
  .enter { opacity: 0; transform: translateY(12px); animation: enter 640ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .d1 { animation-delay: 60ms; } .d2 { animation-delay: 140ms; } .d3 { animation-delay: 220ms; } .d4 { animation-delay: 300ms; }
  @keyframes enter { to { opacity: 1; transform: none; } }
  .reveal { opacity: 0; transform: translateY(14px); transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1); }
  .reveal.in { opacity: 1; transform: none; }

  /* ---------- Responsive ---------- */
  @media (min-width: 640px) {
    .only-m { display: none; }
    .only-d { display: inline; }
    .wrap { padding: 0 28px; }
    .hero { padding: 48px 0 64px; }
    .hero-cta { display: flex; flex-wrap: wrap; align-items: center; }
    .hero-cta .btn-block { width: auto; }
    .hero-cta-row { display: contents; }
    .sarvam { grid-template-columns: repeat(3, 1fr); }
    .overlay { align-items: center; padding: 20px; }
    .modal { border-radius: 22px; padding: 26px 26px 24px; }
    .cta-actions { grid-template-columns: 1fr 1fr; max-width: 460px; }
    .foot { flex-direction: row; justify-content: space-between; align-items: center; }
  }
  @media (min-width: 960px) {
    .nav-links { display: flex; }
    .hero-grid { grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr); gap: 56px; align-items: center; }
    h1 { font-size: 60px; margin-top: 20px; }
    .sub { font-size: 17.5px; }
    .pillars { grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .sarvam { grid-template-columns: repeat(4, 1fr); gap: 10px; }
    .sec { padding: 88px 0; }
    .receipt-well { padding: 26px 26px 28px; }
  }
  @media (max-width: 359px) {
    .preset .p-sub { display: none; }
    .brand-ver { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
    html { scroll-behavior: auto; }
  }
</style>
</head>
<body>

<header class="nav">
  <div class="wrap nav-in">
    <a href="/" class="brand" aria-label="Lekha home">
      <svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="#ECFDF5" stroke="#A7F3D0"/>
        <path d="M9 7.5h14v15.2l-2.33-1.6-2.34 1.6-2.33-1.6-2.33 1.6L11.33 21.1 9 22.7V7.5z" fill="#FFFFFF" stroke="#059669" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M12.5 12h7M12.5 15.5h4.5" stroke="#059669" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M17.2 18.6l1.6 1.6 3-3.2" stroke="#059669" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span class="brand-name">Lekha</span>
      <span class="brand-ver">v3</span>
    </a>
    <nav class="nav-links" aria-label="Sections">
      <a href="#xray">Receipt X-Ray</a>
      <a href="#pillars">What it does</a>
      <a href="#sarvam">Sarvam AI</a>
    </nav>
    <div class="nav-actions">
      <button type="button" class="nav-signin" data-open-auth="login">Sign in</button>
      <button type="button" class="btn btn-primary btn-sm js-demo">Instant Demo</button>
    </div>
  </div>
</header>

<main>
  <!-- HERO -->
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <div class="eyebrow enter"><span class="dot"></span>LEKHA v3 · RECOVERY AUTOPILOT</div>
        <h1 class="enter d1">Find the charges <span class="accent">you can get back.</span></h1>
        <p class="sub enter d2">Lekha reads your bills, flags illegal fees, and prepares the refund claim.</p>
        <div class="hero-cta enter d3">
          <button type="button" class="btn btn-primary btn-block js-demo" id="heroDemo">
            <span class="lbl">Launch Instant Demo</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9.5M9 4.5L12.5 8 9 11.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="hero-cta-row">
            <button type="button" class="btn btn-secondary" data-open-video>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.6" stroke="#059669" stroke-width="1.4"/><path d="M6.6 5.6v4.8L10.6 8 6.6 5.6z" fill="#059669"/></svg>
              Watch preview
            </button>
            <button type="button" class="btn btn-secondary" data-open-auth="login">Sign in</button>
          </div>
          <button type="button" class="btn-text" data-open-auth="signup">New here? Create account →</button>
        </div>
        <p class="hero-note enter d3">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" stroke="#059669" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          No sign-up needed for the demo. Built on 11 Sarvam AI products.
        </p>
        <p class="hero-err" id="demoErr" role="alert"></p>
      </div>

      <!-- Receipt X-Ray -->
      <div class="xray enter d4" id="xray">
        <div class="presets" role="tablist" aria-label="Sample bills">
          <button type="button" class="preset" role="tab" data-preset="0" aria-selected="true">
            <span class="p-name"><span class="only-m">Bawarchi</span><span class="only-d">Bawarchi Bistro</span></span><span class="p-sub">₹295 service charge</span>
          </button>
          <button type="button" class="preset" role="tab" data-preset="1" aria-selected="false">
            <span class="p-name"><span class="only-m">Apollo</span><span class="only-d">Apollo Diagnostics</span></span><span class="p-sub">Overbill</span>
          </button>
          <button type="button" class="preset" role="tab" data-preset="2" aria-selected="false">
            <span class="p-name">UPI Autopay</span><span class="p-sub">Hidden trap</span>
          </button>
        </div>

        <div class="receipt-well">
          <div class="receipt" id="receipt" aria-live="polite">
            <div class="scan" aria-hidden="true"></div>
            <div class="r-head">
              <div class="r-merchant" id="rMerchant">Bawarchi Spice Bistro</div>
              <div class="r-meta" id="rMeta">RECEIPT X-RAY · TAX INVOICE</div>
            </div>
            <ul class="r-lines" id="rLines"></ul>
            <div class="r-foot">
              <div class="cite" id="rCite"></div>
              <div class="recover-row">
                <div class="recover" id="recoverBadge"><span class="k">₹ Recoverable</span><span class="v" id="recoverVal">₹0</span></div>
                <button type="button" class="recover-link js-demo">Recover this in Instant Demo
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h9.5M9 4.5L12.5 8 9 11.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="xray-status"><span class="live"><i></i><span id="xraySrc">Receipt X-Ray</span></span><span>Tap a bill to scan</span></div>
      </div>
    </div>
  </section>

  <!-- PILLARS -->
  <section class="band sec" id="pillars">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">Lekha v3</span>
        <h2>Three ways Lekha protects your money.</h2>
      </div>
      <div class="pillars">
        <article class="pillar reveal">
          <div class="pillar-top">
            <div class="pico" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M6 3.5h12v16l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4v-16z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8h6M9 11h4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="16.5" cy="15.5" r="3.2" fill="#ECFDF5" stroke="currentColor" stroke-width="1.5"/><path d="M18.9 17.9l2 2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            </div>
            <span class="pnum">01</span>
          </div>
          <h3>Recovery Autopilot<small>India's DoNotPay</small></h3>
          <p>From flagged line item to a ready-to-file complaint.</p>
          <div class="micro flow">
            <div class="flow-step"><span class="n">1</span>Receipt X-Ray<span class="r">2 flagged</span></div>
            <div class="flow-arrow"></div>
            <div class="flow-step good"><span class="n">2</span>₹ Recovered tracker<span class="r">₹295</span></div>
            <div class="flow-arrow"></div>
            <div class="flow-step"><span class="n">3</span>NCH 1915 / CCPA packet<span class="r">1-tap</span></div>
          </div>
        </article>

        <article class="pillar reveal">
          <div class="pillar-top">
            <div class="pico" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3.2l7 2.6v5.4c0 4.3-2.9 7.6-7 9.1-4.1-1.5-7-4.8-7-9.1V5.8l7-2.6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 12.2l2.1 2.1 4-4.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <span class="pnum">02</span>
          </div>
          <h3>Family Guard Mode<small>Voice alerts for Aai &amp; Papa</small></h3>
          <p>Warns parents before they approve a bad charge, in their own language.</p>
          <div class="micro">
            <div class="langs">
              <span class="lang">मराठी</span><span class="lang">हिन्दी</span><span class="lang">தமிழ்</span><span class="lang">తెలుగు</span><span class="lang more">+10</span>
            </div>
            <div class="voice">
              <span class="who">आ</span>
              <span class="wave" aria-hidden="true"></span>
              <span class="vl">mr-IN</span>
            </div>
          </div>
        </article>

        <article class="pillar reveal">
          <div class="pillar-top">
            <div class="pico" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 13v-1a8 8 0 0116 0v1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="3" y="12.5" width="4" height="6.5" rx="1.6" stroke="currentColor" stroke-width="1.6"/><rect x="17" y="12.5" width="4" height="6.5" rx="1.6" stroke="currentColor" stroke-width="1.6"/><path d="M19 19c0 1.4-1.6 2.2-4 2.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            </div>
            <span class="pnum">03</span>
          </div>
          <h3>Autonomous Family CFO<small>Powered by Sarvam Cowork MCP</small></h3>
          <p>A weekly spoken brief on spending and money you can recover.</p>
          <div class="micro">
            <div class="brief">
              <div class="brief-top"><span>WEEKLY BRIEF</span><b>Audio · हिन्दी</b></div>
              <div class="player">
                <span class="play" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M3.5 2.2v7.6L9.5 6 3.5 2.2z" fill="#FFFFFF"/></svg></span>
                <span class="track"><i></i></span>
                <span class="dur">0:48</span>
              </div>
              <div class="brief-stats">
                <div><span>Recovered</span><b class="g">₹1,240</b></div>
                <div><span>Pending claims</span><b>2</b></div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- SARVAM -->
  <section class="sec" id="sarvam">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">Powered by Sarvam AI</span>
        <h2>All 11 Sarvam products, working together.</h2>
      </div>
      <div class="sarvam reveal">
        <div class="sv"><b>Sarvam 105B</b><span>Reasoning</span></div>
        <div class="sv"><b>Token Factory</b><span>Inference</span></div>
        <div class="sv"><b>Sarvam Prism</b><span>Vision</span></div>
        <div class="sv"><b>Saaras v3</b><span>Speech to text</span></div>
        <div class="sv"><b>Bulbul v3</b><span>Text to speech</span></div>
        <div class="sv"><b>Dictate v2</b><span>Voice typing</span></div>
        <div class="sv"><b>Mayura</b><span>Translation</span></div>
        <div class="sv"><b>Document AI</b><span>Bill extraction</span></div>
        <div class="sv"><b>Samvaad Voice Agents</b><span>Voice agents</span></div>
        <div class="sv"><b>Content Studio</b><span>Voice &amp; audio</span></div>
        <div class="sv"><b>Sarvam Cowork</b><span>MCP agent</span></div>
      </div>
    </div>
  </section>

  <!-- CLOSING CTA -->
  <section class="sec" style="padding-top:0">
    <div class="wrap">
      <div class="cta-card reveal">
        <h2>See what your bills owe you.</h2>
        <p>Open the demo household and try Recovery Autopilot in one tap.</p>
        <div class="cta-actions">
          <button type="button" class="btn btn-primary js-demo">Launch Instant Demo</button>
          <button type="button" class="btn btn-secondary" data-open-auth="signup">Create account</button>
        </div>
        <p class="hero-err" id="demoErr2" role="alert" style="text-align:center"></p>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="wrap foot">
    <div style="display:flex;align-items:center;gap:10px">
      <span class="brand-name" style="font-size:15px">Lekha v3</span>
      <span class="foot-note">· Sarvam Year-End Hackathon</span>
    </div>
    <div class="foot-links">
      <a href="#xray">Receipt X-Ray</a>
      <a href="#pillars">What it does</a>
      <button type="button" data-open-auth="login">Sign in</button>
      <a href="https://github.com/ranjeetds/lekha" target="_blank" rel="noopener">GitHub</a>
    </div>
  </div>
</footer>

<!-- AUTH MODAL -->
<div class="overlay" id="authOverlay" role="dialog" aria-modal="true" aria-labelledby="authTitle">
  <div class="modal">
    <button type="button" class="modal-x" data-close aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
    <div class="tabs" role="tablist" style="margin-top:34px">
      <button type="button" class="tab" id="tabLogin" role="tab" aria-selected="true">Sign in</button>
      <button type="button" class="tab" id="tabSignup" role="tab" aria-selected="false">Create account</button>
    </div>
    <h2 id="authTitle">Welcome back</h2>
    <p class="m-sub" id="authSub">Sign in to your Lekha workspace.</p>
    <form id="authForm" novalidate>
      <div class="field" id="nameField" hidden>
        <label for="nameInput">Full name</label>
        <input id="nameInput" name="name" type="text" autocomplete="name" placeholder="Your name" />
      </div>
      <div class="field">
        <label for="emailInput">Email</label>
        <input id="emailInput" name="email" type="email" autocomplete="email" placeholder="you@example.com" required />
      </div>
      <div class="field">
        <label for="passInput">Password</label>
        <input id="passInput" name="password" type="password" autocomplete="current-password" placeholder="6+ characters" required />
      </div>
      <div class="field" id="langField" hidden>
        <label for="langInput">Preferred language</label>
        <select id="langInput" name="preferred_lang">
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
      <p class="form-err" id="errMsg" role="alert" hidden></p>
      <button type="submit" class="btn btn-primary btn-block" id="submitBtn">Sign in</button>
    </form>
    <div class="divider">or</div>
    <button type="button" class="btn btn-secondary btn-block js-demo">Launch Instant Demo</button>
  </div>
</div>

<!-- VIDEO MODAL -->
<div class="overlay" id="videoOverlay" role="dialog" aria-modal="true" aria-labelledby="videoTitle">
  <div class="modal video-modal">
    <button type="button" class="modal-x" data-close aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
    <h2 id="videoTitle">Lekha in action</h2>
    <p class="m-sub">A short preview of bill auditing and recovery.</p>
    <div class="video-frame">
      <video id="demoVideo" controls playsinline preload="metadata" src="/assets/demo.mp4"></video>
    </div>
  </div>
</div>

<script>
(function () {
  "use strict";

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function inr(n) {
    n = Math.round(Number(n) || 0);
    try { return "₹" + n.toLocaleString("en-IN"); } catch (e) { return "₹" + n; }
  }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Instant Demo ---------- */
  var demoBusy = false;
  function setDemoErr(msg) {
    var a = $("demoErr"), b = $("demoErr2");
    if (a) a.textContent = msg || "";
    if (b) b.textContent = msg || "";
  }
  function launchDemo(btn) {
    if (demoBusy) return;
    demoBusy = true;
    setDemoErr("");
    var buttons = document.querySelectorAll(".js-demo");
    var saved = [];
    for (var i = 0; i < buttons.length; i++) {
      saved.push(buttons[i].innerHTML);
      buttons[i].disabled = true;
    }
    if (btn) btn.innerHTML = '<span class="spin" aria-hidden="true"></span><span>Opening demo…</span>';
    fetch("/api/auth/demo", { method: "POST", credentials: "same-origin" })
      .then(function (resp) {
        if (resp.ok) { window.location.href = "/app"; return; }
        return resp.json().catch(function () { return {}; }).then(function (d) {
          throw new Error(d.error || "Could not open the demo. Please try again.");
        });
      })
      .catch(function (err) {
        demoBusy = false;
        for (var j = 0; j < buttons.length; j++) {
          buttons[j].disabled = false;
          buttons[j].innerHTML = saved[j];
        }
        setDemoErr(err && err.message ? err.message : "Network error. Please try again.");
      });
  }
  var demoBtns = document.querySelectorAll(".js-demo");
  for (var di = 0; di < demoBtns.length; di++) {
    (function (b) { b.addEventListener("click", function () { launchDemo(b); }); })(demoBtns[di]);
  }

  /* ---------- Receipt X-Ray ---------- */
  var PRESETS = [
    {
      merchant: "Bawarchi Spice Bistro",
      meta: "RECEIPT X-RAY · RESTAURANT BILL",
      text: "Paneer Tikka Masala — ₹450\\nDal Makhani — ₹380\\nButter Naan x4 — ₹240\\nService Charge 10% (Mandatory) — ₹250\\nGST on Service Charge 18% — ₹45\\nTotal Paid — ₹2,450",
      fallback: {
        lines: [
          { text: "Paneer Tikka Masala — ₹450", amount_inr: 450, severity: "ok", tag: "", law: "" },
          { text: "Dal Makhani — ₹380", amount_inr: 380, severity: "ok", tag: "", law: "" },
          { text: "Butter Naan x4 — ₹240", amount_inr: 240, severity: "ok", tag: "", law: "" },
          { text: "Service Charge 10% (Mandatory) — ₹250", amount_inr: 250, severity: "danger", tag: "Illegal Service Charge", law: "CCPA Guidelines (4 Jul 2022) — F. No. J-25/57/2022-CCPA" },
          { text: "GST on Service Charge 18% — ₹45", amount_inr: 45, severity: "danger", tag: "GST on Service Charge", law: "CCPA Guidelines (4 Jul 2022) & CGST Act" },
          { text: "Total Paid — ₹2,450", amount_inr: 2450, severity: "ok", tag: "", law: "" }
        ],
        summary: { total_flagged_lines: 2, estimated_recoverable_inr: 295, primary_law: "CCPA Guidelines (4 Jul 2022) — F. No. J-25/57/2022-CCPA" }
      }
    },
    {
      merchant: "Apollo Diagnostics Pune",
      meta: "RECEIPT X-RAY · DIAGNOSTICS BILL",
      text: "CBC Blood Panel — ₹450\\nLipid Profile — ₹800\\nDuplicate Sample Handling Fee — ₹450\\nExtra Convenience Fee — ₹200\\nTotal — ₹1,900",
      fallback: {
        lines: [
          { text: "CBC Blood Panel — ₹450", amount_inr: 450, severity: "ok", tag: "", law: "" },
          { text: "Lipid Profile — ₹800", amount_inr: 800, severity: "ok", tag: "", law: "" },
          { text: "Duplicate Sample Handling Fee — ₹450", amount_inr: 450, severity: "warn", tag: "Hidden / Duplicate Fee", law: "CCPA Dark Patterns Guidelines 2023 (Drip Pricing)" },
          { text: "Extra Convenience Fee — ₹200", amount_inr: 200, severity: "warn", tag: "Hidden / Duplicate Fee", law: "CCPA Dark Patterns Guidelines 2023 (Drip Pricing)" },
          { text: "Total — ₹1,900", amount_inr: 1900, severity: "ok", tag: "", law: "" }
        ],
        summary: { total_flagged_lines: 2, estimated_recoverable_inr: 650, primary_law: "CCPA Dark Patterns Guidelines 2023 (Drip Pricing)" }
      }
    },
    {
      merchant: "StreamMax OTT India",
      meta: "RECEIPT X-RAY · UPI AUTOPAY DEBIT",
      text: "Free Trial Ended — Auto-Renew Mandate\\nUPI Autopay Monthly Plan — ₹699\\nPlatform Convenience Fee — ₹49",
      fallback: {
        lines: [
          { text: "Free Trial Ended — Auto-Renew Mandate", amount_inr: 0, severity: "warn", tag: "UPI Autopay / OTT Trap", law: "RBI e-Mandate Framework (2021) & CCPA Dark Patterns Guidelines 2023" },
          { text: "UPI Autopay Monthly Plan — ₹699", amount_inr: 699, severity: "warn", tag: "UPI Autopay / OTT Trap", law: "RBI e-Mandate Framework (2021) & CCPA Dark Patterns Guidelines 2023" },
          { text: "Platform Convenience Fee — ₹49", amount_inr: 49, severity: "warn", tag: "Hidden / Duplicate Fee", law: "CCPA Dark Patterns Guidelines 2023 (Drip Pricing)" }
        ],
        summary: { total_flagged_lines: 3, estimated_recoverable_inr: 748, primary_law: "RBI e-Mandate Framework (2021) & CCPA Dark Patterns Guidelines 2023" }
      }
    }
  ];

  var receipt = $("receipt");
  var runId = 0;

  function splitLine(text) {
    var t = String(text || "");
    var m = t.match(/^(.*?)\s+[—-]\s+(₹?\s?[\d,]+(?:\.\d{1,2})?)$/);
    if (m) {
      var amt = m[2].replace(/\s/g, "");
      if (amt.charAt(0) !== "₹") amt = "₹" + amt;
      return { label: m[1], amt: amt };
    }
    return { label: t, amt: "" };
  }

  function normalize(data) {
    if (!data) return null;
    var p = data.lines;
    if (p && Array.isArray(p.lines)) return { lines: p.lines, summary: p.summary || {} };
    if (Array.isArray(p)) return { lines: p, summary: data.summary || {} };
    if (Array.isArray(data)) return { lines: data, summary: {} };
    return null;
  }

  function fetchAnnotation(preset) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 2500);
    return fetch("/api/annotate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ text: preset.text }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (resp) {
      if (!resp.ok) throw new Error("annotate " + resp.status);
      return resp.json();
    }).then(function (data) {
      clearTimeout(timer);
      var n = normalize(data);
      if (!n || !n.lines.length) throw new Error("empty");
      n.source = "live";
      return n;
    }).catch(function () {
      clearTimeout(timer);
      var f = preset.fallback;
      return { lines: f.lines, summary: f.summary, source: "local" };
    });
  }

  function countUp(el, target) {
    el.textContent = inr(target);
  }

  function renderReceipt(preset, result, id) {
    if (id !== runId) return;
    $("rMerchant").textContent = preset.merchant;
    $("rMeta").textContent = preset.meta;
    var ul = $("rLines");
    var html = "";
    var flagged = [];
    for (var i = 0; i < result.lines.length; i++) {
      var l = result.lines[i];
      var parts = splitLine(l.text);
      var isFlag = l.severity === "danger" || l.severity === "warn";
      var isTotal = /^total\\b/i.test(String(l.text || "").trim());
      if (isFlag) flagged.push(l);
      html += '<li class="r-line' + (isFlag ? " flag" : "") + (isTotal ? " total" : "") + '">'
        + '<span class="lbl">' + esc(parts.label) + '</span>'
        + '<span class="amt">' + esc(parts.amt) + '</span>'
        + (isFlag && l.tag ? '<span class="r-tag"><svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2.2L14.4 13.4H1.6L8 2.2z" stroke="#DC2626" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 6.4v3.2M8 11.4v.2" stroke="#DC2626" stroke-width="1.5" stroke-linecap="round"/></svg>' + esc(l.tag) + '</span>' : "")
        + '</li>';
    }
    ul.innerHTML = html;

    var law = (result.summary && result.summary.primary_law) || (flagged[0] && flagged[0].law) || "Consumer Protection Act, 2019";
    var count = (result.summary && result.summary.total_flagged_lines != null) ? result.summary.total_flagged_lines : flagged.length;
    $("rCite").innerHTML = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.8l5.2 2v3.9c0 3.1-2.1 5.5-5.2 6.6-3.1-1.1-5.2-3.5-5.2-6.6V3.8l5.2-2z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M5.8 8l1.6 1.6 2.9-3.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      + '<span><b>' + esc(law) + '</b> · ' + esc(count) + ' line' + (count === 1 ? "" : "s") + ' flagged</span>';

    var rec = result.summary && result.summary.estimated_recoverable_inr;
    if (rec == null) {
      rec = 0;
      for (var k = 0; k < flagged.length; k++) rec += Number(flagged[k].amount_inr || 0);
    }
    var badge = $("recoverBadge");
    badge.classList.remove("pop");
    void badge.offsetWidth;
    badge.classList.add("pop");
    countUp($("recoverVal"), rec);

    $("xraySrc").textContent = result.source === "live" ? "Live · /api/annotate" : "Receipt X-Ray · sample bill";

    var items = ul.querySelectorAll(".r-line");
    for (var j = 0; j < items.length; j++) {
      (function (el, idx) {
        setTimeout(function () { if (id === runId) el.classList.add("in"); }, reduceMotion ? 0 : 260 + idx * 90);
      })(items[j], j);
    }
  }

  function runPreset(idx) {
    var preset = PRESETS[idx];
    if (!preset) return;
    var id = ++runId;
    var tabs = document.querySelectorAll(".preset");
    for (var i = 0; i < tabs.length; i++) tabs[i].setAttribute("aria-selected", String(i === idx));

    receipt.classList.remove("scanning");
    void receipt.offsetWidth;
    receipt.style.setProperty("--scan-h", receipt.offsetHeight + "px");
    receipt.classList.add("scanning");

    var pending = document.querySelectorAll("#rLines .r-line");
    for (var p = 0; p < pending.length; p++) pending[p].style.opacity = "0.35";

    var started = Date.now();
    fetchAnnotation(preset).then(function (result) {
      var wait = reduceMotion ? 0 : Math.max(0, 650 - (Date.now() - started));
      setTimeout(function () { renderReceipt(preset, result, id); }, wait);
    });
  }

  var presetBtns = document.querySelectorAll(".preset");
  for (var pi = 0; pi < presetBtns.length; pi++) {
    (function (b) {
      b.addEventListener("click", function () { runPreset(Number(b.getAttribute("data-preset"))); });
    })(presetBtns[pi]);
  }
  receipt.addEventListener("animationend", function (e) {
    if (e.animationName === "scan") receipt.classList.remove("scanning");
  });
  setTimeout(function () { runPreset(0); }, 350);

  /* ---------- Modals ---------- */
  var authOverlay = $("authOverlay");
  var videoOverlay = $("videoOverlay");
  var video = $("demoVideo");
  var lastFocus = null;

  function openOverlay(ov) {
    lastFocus = document.activeElement;
    ov.classList.add("open");
    document.body.style.overflow = "hidden";
    var f = ov.querySelector("input:not([type=hidden]), button");
    if (ov === authOverlay) f = isSignupMode ? $("nameInput") : $("emailInput");
    setTimeout(function () { if (f) f.focus(); }, 60);
  }
  function closeOverlay(ov) {
    ov.classList.remove("open");
    if (ov === videoOverlay && video) { try { video.pause(); } catch (e) {} }
    if (!authOverlay.classList.contains("open") && !videoOverlay.classList.contains("open")) document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- Auth ---------- */
  var isSignupMode = false;
  function setAuthMode(signup) {
    isSignupMode = !!signup;
    $("tabLogin").setAttribute("aria-selected", String(!isSignupMode));
    $("tabSignup").setAttribute("aria-selected", String(isSignupMode));
    $("nameField").hidden = !isSignupMode;
    $("langField").hidden = !isSignupMode;
    $("authTitle").textContent = isSignupMode ? "Create your account" : "Welcome back";
    $("authSub").textContent = isSignupMode ? "Start auditing bills and recovering charges." : "Sign in to your Lekha workspace.";
    $("submitBtn").textContent = isSignupMode ? "Create account" : "Sign in";
    $("passInput").setAttribute("autocomplete", isSignupMode ? "new-password" : "current-password");
    showErr("");
  }
  function showErr(msg) {
    var e = $("errMsg");
    e.textContent = msg || "";
    e.hidden = !msg;
  }

  var authOpeners = document.querySelectorAll("[data-open-auth]");
  for (var ai = 0; ai < authOpeners.length; ai++) {
    (function (b) {
      b.addEventListener("click", function () {
        setAuthMode(b.getAttribute("data-open-auth") === "signup");
        openOverlay(authOverlay);
      });
    })(authOpeners[ai]);
  }
  $("tabLogin").addEventListener("click", function () { setAuthMode(false); $("emailInput").focus(); });
  $("tabSignup").addEventListener("click", function () { setAuthMode(true); $("nameInput").focus(); });

  $("authForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    showErr("");
    var btn = $("submitBtn");
    var email = $("emailInput").value.trim();
    var password = $("passInput").value;
    var payload = { email: email, password: password };
    if (isSignupMode) {
      payload.name = $("nameInput").value.trim();
      payload.preferred_lang = $("langInput").value;
      if (!payload.name || !email || password.length < 6) {
        showErr("Name, valid email, and password (6+ chars) are required.");
        return;
      }
    } else if (!email || !password) {
      showErr("Enter your email and password.");
      return;
    }
    var label = btn.textContent;
    btn.disabled = true;
    btn.innerHTML = '<span class="spin" aria-hidden="true"></span><span>' + (isSignupMode ? "Creating…" : "Signing in…") + '</span>';
    fetch(isSignupMode ? "/api/auth/signup" : "/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload)
    }).then(function (resp) {
      return resp.json().catch(function () { return {}; }).then(function (data) {
        if (!resp.ok) throw new Error(data.error || "Authentication failed");
        window.location.href = "/app";
      });
    }).catch(function (err) {
      showErr(err && err.message ? err.message : "Network error. Please try again.");
      btn.disabled = false;
      btn.textContent = label;
    });
  });

  /* ---------- Video ---------- */
  var vidOpeners = document.querySelectorAll("[data-open-video]");
  for (var vi = 0; vi < vidOpeners.length; vi++) {
    vidOpeners[vi].addEventListener("click", function () { openOverlay(videoOverlay); });
  }

  var closers = document.querySelectorAll("[data-close]");
  for (var ci = 0; ci < closers.length; ci++) {
    closers[ci].addEventListener("click", function (e) {
      closeOverlay(e.currentTarget.closest(".overlay"));
    });
  }
  [authOverlay, videoOverlay].forEach(function (ov) {
    ov.addEventListener("click", function (e) { if (e.target === ov) closeOverlay(ov); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (videoOverlay.classList.contains("open")) closeOverlay(videoOverlay);
    else if (authOverlay.classList.contains("open")) closeOverlay(authOverlay);
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Voice waveform bars ---------- */
  var wave = document.querySelector(".wave");
  if (wave) {
    var hs = [8, 14, 20, 11, 17, 22, 13, 9, 18, 21, 12, 16, 7, 15, 19, 10, 14, 8];
    var s = "";
    for (var w = 0; w < hs.length; w++) {
      s += '<i style="height:' + hs[w] + 'px;animation-delay:' + (w * 70) + 'ms"></i>';
    }
    wave.innerHTML = s;
  }
})();
<\/script>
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
