import { getSessionUser } from './auth.js';

const ready = new WeakSet();
export async function ensureAccounts(db) {
  if (ready.has(db)) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL, password_salt TEXT NOT NULL,
    preferred_lang TEXT DEFAULT 'en-IN', monthly_savings_goal REAL DEFAULT 0,
    plan TEXT DEFAULT 'Free', created_at TEXT DEFAULT CURRENT_TIMESTAMP)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
    expires_at TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP)`).run();
  await db.prepare('CREATE TABLE IF NOT EXISTS auth_attempts (bucket TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL)').run();
  ready.add(db);
}

export async function limitAccountAttempts(req,db) {
  await ensureAccounts(db);
  const ip=req.headers.get('CF-Connecting-IP');
  if (!ip) return false; // Local workers do not receive a Cloudflare client address.
  const now=Date.now(),slot=Math.floor(now/600000);
  const bucket=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(slot+'|'+ip)))).join('.');
  const {hits}=await db.prepare('INSERT INTO auth_attempts (bucket,hits,expires) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits').bind(bucket,(slot+1)*600000).first();
  if(hits===1)await db.prepare('DELETE FROM auth_attempts WHERE expires<=?').bind(now).run();
  return hits>18;
}

export function writeFromOtherSite(req,url){
  if(['GET','HEAD','OPTIONS'].includes(req.method))return false;
  const origin=req.headers.get('origin');
  if(!req.headers.has('cookie')&&!url.pathname.startsWith('/api/auth/'))return false;
  return (origin!==null&&origin!==url.origin)||req.headers.get('sec-fetch-site')==='cross-site';
}

export async function companionIdentity(req,db){
  const sample=req.headers.get('x-buddy-key')||'';
  // Sample data never inherits account claims, even in a signed-in browser.
  if(/^demo:[a-zA-Z0-9_:-]{1,75}$/.test(sample)) return {userKey:sample,maybeUser:null};
  const user=await getSessionUser(req,db);
  if(!user?.id||user.email==='demo@lekha.app')return null;
  return {userKey:'user:'+user.id,maybeUser:user};
}

export function accountPage(create){
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${create?'Create an account':'Sign in'} · Lekha</title><link rel="stylesheet" href="/account.css"></head>
  <body><main><a href="/" class="brand">lekha</a>
  <img src="/assets/buddy/island-hut.jpg" alt=""><small>Personal space</small>
  <h1>${create?'Make this goal yours':'Welcome back'}</h1>
  <p>${create?'Start a personal goal with a clean balance.':'Sign in to open your private history.'} Older guest records stay separate and aren’t imported.</p>
  <form id="account">
  ${create?'<label>Name<input name="name" required autocomplete="name" maxlength="70"></label>':''}
  <label>Email<input name="email" autocomplete="email" type="email" maxlength="254" required></label>
  <label>Password<input name="password" type="password" maxlength="256" autocomplete="${create?'new-password':'current-password'}" ${create?'minlength="12" placeholder="At least 12 characters"':''} required></label>
  <p role="alert" id="problem"></p><button>${create?'Create account':'Sign in'}</button></form>
  <a id="alternate" href="${create?'/login':'/signup'}">${create?'Already have an account? Sign in':'Create a new account'}</a>
  <a class="demo" href="/demo">Explore with sample money instead →</a>
  <p class="fine">Early access · Use sample figures. No bank connection or payments. Password recovery isn’t available yet.</p>
  </main><script src="/account.js" defer></script></body></html>`;
}
