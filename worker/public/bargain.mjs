import {practiceReply} from './payday.mjs';
import {normalize} from './intents.mjs';

// A local simulation. No model can change these totals, create debt or post funds.
export function startDeal(price,ceiling,other){
 return {price,limit:Math.min(price,ceiling),other:other||0,asking:price,turn:0,kind:'offer',fees:false,done:false};
}
export function negotiate(prev,raw){
 if(prev.done)return prev;
 const text=normalize(String(raw).slice(0,280));
 const type=practiceReply(text,prev.limit);
 const n=prev.turn+1;
 const next={...prev,turn:n,type};
 if(type==='wait')return {...next,done:true,kind:'walk'};
 if(type==='check'){
   if(prev.fees)return {...next,kind:'firm'};
   return {...next,fees:true,kind:'fees'};
 }
 if(type==='retry')return {...next,kind:'retry'};
 const bid=Number(text.match(/[0-9]+/)[0]);
 if(bid>prev.limit)return {...next,bid,kind:'push'};
 if(bid>prev.asking)return {...next,bid,kind:'high'};
 const floor=Math.ceil(prev.price*0.85);
 if(bid>=floor)return {...next,bid,asking:bid,kind:'accept',done:true};
 const asking=Math.max(floor,Math.floor((prev.asking+bid)/2));
 const swap=prev.other>0&&prev.other<=prev.limit&&prev.other<floor;
 if(swap&&prev.kind==='switch'&&bid===prev.other)return {...next,bid,asking:bid,kind:'cheaper',done:true};
 if(swap&&prev.limit<floor)return {...next,bid,asking,kind:'switch'};
 return {...next,bid,asking,kind:asking===prev.asking?'firm':'counter'};
}
export const lines={
 offer:'Last one at this price. Shall I pack it?',
 fees:'The written total includes delivery. There are no other fees.',
 firm:'That is my best price. Would you like more time?',
 retry:'Can you give me one total price, including every charge?',
 push:'What if we split it into instalments?',
 high:'My asking price is lower than that. Shall we use mine?',
 switch:'I can’t match that on this model. Would you try the cheaper one?',
 counter:'We are getting closer. I can lower the price a little.',
 walk:'Of course. Take your time.',
 accept:'Agreed. That’s the total, including delivery.',
 cheaper:'That works for the other model. Shall we leave it there?'
};
