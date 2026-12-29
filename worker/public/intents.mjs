// Only route an utterance. No side effects, model calls or balance writes.
const words = new Map(Object.entries({
  one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,seventy:70,ninety:90,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,eighty:80,
  एक:1,दो:2,दोन:2,तीन:3,चार:4,आठ:8,पाँच:5,पाच:5,दस:10,दहा:10,पंद्रह:15,पंधरा:15,बीस:20,वीस:20,तीस:30,चालीस:40,चाळीस:40,पचास:50,पन्नास:50,साठ:60,अस्सी:80,ऐंशी:80
}));
export function normalize(raw){
  return raw.toLowerCase().replace(/[०-९]/g,d=>String(d.charCodeAt(0)-2406))
    .replace(/(\d),(?=\d)/g,'$1')
    .replace(/\bhundred and (?=(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b)/g,'hundred ')
    .replace(/\b((?:(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|lakhs?)[ -]+)+)(?=rupees?\b)/g,(m,seq)=>{
      let sum=0,sub=0;
      for(const w of seq.trim().split(/[ -]+/)){
        if(w==='hundred')sub=(sub||1)*100;
        else if(w==='thousand'||w.startsWith('lakh')){sum+=(sub||1)*(w==='thousand'?1000:100000);sub=0}
        else sub+=words.get(w);
      }
      return Number.isSafeInteger(sum+sub)?(sum+sub)+' ':m;
    })
    .replace(/([\p{L}\p{M}]+)(?=\s+(?:thousand|lakh|हजार|हज़ार|लाख))/gu,w=>words.get(w)??w)
    .replace(/(\d+(?:\.\d+)?)\s*(lakhs?|lacs?|लाख|हजार|हज़ार|thousand|k\b)/g,(_,n,u)=>String(Math.round(Number(n)*(/^(la|ला)/.test(u)?100000:1000))))
    .replace(/(?:percent|per cent|टक्के|प्रतिशत)/g,'%');
}
const labels={
 income:'salary|income|take home|पगार|वेतन|सैलरी|आय',
 rent:'rent|किराया|भाडे|भाडं',
 emi:'\\bemi\\b|installment|instalment|किस्त|हप्ता|ईएमआई|ईएमआय',
 essentials:'essentials?|bills?|groceries|जरूरी खर्च|खर्च',
 target:'goal|save|savings?|बचत|लक्ष्य',
 principal:'principal|outstanding|balance|loan|कर्ज|लोन|ऋण',
 extra:'prepay(?:ment)?|extra|जादा|अतिरिक्त|अधिक|प्रीपेमेंट'
};
function fields(t){
 const result={},ambiguous=new Set();
 const stripped=t.replace(/\d+(?:\.\d+)?\s*%/g,' ').replace(/₹|\brs\.?|\binr\b|rupees?|रुपये|रुपए/g,' ');
 const tokens=[...stripped.matchAll(new RegExp('(?:'+Object.values(labels).join('|')+')|\\d+(?:\\.\\d+)?','gu'))];
 const name=v=>Object.keys(labels).find(k=>new RegExp('^(?:'+labels[k]+')$','u').test(v));

 for(let i=0;i<tokens.length;i++){
   const key=name(tokens[i][0]); if(!key)continue;
   const prior=tokens[i-1],next=tokens[i+1];
   const left=prior&&!name(prior[0])?stripped.slice(prior.index+prior[0].length,tokens[i].index):null;
   const right=next&&!name(next[0])?stripped.slice(tokens[i].index+tokens[i][0].length,next.index):null;
   const before=left!==null&&/^\s*(?:in|on|for|towards|as|का|की|के)?\s*$/.test(left);
   const after=right!==null&&!/[,;।]|\band\b|और|आणि/.test(right);
   const tok=before&&(!after||left.trim()||!tokens[i-2])?prior:after?next:null;
   if(!tok||name(tok[0]))continue;
   const between=stripped.slice(Math.min(tokens[i].index,tok.index),Math.max(tokens[i].index,tok.index));
   if(/[,;।]|\band\b|और|आणि/.test(between))continue;
   if(key in result) ambiguous.add(key);
   result[key]=Number(tok[0]);
 }
 for(const k of ambiguous) delete result[k];
 return result;
}
export function intent(raw){
 const t=normalize(raw);
 if(/\b(?:otp|cvv|pin|password|account number|upi id|card number)\b|\d{10,}|ओटीपी|पिन|पासवर्ड/.test(t))return {kind:'private'};
 if(/\b(?:not paid|never paid|didn't|did not|unpaid|cancelled|failed|wasn't)\b|नहीं|नाही/.test(t))return {kind:'negated'};
 const loan=/\b(?:loan|principal|prepay\w*|emi|mortgage|debt)\b|कर्ज|लोन|ऋण|हप्ता|किस्त|ईएमआई|ईएमआय/.test(t);
 const paid=/\b(?:paid|spent|received|credited|logged|debited|bought|moved|transferred|got|prepaid|repaid)\b|भरला|भरली|भरी|दिया|मिला|केले|किया/.test(t);
 const whatIf=/what if|if i |could i|should i|can i|would|suppose|अगर|तर\s|योजना|करू|करूं|करूँ|preview|simulate/.test(t);
 const plan=/budget|monthly plan|plan my|financial plan|(?:want to|should i|plan to|can i|need to|going to) save|save .*?(?:month|monthly)|monthly savings|महीने.*बच|महिन.*बच|बजट|बजेट|नियोजन/.test(t);
 const income=/salary|income|पगार|वेतन|सैलरी/.test(t);
 const comparison=/\b(?:vs\.?|versus|compare|or|instead of|cheaper)\b|(?:^|\s)या |बनाम|की जगह|ऐवजी/.test(t);
 if((loan||plan||income)&&/[$€£]|\b(?:usd|eur|gbp|dollars?)\b|(?:^|\s)-\s*₹?\d|crore|करोड़|कोटी/.test(t))return {kind:'clarify'};
 if(!comparison&&/(?:can i (?:afford|spend|buy|get|order|purchase|pay for)|can we (?:buy|afford)|should i (?:buy|order|get)|enough (?:money|cash)|safe to spend|okay to spend|worth buying|buy now|affordable|खरीद सक|ले सकता|ले सकती|घेऊ का|परवड|खरेदी करू|ले लूँ|खरीदूँ|खरीदूं|लेना चाहिए)/.test(t)){
   if(/[$€£]|(?:^|\s)[−-]\s*₹?\d|₹\s*[−-]|\b(?:usd|eur|gbp|dollars?)\b|crore|करोड़|कोटी/.test(t))return {kind:'clarify'};
   const amounts=[...t.matchAll(/\d+(?:\.\d+)?/g)];
   const n=amounts.length===1&& !/(?:days?|months?|weeks?|%|tickets?|items?)\b/.test(t.slice(amounts[0].index+amounts[0][0].length).trim().split(' ')[0])?Number(amounts[0][0]):undefined;
   return {kind:'afford',price:Number.isSafeInteger(n)&&n>0?n:undefined};
 }
 if(!whatIf&&!(plan||income)&&/(?:\b(?:saved|set aside|put aside|withdrew|withdrawal|took .*back|put .*aside)\b|अलग रख|बाजूला ठेव|काढले|वापस लिए|निकाले)/.test(t))return {kind:'entry',text:t};
 if(loan&&(/%|outstanding|interest|ब्याज|व्याज/.test(t)||whatIf||(!paid&&!plan&&!income))){
   const {principal,emi,extra}=fields(t);
   const rates=[...t.matchAll(/(\d+(?:\.\d+)?)\s*%/g)];
   return {kind:'loan',principal,emi,extra,rate:rates.length===1?Number(rates[0][1]):undefined,monthly:/monthly|each month|every month|हर महीने|दर महिन/.test(t)&&extra!=null};
 }
 if(plan||(!paid&&income&&!/log|record|add/.test(t)))return {kind:'plan',...fields(t)};
 if(!paid&&/(?:\b(?:might|could|would|will|should|tomorrow|thinking of|planning to|what if|want to)\b|कल कर|उद्या)/.test(t)&&!comparison)return {kind:'future'};
 if(!loan&&whatIf&&paid&&!/instead of|ऐवजी|के बजाय|would have cost|असती तर/.test(t))return {kind:'future'};
 if(!paid&&/(?:cab|taxi|कैब|कॅब)/.test(t)&&/(?:bus|metro|बस|मेट्रो)/.test(t))return {kind:'compare'};
 if(comparison&&!paid)return {kind:'compare'};
 if(paid||income||/(?:bus|lunch|coffee|breakfast|dinner|groceries|rent|taxi|chai|fare|food|जेवण|बसला|चाय|चहा).*(?:\d|रुपये)/.test(t)||/\b(?:log|refund|cashback|expense|spent|paid|bought|cost me)\b|खर्च|दिए|दिले|भरे/.test(t))return {kind:'entry',text:t.replace(/\bprepaid\b/g,'paid extra principal').replace(/ईएमआई|ईएमआय/g,'EMI')};
 return {kind:'unknown'};
}
export function runway(p,actual={}){
 const values=['income','rent','emi','essentials','target'].map(k=>p[k]);
 if(values.some(n=>!Number.isSafeInteger(n)||n<0||n>999999999))return null;
 const fixed=p.rent+p.essentials+p.emi;
 const free=p.income-fixed-p.target;
 const excess=Math.max(0,(actual.emi||0)/100-p.emi)+Math.max(0,(actual.spent||0)/100-p.rent-p.essentials);
 return {fixed,free,room:Math.round((free-excess)*100)/100};
}
export function outcome(aside,back){
 if(!Number.isInteger(aside)||!Number.isInteger(back)||aside<0||aside>280||back<0||back>aside)throw RangeError('Check practice amounts');
 const held=aside-back;
 return {held,total:4750+held,pct:aside?Number((100*held/aside).toFixed(1)):null};
}

// Simulated ride only. Repetition uses what is still held after a withdrawal.
export function ridePlan(aside, back) {
  const result = outcome(aside, back);
  const { held, total } = result;
  const remaining = 10000 - total;
  return {
    ...result, today: 280 - aside, tomorrow: back,
    toHut: Math.max(0, 5000 - total),
    remaining, moreRides: held ? Math.ceil(remaining / held) : null
  };
}
