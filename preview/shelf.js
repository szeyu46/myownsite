'use strict';
const essays=[
 ['商业世界观察|商業觀察|Business|Negocios','为什么总差几块钱才能满减？|點解成日差幾蚊先有優惠？|Why am I always a little short of a discount?|¿Por qué siempre me falta poco para el descuento?',
 '点一份 27 元的饭，满 30 减 5。为了凑到门槛，我又加了 6 元的饮料。结账 28 元。\n单独问我花 6 元喝不喝，我大概会摇头。饭已经选好，多花 1 元要不要带一瓶？我会点头。\n同一瓶饮料，我心里的价格变了。做活动时，我会特别想看两群人，刚好凑够的，和翻了一圈菜单就退出的。后面这群人很容易从订单报表里消失。|一個飯 27 蚊，滿 30 減 5。加杯 6 蚊嘅嘢飲，埋單 28 蚊。\n本來覺得 6 蚊可以慳返，依家加 1 蚊就有，我又想要。\n做優惠時我會留意兩班人，啱啱湊夠數嘅，同睇完成份餐牌索性走咗嘅。淨係睇訂單會睇漏後者。|Lunch is ¥27, with ¥5 off at ¥30. I add a ¥6 drink and pay ¥28.\nWould I buy the drink at ¥6? Probably not. Would I add it to lunch for ¥1? Absolutely.\nThe second question changes the price in my head. I want to see who gets just over the line and who scrolls through the menu and leaves. Order reports miss the second group.|La comida cuesta 27 yuanes. Si gasto 30, me descuentan 5. Añado una bebida de 6 y pago 28.\n¿Por 6 la compraría? Quizá no. ¿Por uno más con el menú? Claro.\nMe interesa tanto quien alcanza el mínimo como quien recorre la carta y se marcha. El segundo grupo desaparece de las ventas.'],
 ['产品决策手记|產品決策手記|Product notes|Producto','价格一样，为什么要提前付款？|同一個價，點解今日就要畀錢？|Same price. Why pay now?|Mismo precio, ¿por qué pagar ahora?',
 '把一项服务的价格固定住。今天买和下个月买一样，名额也充足。让人现在掏钱，能替他确定什么？\n假如是替家人安排服务，付款人先把费用处理好，使用人等时间确定后自己约。这时，提前付款可以省去一次临时转账。\n这个解释很容易验证。先看付款人和使用人分开的订单，再问他们今天下单解决了哪个麻烦。|今日同下個月都係同價，名額又夠。今日畀錢，可以幫人搞掂啲咩？\n替屋企人安排服務，自己先畀錢，屋企人遲啲再約時間，咁就慳返臨時過數。\n我會搵付款人同使用者唔同嘅訂單，問吓點解揀今日買。|The price and availability will be the same next month. What can paying now settle?\nA daughter could cover a service for her family and let them book when their dates are clear. That saves a last-minute transfer.\nI would look at orders where the buyer and user differ, then ask what paying early solved.|Si el precio y las plazas se mantienen, ¿qué resuelve pagar hoy?\nAlguien puede pagar un servicio para su familia y dejar que elijan la fecha después. Así evita una transferencia de última hora.\nBuscaría pedidos en los que comprador y usuario sean distintos y preguntaría qué resolvió adelantar el pago.'],
 ['思维模型|思維模型|Mental models|Modelos mentales','带了伞，结果天晴了|帶咗遮，結果出太陽|I took an umbrella. The sun came out.|Llevé paraguas y salió el sol',
 '如果预报有七成概率下雨，我带伞出门。天晴了一整天，能说明早上的决定很糟吗？\n换成一份工作或者一次转行，我却很容易拿后来才知道的事，去苛责当时的自己。\n试着在选择当天写下三行字。我知道什么？我最担心什么？哪条信息能让我改变主意？等结果出来，再打开这张纸。|天文台話七成機會落雨，我帶咗遮，點知全日都好天。咁算唔算揀錯？\n搵工轉行嗰陣，我反倒好容易用事後先知嘅嘢怪自己。\n落決定嗰日寫低三行，我知道咩、擔心咩、有咩新消息會令我改變主意。遲啲再睇。|With a 70% chance of rain, I take an umbrella. The sun stays out. Was that a poor choice?\nWhen I change jobs, I am much quicker to judge my past self with information I only learned later.\nOn decision day, write three lines. What do I know? What worries me? What would change my mind? Read them again once the outcome is clear.|Con un 70 % de probabilidad de lluvia, llevo paraguas. Sale el sol. ¿Decidí mal?\nCuando cambio de trabajo me resulta fácil juzgarme con información que solo tuve después.\nEl día de la decisión escribo tres cosas. ¿Qué sé? ¿Qué me preocupa? ¿Qué me haría cambiar de opinión? Las releo al conocer el resultado.'],
];
function customEntries(){
 const chunks=field('moreWriting').split(/^---[ \t]*$/m).map(part=>part.trim()).filter(Boolean);
 return chunks.map(chunk=>{
   const [headline,...content]=chunk.split('\n');
   const title=headline.replace(/^#\s+/,'');
   const text=content.map(line=>line.trim()).filter(Boolean).map(line=>{
     const image=safeURL(line);
     if(image)return '<a href="'+esc(image)+'" rel="noopener noreferrer" target="_blank"><img class="visual-note" alt="'+esc(title)+'" loading="lazy" referrerpolicy="no-referrer" src="'+esc(image)+'"></a>';
     if(line.startsWith('## '))return '<h3>'+esc(line.slice(3))+'</h3>';
     return '<p>'+esc(line)+'</p>';
   }).join('');
   return '<details name="reading"><summary><span>'+esc(title)+'</span></summary>'+text+'</details>';
 }).join('');
}
function journal(){
 return `<div class="entries notes">${customEntries()}${essays.map(([section,title,body],i)=>`<details name="reading" data-entry="${i}"><summary><span><small>${t(section)}</small>${esc(field('heading'+i)||t(title))}</span></summary>
 ${paragraphs(field('article'+i)||t(body))}
 <div class="names"><button type="button" class="ink-link" data-return-writing>← ${t('返回文章列表|返回文章列表|Back to writing|Volver a los escritos')}</button></div>
 </details>`).join('')}</div>
 <h3 class="kicker translations-title">${t('长文翻译|長文翻譯|Translations|Traducciones')}</h3>
 <div class="translations">
 <a class="essay-reference" href="read/systems.html" target="_blank" rel="noopener"><span><small>BookNote · ${t('中文全译|中文全譯|Chinese translation|Traducción al chino')}</small><strong>如何用系统思维赢得人生</strong><em>${t('17 节图解 · 一页纸系统图 · 14 条自检|17 節圖解 · 一頁系統圖 · 14 條自檢|17 diagrams · System map · 14 checks|17 diagramas · Mapa del sistema · 14 controles')}</em></span>${readerIcon()}</a>
 <a class="essay-reference" href="read/first-principles.html" target="_blank" rel="noopener"><span><small>BookNote · ${t('中文全译|中文全譯|Chinese translation|Traducción al chino')}</small><strong>用第一性原理解决任何问题</strong><em>${t('17 节图解 · 2 个互动练习|17 節圖解 · 2 個互動練習|17 illustrated sections · 2 exercises|17 secciones ilustradas · 2 ejercicios')}</em></span>${readerIcon()}</a>
 <a class="essay-reference" href="read/human-intelligence.html${language>=2?'#en':''}" target="_blank" rel="noopener"><span><small>Dara · ${t('中英对照|中英對照|Chinese & English|Chino e inglés')}</small><strong>${t('为人类智能辩护|為人類智能辯護|The Case for Human Intelligence|En defensa de la inteligencia humana')}</strong><em>${language===2?'为人类智能辩护':'The Case for Human Intelligence'}</em></span>${readerIcon()}</a>
 <a class="essay-reference" href="read/probability.html" target="_blank" rel="noopener"><span><small>Enisco · ${t('中文全译|中文全譯|Chinese translation|Traducción al chino')}</small><strong>如何用概率赢得人生</strong><em>${t('34 节 · 6 幅图解 · 11 条铁律|34 節 · 6 幅圖解 · 11 條鐵律|34 sections · 6 diagrams · 11 rules|34 secciones · 6 diagramas · 11 reglas')}</em></span>${readerIcon()}</a>
 <a class="essay-reference" href="read/strategic-thinking.html" target="_blank" rel="noopener"><span><small>Natan Mohart · ${t('中文全译|中文全譯|Chinese translation|Traducción al chino')}</small><strong>像战略天才一样思考的 18 个思维模型</strong><em>${t('16 幅图解 · 20 条铁律|16 幅圖解 · 20 條鐵律|16 diagrams · 20 rules|16 diagramas · 20 reglas')}</em></span>${readerIcon()}</a>
 </div>`;
}
function readerIcon(){
 return '<svg viewBox="0 0 30 30" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15 7q-5-3-12-2v18q6-1 12 2 6-3 12-2V5q-7-1-12 2v18"/></svg>';
}
function bookshelf(){
 const base='../media/books/mental-models-v1.pdf';
 const title=t('万物皆模型|萬物皆模型|Everything Is a Model|Todo es un modelo');
 const chapters=[
  [1,'机会成本|機會成本|Opportunity cost|Coste de oportunidad'],
  [2,'沉没成本|沉沒成本|Sunk costs|Costes hundidos'],
  [4,'决策树|決策樹|Decision trees|Árboles de decisión'],
  [13,'第一性原理|第一性原理|First principles|Primeros principios'],
  [48,'幸存者偏差|倖存者偏差|Survivorship bias|Sesgo de supervivencia'],
  [85,'峰终定律|峰終定律|Peak–end rule|Regla del pico y el final']
 ];
 const content=`<section class="book">
 <div class="book-summary"><img src="assets/models-cover.png" alt="${title}">
 <div><small>PDF · ${t('86 页|86 頁|86 pages|86 páginas')}</small><h3>${title}</h3><p>${t('85 个思维模型图解|85 個思維模型圖解|85 visual guides to mental models|85 modelos mentales ilustrados')}</p>
 <a href="${base}" class="solid" target="_blank" rel="noopener">${t('翻开全书|打開全書|Open book|Abrir libro')}</a></div></div>
 ${heading('选读|選讀|Selected models|Selección')}
 <div class="selection">${chapters.map(([i,term])=>`<a class="model-link" href="${base}#page=${i+1}" target="_blank" rel="noopener"><span>${String(i).padStart(2,'0')}</span>${t(term)}</a>`).join('')}</div>
 </section>`;
 const zeroTitle=t('从0到1|從0到1|Zero to One|De cero a uno');
 const zero=`<section class="book zero-one"><div class="book-summary">
 <a target="_blank" rel="noopener" class="jacket" href="read/zero-to-one.html"><img src="assets/zero.webp" alt="${zeroTitle}"></a>
 <div><small>EPUB · ${t('14 章|14 章|14 chapters|14 capítulos')}</small><h3>${zeroTitle}</h3>
 <p>${t('彼得·蒂尔、布莱克·马斯特斯|彼得·蒂爾、布萊克·馬斯特斯|Peter Thiel & Blake Masters|Peter Thiel y Blake Masters')}</p>
 <a target="_blank" rel="noopener" class="solid" href="read/zero-to-one.html">${t('阅读《从0到1》|閱讀《從0到1》|Read Zero to One|Leer De cero a uno')}</a>
 </div></div></section>`;
 return zero+content+extra('books');
}

const songs=[
 ['世界上的另一个我','阿肆 · 郭采洁','1808657500?i=1808658198','#ab6742'],
 ['我不难过','孙燕姿','255920420?i=255921025','#28786c'],
 ['一路向北','周杰伦','1721453716?i=1721454134','#625a8b']
];
function turntable(root){
 const list=songs.map((s,i)=>`<button class="record" data-song="${i}" style="--vinyl:${s[3]}"><span class="vinyl"></span><span><b>${s[0]}</b><small>${s[1]}</small></span><span class="listen" aria-hidden="true">♫</span></button>`).join('');
 root.innerHTML=`<div class="playlist">${list}</div><div class="needle"></div>${extra('moreMusic')}<p class="footnote">${t('点一张唱片，使用 Apple Music 试听。|揀張唱片，用 Apple Music 試聽。|Select a record for an Apple Music preview.|Elige un disco para escuchar una muestra de Apple Music.')}</p>`;
 const needle=root.querySelector('.needle');
 const buttons=root.querySelectorAll('.record');
 buttons.forEach((btn,i)=>btn.onclick=()=>{
  const now=btn.ariaPressed!=='true';buttons.forEach(b=>b.ariaPressed=String(now&&b===btn));
  if(!now){needle.innerHTML='';return}
  if(typeof on!=='undefined'&&on)document.querySelector('#sound').click();
  const [title,artist,id]=songs[i];
  needle.innerHTML=`<iframe title="Apple Music · ${title}" height="154" allow="autoplay *; encrypted-media *" sandbox="allow-scripts allow-popups allow-same-origin allow-forms allow-storage-access-by-user-activation" src="https://embed.music.apple.com/hk/album/${id}"></iframe><div class="names">${ext('https://music.apple.com/hk/album/'+id,t('在 Apple Music 打开|用 Apple Music 開啟|Open in Apple Music|Abrir en Apple Music'))}</div>`;
 });
}
function desires(){
 return `<ul class="dream-list">${field('dreams').split('\n').filter(Boolean).map(line=>'<li>'+esc(line)+'</li>').join('')}</ul>`;
}
