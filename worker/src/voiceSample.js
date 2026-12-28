// One public example with fictional amounts. Never accepts user text, a voice
// upload, arbitrary synthesis parameters or any data from an account.
const script='आज बस से जाकर आपने ₹280 कम खर्च किए। Goa के लिए ₹250 अलग रखे। अगर कल आप ₹50 वापस लेते हैं, तो आपके goal में ₹200 बचेंगे।';
const html=(copy,status=200)=>new Response('<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lekha · Listen</title><link rel="stylesheet" href="/account.css"><main><a class="brand" href="/">lekha</a><small>Goa · Sample money</small><h1>How much did you keep?</h1><p lang="hi">'+script+'</p>'+copy+'</main></html>',{status,headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-store','x-robots-tag':'noindex'}});
export async function voiceSample(request,env){
 const path=new URL(request.url).pathname;
 const db=env.DB;
 await db.prepare('CREATE TABLE IF NOT EXISTS lekha_voice_example(id INTEGER PRIMARY KEY, audio TEXT, elapsed INTEGER, warnings INTEGER)').run();
 const read=()=>db.prepare('SELECT * FROM lekha_voice_example WHERE id=1').first();
 let row=await read();
 if(!row&&path==='/sample-studio'&&Date.now()<Date.parse('2026-12-29T18:30Z')){
   if(request.method==='GET')return html('<form method="post"><label>Invited model<input name="model" required autocomplete="off" maxlength="40"></label><button>Render fixed sample</button></form>');
   if(request.method!=='POST'||request.headers.get('Origin')!==new URL(request.url).origin)return html('Unavailable',403);
   const model=(await request.formData()).get('model');
   if(typeof model!=='string'||model.length>40)return html('Invalid selection',400);
   const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(model)))).map(x=>x.toString(16).padStart(2,'0')).join('');
   if(digest!=='49e33aef1c455286331594a6ca11a99cd1517834a44d28afd2aee4cfeb5c7fb2')return html('Check selection',400);
   if(!env.SARVAM_API_KEY)return html('Voice service not configured here.',503);
   const start=Date.now();
   const response=await fetch('https://api.sarvam.ai/text-to-speech',{method:'POST',headers:{'api-subscription-key':env.SARVAM_API_KEY,'content-type':'application/json'},body:JSON.stringify({model,text:script,language_code:'hi-IN',speaker:'shubh_enhi_companion',output_audio_codec:'wav'}),signal:AbortSignal.timeout(90000)});
   if(!response.ok)return html('Speech request returned '+response.status,502);
   const data=await response.json();
   const clip=data.audios?.[0];
   if(typeof clip!=='string'||!/^UklGR[A-Za-z0-9+/=]+$/.test(clip)||clip.length>1800000)return html('Unexpected audio format',502);
   await db.prepare('INSERT OR IGNORE INTO lekha_voice_example (id,audio,elapsed,warnings) VALUES (1,?,?,?)').bind(clip,Date.now()-start,data.warnings?.length??0).run();
   row=await read();
 }
 if(!row)return html('The audio example is being prepared.',404);
 const audio='data:audio/wav;base64,'+row.audio;
 return html('<audio controls style="width:100%" src="'+audio+'"></audio><a download="Lekha-Goa.wav" href="'+audio+'">Download WAV</a><p>Original audio · Sarvam’s latest TTS model · shubh_enhi_companion · Hindi with English words</p><p>One synthesis request took '+row.elapsed+' ms. Provider warnings received: '+row.warnings+'.</p><a href="/demo#guide">Try the free simulation →</a>');
}
