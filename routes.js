'use strict';
const rooms=[
 ['about','afternoon','#ffd078',382,46,161,169],
 ['projects','night','#8ae4da',298,386,280,172],
 ['arcade','afternoon','#a3e7aa',404,580,106,78],
 ['writing','sunset','#ffb990',610,490,368,135],
 ['collections','night','#efb9fc',425,222,95,142],
 ['explore','afternoon','#ffcc7b',312,669,118,80],
 ['books','afternoon','#ffd078',513,187,169,88],
 ['music','night','#ffd078',582,331,99,79],
 ['tarot','night','#efb9fc',515,590,179,109],
 ['timeline','afternoon','#ffb990',356,288,69,45],
 ['weather','afternoon','#a3e7aa',695,194,200,175],
 ['contact','afternoon','#ffd078',1080,415,78,101]
];
const sceneMoods={
 about:{photo:'offtime',time:'afternoon',accent:'#ffd078'},
 projects:{photo:'work',time:'night',accent:'#8ae4da'},
 arcade:{photo:'desk',time:'afternoon',accent:'#a3e7aa'},
 writing:{photo:'workbench',time:'afternoon',accent:'#ffb990'},
 collections:{photo:'night',time:'night',accent:'#efb9fc'},
 explore:{photo:'village',time:'afternoon',accent:'#ffcc7b'}
};
const sceneAliases={timeline:'about',contact:'about',music:'collections',books:'collections',wishes:'collections',tarot:'arcade',radar:'projects',sample:'projects',racer:'projects'};
const sceneOf=id=>sceneMoods[id]?id:sceneAliases[id]||'';
const displayTitles={
 about:'Szeyu Lau',projects:topic.projects,
 arcade:'换份工作玩一天|轉份工玩一日|Try a job for a day|Otra vida por un día',collections:'我的收藏室|我嘅收藏室|Off the clock|Fuera del trabajo',
 explore:'去过的地方|去過嘅地方|Places I’ve been|Lugares que he visitado',contact:topic.contact,timeline:'教育与工作经历|讀書同工作經歷|Study & work|Formación y trabajo',
 tarot:'给今天留一个问题|畀今日留一條問題|Draw a card|Elige una carta',music:'唱片机里的三首歌|我嘅三首歌|Three songs|Tres canciones',
 weather:'窗外的风景|窗外嘅風景|Outside the window|Por la ventana',books:'我的书架|我嘅書架|My bookshelf|Mi estantería',wishes:'我的愿望清单|我嘅願望清單|My wish list|Mi lista de deseos',radar:'GitHub Radar',sample:'Tarot Creator'
};
const sectionHeading={about:'About Me',projects:'Projects',writing:'Writing',arcade:'Play',collections:'Collections',explore:'Explore',contact:'Contact',timeline:'Timeline',tarot:'Tarot',music:'Music',weather:'Seasons',books:'Books',wishes:'Wish list',radar:'Archive',sample:'Sample'};
function sectionTitleTag(id){
 if(language===2)return sectionHeading[id];
 if(id==='contact')return t('联系方式|聯絡方式|Contact|Contacto');
 if(id==='radar')return t('日报选摘|日報選摘|Archive|Archivo');
 if(id==='sample')return t('创作样稿|創作樣稿|Sample|Ejemplo');
 return t(topic[id]||sectionHeading[id]);
}
function renderPage(id,node){
 const layout={about:'about',timeline:'about',projects:'projects',arcade:'arcade',writing:'writing',collections:'collections',music:'collections',books:'collections',wishes:'collections',explore:'explore'};
 const image=layout[id];
 const dialog=document.getElementById('folio');
 node.querySelector('#contents')?._dispose?.();
 node.querySelector('video')?.pause();
 dialog.dataset.cover=id==='racer'?'racer':(image||'');
 if(id==='writing'){dialog.setAttribute('aria-label',t(topic.writing));dialog.removeAttribute('aria-labelledby')}
 else{dialog.removeAttribute('aria-label');dialog.setAttribute('aria-labelledby','sectionTitle')}
 if(id==='racer'){renderModel(node);return}
 const category=image||id;
 const title=displayTitles[category]||topic[category];
 const compact=category==='projects';
 node.innerHTML=`${compact?'':'<div class="section">'+(image?'':sketch('<path d="M2 32q10 10 20 0t20 0 20 0"/>'))+'<span>'+sectionTitleTag(category)+'</span></div>'}${category==='writing'?'':`<h2 id="sectionTitle">${t(title)}</h2>`}<div id="contents"></div>`;
 const root=node.querySelector('#contents');
 const profileTabs=[['我是谁|我係邊個|Intro|Perfil',introduction],['职业能力|專業能力|Skills|Habilidades',skills]];
 const collectionTabs=[[topic.wishes,desires],[topic.music,turntable],[topic.books,bookshelf]];
 const renderers={
   about:()=>sections(root,profileTabs,routePart==='skills'?1:0),timeline:()=>sections(root,profileTabs,1),
   projects,arcade:games,writing:journal,
   collections:()=>sections(root,collectionTabs),wishes:()=>sections(root,collectionTabs,0),
   music:()=>sections(root,collectionTabs,1),books:()=>sections(root,collectionTabs,2),
   explore:atlas,contact:mailPanel,weather,tarot:deal,radar,sample
 };
 const markup=renderers[id](root);
 if(typeof markup==='string')root.innerHTML=markup;
 if(id==='writing'){
  root.addEventListener('toggle',e=>{
   const item=e.target;
   if(!item.matches?.('details[data-entry]'))return;
   const open=root.querySelector('details[data-entry][open]');
   const hash=open?'#/writing/e'+open.dataset.entry:'#/writing';
   if(location.hash===hash)return;
   try{history.replaceState(null,'',hash)}catch{location.hash=hash}
  },true);
  root.addEventListener('click',e=>{
   const back=e.target.closest?.('[data-return-writing]');
   if(!back)return;
   const item=back.closest('details[data-entry]');
   if(!item)return;
   item.open=false;
   item.querySelector('summary')?.focus({preventScroll:true});
  });
 }
 if(id==='projects'){
  const film=root.querySelector('video'),play=root.querySelector('.start-film');
  const audio=root.querySelector('.audio-control');
  const setAudio=()=>{
   const silent=film.muted||film.volume===0;
   audio.textContent=t(silent?'打开声音|開聲|Unmute|Activar sonido':'静音|靜音|Mute|Silenciar');
   audio.ariaPressed=String(!silent);
  };
  film.defaultMuted=true;film.muted=true;
  audio.onclick=()=>{if(film.volume===0)film.volume=1;film.muted=audio.ariaPressed==='true';setAudio()};
  film.onvolumechange=setAudio;setAudio();
  play.onclick=async()=>{try{await film.play()}catch{film.controls=true}};
  film.onplay=()=>{play.hidden=true};
  film.onended=()=>{play.hidden=false};
 }
 jumpToPart(id,node);
 if(category==='about')node.insertAdjacentHTML('beforeend',contacts());
 if(['sample','radar'].includes(id)){
  const links=document.createElement('div');links.className='paperfoot';
  links.innerHTML=localLink('projects');
  root.append(links);
 }
}
function refreshTime(){
 const [,icon,hint]=hours[homeTime];
 timeBtn.querySelector('use').setAttribute('href','#'+icon);
 timeBtn.ariaLabel=timeBtn.dataset.hint=t(hint);
}
function label(button,s){if(!button)return;button.ariaLabel=t(s);if(button.hasAttribute('data-hint'))button.dataset.hint=t(s)}
function langUI(){
 document.documentElement.lang=languageCodes[language];
 document.title=t('Szeyu Lau · 海边小屋|Szeyu Lau · 海邊小屋|Szeyu Lau · Seaside Studio|Szeyu Lau · Casa junto al mar');
 document.querySelector('.signature').ariaLabel='Szeyu Lau · '+t(topic.about);
 document.querySelector('#langMark').textContent=['中','粵','EN','ES'][language];
 document.querySelector('#objects').ariaLabel=t('探索小屋|探索小屋|Explore the house|Explorar la casa');
 label(document.querySelector('#language'),'切换语言|揀語言|Language|Idioma');
 label(document.querySelector('#settingsSummary'),'环境设置|環境設定|Ambience|Ambiente');
 document.querySelector('#settingLanguage').textContent=t('语言|語言|Language|Idioma');
 document.querySelector('#settingSound').textContent=t('海浪声|海浪聲|Ocean sound|Sonido del mar');
 document.querySelector('#settingTime').textContent=t('光线|光線|Light|Luz');
 label(document.querySelector('#random'),'随便逛逛|隨便行吓|Surprise me|Al azar');
 const randomLabel=document.querySelector('#randomLabel');if(randomLabel)randomLabel.textContent=t('随便逛逛|隨便行吓|Surprise me|Al azar');
 label(document.querySelector('#hide'),'隐藏界面|隱藏介面|Hide menu|Ocultar menú');
 label(document.querySelector('#restore'),'恢复菜单|顯示選單|Show menu|Ver menú');
 label(document.querySelector('#dismiss'),'关闭，回到小屋|返小屋|Close|Cerrar');
 label(document.querySelector('#sound'),on?'关闭海浪声|關閉海浪聲|Mute waves|Silenciar olas':'听海浪|聽海浪|Listen to waves|Oír las olas');
 refreshTime();
 Array.from(menu.children).forEach((a,i)=>{
  const id=rooms[i][0];
  a.textContent=t(topic[id]);a.ariaLabel=a.textContent;a.dataset.n='0'+(i+1);
 });
 document.querySelectorAll('.item').forEach(a=>{a.ariaLabel=t(objectsLabel[a.dataset.id]||topic[a.dataset.id]);a.querySelector('b').textContent=a.ariaLabel});
 document.querySelectorAll('[data-locale]').forEach(btn=>btn.ariaPressed=String(+btn.dataset.locale===language));
 menu.ariaLabel=t('主菜单|主選單|Main menu|Menú principal');
 setupDirectory();
 updateClock();
 document.querySelector('#day-photo').alt=t('礁石上的小屋，墙上挂着 8 号球衣，书架里摆着一辆 12 号赛车，床边趴着一只小黄狗。|礁石上嘅小屋，牆上掛住八號波衫，書架有架十二號賽車，床邊有隻小狗。|A seaside studio with a number 8 shirt, a number 12 race car on a shelf and a tan dog by the bed.|Un estudio frente al mar con una camiseta del 8, un coche de carreras del 12 en la estantería y un perrito junto a la cama.');
}
function setupLanguages(){
 const lang=document.querySelector('#language'),list=document.querySelector('#localeList');
 function toggle(open){list.hidden=!open;lang.ariaExpanded=String(open)}
 lang.onclick=()=>toggle(list.hidden);
 list.innerHTML=languages.map((l,i)=>`<button data-locale="${i}" lang="${languageCodes[i]}">${l}</button>`).join('');
 list.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
   language=+btn.dataset.locale;try{localStorage.setItem('roomLocale',languageCodes[language])}catch{}
   toggle(false);langUI();sizeScene();lang.focus();
 });
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.locale'))toggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){toggle(false);lang.focus()}});
 const settings=document.querySelector('#settings');
 document.addEventListener('pointerdown',e=>{if(settings?.open&&!e.target.closest('#settings'))settings.open=false});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&settings?.open){settings.open=false;document.querySelector('#settingsSummary')?.focus()}});
 langUI();
}
