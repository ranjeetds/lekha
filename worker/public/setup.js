(() => {
  const $ = id => document.getElementById(id);
  const {items,read,art,money} = window.LekhaGoals;
  const params = new URLSearchParams(location.search);
  let goal = read(params);
  const authTarget=()=>'/login?next='+encodeURIComponent('/onboarding'+location.search);
  if(typeof window.fetch==='function'){
    window.fetch('/api/auth/status',{cache:'no-store'}).then(r=>r.json()).then(s=>{
      if(!s.signedIn) location.replace(authTarget());
    }).catch(()=>{});
  }
  let key;
  try { key = localStorage.getItem("lekha_app_key"); } catch {}
  $("resume").hidden = !key?.startsWith("user:");
  if ([...$("voice").options].some(o => o.value === params.get("lang"))) $("voice").value = params.get("lang");
  if (["hype","aai","roast","calm"].includes(params.get("persona"))) $("tone").value = params.get("persona");
  function future(){
    const target=$("amount").valueAsNumber,base=Number($("monthly").value),boost=Number($("boost").value);
    if(!target||!Number.isFinite(base+boost)||!$("monthly").validity.valid)return;
    $("extraLabel").textContent=money(boost);
    $("futureText").textContent="At this pace: "+money(base*12)+" → "+money((base+boost)*12)+" with fewer "+String($("habit").value||"purchases").toLowerCase()+". "+money(boost*12)+" extra over a year.";
    $("scene").src=art(goal.id,$("futurePlan").open?(base+boost)*12/target:0);
  }
  for(const k of ["habit","monthly","boost"])$(k).oninput=future;
  $("futurePlan").ontoggle=future;
  function milestone(){
    future();
    const n = $("amount").valueAsNumber;
    $("milestone").textContent = $("amount").validity.valid ? money(Math.round(n * (goal.id === "goa" ? .5 : .25))) : "—";
  }
  function select(item){
    goal = item;
    for (const b of $("options").children) b.setAttribute("aria-pressed",String(b.dataset.id === goal.id));
    $("title").textContent = $("name").value = item.name;
    $("amount").value = item.target;
    $("scene").src = art(item.id);
    milestone();
  }
  for (const item of items) {
    const b = document.createElement("button"), img = document.createElement("img");
    img.alt = ""; img.src = art(item.id); b.dataset.id = item.id;
    b.append(img, item.label);
    b.onclick = () => { if (item.id !== goal.id) select(item); };
    $("options").append(b);
  }
  select(goal);
  function step(first){
    $("details").hidden = first;
    $("choose").hidden = !first;
    window.scrollTo(0,0);
    $(first ? "choose" : "details").querySelector("h1").focus({preventScroll:true});
  }
  $("next").onclick = () => step(false);
  $("back").onclick = () => step(true);
  $("amount").oninput = milestone;
  $("details").onsubmit = async event => {
    event.preventDefault();
    if ($("save").disabled) return;
    $("save").disabled = $("back").disabled = true;
    $("status").textContent = "Saving your goal…";
    try {
      // Keep an existing profile accessible. Never rotate its key on re-entry.
      const old = localStorage.getItem("lekha_app_key");
      const id = old?.startsWith("user:") ? old : "user:" + crypto.randomUUID();
      const headers = {"x-buddy-key":id,"content-type":"application/json"};
      const previous = await fetch("/api/buddy/state",{headers,cache:"no-store"});
      if(previous.status===401){location.replace(authTarget());return}
      if (!previous.ok) throw Error();
      const state = await previous.json();
      if (state.is_demo !== false) throw Error();
      if (old?.startsWith("user:") || state.saved_amount > 0 || state.voice_entries?.length){
        if (!confirm("Update your existing goal? Changing the goal type can change which amounts appear. Cancel to leave it unchanged.")) {
          $("status").textContent = "Your existing goal is unchanged."; $("resume").hidden = false; return;
        }
      }
      const payload = {goal_name:$("name").value.trim() || goal.name,goal_target:$("amount").valueAsNumber,
        world_theme:goal.id,language:$("voice").value,persona:$("tone").value};
      const r = await fetch("/api/buddy/state",{method:"POST",headers,body:JSON.stringify(payload)});
      if (!r.ok) throw Error();
      const result = await r.json();
      if (!result.ok || result.state?.is_demo !== false || result.state.goal_target !== payload.goal_target) throw Error();
      localStorage.setItem("lekha_app_key",id);
      location.assign("/app");
    } catch { $("status").textContent = "Couldn’t confirm your goal. Check your connection and browser storage, then retry."; }
    finally { $("save").disabled = $("back").disabled = false; }
  };
})();
