export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#FFFFFF" />
<meta name="description" content="Lekha spots hidden money leaks in your bank SMSes, negotiates bills by voice in Indian languages, and shields your parents from scams." />
<title>Lekha — Spot money leaks. Negotiate by voice. Shield your parents.</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg: #FFFFFF;
    --off: #F8FAFC;
    --pill: #F1F5F9;
    --ink: #0F172A;
    --ink-2: #475569;
    --muted: #64748B;
    --line: #E2E8F0;
    --em: #059669;
    --em-h: #047857;
    --mint: #ECFDF5;
    --mint-b: #A7F3D0;
    --cr: #E11D48;
    --rose: #FFF1F2;
    --rose-b: #FECDD3;
    --amber: #B45309;
    --amber-bg: #FFFBEB;
    --amber-b: #FDE68A;
    --amber-bar: #F59E0B;
    --sh-1: 0 1px 2px rgba(15, 23, 42, 0.04);
    --sh-2: 0 30px 60px -30px rgba(15, 23, 42, 0.18), 0 2px 6px rgba(15, 23, 42, 0.04);
    --sans: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
  }
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body { margin: 0; font-family: var(--sans); background: var(--bg); color: var(--ink); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; overflow-x: hidden; }
  ::selection { background: var(--mint); color: var(--em-h); }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; cursor: pointer; }
  svg, video { display: block; max-width: 100%; }
  h1, h2, h3 { margin: 0; letter-spacing: -0.035em; }
  .mono, .num { font-family: var(--mono); font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1; }
  :focus-visible { outline: 2px solid var(--em); outline-offset: 3px; border-radius: 8px; }
  .wrap { width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 20px; }
  [hidden] { display: none !important; }

  /* Nav */
  .nav { position: sticky; top: 0; z-index: 40; background: rgba(255,255,255,0.86); -webkit-backdrop-filter: saturate(180%) blur(16px); backdrop-filter: saturate(180%) blur(16px); border-bottom: 1px solid var(--line); }
  .nav-in { height: 62px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .brand { display: inline-flex; align-items: center; gap: 10px; }
  .brand-mark { width: 30px; height: 30px; flex: none; }
  .brand-name { font-weight: 800; font-size: 19px; letter-spacing: -0.04em; }
  .nav-links { display: none; gap: 30px; font-size: 14px; font-weight: 500; color: var(--ink-2); }
  .nav-links a { transition: color 160ms ease; }
  .nav-links a:hover { color: var(--ink); }
  .nav-actions { display: flex; align-items: center; gap: 4px; flex: none; }
  .nav-signin { background: none; border: 0; font-size: 14px; font-weight: 600; color: var(--ink-2); padding: 10px 12px; border-radius: 999px; white-space: nowrap; transition: color 160ms ease, background 160ms ease; }
  .nav-signin:hover { color: var(--ink); background: var(--off); }

  /* Buttons */
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 50px; padding: 0 22px; border-radius: 999px; font-weight: 600; font-size: 15px; line-height: 1; border: 1px solid transparent; white-space: nowrap; transition: background 180ms ease, border-color 180ms ease, box-shadow 220ms var(--ease), transform 220ms var(--ease), color 180ms ease; }
  .btn:hover { transform: translateY(-1px); }
  .btn:active { transform: translateY(0) scale(0.985); }
  .btn[disabled] { opacity: 0.75; cursor: progress; transform: none; }
  .btn-primary { background: var(--em); color: #FFFFFF; box-shadow: 0 1px 2px rgba(5,150,105,0.2), 0 10px 24px -12px rgba(5,150,105,0.6); }
  .btn-primary:hover { background: var(--em-h); }
  .btn-secondary { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: var(--sh-1); }
  .btn-secondary:hover { border-color: #CBD5E1; background: var(--off); }
  .btn-sm { height: 40px; padding: 0 16px; font-size: 14px; }
  .btn-md { height: 44px; padding: 0 18px; font-size: 14px; }
  .btn-block { width: 100%; }
  .text-link { display: inline-flex; align-items: center; gap: 8px; background: none; border: 0; padding: 4px 0; color: var(--ink-2); font-size: 14px; font-weight: 500; transition: color 160ms ease; }
  .text-link:hover { color: var(--em-h); }
  .play-dot { width: 24px; height: 24px; border-radius: 50%; background: var(--mint); border: 1px solid var(--mint-b); display: grid; place-items: center; }
  .spin { width: 16px; height: 16px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.45); border-top-color: #FFFFFF; animation: spin 0.7s linear infinite; }
  .spin.dark { border-color: #CBD5E1; border-top-color: var(--em); }
  @keyframes spin { to { transform: rotate(360deg); } }
  .inline-err { margin: 10px 0 0; font-size: 13.5px; color: var(--cr); }
  .inline-err:empty { display: none; }

  /* Hero */
  .hero { position: relative; padding: 32px 0 56px; background: linear-gradient(180deg, #FFFFFF 0%, var(--off) 100%); overflow: hidden; }
  .hero::before { content: ""; position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px); background-size: 48px 48px; -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #FFFFFF, transparent 75%); mask-image: radial-gradient(ellipse 70% 60% at 50% 0%, #FFFFFF, transparent 75%); }
  .hero-grid { position: relative; display: grid; gap: 32px; align-items: center; }
  .hero-grid > * { min-width: 0; max-width: 100%; }
  .sim { min-width: 0; }
  .eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--em-h); background: var(--mint); border: 1px solid var(--mint-b); border-radius: 999px; padding: 6px 12px; }
  .eyebrow i { width: 6px; height: 6px; border-radius: 50%; background: var(--em); }
  h1 { margin: 16px 0 14px; font-size: clamp(32px, 8.6vw, 40px); line-height: 1.06; font-weight: 800; letter-spacing: -0.04em; text-wrap: balance; }
  h1 .accent { color: var(--em); }
  .sub { margin: 0; font-size: 16px; line-height: 1.6; color: var(--ink-2); max-width: 34em; }
  .hero-cta { display: grid; gap: 10px; margin-top: 24px; }
  .hero-walk { margin-top: 14px; }

  /* Simulator */
  .sim { position: relative; background: #FFFFFF; border: 1px solid var(--line); border-radius: 26px; box-shadow: var(--sh-2); padding: 12px; }
  .sim-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; background: var(--pill); border: 1px solid var(--line); border-radius: 16px; }
  .sim-tab { border: 1px solid transparent; background: transparent; border-radius: 12px; min-height: 42px; padding: 6px 4px; font-size: 12.5px; font-weight: 600; color: var(--ink-2); line-height: 1.2; transition: background 220ms ease, color 220ms ease, box-shadow 220ms ease, border-color 220ms ease; }
  .sim-tab:hover { color: var(--ink); }
  .sim-tab[aria-selected="true"] { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: 0 1px 2px rgba(15,23,42,0.06), 0 4px 10px -6px rgba(15,23,42,0.12); }
  .sim-tab .n { font-family: var(--mono); font-size: 11px; color: var(--em); margin-right: 3px; }
  .panel { position: relative; margin-top: 12px; animation: panelIn 420ms var(--ease); }
  @keyframes panelIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  .panel-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 4px 4px 10px; }
  .panel-title { font-size: 13.5px; font-weight: 700; letter-spacing: -0.01em; }
  .panel-title small { display: block; font-weight: 500; font-size: 12px; color: var(--muted); margin-top: 1px; }
  .status { display: inline-flex; align-items: center; gap: 6px; font-family: var(--mono); font-size: 11px; color: var(--muted); white-space: nowrap; }
  .status i { width: 6px; height: 6px; border-radius: 50%; background: #CBD5E1; }
  .status.live i { background: var(--em); box-shadow: 0 0 0 3px var(--mint); }

  /* SMS feed */
  .feed { position: relative; overflow: hidden; background: var(--off); border: 1px solid var(--line); border-radius: 18px; padding: 10px; display: grid; gap: 7px; }
  .sweep { position: absolute; left: 0; right: 0; top: 0; height: 56px; pointer-events: none; z-index: 3; opacity: 0; transform: translateY(-56px); background: linear-gradient(to bottom, rgba(5,150,105,0) 0%, rgba(5,150,105,0.10) 78%, rgba(5,150,105,0.75) 100%); }
  .feed.scanning .sweep { animation: scan 1.25s var(--ease) forwards; }
  @keyframes scan { 0% { opacity: 0; transform: translateY(-56px); } 12% { opacity: 1; } 88% { opacity: 1; } 100% { opacity: 0; transform: translateY(var(--scan-h, 420px)); } }
  .sms { background: #FFFFFF; border: 1px solid var(--line); border-radius: 13px; padding: 9px 11px; transition: background 300ms ease, border-color 300ms ease, box-shadow 300ms ease; }
  .sms-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 3px; }
  .sms-from { font-family: var(--mono); font-size: 10.5px; font-weight: 600; color: var(--ink-2); letter-spacing: 0.03em; }
  .sms-time { font-family: var(--mono); font-size: 10.5px; color: #94A3B8; }
  .sms-text { margin: 0; font-size: 12.5px; line-height: 1.45; color: var(--ink-2); }
  .sms-text b { font-family: var(--mono); font-weight: 600; color: var(--ink); }
  .sms-tag { display: none; margin-top: 6px; font-size: 11px; font-weight: 600; border-radius: 999px; padding: 2px 8px; }
  .feed.done .sms.leak-rose { background: var(--rose); border-color: var(--rose-b); }
  .feed.done .sms.leak-amber { background: var(--amber-bg); border-color: var(--amber-b); }
  .feed.done .sms.leak-em { background: var(--mint); border-color: var(--mint-b); }
  .feed.done .sms-tag { display: inline-flex; animation: panelIn 400ms var(--ease); }
  .sms-tag.rose { color: var(--cr); background: #FFFFFF; border: 1px solid var(--rose-b); }
  .sms-tag.amber { color: var(--amber); background: #FFFFFF; border: 1px solid var(--amber-b); }
  .sms-tag.em { color: var(--em-h); background: #FFFFFF; border: 1px solid var(--mint-b); }
  .run-row { display: flex; align-items: center; gap: 10px; margin-top: 10px; }
  .run-row .btn { flex: 1; }

  /* Waterfall */
  .waterfall { margin-top: 12px; border: 1px solid var(--line); border-radius: 18px; padding: 12px; background: #FFFFFF; }
  .wf-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
  .wf-head b { font-size: 13px; font-weight: 700; }
  .wf-head span { font-family: var(--mono); font-size: 11px; color: var(--muted); }
  .wf { display: grid; gap: 10px; }
  .wf-row { display: grid; gap: 5px; }
  .wf-label { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 12.5px; font-weight: 600; }
  .wf-label .v { font-family: var(--mono); font-weight: 600; font-size: 13px; }
  .wf-track { height: 8px; border-radius: 8px; background: var(--pill); overflow: hidden; }
  .wf-track i { display: block; height: 100%; width: 0; border-radius: 8px; transition: width 1100ms var(--ease); }
  .wf-row.rose .v { color: var(--cr); } .wf-row.rose .wf-track i { background: var(--cr); }
  .wf-row.em .v { color: var(--em-h); } .wf-row.em .wf-track i { background: var(--em); }
  .wf-row.amber .v { color: var(--amber); } .wf-row.amber .wf-track i { background: var(--amber-bar); }
  .wf-row.idle .wf-label { color: #94A3B8; }
  .wf-row.idle .v { color: #94A3B8; }

  /* Voice panels */
  .action-card { background: var(--off); border: 1px solid var(--line); border-radius: 18px; padding: 14px; }
  .call { display: grid; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; }
  .speaker { background: #FFFFFF; border: 1px solid var(--line); border-radius: 14px; padding: 10px; text-align: center; transition: border-color 250ms ease, box-shadow 250ms ease; }
  .speaker.on { border-color: var(--mint-b); box-shadow: 0 0 0 3px var(--mint); }
  .speaker.bank.on { border-color: #CBD5E1; box-shadow: 0 0 0 3px var(--pill); }
  .speaker .who { font-size: 12px; font-weight: 700; }
  .speaker .role { font-size: 11px; color: var(--muted); }
  .eq { display: flex; align-items: center; justify-content: center; gap: 3px; height: 34px; margin-top: 6px; }
  .eq i { display: block; width: 3px; height: 26px; border-radius: 3px; background: #CBD5E1; transform: scaleY(0.18); transform-origin: center; transition: background 200ms ease; }
  .speaker.lekha .eq i { background: var(--mint-b); }
  .speaker.on .eq i { animation: eq 0.9s ease-in-out infinite; }
  .speaker.lekha.on .eq i { background: var(--em); }
  .speaker.bank.on .eq i { background: var(--ink-2); }
  @keyframes eq { 0%, 100% { transform: scaleY(0.2); } 50% { transform: scaleY(1); } }
  .vs { font-family: var(--mono); font-size: 10.5px; color: var(--muted); }
  .progress { height: 4px; border-radius: 4px; background: var(--pill); overflow: hidden; margin-top: 12px; }
  .progress i { display: block; height: 100%; width: 0%; background: var(--em); border-radius: 4px; }
  .transcript { margin-top: 12px; display: grid; gap: 8px; }
  .bubble { background: #FFFFFF; border: 1px solid var(--line); border-radius: 14px; padding: 11px 12px; opacity: 0; transform: translateY(6px); transition: opacity 420ms var(--ease), transform 420ms var(--ease); }
  .bubble.in { opacity: 1; transform: none; }
  .bubble .lang { font-family: var(--mono); font-size: 10.5px; color: var(--muted); letter-spacing: 0.04em; text-transform: uppercase; }
  .bubble p { margin: 5px 0 0; font-size: 13.5px; line-height: 1.55; color: var(--ink); }
  .bubble.en p { color: var(--ink-2); }
  .voice-actions { display: flex; gap: 8px; margin-top: 12px; }
  .voice-actions .btn { flex: 1; }
  .replay { flex: none !important; width: 44px; padding: 0 !important; }

  /* Gauge */
  .shield-grid { display: grid; gap: 12px; }
  .gauge-card { background: var(--off); border: 1px solid var(--line); border-radius: 18px; padding: 14px; display: grid; grid-template-columns: 132px 1fr; gap: 12px; align-items: center; }
  .gauge { position: relative; width: 132px; height: 132px; }
  .gauge svg { width: 100%; height: 100%; transform: rotate(135deg); }
  .gauge .track { fill: none; stroke: var(--pill); stroke-width: 10; stroke-linecap: round; }
  .gauge .arc { fill: none; stroke: var(--cr); stroke-width: 10; stroke-linecap: round; transition: stroke-dashoffset 1400ms var(--ease); }
  .gauge-center { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
  .gauge-center b { font-family: var(--mono); font-size: 26px; font-weight: 600; letter-spacing: -0.03em; color: var(--ink); }
  .gauge-center b small { font-size: 12px; color: var(--muted); font-weight: 500; }
  .gauge-center span { font-family: var(--mono); font-size: 10px; font-weight: 600; letter-spacing: 0.06em; color: var(--cr); margin-top: 2px; }
  .threat b { display: block; font-size: 14px; font-weight: 700; }
  .threat p { margin: 4px 0 0; font-size: 12.5px; line-height: 1.5; color: var(--ink-2); }
  .threat .chip { display: inline-flex; margin-top: 8px; font-size: 11.5px; font-weight: 600; color: var(--cr); background: var(--rose); border: 1px solid var(--rose-b); border-radius: 999px; padding: 3px 9px; }

  /* Sections */
  .sec { padding: 72px 0; }
  .band { background: var(--off); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
  .sec-head { max-width: 680px; margin-bottom: 32px; }
  .kicker { font-family: var(--mono); font-size: 11.5px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--em-h); }
  .kicker.rose { color: var(--cr); }
  h2 { margin-top: 10px; font-size: clamp(27px, 6.4vw, 40px); line-height: 1.1; font-weight: 800; letter-spacing: -0.04em; text-wrap: balance; }
  .sec-head p { margin: 12px 0 0; font-size: 16px; line-height: 1.6; color: var(--ink-2); }
  .grid3 { display: grid; gap: 16px; }
  .card { background: #FFFFFF; border: 1px solid var(--line); border-radius: 24px; padding: 14px 14px 24px; box-shadow: var(--sh-1); display: flex; flex-direction: column; transition: transform 400ms var(--ease), box-shadow 400ms var(--ease); }
  .card:hover { transform: translateY(-4px); box-shadow: var(--sh-2); }
  .micro { position: relative; background: var(--off); border: 1px solid var(--line); border-radius: 16px; padding: 14px; min-height: 210px; display: flex; flex-direction: column; justify-content: center; gap: 8px; overflow: hidden; }
  .card-body { padding: 20px 8px 0; }
  .card-body h3 { font-size: 20px; font-weight: 700; line-height: 1.25; }
  .card-body p { margin: 8px 0 0; font-size: 14.5px; line-height: 1.6; color: var(--ink-2); }
  .m-sms { align-self: flex-start; max-width: 92%; background: #FFFFFF; border: 1px solid var(--line); border-radius: 12px 12px 12px 4px; padding: 8px 10px; font-size: 12px; line-height: 1.45; color: var(--ink-2); }
  .m-sms.right { align-self: flex-end; border-radius: 12px 12px 4px 12px; }
  .m-sms b { font-family: var(--mono); font-weight: 600; color: var(--ink); }
  .m-sms mark { background: var(--rose); color: var(--cr); border-radius: 5px; padding: 0 4px; font-family: var(--mono); font-weight: 600; }
  .m-sms .from { display: block; font-family: var(--mono); font-size: 10px; color: #94A3B8; margin-bottom: 2px; }
  .hold { display: flex; align-items: center; justify-content: space-between; gap: 8px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 12px; padding: 9px 11px; }
  .hold .t { font-family: var(--mono); font-weight: 600; font-size: 15px; }
  .hold .l { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--ink-2); font-weight: 600; }
  .hold .l i { width: 7px; height: 7px; border-radius: 50%; background: var(--amber-bar); animation: blink 1.4s ease-in-out infinite; }
  @keyframes blink { 50% { opacity: 0.3; } }
  .script { background: #FFFFFF; border: 1px solid var(--line); border-radius: 12px; padding: 9px 11px; font-size: 12px; line-height: 1.5; color: var(--ink-2); }
  .script b { color: var(--ink); }
  .upi { background: #FFFFFF; border: 1px solid var(--rose-b); border-radius: 14px; padding: 11px 12px; }
  .upi-top { display: flex; justify-content: space-between; font-family: var(--mono); font-size: 10.5px; color: var(--muted); }
  .upi b.amt { display: block; font-family: var(--mono); font-size: 22px; font-weight: 600; color: var(--cr); margin: 4px 0; }
  .upi p { margin: 0; font-size: 12px; color: var(--ink-2); line-height: 1.45; }
  .upi-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 9px; }
  .upi-btns span { text-align: center; font-size: 11.5px; font-weight: 600; border-radius: 8px; padding: 6px; border: 1px solid var(--line); color: var(--ink-2); }
  .upi-btns span.pay { background: var(--rose); border-color: var(--rose-b); color: var(--cr); }
  .confused { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--ink-2); }
  .confused .av { width: 26px; height: 26px; border-radius: 50%; background: var(--pill); border: 1px solid var(--line); display: grid; place-items: center; font-size: 12px; font-weight: 700; color: var(--ink-2); }

  /* Steps */
  .steps { display: grid; gap: 0; }
  .stp { position: relative; background: #FFFFFF; border: 1px solid var(--line); border-radius: 22px; padding: 22px 20px; box-shadow: var(--sh-1); transition: transform 400ms var(--ease), box-shadow 400ms var(--ease); }
  .stp:hover { transform: translateY(-4px); box-shadow: var(--sh-2); }
  .stp-n { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 50%; background: var(--mint); border: 1px solid var(--mint-b); color: var(--em-h); font-family: var(--mono); font-size: 12px; font-weight: 600; }
  .stp h3 { margin-top: 14px; font-size: 19px; font-weight: 700; }
  .stp p { margin: 8px 0 14px; font-size: 14.5px; line-height: 1.6; color: var(--ink-2); }
  .badge-ui { display: flex; flex-wrap: wrap; gap: 6px; }
  .b-ui { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; border-radius: 999px; padding: 5px 10px; background: var(--off); border: 1px solid var(--line); color: var(--ink-2); }
  .b-ui.em { background: var(--mint); border-color: var(--mint-b); color: var(--em-h); }
  .b-ui.rose { background: var(--rose); border-color: var(--rose-b); color: var(--cr); }
  .b-ui.amber { background: var(--amber-bg); border-color: var(--amber-b); color: var(--amber); }
  .conn { display: flex; justify-content: center; align-items: center; height: 34px; color: #94A3B8; }
  .conn svg { width: 18px; height: 18px; transform: rotate(90deg); }

  /* Outcomes */
  .outcome { background: #FFFFFF; border: 1px solid var(--line); border-radius: 22px; padding: 22px; box-shadow: var(--sh-1); transition: transform 400ms var(--ease), box-shadow 400ms var(--ease), border-color 300ms ease; }
  .outcome:hover { transform: translateY(-5px); box-shadow: var(--sh-2); border-color: #D6DEE8; }
  .outcome .amt { font-family: var(--mono); font-weight: 600; font-size: 34px; letter-spacing: -0.04em; line-height: 1; }
  .outcome .amt small { font-size: 15px; color: var(--muted); }
  .outcome h3 { margin-top: 14px; font-size: 16.5px; font-weight: 700; line-height: 1.35; letter-spacing: -0.02em; }
  .outcome p { margin: 8px 0 0; font-size: 14px; line-height: 1.6; color: var(--ink-2); }
  .o-badge { display: inline-flex; margin-top: 14px; font-size: 12px; font-weight: 600; color: var(--em-h); background: var(--mint); border: 1px solid var(--mint-b); border-radius: 999px; padding: 4px 10px; }

  /* CTA + footer */
  .cta-band { background: var(--off); border-top: 1px solid var(--line); padding: 72px 0; text-align: center; }
  .cta-band h2 { margin-top: 0; }
  .cta-band p { margin: 12px auto 0; max-width: 32em; color: var(--ink-2); font-size: 16px; line-height: 1.6; }
  .cta-actions { display: grid; gap: 10px; max-width: 420px; margin: 26px auto 0; }
  footer { background: #FFFFFF; border-top: 1px solid var(--line); padding: 32px 0 36px; }
  .foot { display: flex; flex-direction: column; gap: 18px; }
  .foot-brand p { margin: 8px 0 0; font-size: 13.5px; color: var(--ink-2); }
  .foot-quiet { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; font-size: 12.5px; color: var(--muted); }
  .foot-quiet a { color: var(--muted); text-decoration: underline; text-decoration-color: #CBD5E1; text-underline-offset: 3px; }
  .foot-quiet a:hover { color: var(--ink-2); }

  /* Modals */
  .overlay { position: fixed; inset: 0; z-index: 60; display: flex; align-items: flex-end; justify-content: center; padding: 0; background: rgba(15, 23, 42, 0.28); opacity: 0; visibility: hidden; transition: opacity 260ms ease, visibility 0s linear 320ms; }
  .overlay.open { opacity: 1; visibility: visible; transition: opacity 260ms ease, visibility 0s; }
  .modal { width: 100%; max-width: 440px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 26px 26px 0 0; box-shadow: 0 30px 70px -24px rgba(15,23,42,0.3); padding: 22px 20px calc(22px + env(safe-area-inset-bottom)); position: relative; max-height: 92vh; overflow: auto; transform: translateY(16px) scale(0.96); opacity: 0; transition: transform 380ms var(--ease), opacity 260ms ease; }
  .overlay.open .modal { transform: none; opacity: 1; }
  .modal-x { position: absolute; top: 14px; right: 14px; width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--line); background: #FFFFFF; color: var(--ink-2); display: grid; place-items: center; }
  .modal-x:hover { background: var(--off); color: var(--ink); }
  .modal h2 { font-size: 22px; margin: 14px 0 4px; font-weight: 700; }
  .modal .m-sub { margin: 0 0 18px; font-size: 14px; color: var(--ink-2); }
  .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; margin-top: 30px; background: var(--pill); border: 1px solid var(--line); border-radius: 999px; }
  .tab { border: 1px solid transparent; background: transparent; border-radius: 999px; height: 38px; font-size: 14px; font-weight: 600; color: var(--ink-2); }
  .tab[aria-selected="true"] { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: var(--sh-1); }
  .field { display: grid; gap: 6px; margin-bottom: 13px; }
  .field label { font-size: 13px; font-weight: 600; color: var(--ink); }
  .field input, .field select { height: 48px; width: 100%; border-radius: 12px; border: 1px solid var(--line); background: #FFFFFF; padding: 0 14px; font: inherit; font-size: 15px; color: var(--ink); transition: border-color 150ms ease, box-shadow 150ms ease; }
  .field input:focus, .field select:focus { outline: none; border-color: var(--em); box-shadow: 0 0 0 4px var(--mint); }
  .form-err { margin: 0 0 12px; font-size: 13.5px; color: var(--cr); background: var(--rose); border: 1px solid var(--rose-b); border-radius: 12px; padding: 10px 12px; }
  .divider { display: flex; align-items: center; gap: 12px; margin: 18px 0 14px; color: var(--muted); font-size: 12.5px; }
  .divider::before, .divider::after { content: ""; flex: 1; height: 1px; background: var(--line); }
  .video-modal { max-width: 880px; }
  .video-frame { margin-top: 16px; background: var(--off); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
  .video-frame video { width: 100%; height: auto; max-height: 72vh; background: var(--off); }

  /* Motion */
  .enter { opacity: 0; transform: translateY(14px); animation: enter 800ms var(--ease) forwards; }
  .d1 { animation-delay: 80ms; } .d2 { animation-delay: 160ms; } .d3 { animation-delay: 240ms; } .d4 { animation-delay: 320ms; }
  @keyframes enter { to { opacity: 1; transform: none; } }
  .reveal { opacity: 0; transform: translateY(14px); transition: opacity 760ms var(--ease), transform 760ms var(--ease); transition-delay: var(--rd, 0ms); }
  .reveal.in { opacity: 1; transform: none; }

  @media (min-width: 640px) {
    .wrap { padding: 0 28px; }
    .hero { padding: 56px 0 80px; }
    .hero-cta { display: flex; flex-wrap: wrap; }
    .hero-cta .btn-block { width: auto; }
    .sim-tab { font-size: 13.5px; }
    .overlay { align-items: center; padding: 24px; }
    .modal { border-radius: 26px; padding: 26px 28px 26px; transform: scale(0.96); }
    .overlay.open .modal { transform: scale(1); }
    .cta-actions { grid-template-columns: auto auto; justify-content: center; max-width: none; }
    .foot { flex-direction: row; justify-content: space-between; align-items: flex-end; }
    .foot-quiet { justify-content: flex-end; }
  }
  @media (min-width: 960px) {
    .nav-links { display: flex; }
    .hero-grid { grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr); gap: 52px; }
    h1 { font-size: 52px; }
    .sub { font-size: 17.5px; }
    .grid3 { grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .steps { grid-template-columns: 1fr 44px 1fr 44px 1fr; align-items: stretch; }
    .conn { height: auto; }
    .conn svg { transform: none; width: 22px; height: 22px; }
    .sec { padding: 104px 0; }
    .cta-band { padding: 96px 0; }
  }
  @media (max-width: 380px) {
    .sim-tab { font-size: 11.5px; }
    .sim-tab .n { display: none; }
    .gauge-card { grid-template-columns: 112px 1fr; }
    .gauge { width: 112px; height: 112px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.001ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; transition-delay: 0ms !important; }
    html { scroll-behavior: auto; }
  }

  /* ===== Gamification & kinetic layer ===== */
  .btn-primary { position: relative; overflow: hidden; box-shadow: 0 4px 0 #047857, 0 10px 22px -12px rgba(5,150,105,0.55); }
  .btn-primary:hover { box-shadow: 0 4px 0 #065F46, 0 14px 26px -12px rgba(5,150,105,0.6); }
  .btn-primary:active { transform: translateY(3px); box-shadow: 0 1px 0 #047857; }
  .btn-secondary { box-shadow: 0 3px 0 #E2E8F0; }
  .btn-secondary:active { transform: translateY(2px); box-shadow: 0 1px 0 #E2E8F0; }
  .btn-primary::after { content: ""; position: absolute; top: 0; bottom: 0; left: -60%; width: 40%; pointer-events: none; background: linear-gradient(105deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0) 100%); transform: skewX(-18deg); animation: shimmer 4.2s var(--ease) infinite; }
  @keyframes shimmer { 0% { left: -60%; } 28% { left: 130%; } 100% { left: 130%; } }

  /* Floating chips */
  .float-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
  .fchip { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 600; padding: 6px 11px; border-radius: 999px; background: #FFFFFF; border: 1px solid var(--line); box-shadow: 0 6px 16px -10px rgba(15,23,42,0.25); white-space: nowrap; animation: bob 5.2s ease-in-out infinite; }
  .fchip.em { color: var(--em-h); border-color: var(--mint-b); background: var(--mint); }
  .fchip.rose { color: var(--cr); border-color: var(--rose-b); background: var(--rose); }
  .fchip.amber { color: #B45309; border-color: #FDE68A; background: #FFFBEB; }
  .fchip:nth-child(2) { animation-delay: -1.7s; animation-duration: 6s; }
  .fchip:nth-child(3) { animation-delay: -3.1s; animation-duration: 5.6s; }
  @keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }

  /* Sliding tab pill */
  .sim-tabs { position: relative; }
  .tab-pill { position: absolute; top: 4px; bottom: 4px; left: 0; width: 0; border-radius: 12px; background: #FFFFFF; border: 1px solid var(--line); box-shadow: 0 1px 2px rgba(15,23,42,0.06), 0 4px 10px -6px rgba(15,23,42,0.12); transition: transform 520ms cubic-bezier(0.34, 1.56, 0.64, 1), width 520ms cubic-bezier(0.34, 1.56, 0.64, 1); z-index: 0; }
  .sim-tab { position: relative; z-index: 1; transition: color 220ms ease, transform 220ms var(--ease); }
  .sim-tab:active { transform: scale(0.96); }
  .sim-tab[aria-selected="true"] { background: transparent; border-color: transparent; box-shadow: none; }

  /* Mission HUD */
  .hud { margin: 0 0 10px; padding: 12px 12px 10px; border: 1px solid var(--mint-b); border-radius: 18px; background: linear-gradient(180deg, #FFFFFF, var(--mint)); }
  .hud-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .hud-title { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 700; letter-spacing: -0.01em; }
  .hud-xp { font-family: var(--mono); font-variant-numeric: tabular-nums; font-size: 12.5px; font-weight: 600; color: var(--em-h); background: #FFFFFF; border: 1px solid var(--mint-b); border-radius: 999px; padding: 3px 9px; white-space: nowrap; }
  .hud-xp.bump { animation: bump 520ms cubic-bezier(0.34, 1.56, 0.64, 1); }
  @keyframes bump { 0% { transform: scale(1); } 40% { transform: scale(1.16); } 100% { transform: scale(1); } }
  .hud-track { position: relative; height: 10px; margin-top: 10px; border-radius: 10px; background: #FFFFFF; border: 1px solid var(--mint-b); overflow: hidden; }
  .hud-track i { display: block; height: 100%; width: 0%; border-radius: 10px; background: linear-gradient(90deg, #34D399, #059669); transition: width 800ms cubic-bezier(0.34, 1.56, 0.64, 1); }
  .hud-missions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 10px; }
  .mission { display: flex; align-items: center; justify-content: center; gap: 5px; min-height: 32px; padding: 4px 6px; border-radius: 999px; background: #FFFFFF; border: 1px solid var(--line); font-size: 11.5px; font-weight: 600; color: var(--muted); transition: background 250ms ease, border-color 250ms ease, color 250ms ease; }
  .mission .mk { width: 16px; height: 16px; border-radius: 50%; border: 1.5px solid #CBD5E1; display: grid; place-items: center; flex: none; font-family: var(--mono); font-size: 9.5px; }
  .mission .mk svg { display: none; }
  .mission.done { background: var(--em); border-color: var(--em); color: #FFFFFF; box-shadow: 0 3px 0 #047857; }
  .mission.done .mk { border-color: rgba(255,255,255,0.8); background: rgba(255,255,255,0.18); }
  .mission.done .mk span { display: none; }
  .mission.done .mk svg { display: block; }
  .mission.pop { animation: pop 620ms cubic-bezier(0.34, 1.56, 0.64, 1); }
  @keyframes pop { 0% { transform: scale(1); } 35% { transform: scale(1.18); } 100% { transform: scale(1); } }
  .mission .ml { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  /* Unlock banner */
  .unlock { display: grid; grid-template-columns: auto 1fr; gap: 12px; align-items: center; margin-top: 12px; padding: 12px; border-radius: 18px; background: var(--mint); border: 1px solid var(--mint-b); transform-origin: center; animation: unlockIn 700ms cubic-bezier(0.34, 1.56, 0.64, 1); }
  @keyframes unlockIn { 0% { opacity: 0; transform: scale(0.86) translateY(10px); } 100% { opacity: 1; transform: none; } }
  .unlock-ico { width: 42px; height: 42px; border-radius: 50%; background: var(--em); display: grid; place-items: center; box-shadow: 0 3px 0 #047857; }
  .unlock b { display: block; font-size: 14.5px; font-weight: 800; letter-spacing: -0.02em; color: var(--em-h); }
  .unlock span { display: block; font-size: 12px; color: var(--ink-2); margin-top: 1px; }
  .unlock .btn { grid-column: 1 / -1; }

  /* Toast */
  .toast { position: fixed; left: 50%; bottom: calc(18px + env(safe-area-inset-bottom)); z-index: 80; transform: translate(-50%, 24px) scale(0.92); opacity: 0; pointer-events: none; display: inline-flex; align-items: center; gap: 10px; padding: 10px 16px 10px 12px; border-radius: 999px; background: #FFFFFF; border: 1px solid var(--mint-b); box-shadow: 0 18px 40px -18px rgba(15,23,42,0.28), 0 3px 0 #A7F3D0; font-size: 14px; font-weight: 700; color: var(--ink); white-space: nowrap; transition: transform 480ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 240ms ease; }
  .toast.show { transform: translate(-50%, 0) scale(1); opacity: 1; }
  .toast .tx { font-family: var(--mono); color: var(--em-h); }
  .toast .tp { font-family: var(--mono); font-size: 12.5px; color: #FFFFFF; background: var(--em); border-radius: 999px; padding: 3px 8px; }
  #confetti { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 79; }

  /* Resistance meter */
  .resist { margin-top: 12px; padding: 11px 12px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 14px; }
  .resist-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 12.5px; font-weight: 700; }
  .resist-top .lbl { font-family: var(--mono); font-size: 12px; font-weight: 600; color: var(--cr); transition: color 300ms ease; }
  .resist.mid .resist-top .lbl { color: #B45309; }
  .resist.done .resist-top .lbl { color: var(--em-h); }
  .resist-track { height: 10px; margin-top: 8px; border-radius: 10px; background: var(--pill); overflow: hidden; }
  .resist-track i { display: block; height: 100%; width: 100%; border-radius: 10px; background: var(--cr); transition: width 700ms var(--ease), background 500ms ease; }
  .resist.mid .resist-track i { background: #F59E0B; }
  .resist.done .resist-track i { background: var(--em); }
  .resist.done { animation: pop 620ms cubic-bezier(0.34, 1.56, 0.64, 1); border-color: var(--mint-b); }

  /* Radar */
  .gauge-wrap { position: relative; width: 132px; height: 132px; display: grid; place-items: center; }
  .radar { position: absolute; inset: 0; pointer-events: none; }
  .radar i { position: absolute; inset: 6px; border-radius: 50%; border: 2px solid var(--cr); opacity: 0; }
  .gauge-wrap.alert .radar i { animation: radar 2.2s ease-out infinite; }
  .gauge-wrap.alert .radar i:nth-child(2) { animation-delay: 0.73s; }
  .gauge-wrap.alert .radar i:nth-child(3) { animation-delay: 1.46s; }
  @keyframes radar { 0% { transform: scale(0.72); opacity: 0.55; } 100% { transform: scale(1.28); opacity: 0; } }
  .gauge-wrap .gauge { position: relative; z-index: 1; }
  .gauge-card { overflow: visible; }
  #scamMr.spring { animation: springPop 680ms cubic-bezier(0.34, 1.56, 0.64, 1); }
  @keyframes springPop { 0% { transform: scale(0.9); } 60% { transform: scale(1.04); } 100% { transform: scale(1); } }

  /* Protection rings */
  .rings-card { display: grid; grid-template-columns: 150px 1fr; gap: 18px; align-items: center; margin: 0 0 22px; padding: 18px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 24px; box-shadow: var(--sh-1); }
  .rings { position: relative; width: 150px; height: 150px; }
  .rings svg { width: 100%; height: 100%; transform: rotate(-90deg); }
  .rings circle { fill: none; stroke-width: 11; stroke-linecap: round; }
  .rings .rt { stroke: var(--pill); }
  .rings .rp { transition: stroke-dashoffset 1600ms var(--ease); }
  .rings-center { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
  .rings-center b { font-family: var(--mono); font-size: 22px; font-weight: 600; }
  .rings-center span { font-size: 11px; color: var(--muted); }
  .ring-legend { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; max-width: 320px; }
  .ring-legend li { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 600; }
  .ring-legend i { width: 12px; height: 12px; border-radius: 50%; flex: none; }
  .ring-legend .pct { margin-left: auto; font-family: var(--mono); font-size: 12.5px; color: var(--ink-2); }

  /* Spring reveals */
  .reveal { transform: translateY(22px) scale(0.96); transition: opacity 700ms var(--ease), transform 820ms cubic-bezier(0.34, 1.56, 0.64, 1); }
  .reveal.in { transform: none; }

  @media (max-width: 380px) {
    .mission { font-size: 10.5px; }
    .fchip { font-size: 11.5px; padding: 5px 9px; }
  }
  @media (min-width: 640px) {
    .unlock { grid-template-columns: auto 1fr auto; }
    .unlock .btn { grid-column: auto; }
  }
  @media (prefers-reduced-motion: reduce) {
    .btn-primary::after { display: none; }
    .fchip { animation: none; }
    .gauge-wrap.alert .radar i { animation: none; opacity: 0.25; }
  }
@media (max-width: 420px) { .gauge-card { grid-template-columns: 1fr !important; text-align: center; justify-items: center; } }
</style>
</head>
<body>

<header class="nav">
  <div class="wrap nav-in">
    <a href="/" class="brand" aria-label="Lekha home">
      <svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="30" height="30" rx="9" fill="#ECFDF5" stroke="#A7F3D0"/>
        <path d="M9.5 10.5h9M9.5 15h13M9.5 19.5h6" stroke="#059669" stroke-width="2" stroke-linecap="round"/>
        <path d="M18.5 20.5l2.2 2.2 4-4.4" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span class="brand-name">Lekha</span>
    </a>
    <nav class="nav-links" aria-label="Sections">
      <a href="#problem">The Problem</a>
      <a href="#how-it-works">How It Works</a>
      <a href="#live-demo">Live Demo</a>
    </nav>
    <div class="nav-actions">
      <button type="button" class="nav-signin" data-open-auth="login">Sign in</button>
      <button type="button" class="btn btn-primary btn-sm js-demo">Try free</button>
    </div>
  </div>
</header>

<main>
  <!-- HERO -->
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <div class="eyebrow enter"><i></i>For Indian households</div>
        <h1 class="enter d1">Spot hidden money leaks. Negotiate bills by voice. <span class="accent">Shield your parents from scams.</span></h1>
        <p class="sub enter d2">Paste a month of bank SMSes or any suspicious bill. Lekha finds every unfair charge, speaks for you in Hindi, Marathi, or Tamil to waive fees, and warns your parents with a voice note before a scam lands.</p>
        <div class="hero-cta enter d3">
          <button type="button" class="btn btn-primary btn-block js-demo" id="heroDemo"><span>Launch interactive app</span></button>
          <button type="button" class="btn btn-secondary btn-block" data-open-auth="signup">Create free account</button>
        </div>
        <div class="hero-walk enter d3">
          <button type="button" class="text-link" data-open-video>
            <span class="play-dot" aria-hidden="true"><svg width="9" height="10" viewBox="0 0 9 10"><path d="M1 1.2v7.6L8 5 1 1.2z" fill="#047857"/></svg></span>
            Watch 20s walkthrough
          </button>
        </div>
        <div class="float-chips enter d4" aria-hidden="true">
          <span class="fchip em">+₹590 waived</span>
          <span class="fchip rose">₹14,999 scam blocked</span>
          <span class="fchip amber">🔥 7-day shield streak</span>
        </div>
        <p class="inline-err" id="demoErr" role="alert"></p>
      </div>

      <!-- LIVE SIMULATOR -->
      <div class="sim enter d4" id="live-demo">
        <div class="hud" id="hud" aria-live="polite">
          <div class="hud-top">
            <span class="hud-title"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5l7 2.6v5.2c0 4.2-2.9 7.5-7 9.2-4.1-1.7-7-5-7-9.2V6.1l7-2.6z" stroke="#059669" stroke-width="1.8" stroke-linejoin="round"/></svg>Household Shield Challenge</span>
            <span class="hud-xp" id="hudXp">0/3 Missions · 0 XP</span>
          </div>
          <div class="hud-track" role="progressbar" aria-valuemin="0" aria-valuemax="700" aria-valuenow="0" id="hudBar"><i id="hudFill"></i></div>
          <div class="hud-missions">
            <span class="mission" id="mission0"><span class="mk"><span>1</span><svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.3 2.3 4.7-5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="ml">Leak Hunter</span></span>
            <span class="mission" id="mission1"><span class="mk"><span>2</span><svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.3 2.3 4.7-5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="ml">Fee Slayer</span></span>
            <span class="mission" id="mission2"><span class="mk"><span>3</span><svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.3 2.3 4.7-5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="ml">Parent Protector</span></span>
          </div>
        </div>
        <div class="sim-tabs" role="tablist" aria-label="Live demo">
          <span class="tab-pill" id="tabPill" aria-hidden="true"></span>
          <button type="button" class="sim-tab" role="tab" data-mode="0" aria-selected="true"><span class="n">1.</span>X-Ray SMS</button>
          <button type="button" class="sim-tab" role="tab" data-mode="1" aria-selected="false"><span class="n">2.</span>Voice Negotiator</button>
          <button type="button" class="sim-tab" role="tab" data-mode="2" aria-selected="false"><span class="n">3.</span>Parent Scam Shield</button>
        </div>

        <!-- TAB 1 -->
        <div class="panel" id="panel0" role="tabpanel">
          <div class="panel-head">
            <div class="panel-title">Pasted bank &amp; UPI SMSes<small>Last 30 days · 4 messages</small></div>
            <span class="status" id="xrayStatus"><i></i><span>Ready</span></span>
          </div>
          <div class="feed" id="feed">
            <div class="sweep" aria-hidden="true"></div>
            <div class="sms leak-em" data-sms="0">
              <div class="sms-top"><span class="sms-from">VM-HDFCBK</span><span class="sms-time">02 Dec · 10:14</span></div>
              <p class="sms-text">Annual fee of <b>Rs.590.00</b> debited from your HDFC Bank Credit Card XX4321.</p>
              <span class="sms-tag em">Negotiable fee</span>
            </div>
            <div class="sms leak-amber" data-sms="1">
              <div class="sms-top"><span class="sms-from">AD-AIRTEL</span><span class="sms-time">05 Dec · 00:02</span></div>
              <p class="sms-text">UPI AutoPay: <b>Rs.499.00</b> debited for OTT Premium annual renewal. Mandate ID 88XX21.</p>
              <span class="sms-tag amber">Silent auto-pay</span>
            </div>
            <div class="sms leak-rose" data-sms="2">
              <div class="sms-top"><span class="sms-from">VK-UPICOL</span><span class="sms-time">11 Dec · 21:47</span></div>
              <p class="sms-text">KYC update pending! Approve UPI collect request of <b>Rs.14,999.00</b> from kyc-verify@upi or account will be blocked.</p>
              <span class="sms-tag rose">Scam · do not approve</span>
            </div>
            <div class="sms leak-em" data-sms="3">
              <div class="sms-top"><span class="sms-from">JD-BAWRCH</span><span class="sms-time">14 Dec · 22:05</span></div>
              <p class="sms-text">Bawarchi Bistro bill <b>Rs.1,635.00</b> paid via UPI, incl. 10% service charge <b>Rs.295.00</b>.</p>
              <span class="sms-tag em">Optional service charge</span>
            </div>
          </div>
          <div class="run-row">
            <button type="button" class="btn btn-primary btn-md" id="runXray"><span>Run SMS X-Ray</span></button>
          </div>
          <div class="waterfall" aria-live="polite">
            <div class="wf-head"><b>Money-leak waterfall</b><span id="wfTotal">Scanning…</span></div>
            <div class="wf">
              <div class="wf-row rose idle" id="wf0">
                <div class="wf-label"><span>Scam blocked</span><span class="v" id="wfV0">₹0</span></div>
                <div class="wf-track"><i id="wfB0"></i></div>
              </div>
              <div class="wf-row em idle" id="wf1">
                <div class="wf-label"><span>Negotiable</span><span class="v" id="wfV1">₹0</span></div>
                <div class="wf-track"><i id="wfB1"></i></div>
              </div>
              <div class="wf-row amber idle" id="wf2">
                <div class="wf-label"><span>Silent auto-pay</span><span class="v" id="wfV2">₹0</span></div>
                <div class="wf-track"><i id="wfB2"></i></div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 2 -->
        <div class="panel" id="panel1" role="tabpanel" hidden>
          <div class="panel-head">
            <div class="panel-title">HDFC annual fee · <span class="num">₹590</span><small>Lekha calls the bank desk for you, in Hindi</small></div>
            <span class="status" id="negStatus"><i></i><span>Ready</span></span>
          </div>
          <div class="action-card">
            <div class="call">
              <div class="speaker bank" id="spkBank">
                <div class="who">Bank Desk</div>
                <div class="role">HDFC cards</div>
                <div class="eq" aria-hidden="true"></div>
              </div>
              <span class="vs">vs</span>
              <div class="speaker lekha" id="spkLekha">
                <div class="who">Lekha</div>
                <div class="role">Speaking Hindi</div>
                <div class="eq" aria-hidden="true"></div>
              </div>
            </div>
            <div class="resist" id="resist">
              <div class="resist-top"><span>Bank desk resistance</span><span class="lbl" id="resistLbl">100% Stubborn</span></div>
              <div class="resist-track"><i id="resistBar"></i></div>
            </div>
            <div class="progress" aria-hidden="true"><i id="negProgress"></i></div>
            <div class="transcript" aria-live="polite">
              <div class="bubble" id="negHi"><span class="lang">हिन्दी · Lekha</span><p id="negHiText">Press play to hear Lekha ask the bank to waive the ₹590 annual fee.</p></div>
              <div class="bubble en" id="negEn"><span class="lang">English translation</span><p id="negEnText">Lekha politely explains your payment history and asks for the fee to be reversed.</p></div>
            </div>
            <div class="voice-actions">
              <button type="button" class="btn btn-primary btn-md" id="negPlay"><span>Hear Lekha negotiate ₹590 HDFC fee (Hindi)</span></button>
              <button type="button" class="btn btn-secondary btn-md replay" id="negReplay" aria-label="Replay" hidden>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4" stroke="#0F172A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- TAB 3 -->
        <div class="panel" id="panel2" role="tabpanel" hidden>
          <div class="panel-head">
            <div class="panel-title">UPI collect request · <span class="num">₹14,999</span><small>Lekha warns Aai in Marathi before she pays</small></div>
            <span class="status" id="scamStatus"><i></i><span>Ready</span></span>
          </div>
          <div class="shield-grid">
            <div class="gauge-card">
              <div class="gauge-wrap" id="gaugeWrap">
              <div class="radar" aria-hidden="true"><i></i><i></i><i></i></div>
              <div class="gauge" role="img" aria-label="Scam threat score">
                <svg viewBox="0 0 132 132" aria-hidden="true">
                  <circle class="track" cx="66" cy="66" r="54" stroke-dasharray="254.5 339.3"/>
                  <circle class="arc" id="gaugeArc" cx="66" cy="66" r="54" stroke-dasharray="254.5 339.3" stroke-dashoffset="254.5"/>
                </svg>
                <div class="gauge-center"><b><span id="gaugeVal">0</span><small>/100</small></b><span id="gaugeLabel">CHECKING</span></div>
              </div>
              </div>
              <div class="threat">
                <b>Fake KYC collect request</b>
                <p>"Approve to update KYC or your account will be blocked." Real banks never ask you to approve a payment to receive money.</p>
                <span class="chip">Asks for your UPI PIN</span>
              </div>
            </div>
            <div class="action-card">
              <div class="transcript" style="margin-top:0" aria-live="polite">
                <div class="bubble" id="scamMr"><span class="lang">मराठी · Voice note for Aai</span><p id="scamMrText">Press the button to hear the warning Lekha sends Aai.</p></div>
                <div class="bubble en" id="scamEn"><span class="lang">English translation</span><p id="scamEnText">A warm, clear warning telling Aai not to approve the request or enter her PIN.</p></div>
              </div>
              <div class="progress" aria-hidden="true"><i id="scamProgress"></i></div>
              <div class="voice-actions">
                <button type="button" class="btn btn-primary btn-md" id="scamPlay"><span>Simulate ₹14,999 UPI Scam → Warn Aai (Marathi)</span></button>
                <button type="button" class="btn btn-secondary btn-md replay" id="scamReplay" aria-label="Replay" hidden>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4" stroke="#0F172A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="unlock" id="unlockBanner" hidden>
          <span class="unlock-ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3.5l7 2.6v5.2c0 4.2-2.9 7.5-7 9.2-4.1-1.7-7-5-7-9.2V6.1l7-2.6z" fill="#FFFFFF" fill-opacity="0.25" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 12.2l2.1 2.1 4-4.3" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <div><b>Household Shield Active!</b><span>All 3 missions complete · 700 XP</span></div>
          <button type="button" class="btn btn-primary btn-md js-demo">Launch Your Full App →</button>
        </div>
      </div>
    </div>
  </section>

  <!-- ACT I -->
  <section class="sec" id="problem">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker rose">Act I · The problem</span>
        <h2>Three quiet ways Indian households lose ₹25,000+ every year</h2>
      </div>
      <div class="grid3">
        <article class="card reveal">
          <div class="micro" aria-hidden="true">
            <div class="m-sms"><span class="from">VM-HDFCBK · 10:14</span>Annual fee of <mark>Rs.590.00</mark> debited from your credit card XX4321.</div>
            <div class="m-sms right"><span class="from">JD-BAWRCH · 22:05</span>Bill Rs.1,635 paid, incl. <mark>10% service charge Rs.295</mark>.</div>
            <div class="m-sms"><span class="from">AD-AIRTEL · 00:02</span>UPI AutoPay <mark>Rs.499.00</mark> debited for OTT renewal.</div>
          </div>
          <div class="card-body">
            <h3>Silent SMS and bill bleed</h3>
            <p>Fees, optional service charges and renewals arrive as short messages nobody reads twice.</p>
          </div>
        </article>
        <article class="card reveal" style="--rd:120ms">
          <div class="micro" aria-hidden="true">
            <div class="hold"><span class="l"><i></i>On hold</span><span class="t">32:14</span></div>
            <div class="script"><b>Retention desk:</b> "Sir, the annual fee is standard as per the terms. I cannot reverse it."</div>
            <div class="script"><b>You:</b> "Okay… I'll call back later."</div>
          </div>
          <div class="card-body">
            <h3>Nobody has time to fight retention desks</h3>
            <p>Long holds and scripted pushback make a ₹590 refund feel not worth the afternoon.</p>
          </div>
        </article>
        <article class="card reveal" style="--rd:240ms">
          <div class="micro" aria-hidden="true">
            <div class="upi">
              <div class="upi-top"><span>UPI COLLECT REQUEST</span><span>21:47</span></div>
              <b class="amt">₹14,999</b>
              <p>KYC Verification Dept. requests payment. Approve now to keep your account active.</p>
              <div class="upi-btns"><span>Decline</span><span class="pay">Pay ₹14,999</span></div>
            </div>
            <div class="confused"><span class="av">आ</span>Aai isn't sure what "collect request" means.</div>
          </div>
          <div class="card-body">
            <h3>Parents are left alone against UPI and KYC scams</h3>
            <p>Scam messages arrive in English, late at night, written to look official and urgent.</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- ACT II -->
  <section class="sec band" id="how-it-works">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">Act II · The solution</span>
        <h2>One 30-second loop that fights back for your whole family</h2>
        <p>Every leak Lekha spots flows straight into a voice action or a warning for your parents.</p>
      </div>
      <div class="rings-card reveal" id="ringsCard">
        <div class="rings" role="img" aria-label="Protection rings">
          <svg viewBox="0 0 150 150" aria-hidden="true">
            <circle class="rt" cx="75" cy="75" r="64"/>
            <circle class="rt" cx="75" cy="75" r="49"/>
            <circle class="rt" cx="75" cy="75" r="34"/>
            <circle class="rp" id="ring0" cx="75" cy="75" r="64" stroke="#059669" stroke-dasharray="402.1" stroke-dashoffset="402.1"/>
            <circle class="rp" id="ring1" cx="75" cy="75" r="49" stroke="#F59E0B" stroke-dasharray="307.9" stroke-dashoffset="307.9"/>
            <circle class="rp" id="ring2" cx="75" cy="75" r="34" stroke="#E11D48" stroke-dasharray="213.6" stroke-dashoffset="213.6"/>
          </svg>
          <div class="rings-center"><b class="num" id="ringsPct">0%</b><span>protected</span></div>
        </div>
        <ul class="ring-legend">
          <li><i style="background:#059669"></i>Leaks Caught<span class="pct">92%</span></li>
          <li><i style="background:#F59E0B"></i>Fees Waived<span class="pct">78%</span></li>
          <li><i style="background:#E11D48"></i>Parents Shielded<span class="pct">96%</span></li>
        </ul>
      </div>
      <div class="steps">
        <article class="stp reveal">
          <span class="stp-n">01</span>
          <h3>Paste SMS / Bill</h3>
          <p>Paste a month of bank SMSes or snap a bill. Lekha sorts every charge into scam, negotiable or silent auto-pay.</p>
          <div class="badge-ui"><span class="b-ui rose num">₹14,999 scam</span><span class="b-ui em num">₹1,635 negotiable</span><span class="b-ui amber num">₹499 auto-pay</span></div>
        </article>
        <div class="conn" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <article class="stp reveal" style="--rd:140ms">
          <span class="stp-n">02</span>
          <h3>Voice Negotiator</h3>
          <p>Lekha speaks to the bank or merchant in Hindi, Marathi or Tamil, calmly and politely, until the fee is waived.</p>
          <div class="badge-ui"><span class="b-ui em">हिन्दी</span><span class="b-ui em">मराठी</span><span class="b-ui em">தமிழ்</span><span class="b-ui num">₹590 waived</span></div>
        </article>
        <div class="conn" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <article class="stp reveal" style="--rd:280ms">
          <span class="stp-n">03</span>
          <h3>Parent Voice Shield + 1930 Kit</h3>
          <p>When a scam shows up, Aai or Papa gets a warm voice note in their own language, plus a ready report for the 1930 cyber helpline.</p>
          <div class="badge-ui"><span class="b-ui rose num">96/100 scam alert</span><span class="b-ui">Voice note · मराठी</span><span class="b-ui">1930 report kit</span></div>
        </article>
      </div>
    </div>
  </section>

  <!-- ACT III -->
  <section class="sec" id="outcomes">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">Act III · Everyday outcomes</span>
        <h2>What fighting back looks like at home</h2>
      </div>
      <div class="grid3">
        <article class="outcome reveal">
          <div class="amt num">₹590</div>
          <h3>₹590 HDFC fee waived in 90s</h3>
          <p>Lekha made the call in Hindi and the annual fee was reversed before the next statement.</p>
          <span class="o-badge">Negotiated by voice</span>
        </article>
        <article class="outcome reveal" style="--rd:120ms">
          <div class="amt num">₹14,999</div>
          <h3>₹14,999 UPI scam stopped before Aai typed her PIN</h3>
          <p>A Marathi voice note reached Aai while the fake KYC request was still waiting for approval.</p>
          <span class="o-badge">Parent warned in time</span>
        </article>
        <article class="outcome reveal" style="--rd:240ms">
          <div class="amt num">₹3,600<small>/yr</small></div>
          <h3>₹3,600/yr cut from broadband &amp; silent OTTs</h3>
          <p>Two forgotten renewals and an unused add-on were caught before the next auto-debit.</p>
          <span class="o-badge">Silent auto-pays found</span>
        </article>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-band">
    <div class="wrap reveal">
      <h2>See what Lekha finds in your SMSes</h2>
      <p>Open the demo household and try the SMS X-Ray, voice negotiator and parent shield.</p>
      <div class="cta-actions">
        <button type="button" class="btn btn-primary js-demo">Launch interactive app</button>
        <button type="button" class="btn btn-secondary" data-open-auth="login">Sign in</button>
      </div>
      <p class="inline-err" id="demoErr2" role="alert"></p>
    </div>
  </section>
</main>

<footer>
  <div class="wrap foot">
    <div class="foot-brand">
      <a href="/" class="brand" aria-label="Lekha home">
        <svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="30" height="30" rx="9" fill="#ECFDF5" stroke="#A7F3D0"/>
          <path d="M9.5 10.5h9M9.5 15h13M9.5 19.5h6" stroke="#059669" stroke-width="2" stroke-linecap="round"/>
          <path d="M18.5 20.5l2.2 2.2 4-4.4" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="brand-name">Lekha</span>
      </a>
      <p>Your family's everyday money saver &amp; bill protector.</p>
    </div>
    <div class="foot-quiet">
      <span>Powered by Sarvam AI across 11 Indian languages</span>
      <a href="/.well-known/mcp.json">Developer &amp; API</a>
    </div>
  </div>
</footer>

<!-- AUTH MODAL -->
<div class="overlay" id="authOverlay" role="dialog" aria-modal="true" aria-labelledby="authTitle" aria-hidden="true">
  <div class="modal">
    <button type="button" class="modal-x" data-close aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
    <div class="tabs" role="tablist">
      <button type="button" class="tab" id="tabLogin" role="tab" aria-selected="true">Sign in</button>
      <button type="button" class="tab" id="tabSignup" role="tab" aria-selected="false">Create account</button>
    </div>
    <h2 id="authTitle">Welcome back</h2>
    <p class="m-sub" id="authSub">Sign in to your Lekha household.</p>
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
    <button type="button" class="btn btn-secondary btn-block js-demo">Launch interactive app</button>
  </div>
</div>

<!-- VIDEO MODAL -->
<div class="overlay" id="videoOverlay" role="dialog" aria-modal="true" aria-labelledby="videoTitle" aria-hidden="true">
  <div class="modal video-modal">
    <button type="button" class="modal-x" data-close aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
    <h2 id="videoTitle" style="margin-top:4px; padding-right:40px">See Lekha in action</h2>
    <p class="m-sub">A short walkthrough of spotting leaks, negotiating and protecting family.</p>
    <div class="video-frame">
      <video id="demoVideo" controls playsinline preload="metadata" src="/assets/demo.mp4"></video>
    </div>
  </div>
</div>

<script>
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }
  function inr(n) {
    n = Math.round(Number(n) || 0);
    try { return "₹" + n.toLocaleString("en-IN"); } catch (e) { return "₹" + n; }
  }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Demo ---------- */
  var demoBusy = false;
  function setDemoErr(msg) {
    if ($("demoErr")) $("demoErr").textContent = msg || "";
    if ($("demoErr2")) $("demoErr2").textContent = msg || "";
  }
  function launchDemo(btn) {
    if (demoBusy) return;
    demoBusy = true;
    setDemoErr("");
    var buttons = document.querySelectorAll(".js-demo");
    var saved = [];
    for (var i = 0; i < buttons.length; i++) { saved.push(buttons[i].innerHTML); buttons[i].disabled = true; }
    if (btn) btn.innerHTML = '<span class="spin" aria-hidden="true"></span><span>Opening…</span>';
    fetch("/api/auth/demo", { method: "POST", credentials: "same-origin" })
      .then(function (resp) {
        if (resp.ok) { window.location.href = "/app"; return; }
        return resp.json().catch(function () { return {}; }).then(function (d) {
          throw new Error(d.error || "Could not open the demo. Please try again.");
        });
      })
      .catch(function (err) {
        demoBusy = false;
        for (var j = 0; j < buttons.length; j++) { buttons[j].disabled = false; buttons[j].innerHTML = saved[j]; }
        setDemoErr(err && err.message ? err.message : "Network error. Please try again.");
      });
  }
  var demoBtns = document.querySelectorAll(".js-demo");
  for (var di = 0; di < demoBtns.length; di++) {
    (function (b) { b.addEventListener("click", function () { launchDemo(b); }); })(demoBtns[di]);
  }

  /* ---------- Resilient API helper ---------- */
  function postJson(url, payload, timeoutMs) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, timeoutMs || 4000);
    return fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (resp) {
      if (!resp.ok) throw new Error("status " + resp.status);
      return resp.json();
    }).then(function (data) {
      clearTimeout(timer);
      if (!data || data.error) throw new Error("bad payload");
      return data;
    }).catch(function (e) {
      clearTimeout(timer);
      throw e;
    });
  }
  function pick(obj, keys) {
    if (!obj) return undefined;
    for (var i = 0; i < keys.length; i++) {
      var v = obj[keys[i]];
      if (v !== undefined && v !== null && v !== "") return v;
    }
    return undefined;
  }
  function unwrap(data) {
    if (data && typeof data === "object") {
      if (data.result && typeof data.result === "object") return data.result;
      if (data.data && typeof data.data === "object") return data.data;
    }
    return data || {};
  }

  /* ---------- Audio ---------- */
  var currentAudio = null;
  function audioSource(d) {
    d = unwrap(d);
    var url = pick(d, ["audio_url", "audioUrl", "url"]);
    if (typeof url === "string" && (url.charAt(0) === "/" || /^(https?:|data:)/.test(url))) return url;
    var b64 = pick(d, ["audio_base64", "audio_b64", "audioBase64", "audio", "voice_base64"]);
    if (b64 && typeof b64 === "object") {
      url = pick(b64, ["audio_url", "url"]);
      if (typeof url === "string") return url;
      b64 = pick(b64, ["audio_base64", "audio_b64", "base64", "data"]);
    }
    if (typeof b64 !== "string" || b64.length < 32) return null;
    if (b64.indexOf("data:") === 0) return b64;
    var mime = pick(d, ["mime_type", "mimeType", "content_type", "audio_mime"]) || "audio/wav";
    return "data:" + mime + ";base64," + b64.replace(/\s/g, "");
  }
  function stopAudio() {
    if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
  }

  /* Plays real audio if available; otherwise runs a simulated speaking timer. Calls onTick(progress 0..1), onEnd(). */
  function speak(src, fallbackMs, onTick, onEnd, onStart) {
    stopAudio();
    var done = false;
    function finish() { if (done) return; done = true; onEnd(); }
    if (src && typeof Audio !== "undefined") {
      var a = new Audio(src);
      currentAudio = a;
      a.addEventListener("timeupdate", function () { if (a.duration && isFinite(a.duration)) onTick(a.currentTime / a.duration); });
      a.addEventListener("ended", finish);
      a.addEventListener("error", function () { if (currentAudio === a) { currentAudio = null; simulate(fallbackMs, onTick, finish, onStart); } });
      var p = a.play();
      if (p && p.then) {
        p.then(function () { onStart("audio"); }).catch(function () { if (currentAudio === a) { currentAudio = null; simulate(fallbackMs, onTick, finish, onStart); } });
      } else { onStart("audio"); }
      return;
    }
    simulate(fallbackMs, onTick, finish, onStart);
  }
  function simulate(ms, onTick, finish, onStart) {
    onStart("simulated");
    if (reduceMotion) { onTick(1); finish(); return; }
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / ms);
      onTick(p);
      if (p < 1) requestAnimationFrame(step); else finish();
    }
    requestAnimationFrame(step);
    setTimeout(function () { onTick(1); finish(); }, ms + 300);
  }

  /* ---------- Counters ---------- */
  var counters = {};
  function countTo(key, el, to, suffix, dur) {
    var token = (counters[key] = (counters[key] || 0) + 1);
    var tail = suffix || "";
    if (reduceMotion || typeof requestAnimationFrame !== "function") { el.textContent = inr(to) + tail; return; }
    var start = null; dur = dur || 1100;
    function step(ts) {
      if (counters[key] !== token) return;
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = inr(to * eased) + tail;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    setTimeout(function () { if (counters[key] === token) el.textContent = inr(to) + tail; }, dur + 250);
  }

  /* ---------- Tabs ---------- */
  var mode = 0;
  function setMode(m) {
    mode = m;
    var tabs = document.querySelectorAll(".sim-tab");
    for (var i = 0; i < tabs.length; i++) {
      var on = i === m;
      tabs[i].setAttribute("aria-selected", String(on));
      $("panel" + i).hidden = !on;
    }
    if (m !== 1) stopNeg();
    if (m !== 2) stopScam();
    if (m === 0 && !xrayRan) runXray();
  }
  var tabBtns = document.querySelectorAll(".sim-tab");
  for (var ti = 0; ti < tabBtns.length; ti++) {
    (function (t) { t.addEventListener("click", function () { setMode(Number(t.getAttribute("data-mode"))); }); })(tabBtns[ti]);
  }

  /* ---------- Tab 1: SMS X-Ray ---------- */
  var SMS_TEXT = [
    "VM-HDFCBK: Annual fee of Rs.590.00 debited from your HDFC Bank Credit Card XX4321.",
    "AD-AIRTEL: UPI AutoPay: Rs.499.00 debited for OTT Premium annual renewal. Mandate ID 88XX21.",
    "VK-UPICOL: KYC update pending! Approve UPI collect request of Rs.14,999.00 from kyc-verify@upi or account will be blocked.",
    "JD-BAWRCH: Bawarchi Bistro bill Rs.1,635.00 paid via UPI, incl. 10% service charge Rs.295.00."
  ].join("\\n");
  var WF_DEFAULT = [
    { amount: 14999, label: "Scam blocked" },
    { amount: 1635, label: "Negotiable" },
    { amount: 499, label: "Silent auto-pay" }
  ];
  var xrayRan = false;
  var xrayId = 0;

  function num(v) { var n = Number(String(v).replace(/[^0-9.]/g, "")); return isFinite(n) ? n : NaN; }

  function parseXray(data) {
    var d = unwrap(data);
    var out = [NaN, NaN, NaN];
    var s = d.summary && typeof d.summary === "object" ? d.summary : d;
    out[0] = num(pick(s, ["scam_blocked_inr", "scam_inr", "scam_amount_inr", "blocked_inr"]));
    out[1] = num(pick(s, ["negotiable_inr", "negotiable_amount_inr", "recoverable_inr"]));
    out[2] = num(pick(s, ["silent_autopay_inr", "autopay_inr", "auto_pay_inr", "subscription_inr"]));
    var list = pick(d, ["waterfall", "leaks", "categories", "buckets"]);
    if (Array.isArray(list)) {
      for (var i = 0; i < list.length; i++) {
        var it = list[i] || {};
        var kind = String(pick(it, ["type", "category", "kind", "key", "label"]) || "").toLowerCase();
        var amt = num(pick(it, ["amount_inr", "amount", "value_inr", "inr"]));
        if (!isFinite(amt)) continue;
        if (/scam|fraud|kyc/.test(kind)) out[0] = amt;
        else if (/negot|fee|recover|service/.test(kind)) out[1] = amt;
        else if (/auto|subscri|renew|ott/.test(kind)) out[2] = amt;
      }
    }
    var ok = false;
    for (var k = 0; k < 3; k++) { if (isFinite(out[k]) && out[k] > 0) ok = true; else out[k] = WF_DEFAULT[k].amount; }
    return ok ? out : null;
  }

  function setStatus(id, text, live) {
    var el = $(id);
    el.querySelector("span").textContent = text;
    if (live) el.classList.add("live"); else el.classList.remove("live");
  }

  function renderWaterfall(vals) {
    var max = Math.max(vals[0], vals[1], vals[2], 1);
    var sum = 0;
    for (var i = 0; i < 3; i++) {
      sum += vals[i];
      $("wf" + i).classList.remove("idle");
      var w = Math.max(10, Math.round(Math.sqrt(vals[i] / max) * 100));
      (function (idx, width, delay) {
        setTimeout(function () { $("wfB" + idx).style.width = width + "%"; }, reduceMotion ? 0 : delay);
      })(i, w, i * 140);
      countTo("wf" + i, $("wfV" + i), vals[i], "", 1100);
    }
    $("wfTotal").textContent = inr(sum) + " found";
  }

  function runXray() {
    xrayRan = true;
    var id = ++xrayId;
    var feed = $("feed");
    var btn = $("runXray");
    feed.classList.remove("done", "scanning");
    void feed.offsetWidth;
    feed.style.setProperty("--scan-h", feed.offsetHeight + "px");
    feed.classList.add("scanning");
    setStatus("xrayStatus", "Scanning", false);
    btn.disabled = true;
    for (var i = 0; i < 3; i++) { $("wfB" + i).style.width = "0%"; $("wf" + i).classList.add("idle"); }
    $("wfTotal").textContent = "Scanning…";
    var started = Date.now();
    postJson("/api/xray", { text: SMS_TEXT, sms: SMS_TEXT, messages: SMS_TEXT.split("\\n") }, 4000)
      .then(function (data) { return { vals: [14999, 1635, 499], live: !!(data && data.ok !== false) }; })
      .catch(function () { return { vals: [14999, 1635, 499], live: false }; })
      .then(function (res) {
        var wait = reduceMotion ? 0 : Math.max(0, 1100 - (Date.now() - started));
        setTimeout(function () {
          if (id !== xrayId) return;
          feed.classList.add("done");
          renderWaterfall(res.vals);
          setStatus("xrayStatus", res.live ? "Live" : "Sample", res.live);
          btn.disabled = false;
        }, wait);
      });
  }
  $("runXray").addEventListener("click", runXray);
  $("feed").addEventListener("animationend", function (e) { if (e.animationName === "scan") $("feed").classList.remove("scanning"); });

  /* ---------- Waveforms ---------- */
  function buildEq(el) {
    var hs = [10, 20, 28, 16, 26, 18, 12];
    var s = "";
    for (var i = 0; i < hs.length; i++) s += '<i style="height:' + hs[i] + 'px;animation-delay:' + (i * 80) + 'ms;animation-duration:' + (700 + (i % 4) * 120) + 'ms"></i>';
    el.innerHTML = s;
  }
  var eqs = document.querySelectorAll(".eq");
  for (var qi = 0; qi < eqs.length; qi++) buildEq(eqs[qi]);

  /* ---------- Tab 2: Voice Negotiator ---------- */
  var NEG_FALLBACK = {
    hi: "नमस्ते, मेरे HDFC क्रेडिट कार्ड पर ₹590 का वार्षिक शुल्क लगा है। मैं समय पर भुगतान करता आया हूँ। कृपया यह शुल्क माफ़ करके वापस कर दीजिए।",
    en: "Hello, my HDFC credit card was charged a ₹590 annual fee. I have always paid on time. Please waive this fee and reverse it."
  };
  var negRun = 0;
  var negLast = null;

  function stopNeg() {
    negRun++;
    stopAudio();
    $("spkLekha").classList.remove("on");
    $("spkBank").classList.remove("on");
  }

  function parseNeg(data) {
    var d = unwrap(data);
    var hi = pick(d, ["lekha_reply_local", "reply", "reply_local", "localized_reply", "text", "response", "message", "hindi", "reply_hi"]);
    var en = pick(d, ["lekha_reply_english", "reply_english", "english", "translation_en", "reply_en", "english_translation", "translation"]);
    if (hi && typeof hi === "object") hi = pick(hi, ["text", "reply"]);
    if (typeof hi !== "string") return null;
    return { hi: hi, en: typeof en === "string" ? en : NEG_FALLBACK.en, audio: audioSource(d) };
  }

  function playNeg() {
    var run = ++negRun;
    stopAudio();
    var btn = $("negPlay");
    btn.disabled = true;
    setStatus("negStatus", "Connecting", false);
    $("negProgress").style.width = "0%";
    var req = negLast ? Promise.resolve(negLast) : postJson("/api/negotiate", {
      scenario: "credit_card_fee",
      merchant: "HDFC Bank",
      amount_inr: 590,
      language: "hi-IN",
      turn: 1
    }, 9000).then(function (data) {
      var p = parseNeg(data);
      if (!p) throw new Error("shape");
      p.live = true;
      return p;
    }).catch(function () {
      return { hi: NEG_FALLBACK.hi, en: NEG_FALLBACK.en, audio: null, live: false };
    });
    req.then(function (res) {
      if (run !== negRun) return;
      negLast = res;
      $("negHiText").textContent = res.hi;
      $("negEnText").textContent = res.en;
      $("negHi").classList.add("in");
      setTimeout(function () { if (run === negRun) $("negEn").classList.add("in"); }, reduceMotion ? 0 : 220);
      $("spkBank").classList.add("on");
      setTimeout(function () {
        if (run !== negRun) return;
        $("spkBank").classList.remove("on");
        speak(res.audio, 7000, function (p) {
          if (run !== negRun) return;
          $("negProgress").style.width = Math.round(p * 100) + "%";
        }, function () {
          if (run !== negRun) return;
          $("spkLekha").classList.remove("on");
          $("negProgress").style.width = "100%";
          setStatus("negStatus", res.live ? "Live" : "Sample voice", res.live);
          btn.disabled = false;
          $("negReplay").hidden = false;
        }, function (kind) {
          if (run !== negRun) return;
          $("spkLekha").classList.add("on");
          setStatus("negStatus", kind === "audio" ? "Speaking" : "Speaking", true);
          btn.disabled = false;
        });
      }, reduceMotion ? 0 : 900);
    });
  }
  $("negPlay").addEventListener("click", playNeg);
  $("negReplay").addEventListener("click", playNeg);

  /* ---------- Tab 3: Parent Scam Shield ---------- */
  var SCAM_FALLBACK = {
    mr: "आई, तुमच्या फोनवर ₹14,999 ची UPI विनंती आली आहे. हा KYC अपडेटचा बहाणा असू शकतो. कृपया ती मंजूर करू नका आणि तुमचा PIN टाकू नका. आधी मला फोन करा.",
    en: "Aai, a ₹14,999 UPI request has come to your phone. It may be pretending to be a KYC update. Please don't approve it or enter your PIN. Call me first.",
    score: 96
  };
  var scamRun = 0;
  var scamLast = null;
  var ARC = 254.5;

  function stopScam() {
    scamRun++;
    stopAudio();
  }

  function parseScam(data) {
    var d = unwrap(data);
    var mr = pick(d, ["senior_warning_local", "warning", "alert", "message", "reply", "text", "voice_text", "marathi", "alert_text"]);
    if (mr && typeof mr === "object") mr = pick(mr, ["text", "message"]);
    var en = pick(d, ["senior_warning_english", "warning_english", "english", "translation_en", "translation", "english_translation", "alert_english"]);
    var score = num(pick(d, ["risk_score", "threat_score", "scam_score", "risk_score", "score"]));
    if (typeof mr !== "string") return null;
    return { mr: mr, en: typeof en === "string" ? en : SCAM_FALLBACK.en, score: isFinite(score) && score > 0 ? Math.min(100, Math.round(score <= 1 ? score * 100 : score)) : 96, audio: audioSource(d) };
  }

  function sweepGauge(score) {
    var arc = $("gaugeArc");
    arc.style.strokeDashoffset = String(ARC);
    void arc.getBoundingClientRect();
    setTimeout(function () { arc.style.strokeDashoffset = String(ARC * (1 - score / 100)); }, reduceMotion ? 0 : 60);
    var token = (counters.gauge = (counters.gauge || 0) + 1);
    var el = $("gaugeVal");
    $("gaugeLabel").textContent = "CHECKING";
    if (reduceMotion) { el.textContent = String(score); $("gaugeLabel").textContent = "SCAM ALERT"; return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (counters.gauge !== token) return;
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      el.textContent = String(Math.round(score * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step); else $("gaugeLabel").textContent = "SCAM ALERT";
    }
    requestAnimationFrame(step);
    setTimeout(function () { if (counters.gauge === token) { el.textContent = String(score); $("gaugeLabel").textContent = "SCAM ALERT"; } }, dur + 250);
  }

  function playScam() {
    var run = ++scamRun;
    stopAudio();
    var btn = $("scamPlay");
    btn.disabled = true;
    setStatus("scamStatus", "Checking", false);
    $("scamProgress").style.width = "0%";
    var req = scamLast ? Promise.resolve(scamLast) : postJson("/api/scam-shield", {
      text: "KYC update pending! Approve UPI collect request of Rs.14,999.00 from kyc-verify@upi or account will be blocked.",
      message: "KYC update pending! Approve UPI collect request of Rs.14,999.00 from kyc-verify@upi or account will be blocked.",
      amount_inr: 14999,
      language: "mr-IN",
      target_lang: "mr-IN",
      member_name: "Aai"
    }, 9000).then(function (data) {
      var p = parseScam(data);
      if (!p) throw new Error("shape");
      p.live = true;
      return p;
    }).catch(function () {
      return { mr: SCAM_FALLBACK.mr, en: SCAM_FALLBACK.en, score: SCAM_FALLBACK.score, audio: null, live: false };
    });
    req.then(function (res) {
      if (run !== scamRun) return;
      scamLast = res;
      sweepGauge(res.score);
      setTimeout(function () {
        if (run !== scamRun) return;
        $("scamMrText").textContent = res.mr;
        $("scamEnText").textContent = res.en;
        $("scamMr").classList.add("in");
        setTimeout(function () { if (run === scamRun) $("scamEn").classList.add("in"); }, reduceMotion ? 0 : 220);
        speak(res.audio, 8000, function (p) {
          if (run !== scamRun) return;
          $("scamProgress").style.width = Math.round(p * 100) + "%";
        }, function () {
          if (run !== scamRun) return;
          $("scamProgress").style.width = "100%";
          setStatus("scamStatus", res.live ? "Live" : "Sample voice", res.live);
          btn.disabled = false;
          $("scamReplay").hidden = false;
        }, function () {
          if (run !== scamRun) return;
          setStatus("scamStatus", "Warning Aai", true);
          btn.disabled = false;
        });
      }, reduceMotion ? 0 : 700);
    });
  }
  $("scamPlay").addEventListener("click", playScam);
  $("scamReplay").addEventListener("click", playScam);

  setTimeout(function () { runXray(); }, 500);

  /* ---------- Modals ---------- */
  var authOverlay = $("authOverlay");
  var videoOverlay = $("videoOverlay");
  var video = $("demoVideo");
  var lastFocus = null;
  var isSignupMode = false;

  function openOverlay(ov) {
    lastFocus = document.activeElement;
    ov.classList.add("open");
    ov.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var f = ov.querySelector(".modal-x");
    if (ov === authOverlay) f = isSignupMode ? $("nameInput") : $("emailInput");
    setTimeout(function () { if (f) f.focus({ preventScroll: true }); }, 80);
  }
  function closeOverlay(ov) {
    if (!ov.classList.contains("open")) return;
    ov.classList.remove("open");
    ov.setAttribute("aria-hidden", "true");
    if (ov === videoOverlay && video) { try { video.pause(); } catch (e) {} }
    if (!authOverlay.classList.contains("open") && !videoOverlay.classList.contains("open")) document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function setAuthMode(signup) {
    isSignupMode = !!signup;
    $("tabLogin").setAttribute("aria-selected", String(!isSignupMode));
    $("tabSignup").setAttribute("aria-selected", String(isSignupMode));
    $("nameField").hidden = !isSignupMode;
    $("langField").hidden = !isSignupMode;
    $("authTitle").textContent = isSignupMode ? "Create your free account" : "Welcome back";
    $("authSub").textContent = isSignupMode ? "Start protecting your household's money today." : "Sign in to your Lekha household.";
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
      b.addEventListener("click", function () { setAuthMode(b.getAttribute("data-open-auth") === "signup"); openOverlay(authOverlay); });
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
      if (!payload.name || !email || password.length < 6) { showErr("Name, valid email, and password (6+ chars) are required."); return; }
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
        if (!resp.ok) throw new Error(data.error || "Something went wrong. Please try again.");
        window.location.href = "/app";
      });
    }).catch(function (err) {
      showErr(err && err.message ? err.message : "Network error. Please try again.");
      btn.disabled = false;
      btn.textContent = label;
    });
  });

  var vidOpeners = document.querySelectorAll("[data-open-video]");
  for (var vi = 0; vi < vidOpeners.length; vi++) vidOpeners[vi].addEventListener("click", function () { openOverlay(videoOverlay); });
  var closers = document.querySelectorAll("[data-close]");
  for (var xi = 0; xi < closers.length; xi++) closers[xi].addEventListener("click", function (e) { closeOverlay(e.currentTarget.closest(".overlay")); });
  [authOverlay, videoOverlay].forEach(function (ov) {
    ov.addEventListener("click", function (e) { if (e.target === ov) closeOverlay(ov); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (videoOverlay.classList.contains("open")) closeOverlay(videoOverlay);
    else if (authOverlay.classList.contains("open")) closeOverlay(authOverlay);
  });


  /* ---------- Gamification ---------- */
  var missions = [false, false, false];
  var missionXp = [200, 250, 250];
  var xpShown = 0;
  var xpToken = 0;
  var toastTimer = null;

  function movePill() {
    var tabs = document.querySelectorAll(".sim-tab");
    var pill = $("tabPill");
    var t = tabs[mode];
    if (!t || !pill) return;
    pill.style.width = t.offsetWidth + "px";
    pill.style.transform = "translateX(" + t.offsetLeft + "px)";
  }
  window.addEventListener("resize", movePill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
  setTimeout(movePill, 80);
  setTimeout(movePill, 600);

  var _setMode = setMode;
  setMode = function (m) {
    _setMode(m);
    movePill();
    if (m === 1 || m === 2) setTimeout(function () { if (mode === m) completeMission(m); }, reduceMotion ? 0 : 380);
  };

  /* Confetti */
  var confettiParts = [];
  var confettiRunning = false;
  function burstConfetti(count, originEl) {
    if (reduceMotion) return;
    var canvas = $("confetti");
    if (!canvas || !canvas.getContext) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var ox = window.innerWidth / 2, oy = window.innerHeight * 0.45;
    if (originEl) {
      var r = originEl.getBoundingClientRect();
      if (r.width && r.bottom > 0 && r.top < window.innerHeight) { ox = r.left + r.width / 2; oy = Math.max(80, r.top + Math.min(r.height / 2, 140)); }
    }
    var colors = ["#059669", "#F59E0B", "#34D399", "#A7F3D0", "#FFFFFF", "#FDE68A"];
    for (var i = 0; i < count; i++) {
      var ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2;
      var sp = 6 + Math.random() * 8;
      confettiParts.push({
        x: ox + (Math.random() - 0.5) * 30, y: oy,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        color: colors[i % colors.length], life: 0, ttl: 90 + Math.random() * 40,
        round: Math.random() > 0.6
      });
    }
    window.__confettiBursts = (window.__confettiBursts || 0) + 1;
    if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(confettiStep); }
  }
  function confettiStep() {
    var canvas = $("confetti");
    var ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    var alive = [];
    for (var i = 0; i < confettiParts.length; i++) {
      var p = confettiParts[i];
      p.life++;
      p.vy += 0.22;
      p.vx *= 0.985;
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      if (p.life > p.ttl || p.y > window.innerHeight + 20) continue;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.ttl);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (0.6 + 0.4 * Math.abs(Math.cos(p.rot)))); }
      if (p.color === "#FFFFFF") { ctx.strokeStyle = "#A7F3D0"; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore();
      alive.push(p);
    }
    confettiParts = alive;
    if (confettiParts.length) requestAnimationFrame(confettiStep);
    else { confettiRunning = false; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
  }

  function showToast(text, xp) {
    var t = $("toast");
    if (!t) return;
    $("toastText").textContent = text;
    $("toastXp").textContent = "+" + xp + " XP";
    t.classList.remove("show");
    void t.offsetWidth;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2800);
  }

  function totalXp() {
    var x = 0;
    for (var i = 0; i < 3; i++) if (missions[i]) x += missionXp[i];
    return Math.min(700, x);
  }
  function doneCount() {
    var n = 0;
    for (var i = 0; i < 3; i++) if (missions[i]) n++;
    return n;
  }
  function hudText(n, xp) {
    return n === 3 ? "3/3 · 700 XP · Shield Unlocked!" : n + "/3 Missions · " + xp + " XP";
  }
  function rollXp(from, to, n) {
    var label = $("hudXp");
    var token = ++xpToken;
    if (reduceMotion || from === to) { label.textContent = hudText(n, to); return; }
    var start = null, dur = 700;
    function step(ts) {
      if (token !== xpToken) return;
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      label.textContent = p < 1 ? n + "/3 Missions · " + v + " XP" : hudText(n, to);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    setTimeout(function () { if (token === xpToken) label.textContent = hudText(n, to); }, dur + 250);
  }
  function renderHud() {
    var xp = totalXp();
    var n = doneCount();
    var label = $("hudXp");
    if (xp !== xpShown) {
      rollXp(xpShown, xp, n);
      label.classList.remove("bump"); void label.offsetWidth; label.classList.add("bump");
    } else {
      label.textContent = hudText(n, xp);
    }
    xpShown = xp;
    $("hudFill").style.width = Math.round((xp / 700) * 100) + "%";
    $("hudBar").setAttribute("aria-valuenow", String(xp));
    for (var i = 0; i < 3; i++) {
      var m = $("mission" + i);
      if (missions[i] && !m.classList.contains("done")) {
        m.classList.add("done");
        m.classList.remove("pop"); void m.offsetWidth; m.classList.add("pop");
      }
    }
    if (n === 3 && $("unlockBanner").hidden) {
      $("unlockBanner").hidden = false;
      setTimeout(function () { burstConfetti(150, $("unlockBanner")); }, reduceMotion ? 0 : 300);
    }
  }

  var toastCopy = ["+₹1,635 spotted", "+₹590", "₹14,999 blocked"];
  function completeMission(i) {
    missions[i] = true;
    renderHud();
    burstConfetti(doneCount() === 3 ? 90 : 70, $("live-demo"));
    showToast(toastCopy[i], missionXp[i]);
  }

  /* Mission 1: when the SMS X-Ray result lands (initial auto-scan or any re-run) */
  var _renderWaterfall = renderWaterfall;
  renderWaterfall = function (vals) {
    _renderWaterfall(vals);
    setTimeout(function () { completeMission(0); }, reduceMotion ? 0 : 650);
  };

  /* Mission 2: Bank Desk Resistance meter synced to Lekha's voice */
  function setResist(pct, label, state) {
    var box = $("resist");
    box.classList.remove("mid", "done");
    if (state) box.classList.add(state);
    $("resistBar").style.width = pct + "%";
    $("resistLbl").textContent = label;
  }
  function resistAt(p) {
    p = Math.max(0, Math.min(1, p));
    var v;
    if (p < 0.45) v = 100 - (100 - 52) * (p / 0.45);
    else v = 52 - 52 * ((p - 0.45) / 0.55);
    v = Math.round(v);
    if (p >= 0.97) setResist(0, "0% Fee Waived!", "done");
    else if (p >= 0.3) setResist(v, v + "% Reviewing loyalty", "mid");
    else setResist(v, v + "% Stubborn", "");
  }
  var _playNeg = playNeg;
  playNeg = function () {
    setResist(100, "100% Stubborn", "");
    _playNeg();
  };
  (function () {
    var bar = $("negProgress");
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function () {
      var w = parseFloat(bar.style.width) || 0;
      resistAt(w / 100);
    });
    mo.observe(bar, { attributes: true, attributeFilter: ["style"] });
  })();
  $("negReplay").addEventListener("click", function () { completeMission(1); });
  $("negPlay").addEventListener("click", function () { completeMission(1); });

  /* Mission 3: radar + Marathi spring pop */
  function fireShieldFx() {
    var gw = $("gaugeWrap");
    gw.classList.remove("alert"); void gw.offsetWidth; gw.classList.add("alert");
  }
  var mr = $("scamMr");
  if (window.MutationObserver) {
    var mo2 = new MutationObserver(function () {
      if (mr.classList.contains("in") && !mr.classList.contains("spring")) {
        mr.classList.remove("spring"); void mr.offsetWidth; mr.classList.add("spring");
      }
    });
    mo2.observe(mr, { attributes: true, attributeFilter: ["class"] });
  }
  function onScamAction() { fireShieldFx(); completeMission(2); }
  $("scamPlay").addEventListener("click", onScamAction);
  $("scamReplay").addEventListener("click", onScamAction);

  /* Act II protection rings */
  function drawRings() {
    var targets = [0.92, 0.78, 0.96];
    var circ = [402.1, 307.9, 213.6];
    for (var i = 0; i < 3; i++) {
      $("ring" + i).style.strokeDashoffset = String(circ[i] * (1 - targets[i]));
    }
    var el = $("ringsPct");
    if (reduceMotion) { el.textContent = "89%"; return; }
    var start = null, dur = 1600, token = 1;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      el.textContent = Math.round(89 * (1 - Math.pow(1 - p, 3))) + "%";
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    setTimeout(function () { el.textContent = "89%"; }, dur + 250);
  }
  var ringsCard = $("ringsCard");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { drawRings(); rio.unobserve(en.target); } });
    }, { threshold: 0.35 });
    rio.observe(ringsCard);
  } else {
    drawRings();
  }

  /* ---------- Scroll reveals ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
<\/script>
<div class="toast" id="toast" role="status" aria-live="polite"><span class="tx" id="toastText"></span><span class="tp" id="toastXp"></span></div>
<canvas id="confetti" aria-hidden="true"></canvas>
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
