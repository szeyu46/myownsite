'use strict';
const by=s=>document.querySelector(s),chapter=by('#chapter'),body=by('article'),select=by('select');
let sequence=0,current=-1,resources=[],size=0,volume;
const load=(k,fallback)=>{try{return localStorage.getItem('zero-1-'+k)??fallback}catch{return fallback}};
const save=(k,v)=>{try{localStorage.setItem('zero-1-'+k,String(v))}catch{}};
contents.forEach((name,i)=>select.add(new Option(name,String(i))));
select.onchange=()=>location.hash=select.value;
function resize(sizeValue){size=Math.min(28,Math.max(15,sizeValue));document.documentElement.style.setProperty('--size',size+'px');save('size',size)}
by('#larger').onclick=()=>resize(size+1);
by('#smaller').onclick=()=>resize(size-1);
resize(Number(load('size',parseFloat(getComputedStyle(body).fontSize))));
async function uncompress(file){
 const [pos,len,method]=parts[file];
 const src=volume.slice(pos,pos+len);
 if(method===0)return src;
 return new Response(src.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();
}
function link(i){return '#'+i}
function docPath(i){return 'index_split_'+String(i).padStart(3,'0')+'.html'}
async function openChapter(){
 const ticket=++sequence;
 let n=Number(location.hash.slice(1)||load('chapter','7'));
 if(!Number.isInteger(n)||n<0||n>=contents.length)n=7;
 const resume=!location.hash&&Number(load('progress',0));
 current=-1;
 for(const url of resources)URL.revokeObjectURL(url);resources=[];
 select.value=n;chapter.textContent=contents[n];document.title=contents[n]+' · 从0到1';
 for(const [el,j,name] of [[by('#previous'),n-1,'← 上一节'],[by('#next'),n+1,'下一节 →']]){
   el.hidden=!contents[j];if(!el.hidden){el.href=link(j);el.textContent=name;el.title=contents[j]}
 }
 body.replaceChildren();
 if(n===3){
   const links=document.createElement('div');links.id='links';
   contents.forEach((title,i)=>{if(i===3)return;const a=document.createElement('a');a.href=link(i);a.textContent=title;links.append(a)});
   body.append(links);
 }else{
   const xml=await (await uncompress(docPath(n))).text();
   const doc=new DOMParser().parseFromString(xml,'application/xml');
   const origin=doc.getElementsByTagNameNS('*','body')[0];
   if(!origin)throw Error('Missing chapter');
   const images=[];
   function copy(node,parent){
    if(node.nodeType===3){parent.append(document.createTextNode(node.nodeValue));return}
    const tag=node.localName;
    if(!['p','span','blockquote','sup','small','br','img','div','a','table','tbody','tr','td','strong','em'].includes(tag))return;
    const el=document.createElement(tag);
    if(tag==='img'){
      const src=node.getAttribute('src');
      if(!Object.hasOwn(parts,src))return;
      el.alt=node.getAttribute('alt')||'书中插图';
      images.push(uncompress(src).then(b=>{if(ticket!==sequence)return;
        const url=URL.createObjectURL(b.slice(0,b.size,'image/jpeg'));resources.push(url);el.src=url;
      }));
    }
    if(tag==='a'){
      const local=(node.getAttribute('href')||'').match(/^index_split_(\d+)\.html/);
      if(local)el.href=link(Number(local[1]));
    }
    if(node.getAttribute('class')==='bold')el.className='bold';
    for(const key of ['colspan','rowspan'])if(tag==='td'&&node.hasAttribute(key))el.setAttribute(key,node.getAttribute(key));
    for(const child of node.childNodes)copy(child,el);
    parent.append(el);
   }
   const fragment=document.createDocumentFragment();
   for(const el of origin.children){
     if(el===origin.firstElementChild && el.textContent.replace(/\s/g,'')===contents[n].replace(/\s/g,''))continue;
     copy(el,fragment);
   }
   await Promise.all(images);if(ticket!==sequence)return;
   body.replaceChildren(fragment);
 }
 current=n;save('chapter',n);window.scrollTo(0,0);
 if(resume){await Promise.allSettled(Array.from(body.querySelectorAll('img')).map(i=>i.decode()));if(ticket===sequence)window.scrollTo(0,resume*(document.documentElement.scrollHeight-innerHeight))}
 progress();
}
function progress(){
 if(current<0)return;
 const len=document.documentElement.scrollHeight-innerHeight,part=len>0?Math.min(1,Math.max(0,scrollY/len)):1;
 by('header i').style.width=part*100+'%';save('progress',part);
}
function fail(){body.textContent='本页加载未完成。请刷新重试，或用下方的 EPUB 原书在阅读器中打开。'}
addEventListener('scroll',progress,{passive:true});
history.scrollRestoration='manual';
fetch('/books/zero.epub').then(r=>{if(!r.ok)throw Error();return r.blob()}).then(b=>{
 if(b.size!==847652)throw Error();volume=b;
 addEventListener('hashchange',()=>openChapter().catch(fail));
 return openChapter();
}).catch(fail);
