import {scenes} from './future.mjs';
export function film(root,s,bridge){
  root.innerHTML=`<canvas width="720" height="900" aria-label="Weekly film"></canvas>
    <div class="row"><button id="watch">▶ Play</button><button id="listenFilm">▶ Narrate</button><button id="saveReel">Save film</button></div>
    <div class="playState" role="status"></div><div id="download"></div>
    <label><input type="checkbox" id="filmVisible"> Include amounts in captions and voice</label>
    <label>Voice language <select id="filmLang"></select></label>
    <p>Play uses captions. Narrate sends a weekly summary to Sarvam. Save film records one playback, with sound if narration is ready. Notes stay private.</p>
    <details><summary>Read the story</summary><p id="captions"></p></details>`;
  const get=id=>root.querySelector('#'+id),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');
  const status=x=>root.querySelector('.playState').textContent=x;
  const image=document.getElementById('homeHeroImg'),lang=get('filmLang'),show=get('filmVisible');
  for(const o of document.getElementById('askLangSelect').options)lang.add(new Option(o.text,o.value));
  lang.value=s.language||'en-IN';
  const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  let slides,frame=0,running=false,start=0,duration=30000,token=0,rec,media,recordUrl,voice,ac,output,source,old=-1;
  function draw(fraction){
    const time=Math.min(.99999,fraction)*slides.length,i=Math.floor(time),p=time-i;
    if(!motion&&i===old&&fraction!==0)return;old=i;
    const [title,value,copy]=slides[i];
    ctx.fillStyle='#083e33';ctx.fillRect(0,0,720,900);
    if(image.naturalWidth){
      const scale=Math.max(720/image.naturalWidth,447/image.naturalHeight);
      const w=image.naturalWidth*scale,h=image.naturalHeight*scale;
      ctx.save();ctx.beginPath();ctx.rect(0,0,720,447);ctx.clip();
      ctx.drawImage(image,(720-w)/2,(447-h)/2,w,h);ctx.restore();
    }
    ctx.fillStyle='#07382e';ctx.beginPath();ctx.roundRect(26,24,250,54,25);ctx.fill();
    const text=(str,x,y,size,color,serif=false,width=615)=>{
      ctx.font='bold '+size+'px '+(serif?'Georgia,serif':'system-ui');ctx.fillStyle=color;ctx.fillText(str,x,y,width);
    };
    text('lekha   /   '+(s.is_demo?'DEMO':'MY WEEK'),48,61,26,'#fff4da');
    for(let j=0;j<12;j++){
      const t=(j*.17+fraction*4)%1;
      ctx.globalAlpha=.8*Math.sin(t*Math.PI);ctx.fillStyle='#fff6d0';ctx.beginPath();ctx.arc((j*127)%710,447-t*350,3+j%4,0,Math.PI*2);ctx.fill();
    }ctx.globalAlpha=1;
    slides.forEach((_,j)=>{const w=624/slides.length;ctx.fillStyle='#517365';ctx.fillRect(48+w*j,485,w-7,6);ctx.fillStyle='#ffca7b';ctx.fillRect(48+w*j,485,(w-7)*(j<i?1:j>i?0:motion?p:1),6)});
    const dy=motion?Math.round(14*Math.max(0,1-6*p)):0;
    text(title.toUpperCase(),48,555+dy,25,'#ffcf8b');
    text(value,45,648+dy,75,'#fff9e8',true);
    const words=copy.split(' ');let line='',y=716;
    ctx.font='bold 30px system-ui';
    for(const word of words){if(ctx.measureText(line+' '+word).width>610){text(line,48,y,30,'#e2eddf');y+=41;line=''}line+=(line?' ':'')+word}
    text(line,48,y,30,'#e2eddf');
    text(s.is_demo?'Simulated money  ·  Practice week':'Personal log  ·  Self-reported',48,850,23,'#b6d8bf');
    canvas.setAttribute('aria-label',slides[i].join('. '));
  }
  function stop(){
    running=false;cancelAnimationFrame(frame);
    if(voice){voice.pause();voice.currentTime=0}
    if(rec?.state==='recording')rec.stop();
    media?.getVideoTracks().forEach(t=>t.stop());
    get('watch').textContent='▶ Play';
    get('saveReel').disabled=get('listenFilm').disabled=false;
  }
  function clear(){
    token++;stop();voice=null;duration=30000;source?.disconnect();source=null;
    if(recordUrl)URL.revokeObjectURL(recordUrl);recordUrl=null;get('download').replaceChildren();
    get('listenFilm').textContent='▶ Narrate';slides=scenes(s,show.checked);
    get('captions').textContent=slides.map(x=>x.join('. ')).join(' · ');
    status(show.checked?'Amounts visible in film':'Amounts hidden in film');
    draw(0);
  }
  async function play(save=false){
    if(running){stop();status('Stopped');return}
    const id=token;
    running=true;get('watch').textContent='■ Stop';get('saveReel').disabled=get('listenFilm').disabled=true;
    try{
      if(ac)await ac.resume();
      if(id!==token||!running)return;
      if(save){
        if(!canvas.captureStream||!window.MediaRecorder||(voice&&!output))throw Error();
        media=canvas.captureStream(24);
        if(voice&&output)media.addTrack(output.stream.getAudioTracks()[0]);
        const codec=['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));
        if(!codec)throw Error();
        const r=rec=new MediaRecorder(media,{mimeType:codec}),chunks=[];
        r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
        r.onstop=()=>{
          if(id!==token||!chunks.length)return;
          if(recordUrl)URL.revokeObjectURL(recordUrl);
          recordUrl=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));
          const a=document.createElement('a');a.href=recordUrl;a.download='Lekha-week.'+(codec.includes('mp4')?'mp4':'webm');a.textContent='Download film ↓';
          get('download').replaceChildren(a);
        };r.start();
      }
      if(voice)await voice.play();
      if(id!==token||!running)return;
      start=performance.now();function tick(now){
        if(!running||id!==token)return;
        const f=Math.min(1,Math.max(0,(now-start)/duration));draw(f);
        status((save?'Recording':'Playing')+' · '+Math.floor(f*duration/1000)+' / '+Math.ceil(duration/1000)+'s'+(voice?' · Bulbul':' · Captions'));
        if(f<1)frame=requestAnimationFrame(tick);else{stop();status(save?'Recording finished':'Your week · Replay anytime')}
      }tick(start);
    }catch{if(id===token){stop();status(save?'Recording unavailable. Try the weekly PNG instead.':'Audio unavailable. Play the captions instead.');voice=null}}
  }
  get('watch').onclick=()=>play();get('saveReel').onclick=()=>play(true);
  get('listenFilm').onclick=async()=>{
    if(voice)return play();
    const id=token;
    get('listenFilm').disabled=true;get('watch').disabled=get('saveReel').disabled=true;status('Preparing voice with Sarvam…');
    try{
      if(!ac&&window.AudioContext){ac=new AudioContext();output=ac.createMediaStreamDestination()}
      if(ac)await ac.resume();
      const result=await bridge.api('/api/buddy/story-voice',{method:'POST',signal:AbortSignal.timeout(24000),body:JSON.stringify({language:lang.value,show:show.checked})});
      if(id!==token)return;
      if(!result.live||!result.audio)throw Error();
      const a=new Audio();
      await new Promise((ok,err)=>{a.onloadedmetadata=ok;a.onerror=err;a.src='data:audio/wav;base64,'+result.audio});
      if(id!==token)return;
      if(ac){source=ac.createMediaElementSource(a);source.connect(ac.destination);source.connect(output)}
      voice=a;duration=Math.max(30000,Math.ceil(a.duration*1000)+500);
      get('captions').textContent=result.script;
      get('listenFilm').textContent='▶ Replay voice';
      status('Bulbul · '+result.language+' · Press Play');
    }catch{if(id===token)status('Narration unavailable. Captions are ready.')}
    finally{if(id===token){get('watch').disabled=get('saveReel').disabled=get('listenFilm').disabled=false}}
    if(id===token&&voice)await play();
  };
  lang.onchange=show.onchange=()=>{clear();get('watch').disabled=false};clear();
  return ()=>{token++;running=false;cancelAnimationFrame(frame);voice?.pause();if(rec?.state==='recording')rec.stop();media?.getTracks().forEach(t=>t.stop());ac?.close();if(recordUrl)URL.revokeObjectURL(recordUrl)};
}
