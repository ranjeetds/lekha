import {intent,runway} from './intents.mjs?v=16';
import {money} from './future.mjs';

const $=id=>document.getElementById(id);
const bridge=()=>window.__lekhaBridge;
const state=()=>bridge()?.getState();
import {setupChoices} from './decision.mjs?v=17';
const examples={
  afford:'Can I afford a ₹35,000 phone before my EMI?',
  fare:'₹320 cab vs ₹40 bus',
  emi:'I paid my EMI of ₹10,000 today',
  budget:'Monthly budget, salary ₹60,000, rent ₹15,000, EMI ₹10,000, essentials ₹20,000, goal ₹8,000',
  loan:'Home loan ₹30 lakh at 8.5%, EMI ₹30,000, prepay ₹3,000 monthly'
};
const fields={income:'Take-home income',rent:'Rent',emi:'All EMIs',essentials:'Other spending',target:'Goal contribution'};
const key=()=> 'lekha:trail:'+(state().user_key||bridge().getGuestKey())+':'+(state().month_flow?.month||new Date().toISOString().slice(0,7));
function read(){
  try{return JSON.parse(localStorage.getItem(key()))||{}}catch{return {}}
}
function save(updates){
  try{localStorage.setItem(key(),JSON.stringify({...read(),...updates}));paint();return true}
  catch{bridge().showToast('Device storage unavailable. Nothing saved.');return false}
}
function paint(){
  const s=state();if(!s)return;
  $('missions').hidden=!s.voice_entries_enabled;
  $('quickSamples').hidden=!s.is_demo;
  $('voiceDemoPresetBtn').hidden=!s.is_demo;
  document.dispatchEvent(new Event('lekha:blooms'));
  const {plan,estimated}=read();
  const progress=[Boolean(s.month_flow?.count),Boolean(plan),Boolean(estimated)];
  $('questCount').textContent=progress.filter(Boolean).length+' / 3';
  $('questTitle').textContent=progress.every(Boolean)?'Trail complete · this month':'This month’s money trail';
  document.querySelectorAll('.questMarks button').forEach((b,i)=>b.classList.toggle('earned',progress[i]));
}
export function setupCompanion(show,close){
  function talk(sample=''){
    close();
    window.LekhaVoiceLoan.openVoiceModal();
    const input=$('voiceTypedInput');
    if(sample){
      input.value=sample;
      input.dispatchEvent(new Event('input'));
      $('voiceStatusNote').textContent='Edit the example or tap Review draft. No money moves.';
    }
    input.closest('.sheet-card').scrollTop=0;
  }
  function plan(draft){
    closeVoice();
    const s=state(),a=s.month_flow, old=read().plan;
    const p=draft?{...old,...draft}:old||(s.is_demo?intent(examples.budget):{income:a?.income?a.income/100:undefined,emi:a?.emi?a.emi/100:0,rent:0,essentials:0,target:0});
    show((s.is_demo?'Practice · ':'')+'This month in ₹','Make room for your goal',
      '<p id="source"></p><form id="monthly">'+Object.entries(fields).map(([k,label],i)=> 
      (i%2===0?'<div class="row">':'')+'<label>'+label+'<input id="p_'+k+'" type="number" required step="1" min="0" max="999999999" inputmode="numeric" placeholder="Enter ₹ or 0"></label>'+(i%2||i===4?'</div>':'')).join('')+
      '<div class="panel" aria-live="polite"><h3 id="free"></h3><p id="projection"></p></div><div id="actuals"></div>'+
      '<p>Income is a forecast. Spending and loan payments use their planned amounts or the higher amount logged in each group. Transfers and refunds are excluded. Only confirmed entries appear below the forecast.</p>'+
      '<button class="primary">Save plan on this device</button></form>'+
      '<div class="row"><button data-money="talk">Talk to Buddy</button><button data-money="loan">Explore payoff</button></div>'+
      (old?'<button data-money="afford">Check a purchase with my saved plan →</button>':'')+
      '<p>This month’s plan stays in this browser. It earns a trail check only. No funds or XP change.</p>'+(old?'<button id="forgetPlan">Remove plan</button>':''));
    $('source').textContent=draft?.review?'Check the total of all EMIs. We used the higher of your planned total and this EMI. Add other loans if needed.':draft?'Check what I heard. Fill missing amounts or enter 0.':old?'Your saved plan · edit any amount.':s.is_demo?'Example budget · change any number.':'Start from logged income and loan payments. Review every estimate.';
    $('actuals').textContent=a?'Logged this month · Income '+money(a.income/100)+' · Spending '+money(a.spent/100)+' · Loan payments '+money(a.emi/100):'Monthly entries unavailable. Showing plan only.';
    for(const k in fields)$('p_'+k).value=Number.isSafeInteger(p[k])?p[k]:'';
    const values=()=>Object.fromEntries(Object.keys(fields).map(k=>[k,$('p_'+k).valueAsNumber]));
    function draw(){
      const v=values(),r=runway(v,a||{});
      $('free').textContent=!r?'Complete your plan':money(Math.abs(r.room))+(r.room<0?' short this month':' left after your goal');
      $('free').parentElement.classList.toggle('warm',!!r&&r.room<0);
      const gap=Math.max(0,s.goal_target-s.saved_amount);
      $('projection').textContent=!r?'Use whole rupees.':r.room<0?'Review your costs or adjust the goal before committing more.':gap&&v.target?'At '+money(v.target)+' a month, about '+Math.ceil(gap/v.target)+(gap<=v.target?' month to ':' months to ')+s.goal_name+' from today’s logged progress. No returns assumed.':'Your plan is separate from your goal balance.';
    }
    $('monthly').oninput=draw;draw();
    $('monthly').onsubmit=e=>{
      e.preventDefault();const v=values();if(!runway(v)||!save({plan:v}))return;
      close();bridge().switchTab('home');bridge().showToast('Monthly plan saved · trail updated');
    };
    if(old)$('forgetPlan').onclick=()=>{if(save({plan:null})){close();bridge().showToast('Plan removed. Entries kept.')}};
  }
  function loan(draft){
    closeVoice();close();bridge().switchTab('play');
    const box=$('loanPayoffAccordion'),plan=read().plan;
    if(!state().loan_preview_enabled)return bridge().showToast('Loan preview unavailable');
    box.open=true;
    const r=plan&&runway(plan,state().month_flow||{});
    $('loanContext').textContent=(draft?'Review what I heard. Check the date, loan type and terms. ':state().is_demo?'Editable example. ':'Check your lender statement. ')+(r?'Monthly plan shows '+money(Math.abs(r.room))+(r.room<0?' short. ':' left. '):'')+'An estimate never records a payment.';
    if(draft){
      for(const [k,v] of Object.entries({Principal:draft.principal,Emi:draft.emi,Rate:draft.rate,OneOff:draft.monthly?0:draft.extra??0,Recurring:draft.monthly?draft.extra:0,RevisedEmi:'',FeePct:'',MinPrepay:0}))$('loan'+k+'Input').value=v??'';
      $('loanRepeatMonthlyToggle').checked=draft.monthly;
      $('loanStructureSelect').selectedIndex=0;
      $('loanPreviewOutput').classList.add('hidden');$('loanCompareOutput').classList.add('hidden');
    }
    requestAnimationFrame(()=>box.scrollIntoView({block:'start'}));
  }
  function closeVoice(){if(!$('voiceEntryModal').classList.contains('hidden'))window.LekhaVoiceLoan.closeVoiceModal()}
  const choices=setupChoices({show,close,state,bridge,read,save,talk,closeVoice,plan});
  document.addEventListener('lekha:blooms',choices.refresh);
  window.lekhaEntryText=t=>intent(t).text||t;
  window.lekhaRoute=(raw,source)=>{
    const d=intent(raw);
    if(source==='talk'&&choices.reply(raw))return true;
    if(d.kind==='afford'){choices.open(d);return true}
    if(d.kind==='negated'){if(source==='talk')$('voiceStatusNote').textContent='Nothing recorded. Tell me only what went through.';else bridge().showToast('Nothing recorded. Tell me only what went through.');return true}
    if(d.kind==='private'||d.kind==='clarify'||d.kind==='future'){
      const note=d.kind==='future'?'That sounds like a plan. Try “budget” or log it once paid.':d.kind==='private'?'Remove identifiers, PINs and account details.':'Use positive INR amounts in digits. Give one amount per item.';
      if(source==='talk')$('voiceStatusNote').textContent=note;else bridge().showToast(note);
      return true;
    }
    if(d.kind==='unknown'&&source==='talk'&&/[?？]/.test(raw)){
      $('voiceStatusNote').textContent='Try a price comparison, a budget, a loan or a completed payment. No entry created.';return true;
    }
    if(d.kind==='plan'){plan(d);return true}
    if(d.kind==='loan'){loan(d);return true}
    if(source==='ask'&&d.kind==='entry'&&state()?.voice_entries_enabled){talk(raw);window.LekhaVoiceLoan.parseVoiceText(raw);return true}
    if(source==='talk'&&d.kind==='compare'){
      closeVoice();bridge().switchTab('ask');bridge().askBuddy(raw,false);return true;
    }
    return false;
  };
  $('voiceTypedInput').addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('voiceParseBtn').click()}
  });
  document.addEventListener('lekha:logged',()=>{
    $('voiceTypedInput').value='';
    const next=$('voiceNextStep');next.hidden=false;
    next.onclick=()=>plan();
  });
  $('questPlan').onclick=()=>plan();
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-money],[data-try]');if(!b||!state())return;
    if(b.dataset.money==='afford')choices.open({usePlan:true});
    else if(b.dataset.try)talk(examples[b.dataset.try]);
    else if(b.dataset.money==='fare')talk(examples.fare);
    else if(b.dataset.money==='talk')talk();
    else if(b.dataset.money==='loan')loan();
    else if(b.dataset.money==='plan')plan();
  });
  // A voluntary, month-scoped loan snapshot. Never infer repayment from a forecast.
  const loanTerms=['loanPrincipalInput','loanRateInput','loanEmiInput','loanNextDateInput','loanRateTypeSelect','loanBorrowerSelect','loanMinPrepayInput','loanFeePctInput'];
  const remember=document.createElement('div');
  remember.innerHTML='<button class="reelLink" id="recallLoan">Load saved terms</button><button class="reelLink" id="removeTerms">Forget terms</button>';
  $('loanContext').after(remember);
  function refreshMemo(){remember.hidden=!read().terms}
  $('recallLoan').onclick=()=>{
    const terms=read().terms;if(!terms)return;
    for(const id of loanTerms)$(id).value=terms[id]??'';
    $('loanStructureSelect').selectedIndex=0;
    $('loanRevisedEmiInput').value='';
    $('loanContext').textContent='Saved terms loaded. Check your next date, outstanding amount and any extra payments.';
    $('loanPrincipalInput').dispatchEvent(new Event('input',{bubbles:true}));
  };
  $('removeTerms').onclick=()=>{if(save({terms:null})){refreshMemo();bridge().showToast('Saved loan terms removed')}};
  document.addEventListener('lekha:estimated',()=>{
    save({estimated:true});
    const button=document.createElement('button');
    button.className='reelLink';button.textContent='Keep loan terms on this device for this month';
    button.onclick=()=>{
      const terms=Object.fromEntries(loanTerms.map(id=>[id,$(id).value]));
      if(save({terms})){
        refreshMemo();button.textContent='Terms saved · no payment recorded';button.disabled=true;
      }
    };
    const preview=$('loanPreviewOutput');preview.append(button);
    const p=read().plan;
    if(p){
      const link=document.createElement('button');
      link.className='reelLink';link.textContent='Review my plan with this EMI';
      link.onclick=()=>plan({...p,emi:Math.max(p.emi,Number($('loanEmiInput').value)),review:true});
      preview.append(link);
    }
  });

  $('loanPayoffAccordion').addEventListener('input',()=>{
    $('loanPreviewOutput').classList.add('hidden');$('loanCompareOutput').classList.add('hidden');
  });
  let initial=true;
  function refresh(){
    if(!state())return;
    paint();
    if(!initial)return;
    initial=false;refreshMemo();
    if(!state().is_demo){
      for(const k of ['Principal','Rate','Emi','OneOff','Recurring'])$('loan'+k+'Input').value='';
      $('loanContext').textContent='Use your latest statement. An estimate never records a payment.';
    }else $('loanContext').textContent='Editable example · no payments';
    const hash=location.hash.slice(1);
    if(hash==='afford')choices.open();
    if(hash==='trial')choices.trial();
    if(hash==='garden')choices.garden();
    if(hash==='talk')talk();
    if(hash==='plan')plan();
    if(hash==='loan')loan();
  }
  document.addEventListener('lekha:state',refresh);refresh();
}
