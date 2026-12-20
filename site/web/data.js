'use strict';
const languages=['国语','粵語','English','Español'],languageCodes=['zh-CN','yue-Hant','en','es'];
const pref=(k)=>{try{return localStorage.getItem(k)}catch{return null}};
let language=Math.max(0,languageCodes.indexOf(pref('roomLocale')));
function t(s){const words=s.split('|');return words[language]||words[0]}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const topic={
 about:'关于我|關於我|About Me|Sobre mí', projects:'作品|作品|Projects|Proyectos', arcade:'玩点什么|玩啲咩|Play|Para jugar', writing:'写点什么|寫啲咩|Writing|Escritos',collections:'收藏室|收藏室|Collections|Colección',explore:'旅行足迹|旅行足跡|Explore|Viajes',
 tarot:'抽一张牌|抽張牌|Tarot|Tarot', timeline:'学习与工作|讀書同做嘢|My timeline|Mi recorrido',music:'唱片机|唱片機|Records|Música',books:'书架|書架|Bookshelf|Libros',wishes:'愿望清单|願望清單|Wish list|Deseos',contact:'邮箱|電郵|Email|Correo',weather:'四季与天气|四季同天氣|Weather|Tiempo', radar:'GitHub 新锐工具雷达|GitHub 新工具雷達|GitHub Radar|Radar de GitHub'
};
const tag='Work hard and play harder.';
const sourceGH='https://github.com/szeyu46',ghLive='https://szeyu46.github.io/';
const baseData={
 intro:'Work hard and play harder.',
 city:'杭州|杭州|Hangzhou|Hangzhou',birth:'1998.04',mbti:'ENTJ',mail:'Phoebeliu9846@gmail.com',instagram:'szeyulaulsy',
 motto:'不懂运营的销售不是好产品|識做銷售又識營運，先至做得好產品|Good product people know how to sell and how to run things.|Para crear un buen producto hay que saber venderlo y hacerlo funcionar.',
 role:'互联网产品运营 · 销售策略 · 产品经理 · AI 探索者 · 独立开发者|互聯網產品營運 · 銷售策略 · 產品經理 · AI 探索者 · 獨立開發者|Product operations · Sales strategy · Product management · AI exploration · Indie development|Operaciones de producto · Estrategia de ventas · Gestión de producto · IA · Desarrollo independiente',
 traits:'好奇心 / 独立 / 理性 / 自由 / 持续学习|好奇心 / 獨立 / 理性 / 自由 / 持續學習|Curiosity / Independence / Reason / Freedom / Lifelong learning|Curiosidad / Independencia / Razón / Libertad / Aprendizaje continuo',
 values:'保持好奇，保持判断，也保持随时修正判断的能力。\n我希望自己永远拥有重新开始的勇气。\n努力工作的意义之一，是拥有选择生活方式的权利。\n我喜欢具体的人、具体的事、具体的生活。\n对重要的事情保持耐心，对无意义的消耗保持警惕。|保持好奇，有自己嘅判斷，亦要識得隨時修正。\n希望自己永遠都有勇氣由頭再嚟。\n努力工作，其中一個原因係想有得揀點樣生活。\n我鍾意實實在在嘅人、事同生活。\n重要嘅事慢慢嚟，白費心機嘅事要識得停。|Stay curious. Think for myself. Change my mind when the evidence changes.\nKeep the courage to start again.\nOne reason I work hard is to have a say in how I live.\nI like people in their particulars, and the small details of ordinary life.\nBe patient with what matters and alert to what drains me.|Mantener la curiosidad, formar mi propio criterio y saber rectificar.\nConservar el valor de volver a empezar.\nTrabajo para poder elegir cómo vivir.\nMe gustan las personas y los pequeños detalles de la vida cotidiana.\nPaciencia para lo importante y atención a lo que me desgasta.',
 questions:'当用户明确表达了需求，为什么依然不愿意付费？\n当开发成本不断降低，产品经理最有价值的能力会是什么？\n如何区分一次正确的决策与一次单纯的好运气？|用戶明明話有需要，點解最後都唔肯畀錢？\n開發成本一路跌，產品經理最值錢嘅能力會係咩？\n點樣分得出揀得啱，定係純粹好彩？|Why do people say they need something, then decide against paying for it?\nAs building software gets cheaper, which product skill becomes most valuable?\nHow can I tell a sound decision from a lucky break?|¿Por qué alguien que expresa una necesidad decide no pagar por la solución?\nSi desarrollar cuesta cada vez menos, ¿qué habilidad será más valiosa en producto?\n¿Cómo distinguir una buena decisión de un golpe de suerte?',
 plans:'3D 世界背单词 · 让单词和场景发生联系\n小红书 AI 内容运营助手 · 从选题到复盘\nF1 车队策略模拟器 · 天气、轮胎与进站时机\n互联网平台老板模拟器 · 定价、补贴和供需平衡\n现实世界游戏化实验 · 把有趣的职业做成游戏|喺 3D 世界記英文生字\n小紅書 AI 內容營運助手，由揀題到檢討\nF1 車隊策略模擬器，幾時換胎入站\n互聯網平台老闆模擬器，點定價同平衡供求\n現實世界遊戲化實驗，將有趣嘅工種整成遊戲|A 3D world for learning vocabulary in context\nAn AI assistant for planning and reviewing Xiaohongshu posts\nAn F1 strategy sim about weather, tyres and pit stops\nA platform simulator about pricing, incentives and supply\nTurning everyday jobs into playable simulations|Un mundo 3D para aprender vocabulario en contexto\nUn asistente de IA para crear y analizar contenido en Xiaohongshu\nUn simulador de F1 para elegir neumáticos y paradas según el tiempo\nUn simulador de plataformas con precios, incentivos y oferta\nUn laboratorio para convertir profesiones reales en juegos',
 dreams:'去伯纳乌看一场皇马主场比赛\n完成一次欧洲足球场巡礼\n用西班牙语完成一次独立旅行\n将自己制作的游戏上架 Steam|去班拿貝睇場皇馬主場波\n去歐洲逐個球場行吓\n靠西班牙文自己去旅行\n將自己整嘅遊戲放上 Steam|Watch Real Madrid at the Bernabéu\nTour the football grounds of Europe\nTravel solo in Spanish\nRelease one of my games on Steam|Ver al Real Madrid en el Bernabéu\nRecorrer los estadios de fútbol de Europa\nViajar por mi cuenta hablando español\nPublicar uno de mis juegos en Steam',
 books:'',cards:'',photos:'',moreWriting:'',updates:'',moreWork:'',moreMusic:'',extraCities:''
};
const biography=[
 ['2016 – 2020','财经类 211 高校|財經類 211 大學|Finance university · Project 211|Universidad de finanzas · Proyecto 211','财务管理与法学|財務管理同法學|Financial Management & Law|Gestión financiera y Derecho'],
 ['2021 – 2023','QS 前 50 高校|QS 頭 50 名大學|QS Top 50 university|Universidad entre las 50 primeras de QS','金融数学与会计|金融數學同會計|Financial Mathematics & Accounting|Matemáticas financieras y Contabilidad'],
 ['2023 – 2025','供应链|供應鏈|Supply chain|Cadena de suministro','ToB 销售策略|ToB 銷售策略|B2B sales strategy|Estrategia de ventas B2B'],
 ['2025 – 至今|2025 – 至今|2025 – Present|2025 – Hoy','大健康|大健康|Health & wellness|Salud y bienestar','ToC 交易策略|ToC 交易策略|B2C transaction strategy|Estrategia de transacciones B2C']
];
const expertise=[
 ['Business Strategy','理解一门生意如何运转|睇清一盤生意點樣運作|Understand how a business works|Entender cómo funciona un negocio',[
 '拆解商业问题。把「为什么增长慢」拆成触达、需求、信任和价格，再逐项验证。|拆解商業問題。增長慢，係觸達、需求、信任定價錢嘅問題？|Turn slow growth into testable questions about reach, demand, trust and price.|Convertir el bajo crecimiento en preguntas sobre alcance, demanda, confianza y precio.',
 '寻找增长机会。沿着下单路径找出用户离开的位置，再看复购和新渠道。|由落單途中流失嘅位置，搵到回購同新渠道嘅機會。|Locate drop-offs in checkout and investigate repeat use and new channels.|Localizar abandonos en la compra y explorar la repetición y nuevos canales.',
 '用数据辅助决策。把市场规模、竞争对手和渠道数据放在一起，判断哪些机会值得试。|結合市場規模、對手同渠道數據，睇吓邊個機會值得試。|Combine market, competitor and channel data to choose what to test.|Cruzar datos de mercado, competencia y canales para decidir qué probar.']],
 ['Product Thinking','把业务问题变成产品方案|將業務難題變成產品方案|Translate problems into product decisions|Convertir problemas en decisiones de producto',[
 '设计交易模式。对先买后约、套餐和定价规则，先厘清用户到底想提前确定什么。|設計交易模式。諗先買後約、套餐同定價之前，先了解用戶想落實啲咩。|Design booking, bundle and pricing rules around what someone needs to secure in advance.|Diseñar reservas, paquetes y precios según lo que el cliente necesita asegurar.',
 '把人工经验写成规则。将时间、地点和可接单日历纳入自动派单，给异常情况留出处理路径。|將時間、地點同接單日曆寫入自動派單規則，亦留返位處理例外。|Turn manual dispatch into matching rules for time, location and availability, with room for exceptions.|Transformar la asignación manual en reglas de horario, ubicación y disponibilidad con vías para las excepciones.',
 '理解真实需求。把访谈、评论和实际行为对照起来，看用户做决定时还有哪些顾虑。|對照訪談、留言同實際行為，睇清用戶仲有咩顧慮。|Read interviews and comments alongside observed behaviour to uncover hesitation.|Contrastar entrevistas y comentarios con conductas observadas para entender las dudas.']],
 ['AI-powered Building','借助 AI 把想法做出来|用 AI 將諗法做出嚟|Build and test with AI|Crear y probar con IA',[
 '独立做出可用的产品。把一间店的进货、定价和现金流变成一局可以亲手玩的游戏。|自己整出玩得到嘅產品，入貨、定價同現金流都變成遊戲決定。|Ship a playable shop simulation with purchasing, pricing and cash flow.|Crear un simulador jugable con compras, precios y flujo de caja.',
 '提炼可复用的方法。把创作经验拆成选题、抽牌、写稿与排版，封装成可重复使用的 Skill。|將創作經驗拆成揀題、抽牌、寫稿同排版，整成可以重用嘅 Skill。|Capture a creative process as a reusable skill for planning, drawing cards, writing and layout.|Convertir la planificación, las cartas, la redacción y el diseño en una herramienta reutilizable.']]
];
function field(key){return t(baseData[key]||'')}
const paragraphs=val=>val.split('\n').filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('');
const phrases=value=>language<2?value.split(/(?<=，)/).map(part=>'<span class="phrase">'+esc(part)+'</span>').join(''):esc(value);
const lines=val=>'<ul class="sail-list">'+val.split('\n').filter(Boolean).map(p=>'<li><span>'+phrases(p)+'</span></li>').join('')+'</ul>';
const heading=s=>'<h3 class="kicker">'+t(s)+'</h3>';
const localLink=(key,label=topic[key])=>'<a class="ink-link" href="#/'+key+'">'+t(label)+'</a>';
const ext=(link,label)=>'<a class="ink-link" href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const safeURL=val=>{try{const url=new URL(val);if(url.protocol==='https:')return url.href}catch{}return ''};
