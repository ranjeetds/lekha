import {calendar,dateLabel} from './payday.mjs?v=16';
import {money} from './future.mjs';
const $=id=>document.getElementById(id);
const text=(id,v)=>$(id).textContent=v;
const fmt=n=>(n<0?'−':'')+money(Math.abs(n));
const date=d=>dateLabel(d).replace(/ \d{4}$/,'');
export function plot(p,choice='buy'){
 const data=calendar(p),panel=$('daily');
 if(!data){
   panel.innerHTML='<p>Review the bill dates and amounts under Cash &amp; payday. Both bills must fall before payday.</p>';return;
 }
 const {paths,rows}=data;
 panel.innerHTML='<small>Daily forecast · India</small><div class="ways"></div><h3 id="low"></h3><p id="cause"></p><div id="trace"></div><div class="axis"><span>'+date(rows[0].date)+'</span><span>Payday · '+date(p.payday)+'</span></div><details><summary>See each day</summary><div id="daysTable"></div></details>';
 for(const [k,label] of [['buy','Buy now'],['wait','Wait'],['other',p.alternative?'Cheaper':'Skip']]){
  const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',k===choice);
  b.onclick=()=>plot(p,k);panel.querySelector('.ways').append(b);
 }
 const {first,minimum,lowDate}=paths[choice];
 const event=rows.find(x=>x.date===first);
 text('low',first?'First short on '+date(first):'Covered through payday');
 const impact=first?(paths.base.first?(first<paths.base.first?'Without this purchase the gap starts '+date(paths.base.first)+'. ':'Your plan is already short without this purchase. '):'Without this purchase there is no gap. '):'';
 text('cause',(first?'Short by '+money(-event[choice])+(event.bills?' after '+money(event.bills)+' in bills':'')+'. '+impact:'')+'Lowest cushion above reserve and goal: '+fmt(minimum)+' on '+date(lowDate)+'.');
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
