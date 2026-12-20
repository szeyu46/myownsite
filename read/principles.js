'use strict';
const el=id=>document.getElementById(id);
const links=Array.from(document.querySelectorAll('.toc a'));
const sections=links.map(a=>el(a.dataset.target));
const stateKey='szeyu.reading.principles.v1';
const prefKey='szeyu.reading.principles.summary';
function get(key,otherwise){try{return JSON.parse(localStorage.getItem(key))??otherwise}catch{return otherwise}}
function persist(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
function drawer(shown){
 document.body.classList.toggle('drawer-open',shown);
 el('menuBtn').setAttribute('aria-expanded',String(shown));
}
el('menuBtn').onclick=()=>drawer(!document.body.classList.contains('drawer-open'));
el('overlay').onclick=()=>drawer(false);
window.onkeydown=e=>{if(e.key==='Escape')drawer(false)};
links.forEach(link=>link.addEventListener('click',()=>drawer(false)));
el('printBtn').onclick=()=>window.print();
let highlighted=-1;
function update(){
 const scrollable=document.documentElement.scrollHeight-innerHeight;
 const progress=scrollable>0?Math.max(0,Math.min(1,scrollY/scrollable)):0;
 document.querySelector('#progress i').style.width=(100*progress)+'%';
 const idx=progress>.998?links.length-1:Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<(innerWidth>1023?80:120)));
 if(idx===highlighted)return;
 if(highlighted>=0){links[highlighted].classList.remove('active');links[highlighted].removeAttribute('aria-current')}
 highlighted=idx; links[idx].classList.add('active');links[idx].setAttribute('aria-current','location');
 const label=links[idx].lastElementChild.textContent;
 el('curTitle').textContent=label;
}
window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
function adjust(short){
 document.body.classList.toggle('po',short);
 document.querySelectorAll('.toggle').forEach(b=>b.setAttribute('aria-pressed',String(short)));
 persist(prefKey,short);drawer(false);update();
}
document.querySelectorAll('.toggle').forEach(b=>b.onclick=()=>{
 const at=sections[highlighted];
 adjust(!document.body.classList.contains('po'));
 if(at&&scrollY>100)at.scrollIntoView({block:'start',behavior:'instant'});
});
adjust(get(prefKey,false));
const model=get(stateKey,{values:{},beliefs:[]});
const inputs=Array.from(document.querySelectorAll('.practice textarea,.practice input'));
function save(group){
 const ok=persist(stateKey,model);
 el(group+'-saved').textContent=ok?'已保存在本机浏览器':'浏览器未允许本地保存';
}
for(const input of inputs){
 input.value=model.values[input.id]||'';
 input.oninput=()=>{model.values[input.id]=input.value;save(input.id.split('-')[0])};
}
function paint(){
 const list=el('p16-list');list.replaceChildren();
 const totals={fact:0,struck:0};
 model.beliefs.forEach((entry,index)=>{
  const row=document.createElement('li');
  const text=document.createElement('span');text.className='txt';text.textContent=entry.text;
  row.className=entry.flag;row.append(text);if(entry.flag)totals[entry.flag]++;
  for(const [key,label] of [['struck','划掉'],['fact','圈出'],['delete','删除']]){
   const b=document.createElement('button');b.className='chip';b.textContent=label;
   if(entry.flag===key)b.classList.add(key==='struck'?'on-s':'on-f');
   if(key!=='delete')b.setAttribute('aria-pressed',String(entry.flag===key));
   b.onclick=()=>{if(key==='delete')model.beliefs.splice(index,1);else entry.flag=entry.flag===key?'':key;paint();save('p16')};
   row.append(b);
  }
  list.append(row);
 });
 el('p16-empty').hidden=!!list.childElementCount;
 el('p16-stats').textContent=list.childElementCount?'待判断 '+(list.childElementCount-totals.struck-totals.fact)+'　已划掉 '+totals.struck+'　已确认 '+totals.fact:'';
}
const opinion=el('p16-input');
function addBelief(){
 const text=opinion.value.trim();if(!text)return;
 model.beliefs.push({text,flag:''});opinion.value='';model.values[opinion.id]='';paint();save('p16');opinion.focus();
}
el('p16-add').onclick=addBelief;
opinion.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addBelief()}};
for(const key of ['p16','p17'])el(key+'-clear').onclick=()=>{
 if(!confirm('确定清空本练习在这台设备上保存的内容吗？'))return;
 inputs.filter(f=>f.id.startsWith(key+'-')).forEach(f=>{f.value='';delete model.values[f.id]});
 if(key==='p16'){model.beliefs=[];paint()}
 save(key);
};
paint();update();
