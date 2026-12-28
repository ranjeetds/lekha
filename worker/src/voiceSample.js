// One public example with fictional amounts. Never accepts user text, a voice
// upload, arbitrary synthesis parameters or any data from an account.
const script='आज बस से जाकर आपने ₹280 कम खर्च किए। Goa के लिए ₹250 अलग रखे। अगर कल आप ₹50 वापस लेते हैं, तो आपके goal में ₹200 बचेंगे।';
const html=(copy,status=200)=>new Response('<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lekha · Listen</title><link rel="stylesheet" href="/account.css"><main><a class="brand" href="/">lekha</a><small>Goa · Sample money</small><h1>How much did you keep?</h1><p lang="hi">'+script+'</p>'+copy+'</main></html>',{status,headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-store','x-robots-tag':'noindex'}});
export function voiceSample(){
 return html('<audio controls preload="metadata" style="width:100%" src="/assets/lekha-goa.wav"></audio><a download="Lekha-Goa.wav" href="/assets/lekha-goa.wav">Download WAV</a><p>Original audio · Sarvam’s latest TTS model · shubh_enhi_companion · Hindi with English words</p><p>One synthesis request took 2,702 ms. The provider returned no warnings.</p><a href="/demo#guide">Try the free simulation →</a>');
}
