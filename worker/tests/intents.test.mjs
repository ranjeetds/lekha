import test from 'node:test';
import assert from 'node:assert/strict';
import {intent,runway,outcome} from '../public/intents.mjs';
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
