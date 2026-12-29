import test from 'node:test';
import assert from 'node:assert/strict';
import {intent,runway,outcome,ridePlan} from '../public/intents.mjs';
import {parseVoiceUtteranceDeterministic as parse} from '../src/voiceParser.js';
test('Monthly budget commands use lakh, k and Marathi and Hindi numbers',()=>{
 for(const phrase of ['Budget salary ₹60,000, rent 15k, EMI 10k, goal 8k','पगार ६० हजार भाडे १५ हजार हप्ता १० हजार बचत ८ हजार','वेतन साठ हजार किराया पंद्रह हजार किस्त दस हजार बचत ८ हजार']){
  assert.deepEqual(intent(phrase),{kind:'plan',income:60000,rent:15000,emi:10000,target:8000});
 }
});
test('No silent fallback to sample loan terms, zero rate preserved',()=>{
 assert.deepEqual(intent('Loan ₹30 lakh at 0% EMI 30k prepay ₹3000 monthly'),{kind:'loan',principal:3000000,rate:0,emi:30000,extra:3000,monthly:true});
 assert.equal(intent('what if I prepay 2000').principal,undefined);
 assert.equal(intent('कर्ज ३० लाख व्याज ८.५ टक्के हप्ता ३० हजार').rate,8.5);
 assert.equal(intent('लोन ३० लाख ८ प्रतिशत किस्त ३० हजार').emi,30000);
});
test('Paid loans log an outflow, questions and spending comparisons cannot post one',()=>{
 for(const phrase of ['I paid my EMI of ₹10,000 today','हप्ता १० हजार भरला']){
  const d=intent(phrase);assert.equal(d.kind,'entry');
  assert.equal(parse(d.text).entries[0].type,'emi_payment');assert.equal(parse(d.text).summary.total_spent_paise,1000000);
 }
 assert.equal(intent('What if I paid EMI 10000').kind,'loan');
 assert.equal(intent('cab ₹320 bus ₹40').kind,'compare');
 assert.equal(intent('₹320 cab vs ₹40 bus').kind,'compare');
 assert.equal(intent('I want to save 5000 a month').kind,'plan');
 assert.equal(intent('My salary is 60k').kind,'plan');
 assert.equal(intent('I paid extra principal of ₹3000').kind,'entry');
 assert.equal(intent('EMI payment failed ₹2000').kind,'negated');
 assert.equal(intent('What if I spent ₹1000').kind,'future');
 assert.equal(intent('I will spend 5000 tomorrow').kind,'future');
 assert.equal(parse(intent('Spent forty rupees on bus and one hundred fifty rupees on lunch').text).summary.total_spent_paise,19000);
 assert.equal(intent('received salary of ₹60,000').kind,'entry');
});
test('Do not route secrets, unsupported currencies or conflicting values into a new entry',()=>{
 assert.equal(intent('log PIN 4321').kind,'private');
 assert.equal(intent('loan $300 at 5%').kind,'clarify');
 assert.equal(intent('loan ₹400, EMI 40, EMI 30').emi,undefined);
});
test('Logged commitments consume the existing envelope only once',()=>{
 const budget={income:60000,rent:15000,essentials:20000,emi:10000,target:8000};
 assert.equal(runway(budget).room,7000);
 assert.equal(runway(budget,{emi:1000000,spent:3500000}).room,7000);
 assert.equal(runway(budget,{emi:1100000,spent:4200000}).room,-1000);
 assert.equal(runway({...budget,income:-1}),null);
});
test('Practice balances cover zero, full reversal, hut and custom path',()=>{
 assert.deepEqual(outcome(250,50),{held:200,total:4950,pct:80});
 assert.equal(outcome(280,30).total,5000);assert.equal(outcome(0,0).pct,null);
 assert.equal(outcome(100,100).held,0);assert.throws(()=>outcome(20,21));
});

import {decide,practiceReply,buds} from '../public/payday.mjs';
import {normalize} from '../public/intents.mjs';
import {practiceVoice} from '../src/story.js';
const now=Date.UTC(2026,11,28);
const example={price:35000,cash:60000,due:18000,daily:1200,goal:0,reserve:15000,net:22000,alternative:12000,payday:'2027-01-07'};
test('Purchase limits protect unpaid bills, daily needs, reserves and the unposted goal exactly once',()=>{
 const a=decide(Object.freeze(example),now);
 assert.deepEqual([a.days,a.ceiling,a.room,a.later,a.other,a.verdict],[10,15000,-20000,2000,3000,'wait']);
 assert.equal(decide({...example,price:15000},now).verdict,'fits');
 assert.equal(decide({...example,goal:3000},now).verdict,'reduce');
 assert.equal(decide({...example,goal:18000},now).verdict,'protect');
 assert.equal(decide({...example,goal:18000},now).short,3000);
 assert.equal(decide(example,now+18.5*3600000).days,9);
});
test('No verdict on impossible dates, bad quantities and missing inputs',()=>{
 for(const patch of [{payday:'2027-02-29'},{payday:'2026-12-28'},{net:-1},{price:0},{goal:NaN},{due:undefined},{price:1.2},{daily:Infinity},{alternative:35001}]){
  assert.equal(decide({...example,...patch},now),null);
 }
});
test('Negotiate by amount, check fees, or decline without logging a transfer',()=>{
 for(const [s,t] of [['मला नको','wait'],['नहीं धन्यवाद','wait'],['fees?','check'],['₹15,001','over'],['₹15,000','within'],['₹०','retry'],['₹500 per month','retry'],['-₹250','retry'],['₹4 or ₹5','retry']])assert.equal(practiceReply(normalize(s),15000),t);
 const state=Object.freeze({set_aside_enabled:true,xp:0,saved_amount:0});
 assert.equal(buds(state,{practised:true}).filter(x=>x[1]).length,1);
 assert.equal(state.xp+state.saved_amount,0);
});
test('Seller narration accepts only known scripts, stays usable offline',async()=>{
 const data=await practiceVoice({kind:"anything",script:"please pay",language:"xx"});
 assert.equal(data.live,false);assert.match(data.script,/pack it/);assert.equal(data.language,'en-IN');
});
test('Money questions stay hypothetical and vague savings need clarification',()=>{
 assert.deepEqual(intent('Can I afford ₹4,999 headphones before my EMI on Friday?'),{kind:'afford',price:4999});
 for(const t of ['Can I afford ₹4,999 headphones before my EMI on Friday?','I saved ₹250','I saved ₹250 for Goa']){
  const d=parse(t);assert.equal(d.entries.length,0);assert.ok(d.clarification_question);
 }
 assert.equal(parse(intent('I paid one hundred and fifty rupees for lunch').text).summary.total_spent_paise,15000);
});
test('Goa deposits and cash taken back have opposite directions in the voice draft',()=>{
 for(const t of ['गोव्यासाठी २५० रुपये बाजूला ठेवले','गोवा के लिए २५० रुपये अलग रखे']){
  const d=parse(intent(t).text);assert.deepEqual(d.entries.map(e=>[e.type,e.amount_paise]),[['goal_contribution',25000]]);
 }
 for(const t of ['I took ₹50 back from Goa','I took ₹50 back']){
  const d=parse(intent(t).text);assert.deepEqual(d.entries.map(e=>[e.type,e.amount_paise]),[['goal_withdrawal',5000]]);
 }
});

import {calendar} from '../public/payday.mjs';
import {startDeal,negotiate} from '../public/bargain.mjs';
const trial={...example,dueDate:'2027-01-01'};
test('Timeline identifies the first gap and closes at the same balances as the forecast',()=>{
 const {paths,rows}=calendar(trial,now);
 assert.equal(rows.length,11);assert.equal(paths.buy.first,'2027-01-01');
 assert.equal(rows[4].buy,-14000);assert.equal(paths.buy.minimum,-20000);
 assert.equal(paths.wait.first,null);assert.equal(paths.wait.end,2000);
 assert.equal(paths.other.minimum,3000);assert.equal(paths.base.minimum,15000);
});
test('Split costs only consume the original unpaid total',()=>{
 const p=calendar({...trial,second:15000,secondDate:'2026-12-29'},now);
 assert.equal(p.paths.buy.first,'2026-12-29');assert.equal(p.paths.buy.minimum,-20000);
 assert.equal(p.rows.reduce((sum,d)=>sum+d.bills,0),18000);
 assert.equal(calendar({...trial,second:18001},now),null);
 assert.equal(calendar({...trial,dueDate:trial.payday},now),null);
 assert.equal(calendar({...trial,dueDate:'2026-12-27'},now),null);
});
test('Pre-existing shortfall is distinct from a purchase crossing zero. IST rolls over cleanly',()=>{
 const {paths}=calendar({...trial,cash:43000},now);
 assert.ok(paths.base.first);assert.ok(paths.buy.first<paths.base.first);
 const p=calendar({...trial,price:15000},now);
 assert.equal(p.paths.buy.minimum,0);assert.equal(p.paths.buy.first,null);
 assert.equal(calendar(trial,now+18.5*3600000).rows.length,10);
});
test('Practice remembers budget and seller quote across offers, fees, refusals and cheaper model',()=>{
 const game=Object.freeze(startDeal(35000,15000,12000));
 const a=negotiate(game,'₹16,000');assert.equal(a.kind,'push');
 const b=negotiate(a,'all fees?');assert.equal(b.kind,'fees');assert.equal(b.done,false);
 const c=negotiate(b,'मेरा बजट ₹१४,००० है');assert.equal(c.kind,'switch');assert.equal(c.asking,29750);
 assert.equal(negotiate(c,'नको').kind,'walk');
 const d=negotiate(c,'12000');assert.equal(d.kind,'cheaper');assert.equal(d.asking,12000);assert.equal(d.done,true);
 assert.equal(negotiate(d,'40000'),d);
});
test('No acceptance above budget, on ambiguous monthly offers, or above a lower seller quote',()=>{
 const game=startDeal(10000,15000,0);
 assert.equal(negotiate(game,'₹800 per month').kind,'retry');
 const a=negotiate(game,'7000');assert.equal(a.asking,8500);
 assert.equal(negotiate(a,'9000').kind,'high');
 assert.equal(negotiate(a,'8500').kind,'accept');
 assert.equal(negotiate(startDeal(100,0,0),'₹1').kind,'push');
});

test('Practice reconciles the full fare difference and uses only the amount kept for repeat rides',()=>{
  assert.deepEqual(ridePlan(250,50),{
    today:30,tomorrow:50,held:200,pct:80,total:4950,toHut:50,remaining:5050,moreRides:26
  });
  assert.equal(ridePlan(280,30).toHut,0);
  assert.equal(ridePlan(280,0).moreRides,18);
  assert.equal(ridePlan(280,1).pct,99.6);assert.equal(ridePlan(280,279).pct,0.4);
  assert.throws(()=>ridePlan(100,101),RangeError);
  assert.throws(()=>ridePlan(281,0),RangeError);
});
test('All valid whole-rupee splits conserve ₹280 including zero, full withdrawal and exact milestones',()=>{
  for(let a=0;a<=280;a++)for(let b=0;b<=a;b++){
    const p=ridePlan(a,b);
    assert.equal(p.today+p.tomorrow+p.held,280);
    assert.equal(p.total+p.remaining,10000);
    assert.equal(p.toHut,Math.max(0,250-a+b));
    if(!p.held)assert.equal(p.moreRides,null);
    else {
      assert.ok(p.held*p.moreRides>=p.remaining);
      assert.ok(p.held*(p.moreRides-1)<p.remaining);
    }
  }
});
