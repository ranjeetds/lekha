export const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#FFFFFF" />
<meta name="description" content="Lekha — your family's everyday money saver and bill protector. Spot unfair charges, catch silent auto-pays, and protect your parents in their own language." />
<title>Lekha — Your family's everyday money saver &amp; bill protector</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg: #FFFFFF;
    --off: #F8FAFC;
    --ink: #0F172A;
    --ink-2: #475569;
    --muted: #64748B;
    --line: #E2E8F0;
    --em: #059669;
    --em-h: #047857;
    --mint: #ECFDF5;
    --mint-b: #A7F3D0;
    --rose: #FFF1F2;
    --rose-b: #FECDD3;
    --rose-t: #BE123C;
    --sh-1: 0 1px 2px rgba(15, 23, 42, 0.04);
    --sh-2: 0 24px 48px -24px rgba(15, 23, 42, 0.16), 0 2px 6px rgba(15, 23, 42, 0.04);
    --display: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --body: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
  }
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
  body { margin: 0; font-family: var(--body); background: var(--bg); color: var(--ink); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; overflow-x: hidden; }
  ::selection { background: var(--mint); color: var(--em-h); }
  a { color: inherit; text-decoration: none; }
  button { font: inherit; cursor: pointer; }
  img, svg, video { display: block; max-width: 100%; }
  .num { font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1; }
  h1, h2, h3 { font-family: var(--display); margin: 0; letter-spacing: -0.035em; }
  :focus-visible { outline: 2px solid var(--em); outline-offset: 3px; border-radius: 8px; }
  .wrap { width: 100%; max-width: 1160px; margin: 0 auto; padding: 0 20px; }
  [hidden] { display: none !important; }

  /* Nav */
  .nav { position: sticky; top: 0; z-index: 40; background: rgba(255,255,255,0.86); -webkit-backdrop-filter: saturate(180%) blur(16px); backdrop-filter: saturate(180%) blur(16px); border-bottom: 1px solid var(--line); }
  .nav-in { height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .brand { display: inline-flex; align-items: center; gap: 10px; }
  .brand-mark { width: 30px; height: 30px; flex: none; }
  .brand-name { font-family: var(--display); font-weight: 800; font-size: 19px; letter-spacing: -0.04em; }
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
  .btn-primary:hover { background: var(--em-h); box-shadow: 0 1px 2px rgba(5,150,105,0.2), 0 14px 28px -12px rgba(5,150,105,0.65); }
  .btn-secondary { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: var(--sh-1); }
  .btn-secondary:hover { border-color: #CBD5E1; background: var(--off); }
  .btn-sm { height: 40px; padding: 0 16px; font-size: 14px; }
  .btn-block { width: 100%; }
  .text-link { display: inline-flex; align-items: center; gap: 8px; background: none; border: 0; padding: 4px 0; color: var(--ink-2); font-size: 14px; font-weight: 500; transition: color 160ms ease; }
  .text-link:hover { color: var(--em-h); }
  .text-link .play-dot { width: 24px; height: 24px; border-radius: 50%; background: var(--mint); border: 1px solid var(--mint-b); display: grid; place-items: center; }
  .spin { width: 16px; height: 16px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.45); border-top-color: #FFFFFF; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .inline-err { margin: 10px 0 0; font-size: 13.5px; color: var(--rose-t); }
  .inline-err:empty { display: none; }

  /* Hero */
  .hero { padding: 36px 0 56px; background: linear-gradient(180deg, #FFFFFF 0%, var(--off) 100%); }
  .hero-grid { display: grid; gap: 40px; align-items: center; }
  .eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--em-h); background: var(--mint); border: 1px solid var(--mint-b); border-radius: 999px; padding: 6px 12px; }
  .eyebrow i { width: 6px; height: 6px; border-radius: 50%; background: var(--em); }
  h1 { text-wrap: balance; margin: 18px 0 16px; font-size: clamp(34px, 9vw, 42px); line-height: 1.06; font-weight: 800; letter-spacing: -0.04em; }
  .sub { margin: 0; font-size: 16.5px; line-height: 1.6; color: var(--ink-2); max-width: 33em; }
  .hero-cta { display: grid; gap: 10px; margin-top: 26px; }
  .hero-walk { margin-top: 16px; }
  .trust { margin: 22px 0 0; display: flex; flex-wrap: wrap; gap: 8px 18px; font-size: 13px; color: var(--muted); }
  .trust span { display: inline-flex; align-items: center; gap: 6px; }

  /* Phone card */
  .stage { position: relative; display: flex; justify-content: center; }
  .stage::before { content: ""; position: absolute; inset: 8% 4% 0; background: radial-gradient(ellipse at 50% 40%, rgba(5,150,105,0.10), transparent 68%); filter: blur(10px); pointer-events: none; }
  .phone-float { position: relative; width: 100%; max-width: 400px; animation: float 7s ease-in-out infinite; }
  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
  .phone { background: #FFFFFF; border: 1px solid var(--line); border-radius: 30px; box-shadow: var(--sh-2); padding: 14px; transition: transform 400ms var(--ease), box-shadow 400ms var(--ease); }
  .phone:hover { transform: translateY(-4px); box-shadow: 0 32px 60px -26px rgba(15,23,42,0.22), 0 2px 6px rgba(15,23,42,0.04); }
  .app-head { display: flex; align-items: center; justify-content: space-between; padding: 6px 6px 12px; }
  .app-hello { display: flex; align-items: center; gap: 10px; }
  .avatar { width: 34px; height: 34px; border-radius: 50%; background: var(--mint); border: 1px solid var(--mint-b); color: var(--em-h); display: grid; place-items: center; font-family: var(--display); font-weight: 700; font-size: 13px; }
  .app-hello b { display: block; font-family: var(--display); font-size: 14px; font-weight: 700; letter-spacing: -0.02em; }
  .app-hello span { display: block; font-size: 12px; color: var(--muted); }
  .app-pill { font-size: 11.5px; font-weight: 600; color: var(--em-h); background: var(--mint); border-radius: 999px; padding: 4px 9px; }
  .chips { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; padding: 4px; background: var(--off); border: 1px solid var(--line); border-radius: 999px; }
  .chip { border: 1px solid transparent; background: transparent; border-radius: 999px; height: 38px; padding: 0 4px; font-size: 12.5px; font-weight: 600; color: var(--ink-2); white-space: nowrap; transition: background 220ms ease, color 220ms ease, box-shadow 220ms ease, border-color 220ms ease; }
  .chip:hover { color: var(--ink); }
  .chip[aria-selected="true"] { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: 0 1px 2px rgba(15,23,42,0.06), 0 4px 10px -6px rgba(15,23,42,0.12); }
  .bill { position: relative; overflow: hidden; margin-top: 12px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 20px; padding: 16px 14px 14px; }
  .sweep { position: absolute; top: 0; bottom: 0; left: 0; width: 45%; pointer-events: none; z-index: 2; opacity: 0; transform: translateX(-110%); background: linear-gradient(90deg, rgba(236,253,245,0) 0%, rgba(167,243,208,0.38) 50%, rgba(236,253,245,0) 100%); }
  .bill.sweeping .sweep { animation: sweep 1s var(--ease) forwards; }
  @keyframes sweep { 0% { opacity: 0; transform: translateX(-110%); } 15% { opacity: 1; } 85% { opacity: 1; } 100% { opacity: 0; transform: translateX(240%); } }
  .bill-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
  .bill-merchant { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .bill-ico { width: 36px; height: 36px; border-radius: 11px; background: var(--off); border: 1px solid var(--line); display: grid; place-items: center; color: var(--ink-2); flex: none; }
  .bill-merchant b { display: block; font-family: var(--display); font-size: 14.5px; font-weight: 700; letter-spacing: -0.02em; }
  .bill-merchant span { display: block; font-size: 12px; color: var(--muted); }
  .bill-total { font-family: var(--display); font-weight: 700; font-size: 15px; white-space: nowrap; }
  .rows { list-style: none; margin: 0; padding: 8px 0 4px; display: grid; gap: 2px; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 9px 8px; border-radius: 12px; font-size: 13.5px; color: var(--ink-2); opacity: 0; transform: translateY(6px); transition: opacity 420ms var(--ease), transform 420ms var(--ease), background 300ms ease; }
  .row.in { opacity: 1; transform: none; }
  .row .amt { color: var(--ink); font-weight: 500; white-space: nowrap; }
  .row.flag { background: var(--rose); border: 1px solid var(--rose-b); color: var(--ink); align-items: flex-start; padding: 11px 12px; margin: 4px 0; }
  .row.flag .lbl b { display: block; font-weight: 600; color: var(--ink); font-size: 13.5px; line-height: 1.35; }
  .row.flag .lbl span { display: inline-flex; margin-top: 5px; font-size: 12px; font-weight: 600; color: var(--rose-t); background: #FFFFFF; border: 1px solid var(--rose-b); border-radius: 999px; padding: 2px 8px; }
  .row.flag .amt { color: var(--rose-t); font-weight: 600; padding-top: 1px; }
  .saved { margin-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; background: var(--mint); border: 1px solid var(--mint-b); border-radius: 16px; padding: 12px 14px; opacity: 0; transform: translateY(6px); transition: opacity 480ms var(--ease), transform 480ms var(--ease); }
  .saved.in { opacity: 1; transform: none; }
  .saved .k { display: flex; align-items: center; gap: 8px; font-size: 13.5px; font-weight: 600; color: var(--em-h); }
  .saved .v { font-family: var(--display); font-weight: 800; font-size: 22px; letter-spacing: -0.03em; color: var(--em-h); white-space: nowrap; }
  .saved .v small { font-size: 13px; font-weight: 600; }
  .card-foot { display: flex; justify-content: center; padding: 12px 4px 2px; }
  .card-foot button { background: none; border: 0; font-size: 13.5px; font-weight: 600; color: var(--em-h); padding: 6px 8px; border-radius: 8px; transition: color 160ms ease; }
  .card-foot button:hover { color: var(--em); text-decoration: underline; text-underline-offset: 3px; }

  /* Sections */
  .sec { padding: 72px 0; }
  .sec-head { max-width: 640px; margin-bottom: 32px; }
  .sec-head.center { margin-left: auto; margin-right: auto; text-align: center; }
  .kicker { font-size: 13px; font-weight: 600; color: var(--em-h); letter-spacing: 0.01em; }
  h2 { margin-top: 10px; font-size: clamp(28px, 6.6vw, 40px); line-height: 1.1; font-weight: 800; letter-spacing: -0.04em; }
  .sec-head p { margin: 12px 0 0; font-size: 16px; line-height: 1.6; color: var(--ink-2); }

  /* Problem / Solution */
  .ps { display: grid; gap: 16px; }
  .ps-card { background: #FFFFFF; border: 1px solid var(--line); border-radius: 24px; padding: 14px 14px 24px; box-shadow: var(--sh-1); display: flex; flex-direction: column; transition: transform 400ms var(--ease), box-shadow 400ms var(--ease); }
  .ps-card:hover { transform: translateY(-4px); box-shadow: var(--sh-2); }
  .frame { position: relative; overflow: hidden; border-radius: 16px; border: 1px solid var(--line); background: var(--off); aspect-ratio: 4 / 3; }
  .frame img { width: 100%; height: 100%; object-fit: cover; transition: transform 700ms var(--ease); }
  .ps-card:hover .frame img, .step:hover .frame img { transform: scale(1.035); }
  .ps-body { padding: 22px 8px 0; }
  .tag { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 600; border-radius: 999px; padding: 5px 10px; }
  .tag.rose { color: var(--rose-t); background: var(--rose); border: 1px solid var(--rose-b); }
  .tag.mint { color: var(--em-h); background: var(--mint); border: 1px solid var(--mint-b); }
  .ps-body h3 { margin-top: 14px; font-size: 23px; font-weight: 700; line-height: 1.2; }
  .ps-body > p { margin: 10px 0 0; font-size: 15px; line-height: 1.6; color: var(--ink-2); }
  .plist { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 10px; }
  .plist li { display: flex; gap: 10px; align-items: flex-start; font-size: 14.5px; line-height: 1.5; color: var(--ink); }
  .plist .ic { width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; flex: none; margin-top: 1px; }
  .plist.rose .ic { background: var(--rose); border: 1px solid var(--rose-b); color: var(--rose-t); }
  .plist.mint .ic { background: var(--mint); border: 1px solid var(--mint-b); color: var(--em-h); }
  .ps-note { margin: 20px 0 0; padding: 12px 14px; border-radius: 14px; font-size: 14px; line-height: 1.55; }
  .ps-note.rose { background: var(--rose); border: 1px solid var(--rose-b); color: #9F1239; }
  .ps-note.mint { background: var(--mint); border: 1px solid var(--mint-b); color: var(--em-h); }
  .ps-note b { font-weight: 700; }
  .ps-arrow { display: none; }

  /* Steps */
  .band { background: var(--off); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
  .steps { display: grid; gap: 16px; }
  .step { background: #FFFFFF; border: 1px solid var(--line); border-radius: 24px; padding: 24px 22px 22px; display: flex; flex-direction: column; gap: 12px; box-shadow: var(--sh-1); transition: transform 400ms var(--ease), box-shadow 400ms var(--ease); }
  .step:hover { transform: translateY(-4px); box-shadow: var(--sh-2); }
  .step-top { display: flex; align-items: center; justify-content: space-between; }
  .step-ico { width: 46px; height: 46px; border-radius: 14px; background: var(--mint); border: 1px solid var(--mint-b); color: var(--em-h); display: grid; place-items: center; }
  .step-n { font-family: var(--display); font-weight: 700; font-size: 14px; color: #94A3B8; letter-spacing: 0.02em; }
  .step h3 { font-size: 20px; font-weight: 700; line-height: 1.25; margin-top: 6px; }
  .step p { margin: 0; font-size: 15px; line-height: 1.6; color: var(--ink-2); }
  .step .frame { margin-top: auto; aspect-ratio: 16 / 10; }
  .mini { margin-top: auto; background: var(--off); border: 1px solid var(--line); border-radius: 16px; padding: 12px; display: grid; gap: 8px; }
  .mini-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 11px; padding: 9px 11px; font-size: 13px; font-weight: 500; }
  .mini-row .m { color: var(--muted); font-size: 12px; }
  .mini-badge { font-size: 12px; font-weight: 600; color: var(--em-h); background: var(--mint); border: 1px solid var(--mint-b); border-radius: 999px; padding: 3px 8px; white-space: nowrap; }
  .mini-badge.rose { color: var(--rose-t); background: var(--rose); border-color: var(--rose-b); }
  .bar { height: 6px; border-radius: 6px; background: #EEF2F6; overflow: hidden; flex: 1; }
  .bar i { display: block; height: 100%; border-radius: 6px; background: var(--em); transform-origin: left; transform: scaleX(0); transition: transform 1100ms var(--ease) 300ms; }
  .in .bar i, .bar.full i { transform: scaleX(1); }
  .mini-cat { display: grid; grid-template-columns: 74px 1fr auto; align-items: center; gap: 10px; font-size: 12.5px; color: var(--ink-2); }
  .mini-cat b { font-weight: 600; color: var(--ink); font-size: 12.5px; }

  /* Outcomes */
  .outcomes { display: grid; gap: 14px; }
  .outcome { background: #FFFFFF; border: 1px solid var(--line); border-radius: 22px; padding: 22px; box-shadow: var(--sh-1); transition: transform 400ms var(--ease), box-shadow 400ms var(--ease), border-color 300ms ease; }
  .outcome:hover { transform: translateY(-5px); box-shadow: var(--sh-2); border-color: #D6DEE8; }
  .outcome-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .outcome-cat { font-size: 13.5px; font-weight: 600; color: var(--ink-2); }
  .outcome-badge { font-size: 12.5px; font-weight: 600; color: var(--em-h); background: var(--mint); border: 1px solid var(--mint-b); border-radius: 999px; padding: 5px 10px; white-space: nowrap; }
  .outcome-amt { margin-top: 18px; font-family: var(--display); font-weight: 800; font-size: 36px; letter-spacing: -0.04em; line-height: 1; }
  .outcome-amt small { font-size: 16px; font-weight: 600; color: var(--muted); letter-spacing: -0.01em; }
  .outcome p { margin: 12px 0 0; font-size: 14.5px; line-height: 1.6; color: var(--ink-2); }

  /* Bottom CTA */
  .cta-band { background: var(--off); border-top: 1px solid var(--line); padding: 72px 0; text-align: center; }
  .cta-band h2 { margin-top: 0; }
  .cta-band p { margin: 12px auto 0; max-width: 30em; color: var(--ink-2); font-size: 16px; line-height: 1.6; }
  .cta-actions { display: grid; gap: 10px; max-width: 420px; margin: 26px auto 0; }

  /* Footer */
  footer { background: #FFFFFF; border-top: 1px solid var(--line); padding: 32px 0 36px; }
  .foot { display: flex; flex-direction: column; gap: 18px; }
  .foot-brand p { margin: 8px 0 0; font-size: 13.5px; color: var(--ink-2); }
  .foot-quiet { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; font-size: 12.5px; color: var(--muted); }
  .foot-quiet a { color: var(--muted); text-decoration: underline; text-decoration-color: #CBD5E1; text-underline-offset: 3px; transition: color 160ms ease; }
  .foot-quiet a:hover { color: var(--ink-2); }

  /* Modals */
  .overlay { position: fixed; inset: 0; z-index: 60; display: flex; align-items: flex-end; justify-content: center; padding: 0; background: rgba(15, 23, 42, 0.28); opacity: 0; visibility: hidden; transition: opacity 260ms ease, visibility 0s linear 320ms; }
  .overlay.open { opacity: 1; visibility: visible; transition: opacity 260ms ease, visibility 0s; }
  .modal { width: 100%; max-width: 440px; background: #FFFFFF; border: 1px solid var(--line); border-radius: 26px 26px 0 0; box-shadow: 0 30px 70px -24px rgba(15,23,42,0.3); padding: 22px 20px calc(22px + env(safe-area-inset-bottom)); position: relative; max-height: 92vh; overflow: auto; transform: translateY(16px) scale(0.96); opacity: 0; transition: transform 380ms var(--ease), opacity 260ms ease; }
  .overlay.open .modal { transform: none; opacity: 1; }
  .modal-x { position: absolute; top: 14px; right: 14px; width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--line); background: #FFFFFF; color: var(--ink-2); display: grid; place-items: center; transition: background 160ms ease, color 160ms ease; }
  .modal-x:hover { background: var(--off); color: var(--ink); }
  .modal h2 { font-size: 22px; margin: 14px 0 4px; font-weight: 700; }
  .modal .m-sub { margin: 0 0 18px; font-size: 14px; color: var(--ink-2); }
  .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; margin-top: 30px; background: var(--off); border: 1px solid var(--line); border-radius: 999px; }
  .tab { border: 1px solid transparent; background: transparent; border-radius: 999px; height: 38px; font-size: 14px; font-weight: 600; color: var(--ink-2); transition: background 200ms ease, color 200ms ease; }
  .tab[aria-selected="true"] { background: #FFFFFF; color: var(--ink); border-color: var(--line); box-shadow: var(--sh-1); }
  .field { display: grid; gap: 6px; margin-bottom: 13px; }
  .field label { font-size: 13px; font-weight: 600; color: var(--ink); }
  .field input, .field select { height: 48px; width: 100%; border-radius: 12px; border: 1px solid var(--line); background: #FFFFFF; padding: 0 14px; font: inherit; font-size: 15px; color: var(--ink); transition: border-color 150ms ease, box-shadow 150ms ease; }
  .field input:focus, .field select:focus { outline: none; border-color: var(--em); box-shadow: 0 0 0 4px var(--mint); }
  .form-err { margin: 0 0 12px; font-size: 13.5px; color: var(--rose-t); background: var(--rose); border: 1px solid var(--rose-b); border-radius: 12px; padding: 10px 12px; }
  .divider { display: flex; align-items: center; gap: 12px; margin: 18px 0 14px; color: var(--muted); font-size: 12.5px; }
  .divider::before, .divider::after { content: ""; flex: 1; height: 1px; background: var(--line); }
  .video-modal { max-width: 880px; }
  .video-frame { margin-top: 16px; background: var(--off); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
  .video-frame video { width: 100%; height: auto; max-height: 72vh; background: var(--off); }

  /* Motion */
  .enter { opacity: 0; transform: translateY(14px); animation: enter 800ms var(--ease) forwards; }
  .d1 { animation-delay: 80ms; } .d2 { animation-delay: 160ms; } .d3 { animation-delay: 240ms; } .d4 { animation-delay: 340ms; }
  @keyframes enter { to { opacity: 1; transform: none; } }
  .reveal { opacity: 0; transform: translateY(14px); transition: opacity 760ms var(--ease), transform 760ms var(--ease); transition-delay: var(--rd, 0ms); }
  .reveal.in { opacity: 1; transform: none; }

  @media (min-width: 640px) {
    .wrap { padding: 0 28px; }
    .hero { padding: 64px 0 88px; }
    .hero-cta { display: flex; flex-wrap: wrap; }
    .hero-cta .btn-block { width: auto; }
    .overlay { align-items: center; padding: 24px; }
    .modal { border-radius: 26px; padding: 26px 28px 26px; transform: scale(0.96); }
    .overlay.open .modal { transform: scale(1); }
    .cta-actions { grid-template-columns: auto auto; justify-content: center; max-width: none; }
    .foot { flex-direction: row; justify-content: space-between; align-items: flex-end; }
    .foot-quiet { justify-content: flex-end; }
  }
  @media (min-width: 960px) {
    .nav-links { display: flex; }
    .hero-grid { grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr); gap: 64px; }
    h1 { font-size: 58px; }
    .sub { font-size: 18px; }
    .ps { grid-template-columns: 1fr 1fr; gap: 22px; }
    .steps { grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .outcomes { grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .sec { padding: 104px 0; }
    .cta-band { padding: 96px 0; }
  }
  @media (max-width: 374px) {
    .chip { font-size: 11.5px; }
    .nav-signin { padding: 10px 8px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.001ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; transition-delay: 0ms !important; }
    html { scroll-behavior: auto; }
    .phone-float { animation: none; }
  }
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
      <a href="#why">Why Lekha</a>
      <a href="#how">How it works</a>
      <a href="#stories">Household stories</a>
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
        <div class="eyebrow enter"><i></i>Built for Indian households</div>
        <h1 class="enter d1">Stop overpaying on everyday bills and forgotten subscriptions.</h1>
        <p class="sub enter d2">Snap any restaurant, hospital, or utility bill to spot unfair charges in seconds, track auto-pays, and send voice alerts to your parents in their own language.</p>
        <div class="hero-cta enter d3">
          <button type="button" class="btn btn-primary btn-block js-demo" id="heroDemo"><span>Try interactive demo</span></button>
          <button type="button" class="btn btn-secondary btn-block" data-open-auth="signup">Create free account</button>
        </div>
        <div class="hero-walk enter d3">
          <button type="button" class="text-link" data-open-video>
            <span class="play-dot" aria-hidden="true"><svg width="9" height="10" viewBox="0 0 9 10"><path d="M1 1.2v7.6L8 5 1 1.2z" fill="#047857"/></svg></span>
            Watch 20s walkthrough
          </button>
        </div>
        <p class="trust enter d3">
          <span><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Free to try</span>
          <span><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>No card needed</span>
          <span><svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" stroke="#059669" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>11 Indian languages</span>
        </p>
        <p class="inline-err" id="demoErr" role="alert"></p>
      </div>

      <!-- Consumer bill preview -->
      <div class="stage enter d4">
        <div class="phone-float">
          <div class="phone" id="billCard">
            <div class="app-head">
              <div class="app-hello">
                <span class="avatar" aria-hidden="true">श</span>
                <div><b>Sharma household</b><span>Bills checked this week</span></div>
              </div>
              <span class="app-pill">3 bills</span>
            </div>
            <div class="chips" role="tablist" aria-label="Example bills">
              <button type="button" class="chip" role="tab" data-bill="0" aria-selected="true">Dinner bill</button>
              <button type="button" class="chip" role="tab" data-bill="1" aria-selected="false">Hospital bill</button>
              <button type="button" class="chip" role="tab" data-bill="2" aria-selected="false">OTT auto-pay</button>
            </div>
            <div class="bill" id="bill" aria-live="polite">
              <div class="sweep" aria-hidden="true"></div>
              <div class="bill-top">
                <div class="bill-merchant">
                  <span class="bill-ico" id="billIco" aria-hidden="true"></span>
                  <div><b id="billName">Bawarchi Bistro</b><span id="billKind">Dinner with family</span></div>
                </div>
                <span class="bill-total num" id="billTotal">₹2,450</span>
              </div>
              <ul class="rows" id="billRows"></ul>
              <div class="saved" id="savedPill">
                <span class="k"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.6" stroke="#047857" stroke-width="1.4"/><path d="M5.2 8.2l1.9 1.9 3.7-4" stroke="#047857" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Back in your pocket</span>
                <span class="v num" id="savedVal">₹295</span>
              </div>
            </div>
            <div class="card-foot">
              <button type="button" class="js-demo">Try with your own bill →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- PROBLEM → SOLUTION -->
  <section class="sec" id="why">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">The problem and the fix</span>
        <h2>Small charges add up. Lekha catches them for you.</h2>
      </div>
      <div class="ps">
        <article class="ps-card reveal">
          <div class="frame"><img src="/assets/problem-leaks.jpg" alt="A crumpled receipt, a renewal calendar and coins slipping from a wallet" loading="lazy" width="1152" height="864" /></div>
          <div class="ps-body">
            <span class="tag rose">The problem</span>
            <h3>Where your money quietly disappears</h3>
            <ul class="plist rose">
              <li><span class="ic" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>Unfair 10% service charges added to dinner bills</li>
              <li><span class="ic" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>Inflated hospital and lab line items</li>
              <li><span class="ic" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>Silent UPI and OTT auto-renewals</li>
              <li><span class="ic" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>Parents caught by confusing English billing traps</li>
            </ul>
            <p class="ps-note rose">This quietly costs Indian households <b class="num">₹15,000–₹30,000</b> a year, simply because fighting each <b class="num">₹295</b> overcharge feels like too much effort.</p>
          </div>
        </article>

        <article class="ps-card reveal" style="--rd:120ms">
          <div class="frame"><img src="/assets/solution-scan.jpg" alt="A phone scanning a bill, with rupee coins and a protective shield" loading="lazy" width="1152" height="864" /></div>
          <div class="ps-body">
            <span class="tag mint">The solution</span>
            <h3>One calm shield for your whole household</h3>
            <ul class="plist mint">
              <li><span class="ic" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.3 2.3 4.7-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Spots unfair charges in seconds</li>
              <li><span class="ic" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.3 2.3 4.7-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Drafts a polite refund message you can send in one tap</li>
              <li><span class="ic" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.3 2.3 4.7-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Tracks every recurring auto-pay before it renews</li>
              <li><span class="ic" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.3l2.3 2.3 4.7-5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Sends warm voice alerts to your parents in their own language</li>
            </ul>
            <p class="ps-note mint">One place for every bill, renewal and family alert, so <b>nothing slips through quietly</b>.</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 3 STEPS -->
  <section class="sec band" id="how">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">How it works</span>
        <h2>How Lekha saves you money every week</h2>
      </div>
      <div class="steps">
        <article class="step reveal">
          <div class="step-top">
            <span class="step-ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M8 12h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>
            <span class="step-n">01</span>
          </div>
          <h3>Spot and claim unfair charges</h3>
          <p>Snap a bill, see what's optional or overcharged, and send a polite WhatsApp refund request in one tap.</p>
          <div class="mini">
            <div class="mini-row"><span>Dinner bill</span><span class="mini-badge rose num">₹295 optional</span></div>
            <div class="mini-row"><span>Refund request drafted</span><span class="mini-badge">WhatsApp · 1 tap</span></div>
          </div>
        </article>

        <article class="step reveal" style="--rd:120ms">
          <div class="step-top">
            <span class="step-ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="15" rx="3" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M12 13v2.5l1.8 1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span>
            <span class="step-n">02</span>
          </div>
          <h3>Catch silent auto-pays</h3>
          <p>See every recurring UPI mandate and OTT renewal before it hits your bank, with clear monthly category budgets.</p>
          <div class="mini">
            <div class="mini-row"><span>StreamMax renewal <span class="m">· in 3 days</span></span><span class="mini-badge num">₹699</span></div>
            <div class="mini-cat"><span>Dining</span><span class="bar"><i style="width:62%"></i></span><b class="num">₹4,200</b></div>
            <div class="mini-cat"><span>Streaming</span><span class="bar"><i style="width:34%"></i></span><b class="num">₹1,499</b></div>
          </div>
        </article>

        <article class="step reveal" style="--rd:240ms">
          <div class="step-top">
            <span class="step-ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3.5l7 2.6v5.2c0 4.2-2.9 7.5-7 9.2-4.1-1.7-7-5-7-9.2V6.1l7-2.6z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 12.2l2.1 2.1 4-4.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            <span class="step-n">03</span>
          </div>
          <h3>Protect your whole family</h3>
          <p>Send warm voice alerts to Aai or Papa in Marathi, Hindi, Tamil, Telugu, and 7 more languages whenever a suspicious charge shows up.</p>
          <div class="frame"><img src="/assets/family-guard.jpg" alt="A mother and son smiling at a voice alert on a phone" loading="lazy" width="1152" height="864" /></div>
        </article>
      </div>
    </div>
  </section>

  <!-- OUTCOMES -->
  <section class="sec" id="stories">
    <div class="wrap">
      <div class="sec-head reveal">
        <span class="kicker">Everyday wins</span>
        <h2>Real savings from ordinary household bills</h2>
      </div>
      <div class="outcomes">
        <article class="outcome reveal">
          <div class="outcome-top"><span class="outcome-cat">Dinner out</span><span class="outcome-badge num">Saved ₹295</span></div>
          <div class="outcome-amt num">₹295</div>
          <p>Spotted an optional service charge added silently to the family dinner bill.</p>
        </article>
        <article class="outcome reveal" style="--rd:120ms">
          <div class="outcome-top"><span class="outcome-cat">Lab &amp; hospital bill</span><span class="outcome-badge num">Saved ₹650</span></div>
          <div class="outcome-amt num">₹650</div>
          <p>Flagged duplicate test consumables before paying at the counter.</p>
        </article>
        <article class="outcome reveal" style="--rd:240ms">
          <div class="outcome-top"><span class="outcome-cat">Forgotten OTT renewals</span><span class="outcome-badge num">Saved ₹1,499/yr</span></div>
          <div class="outcome-amt num">₹1,499<small>/yr</small></div>
          <p>Cancelled two unused annual subscriptions before auto-debit.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- BOTTOM CTA -->
  <section class="cta-band">
    <div class="wrap reveal">
      <h2>Start saving in 30 seconds</h2>
      <p>Try the demo household and see what Lekha finds on everyday bills.</p>
      <div class="cta-actions">
        <button type="button" class="btn btn-primary js-demo">Try interactive demo</button>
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
    <button type="button" class="btn btn-secondary btn-block js-demo">Try interactive demo</button>
  </div>
</div>

<!-- VIDEO MODAL -->
<div class="overlay" id="videoOverlay" role="dialog" aria-modal="true" aria-labelledby="videoTitle" aria-hidden="true">
  <div class="modal video-modal">
    <button type="button" class="modal-x" data-close aria-label="Close">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
    <h2 id="videoTitle" style="margin-top:4px; padding-right:40px">See Lekha in action</h2>
    <p class="m-sub">A short walkthrough of checking a bill and getting money back.</p>
    <div class="video-frame">
      <video id="demoVideo" controls playsinline preload="metadata" src="/assets/demo.mp4"></video>
    </div>
  </div>
</div>

<script>
(function () {
  "use strict";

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
        for (var j = 0; j < buttons.length; j++) { buttons[j].disabled = false; buttons[j].innerHTML = saved[j]; }
        setDemoErr(err && err.message ? err.message : "Network error. Please try again.");
      });
  }
  var demoBtns = document.querySelectorAll(".js-demo");
  for (var di = 0; di < demoBtns.length; di++) {
    (function (b) { b.addEventListener("click", function () { launchDemo(b); }); })(demoBtns[di]);
  }

  /* ---------- Bill preview ---------- */
  var ICONS = {
    dinner: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 3v7a2 2 0 002 2v9M5 3v5M9 3v5M17 3c-1.7 1.2-2.5 3.4-2.5 6 0 1.7.8 3 2.5 3v9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    hospital: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" stroke-width="1.6"/><path d="M12 8.5v7M8.5 12h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    ott: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="12" rx="2.5" stroke="currentColor" stroke-width="1.6"/><path d="M9 20h6M10.5 9l4 2.5-4 2.5V9z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  };
  var BILLS = [
    {
      name: "Bawarchi Bistro", kind: "Dinner with family", total: "₹2,450", icon: "dinner", save: 295, suffix: "",
      text: "Paneer Tikka Masala — ₹450\\nDal Makhani — ₹380\\nButter Naan x4 — ₹240\\nService Charge 10% (Mandatory) — ₹250\\nGST on Service Charge 18% — ₹45\\nTotal Paid — ₹2,450",
      rows: [
        { label: "Paneer tikka, dal makhani & naan", amt: "₹1,070" },
        { flag: true, label: "Optional 10% service charge", note: "Save ₹295", amt: "₹295" },
        { label: "Taxes and other items", amt: "₹1,085" }
      ]
    },
    {
      name: "Apollo Diagnostics", kind: "Lab tests for Papa", total: "₹1,900", icon: "hospital", save: 650, suffix: "",
      text: "CBC Blood Panel — ₹450\\nLipid Profile — ₹800\\nDuplicate Sample Handling Fee — ₹450\\nExtra Convenience Fee — ₹200\\nTotal — ₹1,900",
      rows: [
        { label: "Blood panel & lipid profile", amt: "₹1,250" },
        { flag: true, label: "Duplicate billing & unlisted consumables", note: "Save ₹650", amt: "₹650" }
      ]
    },
    {
      name: "Recurring UPI AutoPay", kind: "Monthly subscriptions", total: "₹748/mo", icon: "ott", save: 748, suffix: "/mo",
      text: "Free Trial Ended — Auto-Renew Mandate\\nUPI Autopay Monthly Plan — ₹699\\nPlatform Convenience Fee — ₹49",
      rows: [
        { label: "Streaming plan you still watch", amt: "₹199" },
        { flag: true, label: "Unused streaming renewals", note: "Save ₹748/mo", amt: "₹748" }
      ]
    }
  ];

  var bill = $("bill");
  var runId = 0;
  var shownSave = 0;
  var countToken = 0;

  function normalize(data) {
    if (!data) return null;
    if (Array.isArray(data.lines)) return { lines: data.lines, summary: data.summary || {} };
    if (data.lines && Array.isArray(data.lines.lines)) return { lines: data.lines.lines, summary: data.lines.summary || {} };
    return null;
  }

  function checkBill(b) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 2500);
    return fetch("/api/annotate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ text: b.text }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (resp) {
      if (!resp.ok) throw new Error("status " + resp.status);
      return resp.json();
    }).then(function (data) {
      clearTimeout(timer);
      var n = normalize(data);
      var amt = n && n.summary ? Number(n.summary.estimated_recoverable_inr) : NaN;
      return isFinite(amt) && amt > 0 ? amt : b.save;
    }).catch(function () {
      clearTimeout(timer);
      return b.save;
    });
  }

  function countTo(el, from, to, suffix) {
    var token = ++countToken;
    var tail = suffix ? '<small>' + esc(suffix) + '</small>' : "";
    if (reduceMotion || typeof requestAnimationFrame !== "function" || from === to) {
      el.innerHTML = inr(to) + tail;
      return;
    }
    var start = null, dur = 750;
    function step(ts) {
      if (token !== countToken) return;
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = inr(from + (to - from) * eased) + tail;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    setTimeout(function () { if (token === countToken) el.innerHTML = inr(to) + tail; }, dur + 250);
  }

  function renderBill(b, amount, id) {
    if (id !== runId) return;
    $("billName").textContent = b.name;
    $("billKind").textContent = b.kind;
    $("billTotal").textContent = b.total;
    $("billIco").innerHTML = ICONS[b.icon];
    var html = "";
    for (var i = 0; i < b.rows.length; i++) {
      var r = b.rows[i];
      if (r.flag) {
        html += '<li class="row flag"><span class="lbl"><b>' + esc(r.label) + '</b><span class="num">' + esc(r.note) + '</span></span><span class="amt num">' + esc(r.amt) + '</span></li>';
      } else {
        html += '<li class="row"><span class="lbl">' + esc(r.label) + '</span><span class="amt num">' + esc(r.amt) + '</span></li>';
      }
    }
    $("billRows").innerHTML = html;
    var pill = $("savedPill");
    pill.classList.remove("in");
    var rows = $("billRows").querySelectorAll(".row");
    for (var j = 0; j < rows.length; j++) {
      (function (el, idx) {
        setTimeout(function () { if (id === runId) el.classList.add("in"); }, reduceMotion ? 0 : 180 + idx * 110);
      })(rows[j], j);
    }
    setTimeout(function () {
      if (id !== runId) return;
      pill.classList.add("in");
      countTo($("savedVal"), shownSave, amount, b.suffix);
      shownSave = amount;
    }, reduceMotion ? 0 : 180 + rows.length * 110 + 80);
  }

  function showBill(idx) {
    var b = BILLS[idx];
    if (!b) return;
    var id = ++runId;
    var chips = document.querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute("aria-selected", String(i === idx));
    bill.classList.remove("sweeping");
    void bill.offsetWidth;
    bill.classList.add("sweeping");
    var started = Date.now();
    checkBill(b).then(function (amount) {
      var wait = reduceMotion ? 0 : Math.max(0, 380 - (Date.now() - started));
      setTimeout(function () { renderBill(b, amount, id); }, wait);
    });
  }

  var chipBtns = document.querySelectorAll(".chip");
  for (var ci = 0; ci < chipBtns.length; ci++) {
    (function (c) { c.addEventListener("click", function () { showBill(Number(c.getAttribute("data-bill"))); }); })(chipBtns[ci]);
  }
  bill.addEventListener("animationend", function (e) { if (e.animationName === "sweep") bill.classList.remove("sweeping"); });
  setTimeout(function () { showBill(0); }, 420);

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

  /* ---------- Auth ---------- */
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

  /* ---------- Video ---------- */
  var vidOpeners = document.querySelectorAll("[data-open-video]");
  for (var vi = 0; vi < vidOpeners.length; vi++) {
    vidOpeners[vi].addEventListener("click", function () { openOverlay(videoOverlay); });
  }
  var closers = document.querySelectorAll("[data-close]");
  for (var xi = 0; xi < closers.length; xi++) {
    closers[xi].addEventListener("click", function (e) { closeOverlay(e.currentTarget.closest(".overlay")); });
  }
  [authOverlay, videoOverlay].forEach(function (ov) {
    ov.addEventListener("click", function (e) { if (e.target === ov) closeOverlay(ov); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (videoOverlay.classList.contains("open")) closeOverlay(videoOverlay);
    else if (authOverlay.classList.contains("open")) closeOverlay(authOverlay);
  });

  /* ---------- Scroll reveals ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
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
