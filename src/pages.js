'use strict';
function sections(root,sets,start=0){
  const buttons=sets.map(([name],i)=>`<button type="button" data-tab="${i}" aria-pressed="${i===start}">${t(name)}</button>`).join('');
  root.innerHTML=`<div class="subnav">${buttons}</div><div class="pane"></div>`;
  const pane=root.querySelector('.pane');
  function show(i){
    document.title=t(sets[i][0])+' · Szeyu Lau';
    root.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tab===i)));
    pane.innerHTML='';const content=sets[i][1](pane);
    if(typeof content==='string')pane.innerHTML=content;
  }
  root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>show(+b.dataset.tab));
  show(start);
}
function extra(key){
  return field(key).split('\n').filter(x=>x.trim()).map(row=>{
    const [title,summary,link]=row.split('｜').map(x=>x.trim());
    return '<article class="additional"><h3>'+esc(title)+'</h3>'+paragraphs(summary||'')+(safeURL(link)?ext(safeURL(link),t('打开|打開|Open|Abrir')):'')+'</article>'
  }).join('');
}
function copyMailButton(){
  return `<button type="button" class="copy-email solid" data-copy-email="${esc(field('mail'))}">${t('复制邮箱|複製電郵|Copy email|Copiar correo')}</button>`;
}
function mailPanel(){
  const mail=esc(field('mail'));
  return `<div class="mail-panel"><p class="mail-display" dir="ltr">${mail}</p><div class="mail-actions">${copyMailButton()}<a class="ink-link" href="mailto:${mail}">${t('写邮件|寫電郵|Write an email|Escribir un correo')}</a></div><p class="copy-status" role="status" aria-live="polite"></p></div>`;
}
function addressCard(){
  return `<div class="read-only-email"><span>${t(topic.contact)}</span><bdi dir="ltr">${esc(field('mail'))}</bdi>${copyMailButton()}<span class="copy-status" role="status" aria-live="polite"></span></div>`;
}
function contacts(){
 const instagram='https://www.instagram.com/'+encodeURIComponent(field('instagram'))+'/';
 const icons=`<a href="${sourceGH}" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24"><use href="#github"/></svg></a><a href="${instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8"><rect x="3" y="3" width="26" height="26" rx="7"/><circle cx="16" cy="16" r="6.4"/><circle cx="24" cy="8" r="1.7" fill="currentColor" stroke="none"/></svg></a>`;
 return `<div class="contact-strip"><div class="social-icons">${icons}</div>${addressCard()}</div>`;
}
function introduction(){
  const place=t('现居|現居|Based in |Vivo en ')+field('city');
  return `<div class="intro">
  <div class="address">${[field('birth'),place,field('mbti')].map(esc).join('　·　')}</div>
  <div class="personality">${field('traits').split('/').map(trait=>'<span>'+esc(trait.trim())+'</span>').join('')}</div>
  <h3>${phrases(field('intro'))}</h3>
  <details class="fold beliefs" open><summary>${t('我相信的五件事|我相信嘅五件事|Five things I believe|Cinco convicciones')}</summary>${lines(field('values'))}</details></div>`;
}
function skills(){
  return `<div class="role"><h3>${esc(field('motto'))}</h3><p>${esc(field('role'))}</p></div>`+
  expertise.map(([title,subtitle,parts],i)=>`<details class="fold skill"><summary><span><em>${title}</em>${t(subtitle)}</span></summary>${lines(parts.map((p,j)=>field('skill'+i+j)||t(p)).join('\n'))}</details>`).join('')+
  `<section id="career"><h3 class="kicker">${t(topic.timeline)}</h3>${timeline()}</section>
  <div class="names">${localLink('projects','看作品|睇作品|Projects|Proyectos')}</div>`;
}
function timeline(){
  return `<div class="careerline">${biography.map(([years,place,job],i)=>`<section><em>${t(years)}</em><h3>${t(place)}</h3><p>${t(job)}</p></section>`).join('')}</div>`
}
function current(){
  return (field('updates')?paragraphs(field('updates')):'')+
    heading('三个问题|三條問題|Three open questions|Tres preguntas abiertas')+
    lines(field('questions'))+heading('想做的实验|想試嘅點子|Things I want to try|Ideas por probar')+lines(field('plans'));
}
const projectData=[
 ['workbench','内容创作工作台|內容創作工作台|Content Workbench|Estación de Creación de Contenido',
 '面向个人创作者的本地 AI 内容创作工作台，复古拉丝铝收音机控制台界面。覆盖多平台热点抓取、一键蒸馏、选题池、AI 起稿与多模型改写（ChatGPT / Grok / DeepSeek）、Skill 规则库与 Agent 调度，全程本地运行。|面向個人創作者嘅本地 AI 內容創作工作台，復古拉絲鋁收音機控制台介面。涵蓋多平台熱點抓取、一鍵蒸餾、選題池、AI 起稿同多模型改寫（ChatGPT / Grok / DeepSeek）、Skill 規則庫同 Agent 調度，全程本地運行。|Local AI content creation workbench for Mac with a retro brushed-aluminum radio console UI. Covers multi-platform trend scraping, one-click distillation, topic pool, AI drafting and multi-model rewriting (ChatGPT / Grok / DeepSeek), Skill library, and Agent orchestration.|Estación local de creación de contenido con IA para Mac con interfaz retro de radio en aluminio cepillado. Incluye captura de tendencias, destilación en un clic, banco de temas, redacción y reescritura multimodelo (ChatGPT / Grok / DeepSeek), biblioteca de Skills y orquestación de Agents.',
 '下载 Mac 安装包 (.dmg)|下載 Mac 安裝包 (.dmg)|Download Mac Installer (.dmg)|Descargar instalador Mac (.dmg)',
 ghLive+'content-workbench/ContentWorkbench_2.2.0_arm64.dmg','',
 {cover:ghLive+'content-workbench/cover.png',download:'ContentWorkbench_2.2.0_arm64.dmg',fullShot:true,
  meta:'Mac 桌面应用 · V2.2 (Apple Silicon)|Mac 桌面應用 · V2.2 (Apple Silicon)|Mac Desktop App · V2.2 (Apple Silicon)|App de escritorio Mac · V2.2 (Apple Silicon)',
  hint:'macOS Apple Silicon (M 系列) · 首次打开若提示「已损坏」，终端运行 xattr -cr "/Applications/内容创作工作台.app"|macOS Apple Silicon (M 系列) · 首次打開若提示「已損壞」，終端機執行 xattr -cr "/Applications/內容創作工作台.app"|macOS Apple Silicon (M series) · If first launch says the app is damaged, run xattr -cr "/Applications/内容创作工作台.app" in Terminal|macOS Apple Silicon (serie M) · Si al abrir aparece «dañado», ejecuta xattr -cr "/Applications/内容创作工作台.app" en Terminal'}],
 ['stall','鸡架老板模拟器|雞架老闆模擬器|Chicken Shop Simulator|Simulador de un puesto de pollo',
 '一份鸡架定多少钱，才能同时留住熟客、付得起房租？我把进货、定价和街坊的选择放进一家小店。你来做老板。|一份雞架賣幾錢，先可以留住街坊又交到租？入貨同定價都交畀你決定。|How much can a chicken stall charge and still keep its regulars? Run the shop and try to cover the rent.|¿Qué precio mantiene a tus clientes y cubre el alquiler? Toma las riendas del puesto y haz las cuentas.',
 '进店试玩|入舖試玩|Play now|Jugar',ghLive+'jijia-simulator/index.html',repository+'/jijia-simulator',{external:true}],
 ['deck','Tarot Creator','从一次大众塔罗帖的拆解开始。我把选题、抽牌、写稿和图片排版串成了一个开源 Skill，给每次创作留出改稿和确认的时间。|由拆解一篇塔羅帖開始，我將揀題、抽牌、寫稿同排版整成開源 Skill，仲可以逐步改稿。|I took apart the making of a tarot post and turned the steps into an open-source skill, from choosing a topic to reviewing the finished layouts.|Desmonté el proceso de crear una publicación de tarot. Este recurso abierto reúne tema, tirada, redacción y maquetación con espacio para revisar.',
 '看案例|睇實例|View example|Ver ejemplo','#/sample',repository+'/tarot-creator'],
 ['signal','GitHub 新锐工具雷达|GitHub 新工具雷達|GitHub Tool Radar|Radar de GitHub',
 '我想在中文安装教程出现之前，先试试刚冒头的小工具。每天看 GitHub 的新增关注、实际用途和中文安装说明，筛出几件值得动手试的项目。|我想早啲試用有潛質嘅小工具，每日睇 GitHub 關注度、用途同中文安裝說明。|I wanted to find small tools before the first Chinese guides appeared. Each day I check growth, practical uses and installation docs.|Busco herramientas antes de que aparezcan sus primeras guías en chino. Reviso el crecimiento, la utilidad y las instrucciones de instalación.',
 '翻阅日报选摘|睇日報選摘|Browse picks|Ver selección','#/radar','https://github.com/trending',{repoLabel:'GitHub Trending'}]
];
function projects(root){
  const label=t('杭州F1城市赛预告片|杭州F1城市賽預告片|Hangzhou F1 City Race Trailer|Tráiler de F1 en Hangzhou');
  const movie=`<article class="piece feature-film">
    <div class="screening"><video aria-label="${label}" muted controls playsinline preload="none" poster="assets/hangzhou.webp" src="media/films/hangzhou-f1-720p-v1.mp4"></video>
    <button class="start-film" aria-label="${t('播放预告片|播放預告片|Play trailer|Reproducir tráiler')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v16l14-8Z" fill="currentColor"/></svg></button></div>
    <div class="film-meta"><small>${t('车迷概念短片|車迷概念短片|Fan concept film|Corto conceptual de fans')}</small><button class="audio-control" type="button"></button><time datetime="PT42S">00:42</time></div>
    <h3>${label}</h3>
    <p>${t('如果把杭州变成一条 F1 赛道呢？从西湖的日落，到钱江新城亮灯，42 秒跑完我想象中的一圈。|如果杭州變成 F1 賽道呢？由西湖日落，到錢江新城亮燈，42 秒跑完我想像中嘅一圈。|What if Hangzhou were an F1 circuit? One imagined lap, from sunset on West Lake to the lights of Qianjiang New City.|¿Y si Hangzhou fuera un circuito de F1? Una vuelta imaginaria desde el atardecer en el Lago del Oeste hasta las luces de Qianjiang.')}</p>
  </article>`;
  return movie+projectData.map(([key,title,background,label,url,repo,extraMeta],i)=>{
    const meta=extraMeta||{};
    const cover=meta.cover||('assets/'+key+'.webp');
    const download=meta.download?` download="${esc(meta.download)}"`:'';
    const blank=meta.external?' target="_blank" rel="noopener noreferrer"':'';
    const shot=meta.fullShot?' preview-shot full-shot':'preview-shot';
    return `<article class="piece">
  <a href="${url}"${blank}${download} class="${shot.trim()}" aria-label="${t(label)}"><img alt="${t(title)}" src="${cover}" loading="lazy"></a>
  ${meta.meta?'<p class="mini">'+t(meta.meta)+'</p>':''}
  <h3>${t(title)}</h3><p>${esc(field('piece'+i)||t(background))}</p>
  ${meta.hint?'<p class="footnote">'+t(meta.hint)+'</p>':''}
  <div class="names"><a href="${url}"${blank}${download} class="solid">${t(label)}</a>${repo?ext(repo,meta.repoLabel||'GitHub'):''}</div></article>`;
  }).join('')+
  extra('moreWork');
}
const gameList=[
   ['shop',projectData.find(row=>row[0]==='stall')[1],'今天进多少货，鸡架卖多少钱，都由你定。|入幾多貨、賣幾錢，你話事。|Set the prices and decide how much to stock.|Decide qué comprar y a qué precio vender.','开店|開舖|Open shop|Abrir el puesto','jijia-simulator'],
   ['drive','代驾司机模拟器|代駕司機模擬器|Designated Driver|Conductor de relevo','选座城市，看看今晚能靠代驾赚多少。|揀個城市，睇下今晚做代駕賺到幾多。|Pick a city and see what a night on the road pays.|Elige ciudad y descubre cuánto da de sí un turno nocturno.','出车|出車|Start driving|Conducir','djdriver-simulator'],
   ['tv','选秀导演模拟器|選秀導演模擬器|Talent Show Director|Dirección de talentos','100 位练习生，90 分钟正片。你会把镜头留给谁？|100 個練習生，90 分鐘正片。你會畀邊個多啲鏡頭？|A hundred trainees and 90 minutes of airtime. Who gets the spotlight?|Cien aspirantes y 90 minutos de emisión. ¿A quién le das protagonismo?','开始录制|開錄|Start filming|Grabar','https://szeyu46.github.io/xxdymnq/']
  ];
const tarotEntry=['cards',topic.tarot,'想一件最近挂在心上的事，挑一张牌。|揀一張牌，諗吓最近掛心嘅事。|Think of a question and choose a card.|Piensa en algo que te importe y elige una carta.','抽一张牌|抽張牌|Draw a card|Sacar una carta','#/tarot'];
const gameHref=path=>path.startsWith('#/')?path:path.startsWith('https:')?path:ghLive+path+'/index.html';
function games(){
  return '<div class="entries">'+[...gameList,tarotEntry].map(([icon,title,story,action,path])=>{
   const href=gameHref(path),external=!path.startsWith('#/');
   return `<a class="entry" href="${href}"${external?' target="_blank" rel="noopener noreferrer"':''}>${sketch(art[icon])}<div><h3>${t(title)}</h3><p>${t(story)}</p><span class="ink-link">${t(action)}</span></div></a>`
  }).join('')+'</div>';
}
function radar(){
  const picks=[
   ['2026.12.19','Cinetic','用代码制作产品发布短片和动态图形。|用程式碼整產品發佈短片同動態圖像。|Create launch films and motion graphics from code.|Crea vídeos de producto y gráficos en movimiento con código.','Leonxlnx/cinetic'],
   ['2026.11.02','Hex','用全局快捷键启动本地语音输入。|用快捷鍵開啟本機語音輸入。|Start local voice dictation with a shortcut.|Activa el dictado local con un atajo.','mgrillo75/hex'],
   ['2026.11.01','OpenMausBot','在一个对话工作台里组织多个 AI Agent。|喺同一個對話工作台安排多個 AI 助手。|Organise several AI agents in a chat workspace.|Organiza varios agentes en un espacio de conversación.','milind-soni/OpenMausBot']
  ];
  return `<div class="radar"><div class="scanner"><i></i><i></i><i></i></div><div><em>GitHub Radar</em><h3>${t('三期日报选摘|三期日報精選|Three archived picks|Selección del archivo')}</h3></div></div>`+
   picks.map(([day,name,desc,repo])=>`<a class="dispatch" href="https://github.com/${repo}" target="_blank" rel="noopener noreferrer"><small>${day}</small><h3>${name}</h3><p>${t(desc)}</p><span class="ink-link">${repo}</span></a>`).join('')+
   `<p class="footnote">${t('日期为收录日，项目和文档可能已有更新。|日期係收錄當日，項目同文件可能有更新。|Dates refer to the original digests. Documentation may have changed.|Fechas de selección. La documentación puede haber cambiado.')}</p>`;
}
function sample(root){
 root.innerHTML=`<p class="mini">${t('开源仓库样稿 · 网页节选|開源樣稿 · 網頁節錄|Web excerpt from the sample post|Extracto de la publicación de ejemplo')}</p><div class="sampledeck"><small>TAROT CREATOR</small><h3>${t('年底前，你的感情会迎来什么变化？|年尾前，你嘅感情會有咩變化？|What might change in love by the end of the year?|¿Qué cambiará en el amor antes de fin de año?')}</h3><div class="threecards"></div><div class="reading-text" aria-live="polite"></div></div>
   <div class="names">${ext(repository+'/tarot-creator/blob/main/examples/content.json',t('查看完整样稿|睇完整樣稿|Full example|Ejemplo completo'))}${localLink('tarot','去茶几抽牌|去茶几抽牌|Draw a card|Sacar una carta')}</div>`;
 const grid=root.querySelector('.threecards'),text=root.querySelector('.reading-text');
 const examples=[['sun','玫瑰组|玫瑰組|Rose|Rosa'],['star','书信组|書信組|Letter|Carta'],['moon','珍珠组|珍珠組|Pearl|Perla']];
 examples.forEach(([ico,name],i)=>{
  const btn=document.createElement('button');btn.innerHTML=sketch(art[ico])+t(name);
  btn.onclick=()=>{grid.querySelectorAll('button').forEach(n=>n.ariaPressed=String(n===btn));text.textContent=t(sampleData[i])};grid.append(btn);
 });
 grid.firstChild.click();
}


const sampleData=["有好感就允许自己开心一会儿，也给彼此一些慢慢熟悉的时间。年底这几周，可以把注意力放在真实发生的相处细节里。几次愉快又踏实的见面，就已经是很不错的进展了。|有好感就開心吓，畀大家時間慢慢熟絡，留意每次相處嘅細節。|Enjoy the spark and allow time to get to know one another. Notice the details of your time together.|Disfruta de la ilusión y date tiempo para conocer a la otra persona. Fíjate en los pequeños detalles.","你不必赶在12月31日之前解决所有感情问题。选一件最影响你的事，认真想想自己希望它发生怎样的变化。如果适合沟通，就找个双方都有空的时候聊聊。一个实际的小调整，也可能让你的生活轻松很多。|唔使趕喺年尾前處理晒所有事。揀一件影響你嘅事，搵時間傾清楚。|You do not need every answer by the end of the year. Pick one thing that matters and make time to talk.|No hace falta resolverlo todo antes de fin de año. Elige algo importante y busca tiempo para hablar.","情绪恢复有自己的节奏，偶尔想起过去也很正常。这个年底，给自己安排一些真正喜欢的事情吧。等到你想认识新的人，或者想重新和某个人好好聊聊的时候，再按照自己的节奏出发。|畀自己時間，做啲真係鍾意嘅事。準備好再出發。|Healing has its own rhythm. Make plans you enjoy and reconnect when you are ready.|Recuperarse lleva tiempo. Haz algo que disfrutes y vuelve a conectar cuando te apetezca."];
