// Only route an utterance. No side effects, model calls or balance writes.
const words = new Map(Object.entries({
  five:5,ten:10,fifteen:15,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,eighty:80,
  पाँच:5,पाच:5,दस:10,दहा:10,पंद्रह:15,पंधरा:15,बीस:20,वीस:20,तीस:30,चालीस:40,चाळीस:40,पचास:50,पन्नास:50,साठ:60,अस्सी:80,ऐंशी:80
}));
export function normalize(raw){
  return raw.toLowerCase().replace(/[०-९]/g,d=>String(d.charCodeAt(0)-2406))
    .replace(/(\d),(?=\d)/g,'$1')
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
 const reverse=tokens.length && !name(tokens[0][0]);
 for(let i=0;i<tokens.length;i++){
   const key=name(tokens[i][0]); if(!key)continue;
   const tok=tokens[i+(reverse?-1:1)];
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
 const loan=/\b(?:loan|principal|prepay\w*|emi|mortgage|debt)\b|कर्ज|लोन|ऋण|हप्ता|किस्त|ईएमआई|ईएमआय/.test(t);
 const paid=/\b(?:paid|spent|received|credited|logged|debited|bought|moved|transferred|got|prepaid)\b|भरला|भरली|भरी|दिया|मिला|केले|किया/.test(t);
 const whatIf=/what if|if i |could i|should i|can i|would|suppose|अगर|तर\s|योजना|करू|करूं|करूँ|preview|simulate/.test(t);
 const plan=/budget|monthly plan|plan my|financial plan|बजट|बजेट|नियोजन/.test(t);
 const income=/salary|income|पगार|वेतन|सैलरी/.test(t);
 const comparison=/\b(?:vs\.?|versus|compare|or|instead of|cheaper)\b|या |बनाम|की जागह|ऐवजी|की जगह/.test(t);
 if((loan||plan||income)&&/[$€£]|\b(?:usd|eur|gbp|dollars?)\b|(?:^|\s)-\s*₹?\d|crore|करोड़|कोटी/.test(t))return {kind:'clarify'};
 if(loan&&(/%|principal|outstanding|interest|ब्याज|व्याज/.test(t)||whatIf||(!paid&&!plan&&!income))){
   const {principal,emi,extra}=fields(t);
   const rates=[...t.matchAll(/(\d+(?:\.\d+)?)\s*%/g)];
   return {kind:'loan',principal,emi,extra,rate:rates.length===1?Number(rates[0][1]):undefined,monthly:/monthly|each month|every month|हर महीने|दर महिन/.test(t)&&extra!=null};
 }
 if(plan||(!paid&&income&&/rent|emi|save|goal|monthly|किराया|भाड|बचत|हप्ता|किस्त/.test(t)))return {kind:'plan',...fields(t)};
 if(comparison&&!paid)return {kind:'compare'};
 if(paid||income||/\b(?:log|refund|cashback|expense|spent|paid|bought|cost me)\b|खर्च|दिए|दिले|भरे/.test(t))return {kind:'entry',text:t.replace(/\bprepaid\b/g,'paid extra principal').replace(/ईएमआई|ईएमआय/g,'EMI')};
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
 return {held,total:4750+held,pct:aside?Math.round(100*held/aside):null};
}
