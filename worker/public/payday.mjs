// All amounts are whole rupees. Cash is a user-entered snapshot, after posted
// transactions. Only *unpaid* commitments are deducted. No automatic ledger write.
const day=86400000;
export function indiaDay(time=Date.now()){
  return new Date(time+19800000).toISOString().slice(0,10);
}
export function dateLabel(iso){
  return new Date(iso+'T00:00:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
}
export function decide(p,now=Date.now()){
  const keys=['price','cash','due','daily','reserve','goal','net','alternative'];
  if(keys.some(k=>!Number.isSafeInteger(p[k])||p[k]<0||p[k]>999999999)||!p.price||p.alternative>p.price)return null;
  if(!/^\d{4}-\d\d-\d\d$/.test(p.payday))return null;
  const pay=Date.parse(p.payday+'T00:00:00Z'),start=Date.parse(indiaDay(now)+'T00:00:00Z');
  const days=(pay-start)/day;
  if(!Number.isInteger(days)||days<1||days>366||indiaDay(pay)!==p.payday)return null;
  const essentials=p.daily*days;
  const committed=p.due+p.reserve+p.goal+essentials;
  const free=p.cash-committed;
  const after=free+p.net;
  const ceiling=Math.max(0,free);
  return {days,essentials,committed,free,ceiling,after,short:Math.max(0,-free),
    gap:Math.max(0,p.price-free),room:free-p.price,later:after-p.price,
    other:free-p.alternative,
    verdict:free<0?'protect':free>=p.price?'fits':after>=p.price?'wait':'reduce'};
}
export function practiceReply(raw,limit){
  const s=raw.toLowerCase().trim();
  if(/\b(?:wait|later|no|decline|pass|pause|tomorrow|think|leave|walk away)\b|नहीं|नको|थांब|नंतर|बाद में|कल /.test(s))return 'wait';
  if(/\b(?:fees?|total|written|breakdown|charges?|bill|inclusive|all.in)\b|कुल|एकूण|लेखी|लिखित|फीस|शुल्क/.test(s))return 'check';
  if(/(?:^|\s)[−-]\s*₹?\d|₹\s*[-−]|[%$€£]|\b(?:per month|monthly|instalments?|emi|each)\b/.test(s))return 'retry';
  const numbers=s.match(/\d+(?:\.\d+)?/g)||[];
  if(numbers.length===1&&Number.isSafeInteger(Number(numbers[0]))&&Number(numbers[0])>0)return Number(numbers[0])<=limit?'within':'over';
  return 'retry';
}
export function buds(s,trail){
  const checked=s.set_aside?.retention?.checkins?.some(c=>c.status!=='skip'&&c.eligible_paise>0&&c.reported_remaining_paise>0)??false;
  return [
    ['A plan',!!trail.plan,'Choose a monthly goal','plan'],
    ['A pause',!!trail.practised,'Practise a reply','afford'],
    ['A check-in',!!s.month_flow?.count,'Review and log an entry','talk'],
    ['A review',!!s.weekly_story?.review_rewarded_this_week,'Review the week','weekly'],
    ...(s.set_aside_enabled?[['Still held',checked,'Check what stayed set aside','kept']]:[])
  ];
}

// End-of-day cash left ABOVE the ring-fenced reserve and the unpaid goal.
// Bill dates may split the total. Payday inflow is already net of next cycle costs.
export function calendar(p,now=Date.now()){
  const r=decide(p,now);if(!r)return null;
  const start=indiaDay(now),end=p.payday;
  const valid=d=>typeof d==='string'&&d>=start&&d<end&&Number.isFinite(Date.parse(d))&&indiaDay(Date.parse(d))===d;
  const second=p.second??0;
  if(!Number.isSafeInteger(second)||second<0||second>p.due)return null;
  if((p.due>second&&!valid(p.dueDate))||(second&&!valid(p.secondDate)))return null;
  let base=p.cash-p.goal-p.reserve;
  const rows=[];
  for(let i=0;i<=r.days;i++){
    const date=indiaDay(now+i*day),pay=i===r.days;
    const bills=(date===p.dueDate?p.due-second:0)+(date===p.secondDate?second:0);
    base+=pay?p.net:-p.daily-bills;
    rows.push({date,bills,pay,base,buy:base-p.price,other:base-p.alternative,wait:base-(pay?p.price:0)});
  }
  const paths={};
  for(const key of ['buy','wait','other','base']){
    const low=rows.reduce((a,b)=>a[key]<=b[key]?a:b);
    paths[key]={minimum:low[key],lowDate:low.date,first:rows.find(d=>d[key]<0)?.date||null,end:rows.at(-1)[key]};
  }
  return {rows,paths};
}
