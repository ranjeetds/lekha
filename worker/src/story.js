import {LANGUAGES,synthesizeBulbul,translateMayura} from './sarvam.js';

// Only aggregate figures and curated copy reach the voice service. No arbitrary text proxy.
export function narration(s,show){
  const w=s.set_aside?.weekly;
  const count=w?.decisions_this_week??s.weekly_wrapped?.weekly_decisions??0;
  const check=s.set_aside?.retention?.checkins?.[0];
  const amount=n=>Number(n).toFixed(2).replace(/\.00$/,'')+' rupees';
  const a=[s.is_demo?'This is your practice week in Lekha.':'Here is your week in Lekha.'];
  a.push(count===0?'Your next choice can be the start of something.':count===1?'You recorded one decision.':('You recorded '+count+' decisions.'));
  if(w&&show){
    a.push('You spent '+amount(w.spent_less_inr)+' less and put aside '+amount(w.moved_inr)+'.');
    if(w.taken_back_inr) a.push('You took back '+amount(w.taken_back_inr)+'.');
    if(w.corrections_inr)a.push('The total includes corrections.');
    a.push('The net change was '+amount(w.net_change_inr)+'.');
    if(check?.reported_remaining_paise!=null&&check.eligible_paise>0)
      a.push('At your last check, you still had '+amount(check.reported_remaining_paise/100)+' of '+amount(check.eligible_paise/100)+'.');
  }else if(show) a.push('You logged '+amount(s.weekly_wrapped?.weekly_saved_inr||0)+' this week.');
  else a.push('Your amounts stay private. Think about which choice made your week a little easier.');
  a.push(w?'Take a moment to check what you still have set aside.':'Take a moment to review your week.');
  a.push('What is one small choice you would make again tomorrow?');
  return a.join(' ');
}
export async function storyVoice(s,body,key){
  return speak(narration(s,body.show===true),body,key);
}
export async function practiceVoice(body,key){
  const scripts={offer:'Last one at this price. Shall I pack it?',fees:'I’ll put every charge in writing.',push:'What if we split it into instalments?'};
  return speak(scripts[Object.hasOwn(scripts,body.kind)?body.kind:'offer'],body,key);
}
async function speak(original,body,key){
  const lang=Object.hasOwn(LANGUAGES,body.language)&&!['ur-IN','as-IN'].includes(body.language)?body.language:'en-IN';

  const fallback={ok:true,live:false,script:original,language:'en-IN'};
  if(!key)return fallback;
  try{
    const localized=await translateMayura(original,lang,key);
    const useLang=localized===original?'en-IN':lang;
    if(!localized||localized.length>500)return fallback;
    const audio=await synthesizeBulbul(localized,useLang,key);
    return {ok:true,script:localized,language:useLang,live:!!audio,audio};
  }catch{return fallback}
}
