import test from 'node:test';
import assert from 'node:assert/strict';
import {scenes,forecast,detect,retention} from '../public/future.mjs';
import {narration,storyVoice} from '../src/story.js';
import {parseVoiceUtteranceDeterministic as parse} from '../src/voiceParser.js';
const example={is_demo:true,goal_name:'PRIVATE GOAL',set_aside:{weekly:{spent_less_inr:280,moved_inr:250,taken_back_inr:50,corrections_inr:0,net_change_inr:200,decisions_this_week:1},retention:{checkins:[{eligible_paise:500000,reported_remaining_paise:495000,status:'some',checked_date_ist:'2026-12-28'}]}},next_milestone:{remaining_inr:50}};
test('Time Machine uses whole days and IST across year boundary',()=>{
 const now=Date.parse('2026-12-30T19:00:00Z');
 const rows=forecast(10000,4750,200,5000,2000,now);
 assert.deepEqual(rows.map(x=>x.delay),[0,10,25]);assert.equal(rows[0].date,'27 Jan 2027');
 assert.equal(forecast(500,800,100,200,50)[2].delay,0);
 assert.equal(forecast(501,500,100,99,0)[2].delay,0);
 assert.equal(forecast(500,0,0,50,0),null);assert.equal(forecast(500,0,2,1,2),null);
});
test('Film is private by default and never sends notes or goals',async()=>{
 const fields=JSON.stringify(scenes(example,false))+narration(example,false);
 assert.doesNotMatch(fields,/₹|PRIVATE|4950|280|250|99%/);
 const voice=await storyVoice(example,{show:'true',text:'unsafe'},'');
 assert.equal(voice.live,false);assert.doesNotMatch(voice.script,/unsafe|rupees/);
 assert.match(narration(example,true),/4950 rupees of 5000/);
});
test('A check-in is distinct from weekly cash flow',()=>{
 assert.equal(retention(example).percent,99);assert.equal(retention({}),null);
 const sc=scenes(example,true);assert.equal(sc[3][1],'₹200');
 const s=structuredClone(example);s.set_aside.retention.checkins[0].status='skip';assert.equal(retention(s),null);
 s.set_aside.retention.checkins[0].status='none';s.set_aside.retention.checkins[0].reported_remaining_paise=0;assert.equal(retention(s).percent,0);
 assert.equal(scenes({weekly_wrapped:{weekly_saved_inr:80,weekly_decisions:1}},true)[1][1],'₹80');
});
test('Only recognised charges become challenge suggestions',()=>{
 assert.deepEqual(detect('medical ₹999\nNetflix refund ₹120\nUber ₹52 ₹62'),[]);
 const lines=detect('Uber ₹80\nCab ₹170\nService charge 10% ₹20\nGST service charge ₹3');
 assert.deepEqual(lines.map(x=>x.total),[250,20]);assert.equal(lines[0].count,2);
});
test('Hindi cab should compare against transport, never lunch or missing data',()=>{
 assert.equal(parse('आज बस पर ₹31 और खाने पर ₹141 खर्च किए। कैब ली होती तो ₹311 लगते।').summary.avoided_spend_paise,28000);
 assert.equal(parse('Spent ₹141 on lunch. A cab would have cost ₹311.').summary.avoided_spend_paise,0);
});
