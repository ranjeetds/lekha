import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import worker from "./fixture-worker.mjs";
import { parseVoiceUtteranceDeterministic } from "../src/voiceParser.js";
import {
  simulateLoanSchedule,
  buildLoanPayoffPreview,
  comparePrepayVsSavings,
  computeDebtFreeSunrise,
} from "../src/loanEngine.js";

function createSqliteD1Adapter() {
  const sqlite = new DatabaseSync(":memory:");
  function wrapStmt(sql, params = []) {
    return {
      bind(...args) {
        return wrapStmt(sql, args);
      },
      async first() {
        const stmt = sqlite.prepare(sql);
        const row = stmt.get(...params);
        return row === undefined ? null : row;
      },
      async all() {
        const stmt = sqlite.prepare(sql);
        return { results: stmt.all(...params) };
      },
      async run() {
        const stmt = sqlite.prepare(sql);
        const info = stmt.run(...params);
        return { success: true, meta: { changes: Number(info.changes || 0) } };
      },
      _sql: sql,
      _params: params,
    };
  }
  return {
    sqlite,
    prepare(sql) {
      return wrapStmt(sql, []);
    },
    async batch(stmts) {
      sqlite.exec("BEGIN IMMEDIATE");
      try {
        const results = [];
        for (const s of stmts) {
          results.push(await s.run());
        }
        sqlite.exec("COMMIT");
        return results;
      } catch (err) {
        sqlite.exec("ROLLBACK");
        throw err;
      }
    },
  };
}

function makeEnv(db, flags = {}) {
  return {
    DB: db,
    SET_ASIDE_V2: flags.SET_ASIDE_V2 ?? "1",
    VOICE_ENTRIES_V1: flags.VOICE_ENTRIES_V1 ?? "1",
    LOAN_PREVIEW_V1: flags.LOAN_PREVIEW_V1 ?? "1",
    ASSETS: { fetch: async () => new Response("<html>ok</html>", { status: 200 }) },
  };
}

async function reqJson(env, method, pathUrl, { body = null, buddyKey = "user-vl-1" } = {}) {
  const headers = { "x-buddy-key": buddyKey };
  if (body !== null) headers["content-type"] = "application/json";
  const resp = await worker.fetch(
    new Request("https://lekha-preview.ranjeetrdhumal.workers.dev" + pathUrl, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
    }),
    env
  );
  const data = await resp.json().catch(() => ({}));
  return { status: resp.status, data };
}

// Extra local acceptance checks. Uses the existing preview's SQLite adapter.
// Execute from worker/ with node --test tests/lekha-acceptance.test.mjs
const parse = parseVoiceUtteranceDeterministic;
const inputs = {outstanding_principal_inr:3000000,annual_rate_pct:8.5,current_emi_inr:30000,next_payment_date:'2027-01-31'};
test('Plans are never committable completed expenses',()=>{
 const r=parse('I will pay ₹500 tomorrow');
 assert.equal(r.can_commit && r.entries.some(e=>e.type==='expense'&&e.factual_status==='completed'),false,JSON.stringify(r.entries));
});
test('Counts are not rupees. Two coffees at ₹120 each cost ₹240 or require clarification',()=>{
 const r=parse('I bought 2 coffees for ₹120 each');
 assert.ok((r.needs_clarification&&!r.can_commit)||r.summary.total_spent_paise===24000, JSON.stringify(r.summary));
});
test('Two actual expenses and one explicitly hypothetical cab fare',()=>{
 const r=parse('I spent ₹40 on bus and ₹150 on lunch instead of a ₹320 cab');
 assert.ok((r.needs_clarification&&!r.can_commit)||(r.summary.total_spent_paise===19000&&r.summary.avoided_spend_paise===28000),JSON.stringify(r.summary));
});
async function fixture(){
 const db=createSqliteD1Adapter(),env=makeEnv(db);
 const get=async()=> (await reqJson(env,'GET','/api/buddy/state')).data;
 const post=(suffix,body)=>reqJson(env,'POST','/api/voice/'+suffix,{body});
 assert.equal((await get()).saved_amount,0);
 return {get,post,db};
}
test('Voice correction of a linked contribution is handled explicitly or rejected',async()=>{
 const {get,post}=await fixture();
 const move=await post('commit',{batch_id:'one',entries:parse('I moved ₹280 to Goa').entries});
 assert.equal(move.data.state.saved_amount,280);
 const corrected=await post('correct',{entry_id:move.data.committed_entries[0].id,new_amount_paise:14000});
 const state=await get();
 if([400,409,422].includes(corrected.status))return assert.equal(state.saved_amount,280);
 assert.equal(corrected.status,200);
 assert.equal(state.saved_amount,140,'If correction succeeds, the reported goal and voice record must agree. Otherwise request separate correction.');
});
test('A rejected withdrawal cannot become a completed voice entry',async()=>{
 const {post,db}=await fixture();
 const r=await post('commit',{batch_id:'empty',entries:[{type:'goal_withdrawal',amount_paise:8000,factual_status:'completed'}]});
 const count=db.sqlite.prepare("SELECT count(*) AS n FROM voice_entries WHERE status='active' AND entry_type='goal_withdrawal'").get().n;
 assert.equal(count,0,'HTTP '+r.status+' with '+count+' active withdrawals on an empty goal');
 assert.ok([400,409,422].includes(r.status));
});
test('Forced local failure of a voice write rolls back the whole operation',async()=>{
 const {db,post,get}=await fixture();
 db.sqlite.exec("CREATE TRIGGER fail_voice BEFORE INSERT ON voice_entries BEGIN SELECT RAISE(ABORT, 'test insertion failed'); END;");
 let resp;
 try {resp=await post('commit',{batch_id:'two',entries:parse('I moved ₹280 to Goa').entries});} catch {}
 assert.ok(!resp||resp.status>=400||!resp.data.ok);
 assert.equal((await get()).saved_amount,0,'A rejected voice batch must leave the balance unchanged');
});
test('A comparison cannot silently make a ₹280 payment below the ₹5,000 minimum',()=>{
 const v={...inputs,extra_once_paise:28000,min_prepayment_paise:500000,horizon_months:1};
 assert.equal(simulateLoanSchedule(v).reason,'below_lender_minimum');
 const c=comparePrepayVsSavings(v);
 if(!c.ok)return;
 const z=c.scenarios.zero;
 assert.equal(z.prepay.remaining_loan_balance_paise,z.build_savings.remaining_loan_balance_paise);
});
test('Known prepayment fee has to change net worth or cause an explicit unsupported result',()=>{
 const v={...inputs,extra_once_paise:1000000,horizon_months:12};
 const a=comparePrepayVsSavings({...v,prepayment_fee_bps:0});
 const b=comparePrepayVsSavings({...v,prepayment_fee_bps:200});
 assert.equal(a.ok,true);
 if(!b.ok)return;
 assert.ok(b.scenarios.zero.net_worth_advantage_prepay_paise < a.scenarios.zero.net_worth_advantage_prepay_paise,'A 2% fee produced the same result as zero fees');
});
test('Cash reserve is protected from the risky return scenario',()=>{
 const c=comparePrepayVsSavings({...inputs,current_liquid_savings_inr:50000,emergency_reserve_target_inr:50000,horizon_months:12,adverse_return_pct:-4});
 assert.equal(c.ok,true);
 for(const p of ['prepay','build_savings']){
  const actual=c.scenarios.adverse[p].ending_liquid_assets_paise;
  assert.ok(actual>=5000000,p+' has only ₹'+actual/100+' from a ring-fenced ₹50,000 reserve');
 }
});

import vm from "node:vm";
import {computeWeeklyWrapped,computeNextMilestone} from "../src/buddy.js";
const readUi = file => fs.readFileSync("public/" + file,"utf8");

test("A reset request cannot remove a personal goal or its history",async()=>{
  const env=makeEnv(createSqliteD1Adapter());
  const call=body=>reqJson(env,"POST","/api/buddy/state",{body,buddyKey:"user:protected"});
  assert.equal((await call({goal_name:"Home",goal_target:74000})).status,200);
  assert.equal((await call({reset_demo:true})).status,403);
  const {data}=await reqJson(env,"GET","/api/buddy/state",{buddyKey:"user:protected"});
  assert.equal(data.goal_target,74000);
  assert.equal(data.goal_name,"Home");
});

test("Five goal presets, custom target handoff and first thresholds match the server",()=>{
  const window={};
  vm.runInNewContext(readUi("goals.js"),{window});
  const {items,read,art}=window.LekhaGoals;
  assert.equal(items.length,5);
  for(const item of items){
    const params=new URLSearchParams({world:item.id,target:8400});
    const value=read(params);
    assert.equal(value.target,8400);
    assert.equal(value.id,item.id);
    assert.equal(computeNextMilestone(0,8400,value.id).threshold_inr,item.id==="goa"?4200:2100);
    assert.notEqual(art(value.id),art(value.id,.5));
  }
  assert.equal(read(new URLSearchParams("goal=Emergency+Buffer&target=Infinity")).target,25000);
  assert.equal(read(new URLSearchParams("world=phone")).target,35000);
});

test("One active day never creates a pace forecast and singular saving days read correctly",()=>{
  const now=Date.parse("2026-12-24T10:00:00Z");
  const rows=[21,22,23].map(d=>({created_at:"2026-12-"+d+"T09:00:00Z",amount_inr:200}));
  assert.match(computeWeeklyWrapped(rows.slice(0,1),200,800,now).projected_days,/three days/);
  assert.match(computeWeeklyWrapped(rows,600,800,now).projected_days,/1 saving day at/);
});

test("The private story preview and download mask rupees and exclude habit and goal names",()=>{
  const code=readUi("app.js");
  const scope={fmtInr:n=>"₹"+n};
  vm.runInNewContext(code.slice(code.indexOf("  function computeWrappedStats"),code.indexOf("  function openWrappedModal")),scope);
  const state={goal_name:"private goal",goal_target:12000,saved_amount:250,weekly_wrapped:{weekly_top_habit:"private purchase",weekly_saved_inr:280}};
  for(const enabled of [true,false]){
    state.set_aside_enabled=enabled;
    state.set_aside={weekly:{moved_inr:250}};
    const f=scope.storyFields(state,false);
    assert.equal(f.weekAmount,"Hidden");
    assert.equal(f.progress,"Hidden");
    assert.doesNotMatch([f.heading,f.subtitle,f.pace,f.habit].join(" "),/private|₹/);
    assert.equal(scope.storyFields(state,true).weekAmount,enabled?"₹250":"₹280");
  }
  const png=code.slice(code.indexOf("async function downloadWrappedPng"),code.indexOf("a.download ="));
  assert.match(png,/storyFields/);
  assert.doesNotMatch(png,/s\.goal_name|stats\.topHabit|fmtInr\(/);
});

test("All mobile navigation destinations exist exactly once in both shells",()=>{
  for(const file of ["app.html","demo.html"]){
    const html=readUi(file);
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual([...new Set(ids)],ids);
    const tabs=[...html.matchAll(/data-tab="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(tabs,["home","activity","island","play"]);
    for(const id of [...tabs,"ask"]) assert.ok(ids.includes("screen-"+id));
    for(const id of ["openBuddy","typeBuddy","activityWeekly","retryLoad","wrappedShowAmountsChk"]) assert.ok(ids.includes(id));
    assert.equal(ids.includes("freshDemo"),file==="demo.html");
    const screen = id => html.split('id="screen-'+id+'"')[1].split("</section>")[0];
    assert.match(screen("ask"),/class="composer"[\s\S]*id="askKbdBtn"/);
    assert.match(screen("home"),/id="challengeResume"/);
    assert.doesNotMatch(screen("home"),/data-journey="(film|time)"|id="(gardenOpen|missions)"/);
    assert.match(screen("island"),/id="gardenOpen"/);
    assert.match(screen("play"),/id="missions"[\s\S]*id="loanPayoffAccordion"[\s\S]*id="statementInput"/);
    assert.match(screen("activity"),/data-journey="film"/);
    assert.equal(html.split('data-journey="film"').length,2);
  }
});

test("Setup carries a renamed Marathi emergency fund through D1 and retries a failed save without losing guest history",async()=>{
  const env=makeEnv(createSqliteD1Adapter());
  const profile=new Map([["lekha_demo_key","demo:keep"]]);
  const elements={};
  const node=()=>({
    children:[],dataset:{},setAttribute(){},append(...kids){this.children.push(...kids)},
    querySelector(){return {focus(){}}},validity:{valid:true},
    get valueAsNumber(){return Number(this.value)}
  });
  for(const [,id] of readUi("onboarding.html").matchAll(/\bid="([^"]+)"/g)) elements[id]=node();
  elements.voice.options=[{value:"mr-IN"}];
  elements.tone.value="calm";
  const location={search:"?world=emergency&target=25000&lang=mr-IN",assign(p){this.next=p}};
  const window={scrollTo(){}};
  let offline=true;
  const ctx=vm.createContext({document:{getElementById:id=>elements[id],createElement:node},
    crypto,location,URLSearchParams,window,confirm:()=>true,
    localStorage:{getItem:k=>profile.get(k),setItem:(k,v)=>profile.set(k,v)},
    fetch:async(url,init)=>{
      if(offline && init.method==="POST") return new Response(null,{status:503});
      return worker.fetch(new Request("https://example.org"+url,init),env);
    }});
  for(const script of ["goals.js","setup.js"]) vm.runInContext(readUi(script),ctx);
  elements.next.onclick();
  assert.equal(elements.milestone.textContent,"₹6,250");
  elements.name.value="Rainy day";
  const submit=()=>elements.details.onsubmit({preventDefault(){}});
  await submit();
  assert.equal(location.next,undefined);
  assert.equal(profile.has("lekha_app_key"),false);
  assert.equal(elements.save.disabled,false);
  offline=false;
  await submit();
  assert.equal(location.next,"/app");
  const key=profile.get("lekha_app_key");
  assert.match(key,/^user:/);
  const {data}=await reqJson(env,"GET","/api/buddy/state",{buddyKey:key});
  assert.equal(data.world_theme,"emergency");
  assert.equal(data.language,"mr-IN");
  assert.equal(data.goal_name,"Rainy day");
  assert.equal(data.saved_amount,0);
  assert.equal(profile.get("lekha_demo_key"),"demo:keep");
  elements.amount.value=27000;
  await submit();
  assert.equal(profile.get("lekha_app_key"),key);
  assert.equal((await reqJson(env,"GET","/api/buddy/state",{buddyKey:key})).data.goal_target,27000);
});

test("Sample-only rollout keeps existing personal accounts on the original ledger",async()=>{
  const env=makeEnv(createSqliteD1Adapter(),{SET_ASIDE_V2:"demo",VOICE_ENTRIES_V1:"demo",LOAN_PREVIEW_V1:"demo"});
  for (const buddyKey of ["user:personal","demo:tester"]) {
    const sample=buddyKey.startsWith("demo:");
    const {data:s}=await reqJson(env,"GET","/api/buddy/state",{buddyKey});
    assert.equal(s.voice_entries_enabled,sample);
    assert.equal(s.loan_preview_enabled,sample);
    assert.equal(s.set_aside_enabled,sample);
    assert.equal(s.saved_amount,sample?4750:0);
    assert.equal((await reqJson(env,"GET","/api/voice/entries",{buddyKey})).status,sample?200:404);
  }
});

test("Side actions preserve the set-aside balance and zero cannot create a phantom decision",async()=>{
  const env=makeEnv(createSqliteD1Adapter());
  const post=(route,body)=>reqJson(env,"POST","/api/buddy/"+route,{buddyKey:"demo:actions",body});
  const invalid=await post("save",{confirmed:true,amount:0});
  assert.equal(invalid.status,400);
  const first=await post("save",{confirmed:true,amount:280,source:"Bus"});
  assert.equal(first.data.state.saved_amount,4750);
  assert.equal(first.data.celebration_subhead,"No money moved");
  assert.equal(first.data.state.weekly_story.money_set_aside_this_week_inr,first.data.state.set_aside.weekly.moved_inr);
  for(const [route,body] of [["commitment",{amount:60,source:"Coffee"}],["wishlist",{item:"Headphones",amount:1000}],["mission/reroll",{}],["statement-missions",{text:"Service Charge ₹120"}]]){
    const {data,status}=await post(route,body);
    assert.equal(status,200,route);
    assert.equal(data.state.set_aside_enabled,true,route);
    assert.equal(data.state.voice_entries_enabled,true,route);
    assert.equal(data.state.saved_amount,4750,route);
  }
});

test("Decision prompts localise the actual cheaper price, including free fares", () => {
  const els = { askPrimaryCta: {}, buddyImpactPill: {} };
  const state = {set_aside_enabled:true,language:"hi-IN"};
  const window = {__lekhaBridge:{getState:()=>state}};
  const document = {readyState:"loading",addEventListener(){},getElementById:id=>els[id]};
  vm.runInNewContext(readUi("set-aside.js"),{window,document});
  const ask = window.LekhaSetAside.onAskResult;
  const fare = {save_amount:280,utterance:"₹320 bus vs ₹40 metro",comparison_meta:{is_comparison:true,cheap_amount:40}};
  ask(fare);
  assert.equal(els.askPrimaryCta.textContent,"हाँ, मैंने ₹40 वाला विकल्प चुना");
  assert.match(els.buddyImpactPill.textContent,/₹280.*₹40/);
  state.language = "mr-IN";
  ask({...fare,comparison_meta:{is_comparison:true,cheap_amount:0}});
  assert.equal(els.askPrimaryCta.textContent,"हो, मी ₹0 चा पर्याय निवडला");
  state.language = "en-IN";
  ask(fare);
  assert.equal(els.askPrimaryCta.textContent,"Yes, I chose the ₹40 option");
  ask({save_amount:0,decision_type:"no_difference"});
  assert.equal(els.askPrimaryCta.disabled,true);
});

test('Repeated check-ins never add balance snapshots and a skipped check stays unknown',async()=>{
 const env=makeEnv(createSqliteD1Adapter()),buddyKey='demo:check-series';
 const post=(path,body)=>reqJson(env,'POST','/api/'+path,{buddyKey,body});
 const start=await reqJson(env,'GET','/api/buddy/state',{buddyKey});
 const eligible=start.data.saved_amount;
 assert.ok(eligible>0);
 for(const [i,status] of ['all','some','all','skip'].entries()){
   const r=await post('set-aside/retention-checkin',{status,milestone_day:7,remaining_inr:eligible-50,idempotency_key:'ck'+i});
   assert.equal(r.status,200);
   const s=r.data.state;
   assert.equal(s.saved_amount,i===0?eligible:eligible-50);
   assert.equal(s.weekly_story.money_still_reported_held_inr,i===3?null:s.saved_amount);
 }
 const reply=await post('buddy/story-voice',{show:false,language:'hi-IN'});
 assert.equal(reply.data.live,false);
 assert.doesNotMatch(reply.data.script,/rupees/);
});

test("Explicit English overrides a Hindi question and no goal is projected before choosing an amount",async()=>{
  const env=makeEnv(createSqliteD1Adapter());
  const {data}=await reqJson(env,"POST","/api/buddy/ask",{buddyKey:"demo:lang-override",body:{
    language:"en-IN",explicit_language:true,text:"₹320 की कैब लूँ या ₹40 की बस?"
  }});
  assert.equal(data.language,"en-IN");
  assert.equal(data.save_amount,280);
  assert.match(data.reply_text,/₹280/);
  assert.doesNotMatch(data.reply_text+data.goal_impact_text,/5,?030|unlock|[ऀ-ॿ]/i);
});

test("A custom amount replaces the preset and one explicit demo confirmation produces one receipt",async()=>{
  const env=makeEnv(createSqliteD1Adapter()),buddyKey="demo:custom-amount";
  const saved=await reqJson(env,"POST","/api/buddy/save",{buddyKey,body:{amount:280,confirmed:true,source:"Bus"}});
  let state=saved.data.state,tab="",calls=0;
  const els={};
  for(const [,id] of readUi("demo.html").matchAll(/\bid="([^"]+)"/g)) {
    els[id]={dataset:{},style:{},classList:{toggle(){},add(){},remove(){}},focus(){},querySelector(){return null},
      setAttribute(name,val){this[name]=val},addEventListener(name,fn){this[name]=fn},
      get valueAsNumber(){return this.value?Number(this.value):NaN}};
  }
  state.language="hi-IN";
  els.askLangSelect.value="en-IN";
  const window={__lekhaBridge:{getState:()=>state,setState:s=>state=s,switchTab:t=>tab=t,showToast:assert.fail,
    api:async(path,opts)=>{
      assert.equal(path,"/api/set-aside/contributions");
      calls++;
      const r=await reqJson(env,"POST",path,{buddyKey,body:JSON.parse(opts.body)});
      assert.equal(r.status,200);return r.data;
    }}};
  const document={readyState:"complete",getElementById:id=>els[id],querySelectorAll:()=>[]};
  vm.runInNewContext(readUi("set-aside.js"),{window,document});
  window.LekhaSetAside.openSetAsideConfirmSheet({decisionId:saved.data.save_id,amount:280});
  assert.equal(els.saOtherContinueBtn.disabled,true);
  assert.doesNotMatch(els.saConfirmPreviewLine.textContent,/5,?030/);
  els.saChoiceFullBtn.click();
  els.saChoiceOtherBtn.click();
  assert.equal(els.saChoiceFullBtn["aria-pressed"],"false");
  assert.equal(els.saChoiceOtherBtn["aria-pressed"],"true");
  for(const value of ["","-1","281","0","1.5","250"]){
    els.saOtherInput.value=value;
    els.saOtherInput.input({target:els.saOtherInput});
    assert.equal(els.saOtherContinueBtn.disabled,value!=="250");
  }
  assert.equal(els.saOtherContinueBtn.textContent,"Simulate setting aside ₹250");
  assert.equal(state.saved_amount,4750);
  await Promise.all([els.saOtherContinueBtn.click(),els.saOtherContinueBtn.click()]);
  assert.equal(calls,1);assert.equal(tab,"home");assert.equal(state.saved_amount,5000);
  assert.match(els.saLastConfirmBanner.textContent,/₹280.*₹250.*₹30.*₹5,000/);
});

test("An authenticated manual report shows its receipt on Today and Activity uses the IST date", async()=>{
  const db=createSqliteD1Adapter(),env=makeEnv(db),buddyKey="user-ui-report";
  const saved=await reqJson(env,"POST","/api/buddy/save",{buddyKey,body:{amount:280,confirmed:true,source:"Sample bus"}});
  assert.equal(saved.status,200);
  await db.prepare("UPDATE buddy_saves SET created_at=? WHERE id=?").bind("2026-12-28 18:31:00",saved.data.save_id).run();
  let state=saved.data.state,tab="ask",calls=0;
  assert.equal(state.is_demo,false);
  const els={};
  for(const [,id] of readUi("app.html").matchAll(/\bid="([^"]+)"/g)){
    els[id]={dataset:{},style:{},classList:{toggle(){},add(){},remove(){}},focus(){},querySelector(){return null},
      addEventListener(name,fn){this[name]=fn}};
  }
  const window={__lekhaBridge:{getState:()=>state,setState:s=>state=s,switchTab:t=>tab=t,showToast:()=>{},
    api:async(path,opts)=>{
      calls++;
      const r=await reqJson(env,"POST",path,{buddyKey,body:JSON.parse(opts.body)});
      assert.equal(r.status,200);return r.data;
    }}};
  const document={readyState:"complete",getElementById:id=>els[id],querySelectorAll:()=>[]};
  vm.runInNewContext(readUi("set-aside.js"),{window,document});
  window.LekhaSetAside.openReturnSheet({amount:280,decisionIds:[saved.data.save_id]});
  assert.equal(state.saved_amount,0);
  await Promise.all([els.saReturnMovedBtn.click(),els.saReturnMovedBtn.click()]);
  assert.equal(calls,1);assert.equal(tab,"home");assert.equal(state.saved_amount,280);
  assert.match(els.saLastConfirmBanner.textContent,/₹280/);
  assert.equal(state.saves_history[0].date_ist,"2026-12-29");
});

import {quote,display,reservedQuote} from "../public/offers.mjs";

test("Monthly and annual early-access quotes match each region and available plan",()=>{
  for (const [region,plan,month,year,saving] of [
    ["IN","plus","₹199","₹1,499",37],["IN","family","₹349","₹2,999",28],
    ["US","plus","$7.99","$59.99",37],["GB","plus","£6.99","£49.99",40]
  ]){
    for(const [cycle,expected] of [["monthly",month],["annual",year]]){
      const q=quote(region,plan,cycle);
      assert.equal(display(q.amount,q.currency),expected);
      assert.equal(q.saving,saving);
      assert.equal(quote(region,"free",cycle).amount,0);
    }
  }
  assert.equal(quote("GB","family","annual"),null);
  assert.equal(quote("US","family","monthly"),null);
});

test("New reservations preserve old founder rates and ignore client-supplied prices",async()=>{
  const db=createSqliteD1Adapter(),env=makeEnv(db),email="sample@example.invalid";
  const signup=body=>reqJson(env,"POST","/api/waitlist",{body:{email,...body}});
  const us=await signup({plan:"plus",region:"US",billing_cycle:"annual",amount:1});
  assert.equal(us.status,200);
  assert.equal(us.data.offer.amount,5999);
  const id="wlt_"+"a".repeat(32);
  db.sqlite.prepare("INSERT INTO early_access_waitlist (id,email,plan,billing_cycle) VALUES (?,?,?,?)").run(id,email,"plus","annual");
  const current=await signup({plan:"family",region:"IN",billing_cycle:"annual"});
  assert.equal(current.status,200);
  const rows=db.sqlite.prepare("SELECT * FROM early_access_waitlist ORDER BY rowid").all();
  assert.deepEqual(rows.map(r=>reservedQuote(r).amount),[5999,79900,299900]);
  assert.equal(reservedQuote({id,plan:"family",billing_cycle:"monthly"}).amount,19900);
  assert.equal(reservedQuote({id,plan:"family",billing_cycle:"annual"}).amount,149900);
  assert.equal(reservedQuote({id,plan:"plus",billing_cycle:"monthly"}).amount,9900);
  for (const body of [{region:"GB",plan:"family"},{region:"XX"},{version:"v1"},{billing_cycle:"weekly"}]){
    assert.equal((await signup(body)).status,400);
  }
  assert.equal(db.sqlite.prepare("SELECT COUNT(*) AS n FROM early_access_waitlist").get().n,3);
  db.sqlite.exec("CREATE TRIGGER fail_waitlist BEFORE INSERT ON early_access_waitlist BEGIN SELECT RAISE(FAIL, 'test failure'); END");
  assert.equal((await signup({plan:"plus"})).status,503);
});

test("Pricing offers a free demo and only posts to the waitlist",()=>{
  const markup=readUi("pricing.html"),script=readUi("pricing.mjs");
  assert.match(markup,/href="\/demo#guide"/);
  assert.match(markup,/Free beta &amp; judge demo/);
  assert.doesNotMatch(markup+script,/checkout|stripe|razorpay|upi:\/\/|paymentrequest|cc-number|₹99\b|₹799\b/i);
  assert.deepEqual([...script.matchAll(/fetch\(([^,]+)/g)].map(m=>m[1]),['"/api/waitlist"']);
  assert.doesNotMatch(readUi("demo.html"),/pricing\.mjs|checkout|stripe|razorpay|upi:\/\//i);
});

test("Price controls activate together and keep card, market and waitlist in sync",async()=>{
  const html=readUi("pricing.html"), ids={},cycles=[],picks=[];
  for(const [,tag] of html.matchAll(/<(\w+ [^>]+)>/g)){
    const id=tag.match(/\bid="([^"]+)"/)?.[1];
    const el={dataset:{},disabled:/\bdisabled\b/.test(tag),classList:{toggle(){}},
      setAttribute(){},addEventListener(n,f){this[n]=f},scrollIntoView(){},focus(){}};
    if(id)ids[id]=el;
    const c=tag.match(/data-cycle="([^"]+)"/)?.[1],p=tag.match(/data-plan="([^"]+)"/)?.[1];
    if(c){el.dataset.cycle=c;cycles.push(el)}
    if(p){el.dataset.plan=p;picks.push(el)}
  }
  const fields=[ids.market,ids.waitlistPlan,ids.waitlistEmail,ids.waitlistSubmitBtn,...cycles,...picks];
  assert.ok(fields.every(el=>el.disabled));
  ids.market.value="IN";ids.waitlistPlan.value="plus";
  const document={getElementById:k=>ids[k],querySelectorAll:k=>k==="[data-cycle]"?cycles:picks};
  let sent;
  const fetch=async(url,opts)=>{sent=[url,JSON.parse(opts.body)];return {ok:true,json:async()=>({ok:true})}};
  vm.runInNewContext(readUi("pricing.mjs").replace(/^import .*?;/,""),{quote,display,document,fetch,navigator:{},window:{addEventListener(){}}});
  assert.ok(fields.every(el=>!el.disabled));
  assert.equal(ids.priceLoading.hidden,true);
  cycles[1].click();picks[1].click();
  assert.equal(ids.selection.textContent,"Family · INR ₹2,999/year");
  ids.market.value="US";ids.market.change();
  assert.equal(ids.familyCard.hidden,true);
  assert.equal(ids.selection.textContent,"Lekha Plus · USD $59.99/year");
  cycles[0].click();ids.market.value="GB";ids.market.change();
  assert.equal(ids.plusPrice.textContent,"£6.99");
  ids.waitlistEmail.value="test@example.invalid";
  await ids.waitlistForm.submit({preventDefault(){}});
  assert.deepEqual(sent,["/api/waitlist",{email:"test@example.invalid",region:"GB",billing_cycle:"monthly",plan:"plus",version:"v2"}]);
  assert.match(ids.waitlistStatus.textContent,/No subscription/);
});

test("Personal cash flow excludes other profiles and does not migrate the goal ledger",async()=>{
 const env=makeEnv(createSqliteD1Adapter(),{SET_ASIDE_V2:"demo",VOICE_ENTRIES_V1:"1",LOAN_PREVIEW_V1:"1"});
 const buddyKey="user:trail";
 for(const [i,t] of ["I paid my EMI of ₹10,000 today","I received salary ₹60,000","I spent ₹250 today"].entries()){
   const {data}=await reqJson(env,"POST","/api/voice/commit",{buddyKey,body:{batch_id:'flow_'+i,entries:parse(t).entries}});
   assert.equal(data.ok,true,JSON.stringify(data.error));
 }
 const {data:s}=await reqJson(env,"GET","/api/buddy/state",{buddyKey});
 assert.equal(s.set_aside_enabled,false);assert.equal(s.saved_amount,0);
 assert.equal(s.month_flow.emi,1000000);assert.equal(s.month_flow.income,6000000);assert.equal(s.month_flow.spent,25000);
 assert.equal((await reqJson(env,"GET","/api/buddy/state",{buddyKey:'demo:trial'})).data.month_flow.count,0);
});

test('Live model cannot turn an undecided fare comparison into an extra spend',async t=>{
 const env={...makeEnv(createSqliteD1Adapter()),SARVAM_API_KEY:'unit-test'};
 t.mock.method(globalThis,'fetch',async url=>Response.json(String(url).includes('chat/completions')?
   {choices:[{message:{content:JSON.stringify({decision_type:'extra_cost',reply_text:'You spent ₹280 extra',primary_cta_label:'Wrong direction',save_amount:0})}}]}:{}));
 for(const text of ['₹320 cab vs ₹40 bus','₹40 bus or ₹320 cab?','₹320 की कैब लूं या ₹40 बस?']){
   const {data:r}=await reqJson(env,'POST','/api/buddy/ask',{buddyKey:'demo:direction',body:{text,language:'en-IN'}});
   assert.equal(r.sarvam_live,true);
   assert.equal(r.decision_type,'saving');assert.equal(r.extra_cost_amount,0);
   assert.equal(r.save_amount,280);assert.equal(r.primary_action_type,'confirm_saving');
   assert.doesNotMatch(r.reply_text,/spent ₹280 extra/);assert.notEqual(r.primary_cta_label,'Wrong direction');
 }
 const {data:extra}=await reqJson(env,'POST','/api/buddy/ask',{body:{text:'How much extra for ₹320 cab vs ₹40 bus?'}});
 assert.equal(extra.decision_type,'extra_cost');
});

import actualWorker from "../src/index.js";
function authHarness(){
  const db=createSqliteD1Adapter(),env=makeEnv(db,{SET_ASIDE_V2:"demo"});
  const call=(path,payload,cookie='',extra={})=>actualWorker.fetch(new Request('https://preview.test'+path,{
    headers:{'x-buddy-key':'user:old-guest',...(cookie?{cookie}:{}),'Content-Type':'application/json',...extra},
    method:payload?'POST':'GET',body:payload?JSON.stringify(payload):undefined
  }),env);
  return {call,db};
}
const accountInfo={email:'synthetic@example.test',password:'local-only-fixture',name:'Sample'};
const sessionCookie=r=>r.headers.get('set-cookie').split(';')[0];
test('Unauthenticated browser identifiers cannot claim personal companion, export, voice, loan or set-aside data',async()=>{
 const {call}=authHarness();
 for(const path of ['/api/buddy/state','/api/buddy/export.csv','/api/voice/entries','/api/loans','/api/set-aside/metrics'])assert.equal((await call(path)).status,401,path);
 assert.equal((await call('/api/auth/demo',{})).status,410);
 const sample=await (await call('/api/buddy/state',null,'',{'x-buddy-key':'demo:synthetic'})).json();
 assert.equal(sample.saved_amount,4750);assert.equal(sample.authenticated_user,null);
});
test('Actual Worker and SQL isolate owners, reject cross-site writes, keep the sample free, and revoke expired and logged-out sessions',async()=>{
 const {call,db}=authHarness();
 const signup=await call('/api/auth/signup',accountInfo);
 assert.equal(signup.status,200);assert.match(signup.headers.get('set-cookie'),/HttpOnly; Secure; SameSite=Lax/);
 const a=sessionCookie(signup),b=sessionCookie(await call('/api/auth/signup',{...accountInfo,email:'second@example.test'}));
 const state=async(cookie,key)=> (await call('/api/buddy/state',null,cookie,{'x-buddy-key':key})).json();
 const first=await state(a,'user:other');
 assert.equal(first.authenticated_user?.email,accountInfo.email);assert.equal(first.saved_amount,0);
 assert.equal(first.user_key,'user:'+first.authenticated_user.id);
 const wish={item:'Sample phone',amount_inr:35000};
 assert.equal((await call('/api/buddy/wishlist',wish,a,{origin:'https://different.test'})).status,403);
 const saved=await (await call('/api/buddy/wishlist',wish,a)).json();
 assert.equal(saved.state.wishlist[0].amount_inr,35000);assert.equal(saved.state.saved_amount,0);
 const second=await state(b,first.user_key);
 assert.notEqual(second.user_key,first.user_key);assert.equal(second.wishlist.length,0);
 const sample=await state(a,'demo:synthetic');assert.equal(sample.authenticated_user,null);assert.equal(sample.saved_amount,4750);
 assert.equal((await call('/api/auth/logout',{},a)).status,200);
 assert.equal((await call('/api/buddy/state',null,a)).status,401);
 const fresh=sessionCookie(await call('/api/auth/login',accountInfo));
 assert.equal((await state(fresh,'user:ignored')).wishlist.length,1);
 db.sqlite.exec("UPDATE sessions SET expires_at='2001-01-01T00:00:00Z'");
 assert.equal((await call('/api/buddy/state',null,fresh)).status,401);
});
test('Account endpoints reject short passwords and apply the Cloudflare IP limit',async()=>{
 const {call}=authHarness();
 for(let i=0;i<19;i++){
 const r=await call('/api/auth/signup',{...accountInfo,password:'short'},'',{'CF-Connecting-IP':'192.0.2.22'});
 assert.equal(r.status,i<18?400:429);
 }
});
