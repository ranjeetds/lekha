import {quote,display} from "./offers.mjs?v=2";
const $ = id=>document.getElementById(id);
const market=$("market"), plan=$("waitlistPlan"), email=$("waitlistEmail");
const buttons=[...document.querySelectorAll("[data-cycle]")];
const controls=[market,plan,email,$("waitlistSubmitBtn"),...buttons,...document.querySelectorAll("[data-plan]")];
let cycle="monthly";
const interval=()=>cycle==="annual" ? "year" : "month";
function summary(){
  const q=quote(market.value,plan.value,cycle);
  const label=plan.value==="free" ? "Free updates" : plan.value==="family" ? "Family" : "Lekha Plus";
  $("selection").textContent=label+" · "+q.currency+" "+display(q.amount,q.currency)+"/"+interval();
  $("waitlistStatus").textContent="";
}
function render(){
  for(const b of buttons){
    const selected=b.dataset.cycle===cycle;
    b.setAttribute("aria-pressed",String(selected));
    b.classList.toggle("active",selected);
  }
  const domestic=market.value==="IN";
  $("familyCard").hidden=!domestic;
  $("familyOption").disabled=$("familyOption").hidden=!domestic;
  if(!domestic && plan.value==="family")plan.value="plus";
  $("plans").classList.toggle("pair",!domestic);
  for(const tier of ["free","plus","family"]){
    const q=quote(market.value,tier,cycle);
    if(!q)continue;
    const fmt=n=>display(n,q.currency);
    $(tier+"Price").textContent=fmt(q.amount);
    $(tier+"Period").textContent="/"+interval();
    if(!q.amount)continue;
    const note=cycle==="monthly" ? fmt(q.annual)+"/year" : "About "+fmt(Math.round(q.annual/12))+"/month";
    $(tier+"Note").textContent=note+" · Save "+q.saving+"% annually";
  }
  summary();
}
buttons.forEach(b=>b.addEventListener("click",()=>{cycle=b.dataset.cycle;render()}));
market.addEventListener("change",render);
plan.addEventListener("change",summary);
for(const b of document.querySelectorAll("[data-plan]")){
  b.addEventListener("click",()=>{
    plan.value=b.dataset.plan;
    summary();
    $("waitlistSection").scrollIntoView({block:"center"});
    email.focus({preventScroll:true});
  });
}
$("waitlistForm").addEventListener("submit",async event=>{
  event.preventDefault();
  if($("waitlistSubmitBtn").disabled)return;
  const payload={email:email.value.trim(),plan:plan.value,billing_cycle:cycle,region:market.value,version:"v2"};
  const status=$("waitlistStatus");
  controls.forEach(b=>b.disabled=true);
  status.textContent="Saving your spot…";
  try{
    const resp=await fetch("/api/waitlist",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(payload)});
    const data=await resp.json();
    if(!resp.ok || !data.ok)throw new Error();
    status.textContent="You’re on the list. No subscription has started.";
    email.value="";
  }catch{
    status.textContent="We couldn’t confirm your place. Please try again.";
  }finally{
    controls.forEach(b=>b.disabled=false);
  }
});
// Keep the static India fallback consistent if a deploy or slow connection delays the modules.
render();
$("priceLoading").hidden=true;
controls.forEach(b=>b.disabled=false);
window.addEventListener("pageshow",render);
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});
