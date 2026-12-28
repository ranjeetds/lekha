// Deterministic, generated component tests. No API key, audio or real user data.
import {extractComparisonNumbers as compare} from '../src/buddy.js';
import {parseVoiceUtteranceDeterministic as parse} from '../src/voiceParser.js';
const lex=[
 ['Hindi','कैब','बस','या','०'],['Marathi','कॅब','बस','की','०'],
 ['Tamil','கார்','பேருந்து','அல்லது','௦'],['Telugu','క్యాబ్','బస్సు','లేదా','౦'],
 ['Kannada','ಕ್ಯಾಬ್','ಬಸ್','ಅಥವಾ','೦'],['Bengali','ক্যাব','বাস','নাকি','০'],
 ['Gujarati','કૅબ','બસ','કે','૦'],['Malayalam','ക്യാബ്','ബസ്','അല്ലെങ്കിൽ','൦'],
 ['Punjabi','ਕੈਬ','ਬੱਸ','ਜਾਂ','੦'],['Odia','କ୍ୟାବ୍','ବସ୍','ନା','୦']];
const results=[];
for(const [lang,a,b,or,zero] of lex){
  for(let i=0;i<10;i++){
    const x=320+109*i,y=40+13*i;
    const native=n=>String(n).replace(/\d/g,d=>String.fromCodePoint(zero.codePointAt(0)+Number(d)));
    const pairs=[
      [a+' ₹'+x+' '+or+' '+b+' ₹'+y,x,y],
      ['₹'+native(y)+' '+b+' '+or+' ₹'+native(x)+' '+a+'?',x,y],
      [a+' ₹'+native(x)+' '+or+' '+b+' ₹'+native(x),x,x],
      [a+' ₹'+x+' vs '+b+' ₹0',x,0],
      [(i+2)+' trips, '+a+' ₹'+x+' '+or+' '+b+' ₹'+y+' for both trips'.replace('both',i===0?'both':'all'),x,y,i+2]
    ];
    for(const [input,h,l,m=1] of pairs){
      const r=compare(input);
      results.push({lang,input,expected:[h,l,(h-l)*m],actual:[r.expensive,r.cheap,r.diff]});
    }
  }
}
for(let i=1;i<=10;i++){
  const bus=30+i,lunch=140+i,cab=310+i;
  for(const [lang,text] of [['English','Spent ₹'+bus+' on bus and ₹'+lunch+' on lunch. A cab would have cost ₹'+cab+'.'],['Marathi','आज बसला ₹'+bus+' आणि जेवणाला ₹'+lunch+' खर्च केले. कॅब घेतली असती तर ₹'+cab+' लागले असते.'],['Hindi','आज बस पर ₹'+bus+' और खाने पर ₹'+lunch+' खर्च किए। कैब ली होती तो ₹'+cab+' लगते।']]){
    const r=parse(text).summary||{};
    results.push({lang,input:text,expected:[bus+lunch,cab-bus,0],actual:[r.total_spent_paise/100,r.avoided_spend_paise/100,r.amount_moved_paise/100]});
  }
}
const failed=arr=>arr.filter(r=>r.expected.some((v,i)=>r.actual[i]!==v));
for(const [title,arr] of [['Fare comparisons',results.slice(0,500)],['Hypothetical expense drafts',results.slice(500)]]){
  const misses=failed(arr);
  console.log(title,arr.length-misses.length+'/'+arr.length);
  for(const lang of new Set(misses.map(m=>m.lang)))console.log(lang,misses.filter(m=>m.lang===lang).length,misses.find(m=>m.lang===lang));
}
if(process.argv.includes('--json'))console.log(JSON.stringify(results));
if(failed(results).length)process.exitCode=1;
