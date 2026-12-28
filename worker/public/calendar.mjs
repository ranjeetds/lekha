import {calendar,dateLabel} from './payday.mjs?v=16';
import {money} from './future.mjs';
const $=id=>document.getElementById(id);
const text=(id,v)=>$(id).textContent=v;
const fmt=n=>(n<0?'−':'')+money(Math.abs(n));
const date=d=>dateLabel(d).replace(/ \d{4}$/,'');
export function plot(p,estimate,choice='buy'){
 const data=calendar(p),panel=$('daily');
 // Keep the scenario figures available even while a bill date is being edited.
 const expanded=panel.querySelector('details')?.open;
 panel.innerHTML='<div class="scenarioTitle">Room left after commitments</div><div class="ways" role="group" aria-label="Compare purchase timing"></div>';
 const opts=[['buy','Buy now',estimate.room],['wait','On payday',estimate.later],['other',p.alternative?'Cheaper':'Skip',estimate.other]];
 for(const [k,label,amount] of opts){
  const b=document.createElement('button'),v=document.createElement('strong');
  b.textContent=label;v.textContent=fmt(amount);b.append(v);
  b.setAttribute('aria-pressed',k===choice);b.disabled=!data;
  b.onclick=()=>{plot(p,estimate,k);panel.querySelector('[aria-pressed=true]').focus({preventScroll:true})};
  panel.querySelector('.ways').append(b);
 }
 if(!data){
   panel.insertAdjacentHTML('beforeend','<p role="alert">Check bill dates and amounts under Review cash &amp; payday. Bills must fall before payday.</p>');return;
 }
 const {paths,rows}=data;
 panel.insertAdjacentHTML('beforeend','<div aria-live="polite"><h3 id="low"></h3><p id="cause"></p></div><div id="trace"></div><div class="axis"><span>'+date(rows[0].date)+'</span><span>Payday · '+date(p.payday)+'</span></div><details><summary>See each day</summary><p id="lowest"></p><div id="daysTable"></div></details>');
 panel.querySelector('details').open=!!expanded;
 const {first,minimum,lowDate}=paths[choice];
 const event=rows.find(x=>x.date===first);
 text('low',first?'First short on '+date(first):'Covered through payday');
 const impact=first?(paths.base.first?(first<paths.base.first?' Without buying, the gap starts '+date(paths.base.first)+'.':' The original plan is also short.'):' Without buying, there’s no gap.'):'';
 text('lowest','Lowest cushion above reserve and goal is '+fmt(minimum)+' on '+date(lowDate)+'.');
 text('cause',first?money(-event[choice])+' short'+(event.bills?' after '+money(event.bills)+' in bills':'')+'.'+impact:'Lowest cushion of '+fmt(minimum)+' on '+date(lowDate)+'.');
 const points=rows.map(d=>d[choice]),max=Math.max(1,...points),min=Math.min(0,...points),x=i=>6+310*i/(rows.length-1),y=v=>6+74*(max-v)/(max-min),z=y(0),color=first?'#a24824':'#16674e',i=first?rows.indexOf(event):points.indexOf(minimum);
 $('trace').innerHTML='<svg viewBox="0 0 322 87" aria-hidden="true"><rect x="5" y="'+z+'" width="312" height="'+(81-z)+'" fill="#fae5d3"/><path d="M5 '+z+'H317" stroke="#718a76" stroke-dasharray="4 3"/><polyline points="'+points.map((v,j)=>x(j)+','+y(v)).join(' ')+'" fill="none" stroke-width="2.8" stroke="'+color+'"/><circle cx="'+x(i)+'" cy="'+y(points[i])+'" r="4.5" fill="'+color+'"/></svg>';
 const table=document.createElement('table');
 table.innerHTML='<thead><tr><th>Day</th><th>Flows</th><th>Cushion</th></tr></thead>';
 const tbody=table.createTBody();
 for(const [j,d] of rows.entries()){
  const row=tbody.insertRow(),cost=choice==='buy'&&!j?p.price:choice==='other'&&!j?p.alternative:choice==='wait'&&d.pay?p.price:0;
  for(const value of [date(d.date),[d.pay?'+'+money(p.net):'−'+money(p.daily),d.bills?'−'+money(d.bills)+' bill':'',cost?'−'+money(cost)+' buy':''].filter(Boolean).join(' '),fmt(d[choice])])row.insertCell().textContent=value;
  if(d[choice]<0)row.className='negative';
 }
 $('daysTable').append(table);
}
