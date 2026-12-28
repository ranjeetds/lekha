import {decide,indiaDay,dateLabel,buds} from './payday.mjs?v=16';
import {plot} from './calendar.mjs?v=16';
import {money} from './future.mjs';
import {negotiate,startDeal,lines} from './bargain.mjs?v=16';

const $=id=>document.getElementById(id);
const put=(id,value)=>$(id).textContent=value;
const labels={cash:'Cash available now',due:'Unpaid bills + EMIs',daily:'Essentials per day',goal:'Still due for my goal',reserve:'Protected reserve',net:'Free cash added on payday'};
const field=(id,label)=>'<label>'+label+'<input type="number" min="0" max="999999999" step="1" required inputmode="numeric" placeholder="₹" id="cost_'+id+'"></label>';
const demo=()=>({price:35000,cash:60000,due:18000,dueDate:indiaDay(Date.now()+4*86400000),daily:1200,goal:0,reserve:15000,net:22000,alternative:12000,payday:indiaDay(Date.now()+10*86400000)});
const signed=n=>n<0?money(-n)+' short':money(n)+' left';
const fx=(a,b)=>'<div class="row">'+a+b+'</div>';
const skillKeys=['plan','afford','talk','weekly','kept'];
export function setupChoices({show,close,state,bridge,read,save,talk,closeVoice,plan}){
  let deal,session=null,recordingReply=false,playing=null;
  let speaking=null;
  function quiet(){
    if(playing)playing.pause();
    playing=null;
    if(speaking){speaking=null;window.speechSynthesis?.cancel()}
  }
  function deviceVoice(){
    const line=$('pitch').textContent;
    const unavailable=()=>put('audioState','Audio unavailable. Continue with the text above.');
    try{
      const engine=window.speechSynthesis;
      if(!engine||!window.SpeechSynthesisUtterance)return unavailable();
      quiet();
      if(!engine.getVoices().length)return unavailable();
      const u=speaking=new SpeechSynthesisUtterance(line);
      const local=engine.getVoices().filter(v=>v.localService&&/^en[-_]/i.test(v.lang));
      u.voice=local.find(v=>v.lang==='en-IN')||local[0]||null;
      u.lang=u.voice?.lang||'en-IN';
      put('audioState','Trying device voice…');
      const timeout=setTimeout(()=>{
        if(speaking===u){quiet();unavailable()}
      },4000);
      u.onstart=()=>{clearTimeout(timeout);if(speaking===u)put('audioState','Device voice · English')};
      u.onend=()=>{clearTimeout(timeout);if(speaking===u){speaking=null;put('audioState','Device voice · English')}};
      u.onerror=()=>{clearTimeout(timeout);if(speaking===u){speaking=null;unavailable()}};
      engine.speak(u);
    }catch{quiet();unavailable()}
  }
  function refresh(){
    const s=state();if(!s)return;
    const items=buds(s,read()),count=items.filter(x=>x[1]).length;
    put('gardenCount',count+' / '+items.length);
    $('budField').innerHTML=items.map(([,done],i)=>'<span class="bud '+(done?'open':'')+'" style="--i:'+i+'"></span>').join('');
  }
  let clock=null;
  function trial(){
    if(!state()?.is_demo)return;
    show('Volunteer test · Sample money','Can the phone wait?',
      '<div class="pScene"><img id="challengeArt" alt=""></div><p>A seller offers you a ₹35,000 phone. Your EMI is due soon.</p><ol><li>Find the first day buying now would leave you short.</li><li>Try the seller challenge. Make a counteroffer or walk away.</li><li>Check whether your goal balance changed.</li></ol>'+
      '<button class="primary" id="startTrial">Start the timer →</button><p>Try without help. No signup or real money. Timing stays in this page. You can copy a short result to share yourself. Closing the test ends it.</p>');
    $('challengeArt').src=state().current_island.image;
    $('startTrial').onclick=()=>{clock=performance.now();open()};
  }
  function finish(){
    const seconds=Math.max(1,Math.round((performance.now()-clock)/1000));
    clock=null;quiet();
    show('Volunteer test · '+seconds+' seconds','What changed?',
      '<p>After practising with the seller, how much did Lekha add to your goal?</p><div class="row"><button id="zero">₹0</button><button id="more">Some money</button><button id="unsure">Unsure</button></div>'+
      '<p id="answer" role="status"></p><div id="shareResult" hidden><p>Share this in the Discord thread if you like. Add your device, language and where you got stuck. No personal amounts or recordings.</p><p id="reportLine"></p><button class="primary" id="reportCopy">Copy my result</button><button id="showGarden">Explore my garden →</button></div>');
    for(const id of ['zero','more','unsure'])$(id).onclick=()=>{
      for(const key of ['zero','more','unsure'])$(key).disabled=true;
      put('answer','₹0. The seller challenge is practice. Your goal and XP stayed unchanged.');
      put('reportLine','Lekha · seller test · '+seconds+'s · '+deal.turn+' replies · '+(deal.kind==='walk'?'waited':'agreed in practice')+' · balance answer '+({zero:'₹0',more:'some money',unsure:'unsure'})[id]);
      $('shareResult').hidden=false;
      $('reportCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('reportLine').textContent);put('reportCopy','Copied')}catch{put('reportCopy','Select and copy the result above')}};
      $('showGarden').onclick=garden;
    };
  }
  $('jClose').addEventListener('click',()=>{clock=null});
  $('journey').addEventListener('cancel',()=>{clock=null});
  function garden(){
    quiet();const s=state(),items=buds(s,read());
    show('My world · habit garden','What made it grow?',
    '<div class="pScene"><img id="worldArt" alt=""><div class="flowers" aria-hidden="true">'+$('budField').innerHTML+'</div></div>'+
    '<p id="progressLine"></p><div id="gardenActions"></div><p>Flowers recognise actions. They never add rupees or XP. Check-ins reflect what you report. Plans and practice are kept in this browser.</p>');
    $('worldArt').src=s.current_island?.image||$('homeHeroImg').src;
    put('progressLine',s.goal_name+' · '+money(s.saved_amount)+' of '+money(s.goal_target)+(s.is_demo?' · Sample money':''));
    for(const [label,done,next,k] of items){
      if(!skillKeys.includes(k))continue;
      const b=document.createElement('button');
      b.textContent=(done?'✿  ':'○  ')+label+' · '+next+' →';
      b.onclick=()=>{close();if(k==='plan')plan();else if(k==='talk')talk();else if(k==='afford')open();else if(k==='kept')$('keptCard').click();else{bridge().switchTab('activity');$('weeklyStoryCard').scrollIntoView({block:'center'})}};
      $('gardenActions').append(b);
    }
  }
  function open(draft={},back=false){
    quiet();closeVoice();recordingReply=false;
    const s=state(),p=read().plan,example=s.is_demo;
    if(!back){
      // A spoken question without a price must not inherit the sample price.
      session=example?demo():{};
      if(draft.kind==='afford'){session.price=draft.price;session.alternative=example&&draft.price===35000?12000:0}
      if(p&&(!example||draft.usePlan)){
        session.net=Math.max(0,p.income-p.rent-p.emi-p.essentials-p.target);
        session.goal=p.target;session.linked=true;
      }
    }
    show(example?'Practice · sample figures':'Personal · estimate in ₹','Can I afford it?',
      '<div class="pScene"><img id="costArt" alt=""><span id="pTag"></span></div>'+
      fx(field('price','Purchase price'),field('alternative','Cheaper option'))+
      '<div class="panel" id="verdict" aria-live="polite"><small id="decisionKicker"></small><h3 id="buyAnswer"></h3><p id="costNote"></p><div id="costRows"></div></div>'+
      '<div class="panel" id="daily"></div>'+
      '<button id="practise" class="primary">Try the seller challenge →</button>'+
      '<div class="row"><button id="costHold">Pause for 48h</button><button id="costSpeak">Ask by voice</button></div>'+
      '<p id="holdNote" role="status"></p>'+
      '<details id="costInputs"><summary>Review cash & payday</summary><p id="cashContext"></p>'+
      fx(field('cash',labels.cash),field('due',labels.due))+
      fx(field('daily',labels.daily),field('goal',labels.goal))+
      fx(field('reserve',labels.reserve),'<label>Next payday<input type="date" id="cost_payday" required></label>')+
      '<label>When are bills due?<input type="date" id="cost_dueDate"></label>'+
      '<details><summary>Split bills across two dates</summary><p>Part of the unpaid total above, never an extra charge.</p>'+
      fx(field('second','Second bill amount'),'<label>Second due date<input type="date" id="cost_secondDate"></label>')+'</details>'+
      field('net',labels.net)+'<p>Use take-home pay after covering the next cycle’s bills, essentials and goal. Enter 0 if unsure. Assumes funds arrive on time.</p>'+
      '<div id="costMath"></div></details>'+
      '<p id="covered"></p><p>Whole rupees · No bank connection. Changing an estimate never logs a transaction.</p>');
    $('costArt').src=s.current_island?.image||$('homeHeroImg').src;
    put('pTag',s.goal_name+' · '+money(s.saved_amount)+(example?' simulated':' logged'));
    $('cost_payday').min=indiaDay(Date.now()+86400000);
    $('cost_payday').max=indiaDay(Date.now()+366*86400000);
    $('cost_price').min=1;
    session.dueDate??=indiaDay();session.secondDate??=indiaDay();session.second??=0;
    const ids=['second','dueDate','secondDate','price','alternative',...Object.keys(labels),'payday'];
    for(const k of ids){const el=$('cost_'+k);el.value=session[k]??'';el.oninput=draw}
    put('cashContext','Start with cash after past spending. Count only costs still due before payday. Keep the reserve separate from your goal.'+(session.linked?' Check the suggested payday surplus from your monthly plan.':''));
    put('covered',(example?'Editable example. ':'')+(session.linked?'Monthly plan linked. ':'')+'Your existing goal balance stays untouched.');
    $('costInputs').open=!example||!!session.linked;
    if(!example)$('practise').parentElement.insertBefore($('costInputs'),$('verdict'));
    $('costSpeak').onclick=()=>talk(example?'Can I afford a ₹35,000 phone before my EMI?':'');
    const held=new Set((s.wishlist||[]).filter(w=>w.status==='cooling'&&w.item.startsWith('Purchase check · ')&&Date.parse(w.expires_at)>Date.now()).map(w=>w.amount_inr));
    let current;
    function draw(){
      for(const k of ids){const el=$('cost_'+k);session[k]=el.type==='date'?el.value:el.valueAsNumber}
      for(const name of ['dueDate','secondDate']){
        const el=$('cost_'+name);el.min=indiaDay();el.max=session.payday?indiaDay(Date.parse(session.payday)-86400000):'';
      }
      const r=current=decide(session);
      $('daily').hidden=!r;
      if(r)plot(session);
      $('practise').disabled=!r;
      const paused=held.has(session.price);
      $('costHold').textContent=paused?'Paused ✓':'Pause for 48h';
      $('costHold').disabled=paused||!r||session.price<50||session.price>500000;
      put('holdNote',!paused&&r&&$('costHold').disabled?'The 48-hour list accepts ₹50 to ₹5,00,000.':'');
      $('costRows').replaceChildren();$('costMath').replaceChildren();
      $('verdict').classList.toggle('warm',!!r&&r.verdict!=='fits');
      if(!r){
        put('decisionKicker','Check your inputs');put('buyAnswer','A few details first');
        put('costNote','Enter a price and a lower alternative (0 to skip). Fill every cash amount and choose a future payday within a year.');return;
      }
      const date=dateLabel(session.payday);
      put('decisionKicker',money(r.ceiling)+' available until '+date);
      put('buyAnswer',({fits:'It fits today',wait:'Wait until '+date,reduce:'Try a lower price',protect:'Cover essentials first'})[r.verdict]);
      put('costNote',r.short?'The current plan is already short by '+money(r.short)+' before this purchase.':r.gap?'Buying today would use '+money(r.gap)+' of protected money or require borrowing.':'Your bills, essentials, goal and reserve are covered in this estimate.');
      for(const [label,left] of [['Buy now',r.room],['Buy on payday',r.later],[session.alternative?'Choose '+money(session.alternative):'Skip this time',r.other]]){
        const row=document.createElement('div');row.className='stat';
        const b=document.createElement('b');b.textContent=signed(left);b.className=left<0?'negative':'positive';row.append(label,b);$('costRows').append(row);
      }
      put('costMath',money(session.cash)+' cash − '+money(r.committed)+' protected = '+signed(r.free)+'. Includes '+r.days+' days × '+money(session.daily)+' for essentials. On payday add '+money(session.net)+'.');
    }
    $('practise').onclick=()=>pressure(current);
    $('costHold').onclick=async e=>{
      const btn=e.currentTarget;btn.disabled=true;
      const amount=session.price;if(held.has(amount))return;held.add(amount);
      try{
        const res=await bridge().api('/api/buddy/wishlist',{method:'POST',body:JSON.stringify({item:'Purchase check · '+money(amount),amount_inr:amount})});
        if(!res.state?.wishlist?.some(x=>x.id===res.id))throw Error();
        bridge().setState(res.state);
        if(btn.isConnected&&session.price===amount){btn.textContent='Paused ✓';put('holdNote',money(amount)+' paused in Goals. No savings credited.')}
      }catch{held.delete(amount);if(btn.isConnected){put('holdNote','Could not verify. Check Goals before retrying.');btn.disabled=false}}
    };
    draw();
  }
  function pressure(r,response){
    quiet();const s=state();
    deal=response===undefined?startDeal(session.price,r.ceiling,session.alternative):negotiate(deal,response);
    const {limit,kind,asking,bid,turn,done,other}=deal;
    const above=asking>limit?' · '+money(asking-limit)+' above your limit':' · within your limit';
    const advice={
      offer:'How would you respond?',
      fees:'The price includes delivery. Decide using the full amount.',
      push:'That offer is '+money(Math.max(0,(bid||0)-limit))+' over budget. Splitting a payment won’t lower its total.',
      high:'You offered more than the seller asked. Try a lower amount.',
      retry:'Try one total amount, request the full price or say you’ll wait.',
      switch:'Your '+money(bid||0)+' bid fits. The seller offers a different model for '+money(other)+'. Compare its features before deciding.',
      counter:'Your offer of '+money(bid||0)+' brought the price down to '+money(asking)+'.',
      firm:'The seller is holding at '+money(asking)+'. Decide whether it is worth it.',
      walk:'You protected your budget by waiting. Revisit the choice on payday.',
      accept:'You agreed on '+money(asking)+' in practice. That leaves '+money(limit-asking)+' of your limit.',
      cheaper:'The alternative fits with '+money(limit-asking)+' to spare. Check what you give up.'
    };
    show('Practice · '+(turn?'Reply '+turn:'No real purchase'),done?'How you handled it':'The offer ends today',
      '<div class="pScene"><img id="sellerArt" alt=""><span id="pTag"></span></div>'+
      '<div class="panel"><small>Shopkeeper · practice</small><h3 id="pitch"></h3><p id="limitLine"></p><button id="listenPitch">Hear the seller</button><p id="audioState" aria-live="polite"></p></div>'+
      '<p id="response" role="status"></p>'+
      (done?'<button class="primary" id="keepBloom">Collect a practice flower</button>':
        '<label>Your reply<input id="counter" maxlength="150" placeholder="My limit is…"></label><div class="row"><button id="counterSpeak">Speak a reply</button><button id="counterSend">Try reply →</button></div>'+
        (kind==='switch'?'<button id="swap">Try the '+money(other)+' alternative</button>':'')+
        '<button id="walk" class="primary">I’ll wait and decide later</button><button id="fees">What’s the total with all fees?</button>')+
      '<div class="row"><button id="tryAgain">Start over</button><button id="toPrices">Back to prices</button></div><p>Practice only. No seller is contacted. The flower adds no money or XP.</p>');
    $('sellerArt').src=s.current_island?.image||$('homeHeroImg').src;
    put('pTag',money(asking)+' offer · '+money(limit)+' limit');
    put('pitch',lines[kind]);
    put('limitLine',limit?'Total '+money(asking)+above:'There’s no room in this budget today. Practise saying no.');
    put('response',advice[kind]);
    $('listenPitch').onclick=async e=>{
      const btn=e.currentTarget;btn.disabled=true;put('audioState','Preparing Buddy’s voice…');
      try{
        const reply=await bridge().api('/api/buddy/practice-voice',{method:'POST',body:JSON.stringify({kind,language:s.language}),signal:AbortSignal.timeout(12000)});
        if(!btn.isConnected||!$('journey').open)return;
        if(!reply.live||!reply.audio)throw Error();
        quiet();playing=new Audio('data:audio/wav;base64,'+reply.audio);await playing.play();
        if(btn.isConnected&&$('journey').open)put('audioState','Bulbul · '+reply.language+' · '+reply.script);
      }catch{if(btn.isConnected&&$('journey').open)deviceVoice()}
      finally{btn.disabled=false}
    };
    if(done&&clock!=null){
      put('keepBloom','Finish timed test →');
      $('keepBloom').onclick=finish;
    }else if(done)$('keepBloom').onclick=()=>{
      if(save({practised:true})){refresh();garden()}
    };
    else{
      if($('swap'))$('swap').onclick=()=>pressure(r,String(other));
      $('walk').onclick=()=>pressure(r,'wait');
      $('fees').onclick=()=>pressure(r,'fees');
      $('counterSend').onclick=()=>pressure(r,$('counter').value);
      $('counter').onkeydown=e=>{if(e.key==='Enter')$('counterSend').click()};
      $('counterSpeak').onclick=()=>{
        quiet();recordingReply=r;talk();
        $('voiceTypedInput').value='';$('voiceTypedInput').dispatchEvent(new Event('input'));
        $('voiceTypedInput').placeholder='I’ll wait, thanks.';
        put('voiceModalTitle','Practise your reply');put('voiceParseBtn','Try my reply');
        $('quickSamples').hidden=true;$('voiceDemoPresetBtn').hidden=true;
        put('voiceStatusNote','Practice only. This won’t log a transaction.');
      };
    }
    $('tryAgain').onclick=()=>pressure(r);
    $('toPrices').onclick=()=>open({},true);
  }
  const oldPlaceholder=$('voiceTypedInput').placeholder;
  function resetMic(){
    recordingReply=false;put('voiceModalTitle','Talk to Buddy');put('voiceParseBtn','Review draft');
    $('voiceTypedInput').placeholder=oldPlaceholder;
    if(state())$('quickSamples').hidden=$('voiceDemoPresetBtn').hidden=!state().is_demo;
  }
  $('voiceCloseBtn').addEventListener('click',()=>{if(recordingReply){clock=null;$('voiceTypedInput').value='';resetMic()}});
  $('journey').addEventListener('close',quiet);
  $('gardenOpen').onclick=garden;
  $('affordOpen').onclick=()=>open();
  
  return {open,refresh,garden,trial,reply(raw){
    if(!recordingReply)return false;
    const r=recordingReply;
    resetMic();$('voiceTypedInput').value='';closeVoice();pressure(r,raw);return true;
  }};
}
