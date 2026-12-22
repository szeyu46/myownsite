'use strict';
// Wavelets are independent points of light. The room itself is a locked camera.
const waterCanvas=document.getElementById('glints');
const ctx2=waterCanvas.getContext('2d');
const motion=matchMedia('(prefers-reduced-motion:reduce)');
let wv=0,hv=0,view={},lastUpdate=0,glintFrame;
const scatter=Array.from({length:125},(_,i)=>({
  a:Math.random(),b:Math.random(),s:Math.random()*1.45+.5,
  shift:Math.random()*6.284,place:i%4,speed:Math.random()*.64+.38
}));
function sizeGlints(w,h,box){
  const px=Math.min(2,devicePixelRatio||1);
  waterCanvas.width=Math.round(w*px);
  waterCanvas.height=Math.round(h*px);
  ctx2.setTransform(px,0,0,px,0,0);
  view=box;wv=w;hv=h;
  runLight();
}
function runLight(){
  cancelAnimationFrame(glintFrame);
  if(!motion.matches&&!document.hidden) glintFrame=requestAnimationFrame(animateWater);
}
motion.addEventListener('change',runLight);
document.addEventListener('visibilitychange',runLight);
function animateWater(ms){
  glintFrame=requestAnimationFrame(animateWater);
  if(ms-lastUpdate<40) return;
  lastUpdate=ms;
  const ctx=ctx2,t=ms/1000;
  const dark=document.body.dataset.time==='night';
  const sunset=document.body.dataset.time==='sunset';
  ctx.clearRect(0,0,wv,hv);
  const sx=view.w/1672,sy=view.h/941;
  ctx.save();
  ctx.translate(view.x,view.y);ctx.scale(sx,sy);
  ctx.globalCompositeOperation='lighter';
  for(const p of scatter){
    const u=t*p.speed+p.shift;
    const glimmer=Math.pow((1+Math.sin(u*2.4))*.5,5);
    let x,y;
    if(p.place===0){
      x=885+344*p.a+Math.sin(u)*6;y=22+p.b*64+Math.cos(u)*2;
    }else if(p.place===1){
      x=1220+p.a*400+Math.cos(u)*9;y=600+p.b*305+Math.sin(u)*3;
    }else if(p.place===2){
      x=39+144*p.a+Math.sin(u)*5;y=220+p.b*225+Math.cos(u)*3;
    }else{
      x=794+383*p.a+Math.sin(u)*3;y=904-(x-794)*.15+p.b*32+Math.cos(u)*3;
    }
    if(x<0||y<0||x*sx+view.x<0||x*sx+view.x>wv)continue;
    ctx.globalAlpha=glimmer*(p.place===0 ? .52 : .32);
    ctx.fillStyle=sunset?'#ffcb7e':dark?'#aacbff':'#ddf9ff';
    ctx.beginPath();ctx.ellipse(x,y,p.s*(1.2+glimmer*1.15),p.s*.7,Math.sin(u)*.23,0,Math.PI*2);ctx.fill();
    if(dark && p.a<.59){
      const fireX=p.place%2===1?1110+p.b*150:100+p.b*160;
      const fireY=150+p.a*880;
      const alpha=Math.max(0,Math.sin(u*1.7));
      if(!alpha)continue;
      const fx=fireX+Math.sin(u*.46)*34+Math.cos(u)*8,fy=fireY+Math.cos(u*.73)*28;
      const color=ctx.createRadialGradient(fx,fy,.5,fx,fy,p.s*6.2);
      color.addColorStop(0,'#ffec98');color.addColorStop(.18,'#ffa73a77');color.addColorStop(1,'#ff9a1c00');
      ctx.globalAlpha=alpha*.85;ctx.fillStyle=color;ctx.fillRect(fx-14,fy-14,28,28);
    }
  }
  ctx.restore();
  outside(ctx,view,t,wv,hv);
}
// Synthesize a stereo shore from gently filtered noise. Create only on user gesture.
let ocean,level,on=false;
const soundControl=document.querySelector('#sound');
function buildSound(){
  ocean=new (window.AudioContext||window.webkitAudioContext)();
  level=ocean.createGain();level.gain.value=0;
  level.connect(ocean.destination);
  const vary=(node,frequency,depth)=>{
    const wave=ocean.createOscillator(),range=ocean.createGain();
    wave.frequency.value=frequency;range.gain.value=depth;
    wave.connect(range);range.connect(node);wave.start();
  };
  for(const [j,hz,rate,volume] of [[0,370,.104,.28],[1,860,.132,.095],[2,2450,.091,.041]]){
    const frames=Math.floor(ocean.sampleRate*(9.7+j*1.28));
    const buff=ocean.createBuffer(2,frames,ocean.sampleRate);
    for(let channel=0;channel<2;channel++){
      const data=buff.getChannelData(channel);
      for(let i=0;i<frames;i++)data[i]=Math.random()*2-1;
    }
    const src=ocean.createBufferSource(),filter=ocean.createBiquadFilter(),out=ocean.createGain();
    src.loop=true;src.buffer=buff;filter.type='lowpass';filter.frequency.value=hz;filter.Q.value=-3.5;
    out.gain.value=volume;
    vary(out.gain,rate,volume*.49);
    vary(filter.frequency,rate+.002,hz*.32);
    vary(out.gain,.032+j*.01,volume*.18);
    src.connect(filter);filter.connect(out);out.connect(level);src.start();
  }
}
function fade(){
  if(!ocean)return;
  level.gain.cancelScheduledValues(ocean.currentTime);
  level.gain.setTargetAtTime(on && !document.hidden ? .58 : 0,ocean.currentTime,.26);
}
document.addEventListener('visibilitychange',fade);
soundControl.addEventListener('click',async()=>{
  try{
    if(!ocean)buildSound();
    on=!on;
    if(on) await ocean.resume();
    fade();
    soundControl.setAttribute('aria-pressed',String(on));
    soundControl.ariaLabel=on?t('关闭海浪声|關閉海浪聲|Mute waves|Silenciar olas'):t('开启海浪声|開啟海浪聲|Listen to waves|Oír las olas');
    soundControl.dataset.hint=soundControl.ariaLabel;
    if(!on) setTimeout(()=>{if(!on&&ocean.state==='running')ocean.suspend()},1650);
  }catch{
    on=false;
    soundControl.ariaLabel=soundControl.dataset.hint='当前浏览器无法播放声音';
    document.getElementById('announce').textContent=soundControl.ariaLabel;
  }
});

