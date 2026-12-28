'use strict';
// Links are shared with the room, so the same page opens via an object or via the menu.
const symbols={
 about:'<circle cx="12" cy="8" r="4"/><path d="M4.7 20c.6-6.6 14-6.6 14.6 0"/>',
 now:'<rect x="3.4" y="5" width="17.2" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-12 5h3"/>',
 projects:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18"/>',
 arcade:'<path d="M8 6h8c3 0 4 4 5 9 1 5-2 6-6 1H9c-4 5-7 4-6-1 1-5 2-9 5-9ZM6.8 11h4m-2-2v4m6-1h.1m2.3-2h.1"/>',
 writing:'<path d="M13 5H6a2 2 0 0 0-2 2v11c0 1.1.9 2 2 2h11a2 2 0 0 0 2-2v-7M9 15l1-4 8-8 3 3-8 8Z"/>',
 collections:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
 explore:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.4 5.6L8 16l2.4-5.6Z"/>',
 note:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h6"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m10 9 5 3-5 3Z"/>',
 book:'<path d="M12 6Q7 3 3 5v14q5-2 9 0 4-2 9 0V5q-5-2-9 1v13"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 letter:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 6 8 7 8-7"/>',
 star:'<path d="m12 3 2.8 5.7 6.2 1-4.5 4.4 1.1 6.1L12 17.3l-5.6 2.9 1.1-6.1L3 9.7l6.2-1Z"/>',
 music:'<circle cx="6.5" cy="17" r="3"/><circle cx="16.5" cy="15" r="3"/><path d="M9.5 17V6l10-2v11M10 9l9-2"/>',
 back:'<path d="M19 12H5m6-6-6 6 6 6"/>',out:'<path d="M6 18 18 6M7 6h11v11"/>',arrow:'<path d="m14 6-6 6 6 6"/>'
};
const dirIcon=key=>`<svg aria-hidden="true" viewBox="0 0 24 24">${symbols[key]||symbols.note}</svg>`;
const dir=document.getElementById('directory');
const panels=['branch','leaves'].map(id=>document.getElementById(id));
const compactNav=matchMedia('(max-width:690px) and (orientation:portrait),(max-aspect-ratio:4/5) and (max-width:970px)');
const dirOwners=[null,null];
let dirTimeout,openTimer,previewTimer,dirData=[];
const dirDescriptions=[
 '个人简介与履历|簡介同經歷|Profile and career|Perfil y trayectoria',
 '短片、产品与工具|短片、產品同工具|Films, products and tools|Cortos y herramientas',
 '模拟经营与塔罗|模擬經營同塔羅|Simulators and tarot|Simuladores y tarot',
 '随想与长文翻译|隨想同翻譯|Notes and translations|Notas y traducciones',
 '比赛、音乐和书|比賽、音樂同書|Sports, music and books|Deporte, música y libros',
 '地图与足迹|地圖同足跡|Map and places|Mapa y lugares'
];
function getBranches(){
 const item=(label,path,icon='note',children=null,keywords='')=>({label:t(label),href:path.startsWith('https:')||path.startsWith('read/')||path.startsWith('../')||path.startsWith('media/')||path.startsWith('works/')?path:'#/'+path,icon,children,keywords:label+' '+keywords});
 const texts=essays.map(([,name],i)=>item(field('heading'+i)||name,'writing/e'+i,'note',null,name));
 const translations=[
   item('如何用系统思维赢得人生','read/systems.html','note',null,'系统性思维 system thinking BookNote'),
   item('用第一性原理解决任何问题','read/first-principles.html','note',null,'first principles BookNote'),
   item('为人类智能辩护|為人類智能辯護|The Case for Human Intelligence|En defensa de la inteligencia humana','read/human-intelligence.html'+(language>=2?'#en':''),'note',null,'Human Intelligence'),
   item('如何用概率赢得人生','read/probability.html','note',null,'概率 统计学 风险 决策 Enisco'),
   item('像战略天才一样思考的 18 个思维模型','read/strategic-thinking.html','note',null,'战略 策略 思维模型 Natan Mohart')
 ];
 const books=[item('从0到1|從0到1|Zero to One|De cero a uno','read/zero-to-one.html','book',null,'从0-1 从零到一 彼得蒂尔'),item('万物皆模型|萬物皆模型|Everything Is a Model|Todo es un modelo','media/books/mental-models-v1.pdf','book')];
 const sections=[
  [item('我是谁|我係邊個|Introduction|Mi perfil','about','about'),item('职业能力与履历|專業能力同經歷|Skills and career|Perfil profesional','about/skills','projects',null,'学习 工作 时间线'),item(topic.contact,'contact','letter')],
  [item('杭州F1城市赛预告片|杭州F1城市賽預告片|Hangzhou F1 City Race Trailer|Tráiler de F1 en Hangzhou','projects/film','film'),...projectData.map((p,i)=>item(p[1],'projects/p'+i,p[0]==='stall'?'arcade':'projects'))],
  [...gameList.map(row=>item(row[1],gameHref(row[4]),'arcade')),item(topic.tarot,'tarot','star')],
  [item('短思考|短想法|Notes|Notas','writing','writing',texts),item('长文翻译|長文翻譯|Translations|Traducciones','writing/translations','globe',translations)],
  [item(topic.wishes,'wishes','note'),item(topic.music,'music','music',null,songs.map(s=>s[0]).join(' ')),item(topic.books,'books','book',books)],
  [item('展开地图|展開地圖|Unfold map|Desplegar mapa','explore/world','explore',regions.slice(1,5).map((r,i)=>item(r,'explore/area'+(i+1),'pin')))]
 ];
 return rooms.slice(0,menu.children.length).map(([id],i)=>({...item(topic[id],id,id,sections[i]),id,description:t(dirDescriptions[i])}));
}
function setupDirectory(){
 dirData=getBranches();
 const more=t('子菜单|子選單|Submenu|Submenú');
 for(const [i,a] of Array.from(menu.children).entries()){
   const row=dirData[i];
   a._entry=row;
   a.innerHTML=`<span class="row-title"><strong>${esc(row.label)}</strong><small>${esc(row.description)}</small></span><span class="turn" title="${more}">${dirIcon('arrow')}</span>`;
   a.setAttribute('aria-expanded','false');a.setAttribute('aria-controls','branch');
 }
}
function clearFrom(level){
 for(let i=panels.length-1;i>=level;i--){
   const a=dirOwners[i];if(a){a.classList.remove('engaged');a.setAttribute('aria-expanded','false')}
   dirOwners[i]=null;panels[i].hidden=true;panels[i].replaceChildren();
 }
}
function closeDirectory(skipPreview=false){
 clearTimeout(dirTimeout);clearTimeout(openTimer);clearTimeout(previewTimer);
 clearFrom(0);
 if(!skipPreview&&!active&&!quiet&&typeof preview==='function')preview('');
}
function buildLinks(panel,items){
 panel.replaceChildren();
 for(const row of items){
  const a=document.createElement('a');a.href=row.href;a._entry=row;
  a.className='tree-link';a.ariaLabel=row.label;
  if(row.children)a.setAttribute('aria-expanded','false');
  const external=!row.href.startsWith('#/');
  if(external){a.target='_blank';a.rel='noopener noreferrer'}
  a.innerHTML=`<span>${esc(row.label)}${row.section?'<small>'+esc(row.section)+'</small>':''}</span>${row.children||external?'<span class="turn">'+dirIcon(row.children?'arrow':'out')+'</span>':''}`;
  panel.append(a);
 }
}
function expandDirectory(a,lvl){
 clearTimeout(openTimer);clearTimeout(dirTimeout);clearTimeout(previewTimer);
 if(!a.isConnected||active||quiet)return;
 if(dirOwners[lvl]===a)return;
 clearFrom(lvl);
 const entry=a._entry;
 if(!entry?.children)return;
 if(!lvl)preview(entry.id,a);
 const pane=panels[lvl];dirOwners[lvl]=a;a.classList.add('engaged');a.setAttribute('aria-expanded','true');
 pane.hidden=false;pane.ariaLabel=entry.label;pane.setAttribute('role','group');buildLinks(pane,entry.children);
 const back=document.createElement('button');back.className='sub-back';back.innerHTML=dirIcon('back')+esc(entry.label);
 back.onclick=()=>{clearFrom(lvl);a.focus({preventScroll:true})};
 pane.prepend(back);
 const rect=a.getBoundingClientRect();
 const box=dir.getBoundingClientRect();
 const end=innerHeight-pane.offsetHeight-12;
 pane.style.top=Math.round(Math.min(end,Math.max(12,rect.top-7))-box.top)+'px';
 pane.style.left=Math.round((lvl?panels[0].getBoundingClientRect().left:box.left)-box.left-pane.offsetWidth-8)+'px';
}
const depthOf=a=>a.parentElement===menu?0:a.parentElement===panels[0]?1:2;
dir.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse'||compactNav.matches||active||quiet)return;
 clearTimeout(dirTimeout);
 const a=e.target.closest('a');if(!a||a.contains(e.relatedTarget))return;
 const n=depthOf(a);if(n>1)return;
 clearTimeout(openTimer);clearTimeout(previewTimer);
 if(n===0)previewTimer=setTimeout(()=>{if(!active&&!quiet&&a.isConnected)preview(a._entry.id,a)},70);
});
dir.addEventListener('pointerleave',e=>{
 clearTimeout(openTimer);clearTimeout(previewTimer);
 if(e.pointerType==='mouse'&&!compactNav.matches&&!active)dirTimeout=setTimeout(()=>{clearFrom(0);if(dirData.some(x=>x.id===over))preview('')},185);
});
dir.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 if(a._entry?.children&&e.target.closest('.turn')){
   e.preventDefault();expandDirectory(a,depthOf(a));return;
 }
 if(!e.defaultPrevented&&a.target==='_blank')setTimeout(closeDirectory,0);
});
dir.addEventListener('focusin',e=>{
 const a=e.target.closest('a');if(!a||!a.matches(':focus-visible')||active)return;
 if(a._entry.id)preview(a._entry.id,a);
});
dir.addEventListener('keydown',e=>{
 const k=e.key,a=e.target.closest('a');
 if(k==='Escape'){
   e.stopPropagation();e.preventDefault();
   const level=dirOwners[1]?1:0,owner=dirOwners[level];
   if(owner){clearFrom(level);owner.focus({preventScroll:true})}
   else closeDirectory();return;
  }
  if(!a)return;
  if(k==='ArrowLeft'&&a._entry.children){e.preventDefault();const n=depthOf(a);expandDirectory(a,n);panels[n].querySelector('a')?.focus()}
  if(k==='ArrowRight'&&depthOf(a)){e.preventDefault();const n=depthOf(a)-1,owner=dirOwners[n];clearFrom(n);owner?.focus()}
 if(['ArrowDown','ArrowUp'].includes(k)){e.preventDefault();const list=Array.from(a.parentElement.querySelectorAll('a'));list[(list.indexOf(a)+(k==='ArrowDown'?1:-1)+list.length)%list.length].focus()}
});
document.addEventListener('pointerdown',e=>{
 if(!active&&!dir.contains(e.target)&&dirOwners[0])closeDirectory();
});
dir.addEventListener('focusout',e=>{if(e.relatedTarget&&!dir.contains(e.relatedTarget)&&!active)closeDirectory()});
window.addEventListener('resize',()=>{if(dirOwners[0])clearFrom(0)});
function jumpToPart(id,node){
 const part=routePart;
 if(id!=='timeline'&&!part)return;
 requestAnimationFrame(()=>{
   if(active!==id||part!==routePart||!node.isConnected)return;
   let target;
   if(id==='timeline')target=node.querySelector('#career');
   if(id==='now')target=node.querySelectorAll('#contents .kicker')[part==='plans'?1:0];
   if(id==='projects'&&/^p\d+$/.test(part))target=node.querySelectorAll('.piece')[Number(part.slice(1))+1];
   if(id==='writing'&&/^e[0-2]$/.test(part)){
     target=node.querySelector('[data-entry="'+part[1]+'"]');if(target)target.open=true;
   }
   if(id==='writing'&&part==='translations')target=node.querySelector('.translations-title');
   if(id==='explore'){
     node.querySelector('.fold-front')?.click();
     if(/^area[1-4]$/.test(part))node.querySelector('[data-area="'+part.slice(4)+'"]')?.click();
     if(/^city\d+$/.test(part))node.querySelector('[data-city="'+part.slice(4)+'"]')?.click();
   }
   if(target){
    const parent=node.closest('.paper');
    parent.scrollTop+=target.getBoundingClientRect().top-parent.getBoundingClientRect().top-38;
   }
 });
}
