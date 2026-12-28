const form=document.getElementById('account'),alt=document.getElementById('alternate');
const create=location.pathname==='/signup';
const next=new URLSearchParams(location.search).get('next')||'';
const target=/^\/(?:onboarding|app)(?:[?#].*)?$/.test(next)?next:(create?'/onboarding':'/app');
if(next)alt.search='?next='+encodeURIComponent(target);
form.onsubmit=async e=>{
  e.preventDefault();
  const button=form.querySelector('button'),error=document.getElementById('problem');
  button.disabled=true;error.textContent='';
  try{
    const res=await fetch(create?'/api/auth/signup':'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
    const data=await res.json();
    if(!res.ok||!data.ok){error.textContent=data.error||'Please check your details.';return}
    try{
      localStorage.setItem('lekha:account-change',String(Date.now()));
      if(create)localStorage.removeItem('lekha_app_key');
    }catch{}
    form.reset();location.replace(target);
  }catch{error.textContent='Unable to reach Lekha. Please try again.'}
  finally{button.disabled=false}
};
