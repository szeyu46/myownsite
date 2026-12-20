'use strict';
const buttons=document.querySelectorAll('[data-mode]');
function read(mode){
 if(!['en','zh','both'].includes(mode))mode='zh';
 const anchor=Array.from(document.querySelectorAll('.pair')).find(p=>p.getBoundingClientRect().bottom>76);
 const y=anchor?.getBoundingClientRect().top;
 document.documentElement.dataset.version=mode;
 document.querySelector('h1').textContent=mode==='en'?'The Case for Human Intelligence':'为人类智能辩护';
 document.querySelector('.subtitle').textContent=mode==='en'?'为人类智能辩护':'The Case for Human Intelligence';
 for(const button of buttons)button.setAttribute('aria-pressed',String(mode===button.dataset.mode));
 if(anchor&&window.scrollY>100)window.scrollBy(0,anchor.getBoundingClientRect().top-y);
}
for(const button of buttons)button.onclick=()=>{history.replaceState(null,'','#'+button.dataset.mode);read(button.dataset.mode)};
read(location.hash.slice(1));
