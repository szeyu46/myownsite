'use strict';
topic.racer='W17 · 安东内利 12 号|W17 · 安東內利 12 號|W17 · Antonelli #12|W17 · Antonelli n.º 12';
const scaleModel='W17 赛车模型|W17 賽車模型|W17 scale model|Maqueta W17';
const raceDetails=[
  ['full','整车|全車|Full car|Coche','侧箱上的银色斜纹下，一道青绿腰线沿着车身向前延伸。|黑色車身，銀色斜紋。青綠色條線由側箱一直去到車鼻。|A streak of turquoise runs from the silver sidepod stripes towards the nose.|Una línea turquesa une las franjas plateadas del pontón con el morro.'],
  ['rear','车尾|車尾|Rear|Zaga','后轮上方是安东内利的 12 号，旁边藏着一簇银星。|後輪上面係安東內利嘅 12 號，隔籬有一簇銀星。|Antonelli’s number 12 sits beside a cluster of silver stars.|El 12 de Antonelli se asoma entre la rueda trasera y un grupo de estrellas plateadas.'],
  ['cockpit','座舱|座艙|Cockpit|Cabina','沿着座舱上方的黑色 Halo 往后看，进气口顶上有一抹亮黄。|沿住座艙上面嘅黑色 Halo 望返去，入氣口頂有一抹鮮黃。|Follow the black halo back to the yellow camera above the air intake.|Detrás del halo negro se ve la cámara amarilla sobre la toma de aire.'],
  ['nose','前翼|前翼|Front wing|Alerón','车鼻向前收窄，前翼贴近地面。轮胎侧面留了一圈红色。|車鼻一路收窄，前翼貼近地面。輪胎側面有一圈紅色。|The nose tapers down to the front wing, just above the ground. A red ring traces the tyre.|El morro desciende hasta el alerón delantero. Una línea roja rodea el neumático.']
];
function modelLink(){
 return '<a class="model-link-w17" href="#/racer"><img alt="" width="105" height="35" src="assets/w17-12.webp" loading="lazy"><span>'+t(scaleModel)+'</span><span aria-hidden="true">↗</span></a>';
}
function renderModel(node){
 const driver=t('基米·安东内利|基米·安東內利|Kimi Antonelli|Kimi Antonelli');
 const trailer=t('杭州 F1 城市赛预告片|杭州 F1 城市賽預告片|Hangzhou F1 trailer|Tráiler de F1 en Hangzhou');
 const info=t('赛车模型|賽車模型|Scale model|Maqueta');
 const initial=Math.max(0,raceDetails.findIndex(([key])=>key===routePart));
 node.innerHTML=`<article class="scale-model" aria-labelledby="sectionTitle">
 <div class="model-top"><a href="#/collections"><span aria-hidden="true">←</span> ${t(topic.collections)}</a><span aria-hidden="true">/</span><span>${info}</span></div>
 <div class="model-head"><div><div class="constructor">MERCEDES-AMG &nbsp;PETRONAS</div><h2 id="sectionTitle">W17</h2></div>
 <div class="model-driver"><b>12</b><span>${driver}</span></div></div>
 <figure class="model-view" data-detail="full" aria-label="${t(topic.racer)}">
 <div class="model-car"><img width="2172" height="724" src="assets/w17-12.webp" draggable="false" alt="${t('安东内利的 12 号赛车侧面，车头朝右，黑银车身配青绿腰线和红边轮胎。|安東內利嘅 12 號賽車，車頭向右，黑銀色車身配青綠色條紋同紅邊輪胎。|Side view of Antonelli’s black and silver No. 12 with turquoise stripes, red tyre markings and nose pointing right.|Perfil derecho del coche negro y plateado número 12 de Antonelli con franjas turquesas y neumáticos con detalles rojos.')}"></div>
 </figure>
 <div class="model-tools" role="group" aria-label="${t('查看车身细节|睇車身細節|Inspect the model|Explorar la maqueta')}">${raceDetails.map(([key,label])=>`<button type="button" data-part="${key}">${t(label)}</button>`).join('')}</div>
 <div class="model-foot"><p aria-live="polite" aria-atomic="true"></p>
 <a class="model-film" href="#/projects/film"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.2" fill="none" stroke="currentColor" stroke-width="1.35"/><path fill="currentColor" d="M9.2 7.4v9.2l7.7-4.6z"/></svg><span>${trailer}</span><small>00:42</small></a></div></article>`;
 const article=node.querySelector('.scale-model'), stage=article.querySelector('figure');
 const buttons=Array.from(article.querySelectorAll('button'));
 let index=initial,point=null;
 function show(n,focus=false,persist=true){
  index=(n+buttons.length)%buttons.length;
  const [key,,caption]=raceDetails[index];
  stage.dataset.detail=key;
  article.querySelector('p').textContent=t(caption);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  if(focus)buttons[index].focus({preventScroll:true});
  if(persist){
   const hash='#/racer'+(index?'/'+key:'');
   routePart=index?key:'';
   if(location.hash!==hash)try{history.replaceState(null,'',hash)}catch{location.hash=hash}
  }
 }
 buttons.forEach((b,i)=>{b.onclick=()=>show(i)});
 article.addEventListener('keydown',e=>{
   if(e.altKey||e.metaKey||e.ctrlKey||!e.target.closest('.model-tools'))return;
   const to={ArrowRight:index+1,ArrowLeft:index-1,Home:0,End:buttons.length-1};
   if(Object.hasOwn(to,e.key)){e.preventDefault();show(to[e.key],true)}
 });
 stage.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0)return;
   point=[e.clientX,e.clientY,e.pointerId];
   stage.setPointerCapture(e.pointerId);
 });
 stage.addEventListener('pointercancel',()=>{point=null});
 stage.addEventListener('pointerup',e=>{
   if(!point||e.pointerId!==point[2])return;
   const dx=e.clientX-point[0],dy=e.clientY-point[1];point=null;
   if(Math.abs(dx)>34&&Math.abs(dx)>1.4*Math.abs(dy))show(index+(dx<0?1:-1));
 });
 show(index,false,false);
}
