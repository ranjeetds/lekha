// All dates are whole calendar days in India. No interest or credit is assumed.
export const money=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
export function forecast(target,saved,pace,price,alternative,now=Date.now()){
  if (![target,saved,pace,price,alternative].every(n=>Number.isFinite(n)&&n>=0&&n<=1e9)||
      ![target,pace,price,alternative].every(Number.isSafeInteger)||!pace||!target||alternative>price) return null;
  const start=Math.floor((now+19800000)/86400000);
  const days=cost=>Math.ceil(Math.max(0,Math.round((target-saved+cost)*100))/(pace*100));
  return [0,alternative,price].map(cost=>{
    const wait=days(cost);
    return {cost,wait,delay:wait-days(0),date:wait===0?'Today':wait>36525?'Over 100 years':new Date((start+wait)*86400000).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'})};
  });
}
export function retention(state){
  const c=state.set_aside?.retention?.checkins?.[0];
  if(!c || c.reported_remaining_paise==null || !(c.eligible_paise>0) || c.status==='skip')return null;
  return {day:c.checked_date_ist,held:c.reported_remaining_paise/100,base:c.eligible_paise/100,
    percent:Math.round(100*c.reported_remaining_paise/c.eligible_paise)};
}
export function scenes(s,show){
  const w=s.set_aside?.weekly, h=retention(s),n=w?.decisions_this_week??s.weekly_wrapped?.weekly_decisions??0;
  const value=x=>show?money(x):'Amount hidden';
  const last=h?'Check-in · '+h.day:'Last check-in';
  return [['Your week',n+' decision'+(n===1?'':'s'),n?'A small choice can change the week.':'Your next choice starts the story.'],
    ...(w?[
      ['Spent less',value(w.spent_less_inr),'The difference between the choices you made.'],
      ['Set aside',value(w.moved_inr),'Contributions recorded this week.'],
      ['Net change',value(w.net_change_inr),'After withdrawals and corrections.'],
      [last,h?(show?money(h.held)+' · '+h.percent+'%':'Amount hidden'):'Unchecked',h?'Share of the balance kept at that check-in.':'Check how much you still have.']
    ]:[['Logged this week',value(s.weekly_wrapped?.weekly_saved_inr??0),'Your own records, without bank verification.']]),
    ['Next chapter',s.next_milestone?(show?money(s.next_milestone.remaining_inr)+' to go':'Keep growing'):'Goal reached',s.next_milestone?'Choose one small step for tomorrow.':'Take a moment to celebrate.']];
}
const rules=[
    [/\b(delivery|swiggy|zomato|biryani|takeout|pizza)\b|डिलिवरी/i,'Try one home meal','Compare the ingredients with your delivery total.'],
    [/\b(ott|autopay|subscription|netflix|spotify)\b/i,'Review a renewal','Check the next renewal date and whether you still use it.'],
    [/\b(cab|uber|ola|rapido|taxi)\b|कैब|कॅब/i,'Compare one commute','Check the fare and travel time for a safe alternative.'],
    [/service charge|convenience fee/i,'Check the fee','Ask what the fee covers before paying.'],
    [/coffee|café|cafe/i,'Try a homemade drink','Include ingredients in your comparison.']];
export function challengeFor(name){
  const match=rules.find(r=>r[1]===name);
  return match?{title:match[1],tip:match[2]}:null;
}
export function detect(text){
  const found=new Map();
  for(const line of text.split(/\r?\n/)){
    if(/refund|reversed|cashback|\bcredit\b|\bGST\b/i.test(line))continue;
    const amounts=[...line.matchAll(/(?:₹|INR\s*|Rs\.?\s*)\s*([0-9][0-9,]*(?:\.\d{1,2})?)(?![\d.]|\s*%)/ig)];
    const cost=Number(amounts.at(-1)?.[1].replaceAll(',',''));
    if(!cost||cost>1e7||amounts.length!==1)continue;
    const match=rules.find(r=>r[0].test(line));if(!match)continue;
    const [,title,tip]=match;
    const item=found.get(title)||{title,tip,total:0,count:0};
    item.total=Math.round((item.total+cost)*100)/100;item.count++;found.set(title,item);
  }
  return [...found.values()].sort((a,b)=>b.total-a.total);
}
