'use strict';
topic.sample='塔罗创作样例|塔羅創作示例|Tarot Creator|Ejemplo de tarot';
const tarotCards=[
 ['sun','太阳|太陽|Sun|Sol','The Sun','你上一次很想跟人分享好消息，是什么时候？|你上一次好想同人分享好消息係幾時？|When did you last want to share good news?|¿Cuándo quisiste compartir una buena noticia?','今天还能为那件事留半小时吗？|今日可唔可以留半個鐘畀佢？|Could you give that joy half an hour today?|¿Puedes dedicar media hora a esa alegría hoy?'],
 ['moon','月亮|月亮|Moon|Luna','The Moon','把让你不安的事写下来。|寫低令你唔安心嘅事。|Write down what is worrying you.|Escribe lo que te preocupa.','圈出事实，给猜测划条线。哪件小事能让你多知道一点？|圈住事實，喺估計下面劃線。有咩小事可以幫你了解多啲？|Mark the facts and underline the guesses. How could you learn a little more?|Separa los hechos de las suposiciones. ¿Cómo podrías saber un poco más?'],
 ['star','星星|星星|Star|Estrella','The Star','如果不用给任何人看，你今天会做什么？|如果唔使畀人睇，今日你想做咩？|What would you make if nobody saw it?|¿Qué crearías si nadie lo viera?','给它十分钟，写一行代码，或画满一页纸。|畀自己十分鐘，寫行程式或者畫滿一張紙。|Give it ten minutes. Write a line of code or fill a page with drawings.|Dale diez minutos. Escribe una línea de código o llena una página de dibujos.']
];
const views=[
 ['village','海边的石板巷|海邊嘅石板巷|A lane by the sea|Un callejón junto al mar','小屋最早在一条石板巷里，再往前走就是海。|最初間屋喺條石板巷，行前幾步就係海。|The first studio was down a cobbled lane near the sea.|La primera casa estaba en una calle empedrada junto al mar.'],
 ['afternoon','屋顶的风|天台嘅風|On the roof|En el tejado','风有点大，翻页倒是省力了。|風有啲大，唔使自己揭書。|The wind turns the pages for me.|El viento pasa las páginas por mí.'],
 ['sunset','日落之前|日落之前|Before sunset|Antes del ocaso','写下今天的念头，留半页给明天。|寫低今日嘅諗法，留半頁畀聽日。|Half a page for today, half for tomorrow.|Media página para hoy y media para mañana.'],
 ['night','海上亮灯了|海上著燈喇|Lights on the water|Luces sobre el mar','露台上有两把椅子，另一把留给你。|露台有兩張櫈，仲有一張留畀你。|Two chairs on the terrace. One is yours.|Dos sillas en la terraza. Una es para ti.']
];
let season='summer',sky='clear';
const seasons={spring:'春 · 花瓣|春 · 花瓣|Spring|Primavera',summer:'夏 · 晴海|夏 · 晴海|Summer|Verano',autumn:'秋 · 落叶|秋 · 落葉|Autumn|Otoño',winter:'冬 · 飘雪|冬 · 飄雪|Winter|Invierno'};
const skies={clear:'晴朗|天晴|Clear|Despejado',rain:'小雨|微雨|Rain|Lluvia',mist:'海雾|海霧|Mist|Niebla'};
function weather(root){
 const row=(data,key,choice)=>`<div class="places climate">${Object.entries(data).map(([k,v])=>`<button data-${key}="${k}" aria-pressed="${k===choice}">${t(v)}</button>`).join('')}</div>`;
 root.innerHTML=heading('季节|季節|Season|Estación')+row(seasons,'season',season)+heading('天气|天氣|Weather|Tiempo')+row(skies,'sky',sky)+
 heading('光线|光線|Light|Luz')+row({afternoon:'午后|下晝|Afternoon|Tarde',sunset:'日落|日落|Sunset|Atardecer',night:'深夜|深夜|Night|Noche'},'moment',homeTime)+
 `<button class="solid" id="gooutside">${t('回到小屋|返小屋|Back to the room|Volver')}</button>`;
 root.querySelectorAll('.climate button').forEach(btn=>btn.onclick=()=>{
   const data=btn.dataset;if(data.season)season=data.season;if(data.sky)sky=data.sky;if(data.moment)homeTime=data.moment;
   document.body.dataset.season=season; document.body.dataset.sky=sky; document.body.dataset.time=homeTime;
   if(typeof ensurePhotoForState==='function')ensurePhotoForState();
   btn.parentElement.querySelectorAll('button').forEach(el=>el.ariaPressed=String(el===btn));
   refreshTime();
 });
 root.querySelector('#gooutside').onclick=returnHome;
}
function outside(ctx,box,time,width,height){
 if(sky==='clear'&&season==='summer')return;
 ctx.save();
 ctx.beginPath();ctx.rect(0,0,width,height);
 const edge=[[210,235],[375,141],[396,40],[491,46],[524,135],[680,80],[1215,154],[1144,471],[1260,758],[716,935],[342,887],[103,687],[203,380]];
 edge.forEach(([x,y],i)=>ctx[i?'lineTo':'moveTo'](box.x+x*box.w/1672,box.y+y*box.h/941));ctx.closePath();ctx.clip('evenodd');
 const colors={spring:'#ffd3e7',autumn:'#ffb15c',winter:'#d5e6ff',summer:'#e5e8e9'};
 if(sky==='mist'||season==='winter'){ctx.globalAlpha=sky==='mist'?.16:.07;ctx.fillStyle='#c8ddd9';ctx.fillRect(0,0,width,height)}
 if(sky==='rain'){ctx.globalAlpha=.36;ctx.lineWidth=1;ctx.strokeStyle='#addbe5';ctx.beginPath();for(let i=0;i<150;i++){const x=(width*2+i*791-time*120%width)%width,y=(i*997+time*(420+i%4*20))%height;ctx.moveTo(x,y);ctx.lineTo(x-3,y+13)}ctx.stroke()}
 if(season!=='summer'){
  const flake=season==='winter';
  for(let i=0;i<(flake?112:38);i++){
    const speed=22+i%17,phase=time+i*37,x=(((i*131+time*25+Math.sin(phase*.8)*23)%width)+width)%width,y=(i*153+time*speed)%height;
    ctx.globalAlpha=.33+i%6*.09;ctx.fillStyle=colors[season];ctx.beginPath();ctx.ellipse(x,y,flake?1.6:5.5,flake?1.6:1.6+Math.abs(Math.sin(phase)),phase,0,Math.PI*2);ctx.fill();
  }
 }
 ctx.restore();
}

function deal(target){
  target.innerHTML='<p class="deck-intro">'+t('想一件最近挂在心上的事，挑一张牌。|揀一張牌，諗吓最近掛心嘅事。|Think of a question and choose a card.|Piensa en algo que te importe y elige una carta.')+'</p><div class="cards"></div><div class="reading-text" aria-live="polite"></div>';
  const row=target.querySelector('.cards'), answer=target.querySelector('.reading-text');
  const pack=tarotCards.slice();
  for(let n=pack.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[pack[n],pack[j]]=[pack[j],pack[n]]}
  const constellation='<g stroke="currentColor" stroke-width="1.45" fill="none"><ellipse cx="32" cy="32" rx="19" ry="24"/><ellipse cx="32" cy="32" rx="25" ry="17" transform="rotate(-24 32 32)"/><path fill="currentColor" d="M32 14Q34 30 44 32Q34 34 32 50Q30 34 20 32Q30 30 32 14Z"/><circle cx="15" cy="14" r="1.6"/><circle cx="50" cy="52" r="1.6"/></g>';
  pack.forEach(([icon,cn,en,question,note],i)=>{
    const b=document.createElement('button');
    b.className='card';
    b.ariaLabel=t('选牌|揀牌|Select card|Elige carta')+' '+(i+1);
    b.innerHTML='<span class="rotor"><span class="back">'+sketch(constellation)+'</span><span class="face" aria-hidden="true">'+sketch(art[icon])+'<small>'+en+'</small></span></span>';
    b.addEventListener('click',()=>{
      if(row.classList.contains('dealt'))return;
      row.classList.add('dealt');
      b.classList.add('chosen');b.ariaLabel=t(cn);
      for(const other of row.children){if(other!==b)other.disabled=true}
      answer.innerHTML='<h3>'+t(cn)+'</h3><p><strong>'+t(question)+'</strong></p><p>'+t(note)+'</p><button class="solid">'+t('重新洗牌|洗牌|Shuffle|Barajar')+'</button>';
      answer.querySelector('button').onclick=()=>{deal(target);target.querySelector('.card').focus({preventScroll:true})};
    });
    row.append(b);
  });
}
function album(root){
  let current=0;
  function show(){
    const [file,title,caption]=views[current].map(t);
    const url='assets/'+file+'.webp';
    root.innerHTML='<figure class="print"><img src="'+url+'" alt="'+title+'"><figcaption>'+title+'</figcaption></figure>'+
      '<div class="underprint"><p aria-live="polite">'+caption+'</p>'+
      '<div class="actions"><button class="solid">'+t('下一张|下一張|Next|Siguiente')+'</button><a class="ink-link" href="'+url+'" download="Szeyu-'+file+'.webp">'+t('保存图片|儲存圖片|Save image|Guardar')+'</a><span>'+(current+1)+' / '+views.length+'</span></div></div>';
    root.querySelector('button').onclick=()=>{current=(current+1)%views.length;show();root.querySelector('button').focus({preventScroll:true})};
  }
  show();
}
