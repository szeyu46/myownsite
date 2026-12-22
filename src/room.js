'use strict';
const $ = (s, parent=document) => parent.querySelector(s);
const home = $('#home'), model = $('#model'), photos = $('.photos'), menu = $('#menu');
const folio = $('#folio'), page = $('#page'), timeBtn = $('#time'), hideBtn = $('#hide'), exitView = $('#restore');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const byId = new Map();
function sceneSlot(date=new Date()){
  const h=date.getHours();
  return h>=6&&h<17?'afternoon':h>=17&&h<20?'sunset':'night';
}
const sceneSlots=['afternoon','sunset','night'];
let active = '', over = '', homeTime = sceneSlots.includes(document.body.dataset.time)?document.body.dataset.time:sceneSlot(), quiet = false, lastLink = null;
let sceneBox = {};
async function copyEmail(button){
  const email=button.dataset.copyEmail||field('mail');
  if(!email)return;
  let ok=false;
  try{await navigator.clipboard.writeText(email);ok=true}catch{}
  if(!ok){
    const area=document.createElement('textarea');
    area.value=email;area.setAttribute('readonly','');area.style.cssText='position:fixed;left:-9999px;opacity:0';
    document.body.append(area);
    try{area.select();ok=document.execCommand('copy')}catch{}
    area.remove();button.focus({preventScroll:true});
  }
  const status=button.closest('.mail-panel,.contact-strip')?.querySelector('.copy-status');
  const text=ok?t('已复制邮箱|已複製電郵|Email copied|Correo copiado'):t('复制失败，请长按选择邮箱|複製失敗，請長按揀電郵|Could not copy — select the address instead|No se pudo copiar. Selecciona la dirección.');
  if(status){status.textContent=text;status.classList.toggle('is-error',!ok)}
  $('#announce').textContent=text;
  if(ok){
    const label=button.dataset.label||button.textContent;button.dataset.label=label;
    button.textContent=t('已复制 ✓|已複製 ✓|Copied ✓|Copiado ✓');
    clearTimeout(button._copyTimer);
    button._copyTimer=setTimeout(()=>{button.textContent=button.dataset.label||label},2000);
  }
}
document.addEventListener('click',e=>{
  const button=e.target.closest?.('[data-copy-email]');
  if(button)copyEmail(button);
});
const hours = {
  afternoon: ['night','moon','切换到夜晚|轉到夜晚|Night|Noche'],
  night: ['sunset','sunset','切换到日落|轉到日落|Sunset|Atardecer'],
  sunset: ['afternoon','sun','切换到午后|轉到下晝|Afternoon|Tarde']
};
const timeAccent={afternoon:'#ffd078',sunset:'#ffb990',night:'#efb9fc'};
const objectsLabel={
  dog:'我的小狗|我嘅小狗|My dog|Mi perro',
  balcony:'小众点评|小眾點評|Xiaozhong Dianping|Xiaozhong Dianping',
  racer:topic.racer
};
document.body.dataset.look='b';
let routePart='';
const photoIds={afternoon:'day-photo',sunset:'dusk-photo',night:'night-photo',working:'work-photo',offtime:'offtime-photo',desk:'desk-photo',workbench:'workbench-photo',village:'village-photo'};
const afterLoadPhotos=['afternoon','sunset','night','working','offtime','desk','workbench','village'];
function ensurePhoto(name){
  const image=document.getElementById(photoIds[name]);
  if(!image||image.dataset.photoReady)return;
  if(image.dataset.srcset)image.srcset=image.dataset.srcset;
  image.dataset.photoReady='1';
}
function ensurePhotoForState(){
  const scene=document.body.dataset.scene;
  if(scene&&sceneMoods[scene]){ensurePhoto(sceneMoods[scene].photo);return;}
  if(document.body.dataset.working==='true'){ensurePhoto('working');return;}
  ensurePhoto(document.body.dataset.time||homeTime);
}
function prefetchAdditionalPhotos(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const load=()=>afterLoadPhotos.forEach(ensurePhoto);
  if('requestIdleCallback' in window)requestIdleCallback(load,{timeout:2000});else setTimeout(load,300);
}
window.addEventListener('load',prefetchAdditionalPhotos,{once:true});
const menuCoverImages=['assets/offtime-1200.webp','assets/workbench-1200.webp','assets/desk-1200.webp'];
function preloadMenuCovers(){
  menuCoverImages.forEach(src=>{const image=new Image();image.src=src});
}
function scheduleMenuCoverPreload(){
  if('requestIdleCallback' in window) requestIdleCallback(preloadMenuCovers);
  else setTimeout(preloadMenuCovers,1500);
}
window.addEventListener('load',scheduleMenuCoverPreload,{once:true});
const liveClock=$('#local-clock');
function updateClock(){
  const now=new Date(),time=[now.getHours(),now.getMinutes()].map(n=>String(n).padStart(2,'0')).join(':');
  if(time!==liveClock.dateTime){liveClock.dateTime=time;$('text',liveClock).textContent=time}
  const zone=byId.get('timeline')?.area;
  if(zone){const desc=time+' · '+t(topic.timeline);$('b',zone).textContent=desc;zone.ariaLabel=desc}
}
setInterval(updateClock,1000);
document.addEventListener('visibilitychange',updateClock);
window.addEventListener('focus',updateClock);
// Anchor zones in pixels of the 1672 x 941 master image.
function zone(key, label, x, y, w, h, i, secondary=false){
  const a=document.createElement('a');
  a.href='#/'+key;
  a.className='item';
  a.dataset.id=key;
  if(secondary || i<menu.children.length) a.tabIndex=-1;
  a.setAttribute('aria-label',label);
  if(secondary || i<menu.children.length) a.setAttribute('aria-hidden','true');
  a.style.cssText='left:'+x/16.72+'%;top:'+y/9.41+'%;width:'+w/16.72+'%;height:'+h/9.41+'%;--wait:'+(i*2.32+1.45)+'s';
  a.innerHTML='<svg class="draw" viewBox="0 0 200 155" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M148 19 C98 -9 9 18 5 76 C-1 131 76 157 140 139 C205 123 216 51 165 25 C141 10 110 9 85 14"/><path pathLength="1" d="M179 9l7-14 M190 18l16-9 M196 30l18-2"/></svg><b>'+label+'</b>'+(secondary?'':'<svg class="shine" viewBox="0 0 32 32"><use href="#spark"/></svg>');
  $('#objects').append(a);
  return a;
}
function react(el,id){
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse' && !active && !quiet) preview(id,el)});
  el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse' && !active && over===id) preview('')});
  el.addEventListener('focus',()=>{if(!active && el.matches(':focus-visible')) preview(id,el)});
  el.addEventListener('blur',()=>{if(!active && over===id) preview('')});
}
rooms.forEach(([key,stamp,color,x,y,w,h],i)=>{
  const anchor=menu.children[i]||null,label=t(topic[key]),area=zone(key,label,x,y,w,h,i);
  byId.set(key,{anchor,area,t:stamp,label,color});
  if(anchor)anchor.dataset.id=key;
  react(area,area.dataset.id);
});
for(const [key,x,y,w,h] of [['books',521,323,60,84],['writing',438,410,73,38]]){
 react(zone(key,t(topic[key]),x,y,w,h,0,true),key);
}
for(const [id,x,y,w,h] of [['racer',552,294,112,46],['balcony',926,334,149,134],['dog',708,649,113,100]]){
  const node=zone(id,t(objectsLabel[id]),x,y,w,h,14);
  if(id==='racer'){
    // On touchscreens reserve a central strip without covering books or the record player.
    node.style.left=(x+w/2)/16.72+'%';
    node.style.top=(y+h/2)/9.41+'%';
  }
  if(id==='balcony'){node.href=ghLive+'xzdp/index.html';node.target='_blank';node.rel='noopener noreferrer'}
  if(id==='dog'){
    node.removeAttribute('href');node.setAttribute('role','button');node.tabIndex=0;
    node.onclick=()=>{preview('dog',node);$('#announce').textContent=t(objectsLabel.dog)};
    node.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();node.click()}else if(e.key==='Escape')preview('')};
  }
  react(node,id);
}
document.addEventListener('pointerdown',e=>{if(!active && over==='dog'&&!e.target.closest('.item[data-id=dog]'))preview('')});
function preview(key, source){
  over=key;
  document.querySelectorAll('.hover').forEach(el=>el.classList.remove('hover'));
  const entry=byId.get(key);
  const fromObject=!!source?.classList.contains('item');
  const scene=key&&!fromObject?sceneOf(key):'';
  const mood=scene?sceneMoods[scene]:null;
  if(scene)document.body.dataset.scene=scene;
  else document.body.removeAttribute('data-scene');
  if(entry){
    entry.anchor?.classList.add('hover');
    if(!scene)(fromObject?source:entry.area).classList.add('hover');
  }
  if(objectsLabel[key])source?.classList.add('hover');
  document.body.dataset.working=String(!scene&&key==='projects');
  document.body.dataset.time=mood?mood.time:entry&&!['weather','timeline'].includes(key)?entry.t:homeTime;
  document.body.style.setProperty('--accent',mood?.accent||entry?.color||timeAccent[homeTime]);
  ensurePhotoForState();
}
function sizeScene(){
  const W=home.clientWidth,H=home.clientHeight,r=W/H;
  const f=1672/941;
  let w,h,x,y;
  if (compactNav.matches && quiet) {
    const vertical=r<=2/3;
    h=Math.min((vertical?1.55:1.26)*W/f,H*(vertical?.7:.74));
    w=h*f;
    x=.5*W-.409*w;
    if(W>=641)x-=W*(W<715?.065:.048);
    y=(H-h)*.5;
  } else if (compactNav.matches) {
    const vertical=r<=2/3;
    const head=$('.signature').getBoundingClientRect();
    const footer=$('footer').getBoundingClientRect();
    let firstY=Math.max(H*.125,head.bottom+5);
    const menuH=$('#directory').getBoundingClientRect().height;
    let endY=footer.top-menuH-16;
    h=Math.min((vertical?1.42:1.26)*W/f, Math.max(H*.33,endY-firstY-12));
    w=h*f;
    x=.5*W-.409*w;
    if(W>=641)x-=W*(W<715?.065:.048);
    y=firstY+Math.max(0,(endY-firstY-h)*.41);
    const mid=(y+h+footer.top)/2;
    $('#directory').style.setProperty('--nav-y',Math.min(mid,footer.top-menuH/2-3)+'px');
  }else if(W<=1120||r<=1.1){
    const free=W-dir.offsetWidth-W*.025;
    w=Math.min(free/.679,1.895*H);
    h=w/f;x=free*.488-w*.413;y=(H-h)*.5;
  }else{
    w=Math.min(Math.max(H*f,W),W*1.124,1.885*H);
    h=w/f;
    x=(w>W?.47:.41)*(W-w);
    y=(H-h)*.44;
  }
  sceneBox={x,y,w,h};
  Object.assign(model.style,{top:y+'px',left:x+'px',transform:'none',width:w+'px',height:h+'px'});
  const blendY=y>0.45, blendX=x>.75 || x+w<W-.75;
  const fades=[];
  if(blendY) fades.push('linear-gradient(to bottom,transparent 0%,black 5.8%,black 92%,transparent 100%)');
  if(blendX) fades.push('linear-gradient(to right,transparent 0%,black 10%,black 84%,transparent 100%)');
  photos.style.maskImage=fades.length?fades.join(','):'none';
  photos.style.maskComposite='intersect';
  sizeGlints(W,H,sceneBox);
}
window.addEventListener('resize',sizeScene);
document.fonts.ready.then(sizeScene);
setupLanguages();sizeScene();
timeBtn.addEventListener('click',()=>{
  if(quiet) return;
  homeTime=hours[homeTime][0];
  preview('');
  refreshTime();
  $('#announce').textContent=t(hours[homeTime][2]);
});
function focusMode(flag){
  quiet=flag;
  preview('');
  document.body.classList.toggle('quiet',flag);
  sizeScene();
  exitView.hidden=!flag;
  if(flag) exitView.focus({preventScroll:true});
  else hideBtn.focus({preventScroll:true});
}
hideBtn.addEventListener('click',e=>{e.stopPropagation();focusMode(true)});
home.addEventListener('click',e=>{if(quiet){e.preventDefault();focusMode(false)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&quiet) focusMode(false)});
let randomizing=false;
$('#random').addEventListener('click',()=>{
  if(randomizing)return;
  const choices=[...new Set([...byId.keys(),...essays.map((_,i)=>'writing/e'+i)])].filter(id=>id!==lastLink);
  const target=choices[Math.floor(Math.random()*choices.length)];
  randomizing=true;
  document.body.classList.add('shuffling');
  setTimeout(()=>{
    document.body.classList.remove('shuffling');
    randomizing=false;
    location.hash='/'+target;
  },reduced.matches?0:620);
});
function focusModel(id){
  const area=byId.get(id)?.area;
  if(!area){model.style.transformOrigin='50% 50%';return}
  const m=model.getBoundingClientRect(),r=area.getBoundingClientRect();
  model.style.transformOrigin=((r.left+r.width/2-m.left)/m.width*100).toFixed(1)+'% '+((r.top+r.height/2-m.top)/m.height*100).toFixed(1)+'%';
}
function route(){
  closeDirectory(true);
  const fragments=location.hash.replace(/^#\/?/,'').split('/');
  let id=fragments[0];routePart=fragments[1]||'';
  if(id==='notes')id='writing';
  if(!Object.hasOwn(topic,id)){
    page.querySelector('#contents')?._dispose?.();
    page.querySelector('video')?.pause();
    if(folio.open)folio.close();

    document.body.classList.remove('reading');
    active='';
    preview('');
    page.replaceChildren();langUI();
    return;
  }
  if(quiet) focusMode(false);
  active=id;
  lastLink=id;
  focusModel(id);
  preview(id);
  // Leave the light change visible while the reader is open.
  document.querySelectorAll('.hover').forEach(el=>el.classList.remove('hover'));
  document.body.classList.add('reading');
  document.title=t(topic[id])+' · Szeyu Lau';
  renderPage(id,page);

  if(!folio.open)folio.showModal();
  $('.paper').scrollTop=0;
  $('#dismiss').focus({preventScroll:true});
}
function returnHome(){
  if(!folio.open) return;
  try{history.replaceState(null,'','#/')}catch{location.hash='/'}
  route();
}
$('#dismiss').addEventListener('click',returnHome);
folio.addEventListener('cancel',e=>{e.preventDefault();returnHome()});
let backdropDown=false;
folio.addEventListener('pointerdown',e=>{backdropDown=e.target===folio});
folio.addEventListener('click',e=>{if(e.target===folio && backdropDown) returnHome()});
window.addEventListener('hashchange',route);
route();
