import {setupCompanion} from './companion.mjs?v=18';
import {ridePlan} from './intents.mjs?v=22';
import {forecast,money,retention,detect,challengeFor,scenes} from './future.mjs';
import {film} from './reel.mjs';
const $=id=>document.getElementById(id);
const bridge=()=>window.__lekhaBridge;
const dialog=$('journey');
const tx=(id,t)=>$(id).textContent=t;
const state=()=>bridge()?.getState();
const close=()=>dialog.close();
let dispose=()=>{};
function show(kicker,title,body){
  dispose(); dispose=()=>{};
  tx('jKicker',kicker);tx('jTitle',title);
  $('jBody').innerHTML=body;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('jClose').focus({preventScroll:true});
}
dialog.onclose=()=>{dispose();dispose=()=>{}};
$('jClose').onclick=close;
const note=s=>s.is_demo?'Demo · simulated money':s.set_aside_enabled?'Reported by you':'Based on your logged progress';
function paint(s){
  const h=retention(s);
  tx('keptCard',h?'Kept at last check · '+money(h.held)+' of '+money(h.base)+' →':'How much do I still have? →');
}
function world(s){
  const stages=s.milestones;
  const current=Math.max(0,stages.findLastIndex(x=>x.unlocked));
  show('Your world · '+note(s),s.goal_name,`
    <img class="photo" id="jArt" alt=""><div class="path">${stages.map((m,i)=>'<button aria-label="Stage '+(i+1)+'">'+(i+1)+'</button>').join('')}</div>
    <small id="jLevel"></small><h3 id="jStage"></h3><p id="jNeed"></p>
    <div class="panel" id="jHint"></div><button class="primary" data-journey="time">See what changes my date →</button>`);
  const buttons=[...$('jBody').querySelectorAll('.path button')];
  function pick(i){
    const m=stages[i];
    buttons.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
    $('jArt').src=m.image; $('jArt').alt=m.title;
    tx('jLevel',i===current?'Your world today':m.unlocked?'Already reached':'Look ahead · preview');
    tx('jStage',m.title);
    tx('jNeed',money(m.threshold_inr)+' milestone · '+(m.unlocked?'Reached':money(m.remaining_inr)+' to go'));
    tx('jHint',['Every journey begins with one choice. Try comparing two fares.','Keep what fits your budget. A partial contribution counts too.','Take a moment to check what you still have.','Choose one purchase to sleep on this week.','Celebrate reaching the goal when you get here.'][i]);
  }
  buttons.forEach((b,i)=>b.onclick=()=>pick(i));pick(current);
}
function machine(s,trigger){
  const ask=bridge().getCurrentAsk();
  const fromAsk=trigger?.closest('#screen-ask')&&ask?.has_live_response;
  const price=fromAsk&&ask.spend_amount>0?Math.round(ask.spend_amount):5000;
  const alt=fromAsk&&ask.comparison_meta?.is_comparison?ask.comparison_meta.cheap_amount:Math.floor(price*.4);
  show('Money Time Machine · Estimate','What does it cost in days?',`
    <div class="month"><span id="planGoal"></span><span id="planSaved"></span></div>
    <p id="basis"></p>
    <div class="row"><label>Purchase ₹<input id="buy" type="number" min="0" max="10000000" required></label>
    <label>Alternative ₹<input id="alt" type="number" min="0" required></label></div>
    <label>Planned daily saving ₹<input id="pace" type="number" value="200" min="1" max="1000000" required></label>
    <input type="range" aria-label="Adjust daily saving" id="paceSlider" min="1" max="1000" value="200">
    <div id="dates" aria-live="polite"></div>
    <p>Starting tomorrow, at a steady daily pace. Each purchase uses money otherwise meant for this goal. No interest or borrowing modelled.</p>
    <button id="park" class="primary">Pause purchase for 48 hours</button>
    <p id="parkNote" role="status"></p><button id="leavePlan">Keep my plan unchanged</button>`);
  tx('planGoal',s.goal_name);tx('planSaved',money(s.saved_amount)+' / '+money(s.goal_target));
  tx('basis',note(s)+' · Edit the example amounts. This preview leaves your balance unchanged.');
  $('buy').value=price;$('alt').value=alt;
  const val=k=>$(k).valueAsNumber;
  function redraw(){
    const p=val('pace'),cost=val('buy');
    const rows=['pace','buy','alt'].every(k=>$(k).validity.valid)&&forecast(s.goal_target,s.saved_amount,p,cost,val('alt'));
    $('park').disabled=!rows||cost<50||cost>500000;
    tx('parkNote',rows&&(cost<50||cost>500000)?'Wishlist accepts ₹50 to ₹5,00,000.':'');
    $('paceSlider').max=Math.max(1000,p||1);$('paceSlider').value=p||1;
    if(!rows){tx('dates','Enter whole amounts, a positive daily saving and an alternative at or below the purchase price.');return}
    const extra=rows[2].delay;
    $('dates').innerHTML='<div class="panel warm"><small>Buying now</small><h3>'+(extra?extra.toLocaleString('en-IN')+' days later':'Same goal date')+'</h3></div>'+
      rows.map(({date,wait,delay},i)=>'<div class="stat"><span>'+['Skip purchase','Alternative','Buy now'][i]+'</span><b>'+date+(delay?' · +'+delay+'d':'')+'</b></div><div class="track"><i style="display:block;background:'+['#146349','#66a177','#df7c37'][i]+';width:'+100*wait/Math.max(1,rows[2].wait)+'%"></i></div>').join('');
  }
  for(const k of ['pace','buy','alt'])$(k).oninput=redraw;
  $('paceSlider').oninput=()=>{$('pace').value=$('paceSlider').value;redraw()};
  $('leavePlan').onclick=close;
  $('park').onclick=async e=>{
    const b=e.currentTarget;b.disabled=true;
    try{
      const result=await bridge().api('/api/buddy/wishlist',{method:'POST',body:JSON.stringify({item:'Time Machine · '+money(val('buy')),amount_inr:val('buy')})});
      if(!result.state?.wishlist?.some(x=>x.id===result.id))throw Error();
      bridge().setState(result.state);if(b.isConnected){close();bridge().showToast('Paused for 48 hours. Find it in Goals.')}
    }catch{if(b.isConnected){tx('parkNote','Could not confirm the pause. Check Goals before retrying.');b.disabled=false}}
  };
  redraw();
}
function kept(s){
  const w=s.set_aside?.weekly,h=retention(s);
  if(!w)return;
  show('This week · '+w.week_range_label,'What did I keep?',`
    <div class="panel"><small>Last balance check</small><h3 id="lastHeld"></h3><p id="lastDay"></p></div>
    ${[['Spent less',w.spent_less_inr],['Set aside',w.moved_inr],['Taken back',w.taken_back_inr],['Corrections',w.corrections_inr],['Net change',w.net_change_inr]].map(([k,v])=>'<div class="stat"><span>'+k+'</span><b>'+money(v)+'</b></div>').join('')}
    <p>${note(s)}. This week’s change can include withdrawals from older contributions. The check-in covers the entire goal.</p>
    <button id="checkNow" class="primary">Check my ${money(s.saved_amount)} balance</button><button class="reelLink" data-journey="film">▶ Play my week</button>`);
  tx('lastHeld',h?money(h.held)+' of '+money(h.base)+' · '+h.percent+'%':'Not checked yet');
  tx('lastDay',h?'As reported on '+h.day+'.':'A recorded contribution alone can’t tell us what remains.');
  $('checkNow').disabled=!(s.saved_amount>0);
  $('checkNow').onclick=()=>{close();window.LekhaSetAside.openRetentionSheet(s.set_aside.retention?.due_milestone_day||7)};
}
function guide(){
  let aside=250,back=50,preferredBack=50;
  function page(i){
    const {held,total,pct,today,tomorrow,toHut,remaining,moreRides}=ridePlan(aside,back);
    const nextRide=moreRides==null
      ? 'Try a different split when you have room.'
      : 'Keep '+money(held)+' each time and '+moreRides.toLocaleString('en-IN')+' more rides would cover the '+money(remaining)+' left for Goa.';
    const balance='Goa now has '+money(total)+'. '+(toHut?money(toHut)+' to the hut.':'The hut is yours.');
    const [title,math,copy,action]=[
      ['Where did my ₹280 go?','Two ways home','The cab costs ₹320. The bus costs ₹40. Which would you take?','Take the ₹40 bus'],
      ['You spent ₹280 less','How much for Goa?','Keep some room for today. Choose how much to set aside.','Simulate setting aside '+money(aside)],
      aside===0
        ? ['Keep the ₹280 available','Goa stays at ₹4,750','You left the full difference free for today. There’s nothing to take back tomorrow.','See my split']
        : [aside>=250?'Your beach hut is here':'A little closer to Goa','₹4,750 + '+money(aside)+' = '+money(4750+aside),'Imagine you needed some back tomorrow. How much would you use?','Check tomorrow’s balance'],
      [money(held)+' stayed with you',money(aside)+' − '+money(back)+' = '+money(held),(pct==null?'':('You kept '+pct+'% of this contribution. '))+balance,'Try this with Buddy']
    ][i];
    show('Practice only · '+(i+1)+' / 4',title,`<img alt="Goa island example" class="photo" src="/assets/buddy/${(i===2?aside>=250:i===3&&total>=5000)?'island-hut':'hero-goa'}.jpg">
      <div class="panel"><h3>${math}</h3><p>${copy}</p>
      ${i===3?`<details id="rideBreakdown"><summary style="cursor:pointer;font-weight:700;padding:12px 0">Where did all ₹280 go?</summary>
        <p>Available today <strong>${money(today)}</strong> · Taken back <strong>${money(tomorrow)}</strong> · Kept for Goa <strong>${money(held)}</strong></p>
        <p>${nextRide}</p></details>`:''}
      ${i===1||(i===2&&aside>0)?'<label>'+(i===1?'Set aside':'Use tomorrow')+' <output id="stepAmount"></output><input id="stepSlide" type="range" min="0" max="'+(i===1?280:aside)+'" value="'+(i===1?aside:back)+'"></label><p id="stepLeft" aria-live="polite"></p>':''}</div>
      <button class="primary" id="stepNext">${action} →</button>
      <div class="row"><button id="stepBefore">${i?'Back':'Take the cab'}</button>${i===3?'<button id="retrySplit">Try another split</button>':'<button data-journey="time">Time Machine</button>'}</div>
      ${i===0?'<button data-money="fare">Speak or type your own fares →</button>':i===3?'<button data-money="afford">Can I afford a new phone? →</button><div class="row"><button data-money="plan">Plan my month</button><button data-money="loan">Explore a loan</button></div>':''}
      <p>Sample timeline. No changes to your records.</p>`);
    if($('stepSlide')){
      $('stepSlide').oninput=()=>{
        const n=Number($('stepSlide').value);tx('stepAmount',money(n));
        if(i===1){aside=n;back=Math.min(preferredBack,n);tx('stepNext',n?'Simulate setting aside '+money(n)+' →':'Keep ₹280 available →')}
        else {preferredBack=n;back=n;}
        const plan=ridePlan(aside,back);
        $('stepSlide').setAttribute('aria-valuetext',money(n));
        tx('stepLeft',i===1?money(plan.today)+' left for today · Goa would reach '+money(4750+aside)
          :money(plan.held)+' still held · '+money(plan.total)+' in Goa');
      };$('stepSlide').oninput();
    }
    if(i===3) $('retrySplit').onclick=()=>page(1);
    $('stepBefore').onclick=()=>{
      if(i)return page(i-1);
      tx('jTitle','The cab fits today');
      $('jBody').innerHTML='<div class="panel"><h3>₹0 difference kept</h3><p>Time and comfort count too. Your goal stays at ₹4,750.</p></div><button class="primary" data-journey="guide">Compare again</button>';
    };
    $('stepNext').onclick=()=>{if(i<3)return page(i+1);close();bridge().switchTab('ask');bridge().askBuddy('₹320 cab vs ₹40 bus',false)};
  }page(0);
}
function open(key,trigger){
  const s=state();if(!s)return;
  if(key==='film'){
    show('Weekly film · '+note(s),'My week in Lekha','');
    dispose=film($('jBody'),s,bridge());return;
  }
  ({guide,world,time:machine,kept})[key]?.(s,trigger);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-journey]');if(b)open(b.dataset.journey,b)});
let first=true;
function refresh(){
  const s=state();if(!s)return;
  paint(s);
  if(first){
    first=false;resume();
    const key=location.hash.slice(1);
    if(['time','film','world','kept','guide'].includes(key))open(key);
  }
}
document.addEventListener('lekha:state',refresh);
refresh();
function challenge(item){
  const steps=[item.tip,'Pick a comfortable limit before you spend.','Compare two real prices.','Try the alternative if it fits your day.','Record only what you actually spent.','Review any money you set aside.','Check what remains and choose one habit to repeat.'];
  const key='lekha-week-v1:'+state().user_key;
  let done=[];
  try{const v=JSON.parse(localStorage.getItem(key));if(v?.title===item.title&&Date.now()-v.start<604800000)done=v.done}catch{}
  show('Seven-day challenge',item.title,steps.map((x,i)=>'<label class="stat"><span>Day '+(i+1)+' · '+x+'</span><input aria-label="Day '+(i+1)+' complete" type="checkbox" '+(done.includes(i)?'checked':'')+'></label>').join('')+'<p id="planStatus">One weekly challenge per account on this device. Only task completion is stored on this device. This never changes savings or XP.</p><button class="primary" id="acceptWeek">Keep this plan</button>');
  $('acceptWeek').onclick=()=>{
    try{const prev=JSON.parse(localStorage.getItem(key));
      const start=prev?.title===item.title&&Date.now()-prev.start<604800000?prev.start:Date.now();
      localStorage.setItem(key,JSON.stringify({title:item.title,tip:item.tip,start,done:steps.map((_,i)=>i).filter(i=>$('jBody').querySelectorAll('input')[i].checked)}));
      close();resume();
    }catch{tx('planStatus','Device storage is unavailable. No progress saved.')}
  };
}
function resume(){
  try{
    const plan=JSON.parse(localStorage.getItem('lekha-week-v1:'+state().user_key));
    if(!plan||Date.now()-plan.start>=604800000)return;
    const item=challengeFor(plan.title);if(!item)return;
    $('resumeWeek')?.remove();const b=document.createElement('button');b.id='resumeWeek';b.className='reelLink';b.textContent=item.title+' · '+plan.done.length+'/7 →';b.onclick=()=>challenge(item);$('challengeResume').append(b);
  }catch{}
}
$('runScannerBtn').onclick=()=>{
  const items=detect($('statementInput').value);
  const box=$('scannerResult');box.classList.remove('hidden');
  box.textContent=items.length?'Charges to review · Choose one challenge. These totals are expenses, not savings.':'No supported charges found. Try the sample with one ₹ amount per line.';
  for(const item of items){
    const b=document.createElement('button');b.className='reelLink';b.textContent=item.title+' · '+money(item.total)+' ('+item.count+') →';b.onclick=()=>challenge(item);box.append(b);
  }
};
setupCompanion(show,close);
