// Map geometry is Natural Earth 1:50m land. Place order is an index, not a route.
const towns=[
 ["哈尔滨|哈爾濱|Harbin|Harbin",126.642,45.756,1],
 ["长春|長春|Changchun|Changchun",125.323,43.817,1],
 ["沈阳|瀋陽|Shenyang|Shenyang",123.432,41.805,1],
 ["大连|大連|Dalian|Dalian",121.615,38.914,1],
 ["北京|北京|Beijing|Pekín",116.407,39.904,1],
 ["天津|天津|Tianjin|Tianjin",117.201,39.084,1],
 ["秦皇岛|秦皇島|Qinhuangdao|Qinhuangdao",119.6,39.935,1],
 ["洛阳|洛陽|Luoyang|Luoyang",112.454,34.619,1],
 ["上海|上海|Shanghai|Shanghái",121.474,31.23,1],
 ["西安|西安|Xi’an|Xi’an",108.94,34.341,1],
 ["重庆|重慶|Chongqing|Chongqing",106.552,29.563,1],
 ["成都|成都|Chengdu|Chengdu",104.067,30.573,1],
 ["贵阳|貴陽|Guiyang|Guiyang",106.713,26.578,1],
 ["大理|大理|Dali|Dali",100.267,25.607,1],
 ["丽江|麗江|Lijiang|Lijiang",100.228,26.856,1],
 ["深圳|深圳|Shenzhen|Shenzhen",114.058,22.543,1],
 ["广州|廣州|Guangzhou|Cantón",113.264,23.129,1],
 ["佛山|佛山|Foshan|Foshan",113.122,23.021,1],
 ["厦门|廈門|Xiamen|Xiamen",118.089,24.479,1],
 ["桂林|桂林|Guilin|Guilin",110.29,25.274,1],
 ["香港|香港|Hong Kong|Hong Kong",114.169,22.319,1],
 ["台湾|台灣|Taiwan|Taiwán",120.96,23.7,1],
 ["武汉|武漢|Wuhan|Wuhan",114.305,30.593,1],
 ["苏州|蘇州|Suzhou|Suzhou",120.585,31.299,1],
 ["青岛|青島|Qingdao|Qingdao",120.382,36.067,1],
 ["宁波|寧波|Ningbo|Ningbo",121.551,29.875,1],
 ["杭州|杭州|Hangzhou|Hangzhou",120.155,30.274,1],
 ["南昌|南昌|Nanchang|Nanchang",115.858,28.683,1],
 ["嘉兴|嘉興|Jiaxing|Jiaxing",120.755,30.746,1],
 ["台州|台州|Taizhou|Taizhou",121.421,28.656,1],
 ["绍兴|紹興|Shaoxing|Shaoxing",120.582,30.052,1],
 ["悉尼|悉尼|Sydney|Sídney",151.209,-33.869,4],
 ["墨尔本|墨爾本|Melbourne|Melbourne",144.963,-37.814,4],
 ["阿德莱德|阿德萊德|Adelaide|Adelaida",138.601,-34.929,4],
 ["布里斯班|布里斯班|Brisbane|Brisbane",153.026,-27.47,4],
 ["东京|東京|Tokyo|Tokio",139.692,35.69,2],
 ["大阪|大阪|Osaka|Osaka",135.502,34.694,2],
 ["札幌|札幌|Sapporo|Sapporo",141.355,43.062,2],
 ["小樽|小樽|Otaru|Otaru",140.994,43.191,2],
 ["函馆|函館|Hakodate|Hakodate",140.729,41.769,2],
 ["首尔|首爾|Seoul|Seúl",126.978,37.567,2],
 ["曼彻斯特|曼徹斯特|Manchester|Mánchester",-2.243,53.481,3],
 ["伦敦|倫敦|London|Londres",-0.128,51.507,3],
 ["巴黎|巴黎|Paris|París",2.352,48.857,3],
 ["马赛|馬賽|Marseille|Marsella",5.37,43.296,3],
 ["柏林|柏林|Berlin|Berlín",13.405,52.52,3],
 ["里斯本|里斯本|Lisbon|Lisboa",-9.139,38.722,3],
 ["吉马良斯|吉馬良斯|Guimarães|Guimarães",-8.296,41.444,3],
 ["马德里|馬德里|Madrid|Madrid",-3.704,40.417,3],
 ["巴塞罗那|巴塞羅那|Barcelona|Barcelona",2.173,41.385,3],
 ["塞维利亚|塞維利亞|Seville|Sevilla",-5.984,37.389,3]
];
const regions=['全部|全部|All|Todo','中国|中國|China|China','日韩|日韓|Japan & Korea|Japón y Corea','欧洲|歐洲|Europe|Europa','澳洲|澳洲|Australia|Australia','其他|其他|Other|Otros'];
const shore=new Path2D(coast);
function atlas(root){
  const places=towns.map((row,i)=>({name:t(row[0]),names:row[0].split('|'),x:row[1],y:row[2],area:row[3],i}));
  field('extraCities').split('\n').forEach(row=>{
    const [name,x,y]=row.split('｜');
    if(name&&x&&y&&Math.abs(+x)<=180&&Math.abs(+y)<=90&&!places.some(p=>p.name===name))places.push({name:t(name),names:[name],x:+x,y:+y,area:5,i:places.length});
  });
  let chosen=places.find(p=>p.names[0]==='杭州'),area=0,visible=places,expanded=false,view,points=[],drag,hover,scale=1,offset=[0,0];
  const story=t('处足迹|處足跡|places|lugares');
  const fold=t('折起|摺起|Fold|Plegar');
  const unfold=t('展开地图|打開地圖|Unfold map|Desplegar mapa');
  const types=regions.slice(0,places.length>towns.length?6:5);
  const title=t('旅行足迹|旅行足跡|Field map|Mapa de viajes');
  const sr=t('拖动图钉，或在下方选择地点|拖動圖釘，或喺下方揀地點|Drag the pin or pick a place below|Mueve el pin o elige un lugar');
  root.innerHTML=`<div class="travel">
   <div class="map-top"><span>${places.length} ${story}</span><button class="refold" type="button" hidden>↙　${fold}</button></div>
   <div class="map-frame">
     <button class="fold-front" aria-expanded="false" aria-label="${unfold}">
       <span class="paper-front"><i>SL &nbsp; / &nbsp; 01</i><canvas width="368" height="218" aria-hidden="true"></canvas><strong>${title}</strong><small>${places.length} ${story}</small></span>
       <span class="unfold-caption">${unfold}　↗</span>
     </button>
     <section class="fabric-map" hidden aria-label="${title}">
       <canvas class="geography" width="780" height="530" aria-hidden="true"></canvas>
       <div class="map-markers"></div>
       <div class="pin-text" hidden></div>
       <div class="map-zoom"><button data-zoom="1.8" aria-label="${t('放大地图|放大|Zoom in|Acercar')}">+</button><button data-zoom=".5555556" aria-label="${t('缩小地图|縮小|Zoom out|Alejar')}">−</button><button data-zoom="0" aria-label="${t('查看全区|睇全區|Fit region|Ver región')}">⌖</button></div>
       <div class="legend-point" aria-live="polite"></div>
       <button class="map-corner" title="${fold}" aria-label="${fold}"></button>
       <i class="wing wing-left"><canvas></canvas></i><i class="wing wing-right"><canvas></canvas></i>
       <i class="pin-guide" hidden></i><i class="free-pin" hidden></i>
     </section>
   </div>
   <div class="atlas-tools" hidden>
    <div class="map-keys">${types.map((s,i)=>`<button aria-pressed="${i===0}" data-area="${i}">${t(s)}</button>`).join('')}</div>
    <div class="map-directory"></div>
    <p class="map-help">${sr}</p>
    <p class="map-credit">${ext('https://www.naturalearthdata.com/','Natural Earth')}</p>
   </div>
  </div>`;
  const q=s=>root.querySelector(s),card=q('.fold-front'),map=q('.fabric-map'),tools=q('.atlas-tools'),foldBtn=q('.refold'),canvas=q('.geography'),markerLayer=q('.map-markers'),popup=q('.pin-text'),legend=q('.legend-point'),directory=q('.map-directory');
  const otherName=p=>p.names[language>=2?0:2]||'';
  const coords=p=>p.i===21?t('地区|地區|Region|Región'):Math.abs(p.y).toFixed(2)+'°'+(p.y>=0?'N':'S')+'　'+Math.abs(p.x).toFixed(2)+'°'+(p.x>=0?'E':'W');
  function fit(list,w,h,pad){
    const xs=list.map(p=>p.x),ys=list.map(p=>p.y),x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys);
    const k=Math.min((w-2*pad)/Math.max(3,x2-x1),(h-2*pad)/Math.max(3,y2-y1));
    return {x:(x1+x2)/2,y:(y1+y2)/2,k};
  }
  function draw(c,list,small=false){
    const w=small?184:c.clientWidth,h=small?109:c.clientHeight;
    if(!w||!h)return;
    const dpr=small?2:Math.min(window.devicePixelRatio||1,2);
    c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);
    const ctx=c.getContext('2d');ctx.scale(dpr,dpr);
    const r=fit(list,w,h,small?13:Math.min(48,w*.14));const k=r.k*(small?1:scale);
    const x=w/2-r.x*k+(small?0:offset[0]),y=h/2+r.y*k+(small?0:offset[1]);
    ctx.save();ctx.translate(x,y);ctx.scale(k/100,k/100);
    ctx.fillStyle=small?'#484846':'#393d3f';ctx.fill(shore,'evenodd');
    ctx.lineWidth=(small?.45:.9)*100/k;ctx.strokeStyle=small?'#9b9c98':'#b0b4b4';ctx.stroke(shore);
    ctx.clip(shore,'evenodd');ctx.setTransform(dpr,0,0,dpr,0,0);
    const step=small?3.5:5;
    ctx.fillStyle=small?'#c1c1b8':'#a5a7a4';ctx.beginPath();
    for(let a=0;a<h;a+=step)for(let b=0;b<w;b+=step){const radius=small?.48:.68;ctx.moveTo(b+radius,a);ctx.arc(b,a,radius,0,Math.PI*2)}
    ctx.fill();ctx.restore();
    const loc=list.map(p=>({p,x:x+p.x*k,y:y-p.y*k}));
    ctx.fillStyle='#f8f4e9';
    for(const point of loc){ctx.beginPath();ctx.arc(point.x,point.y,small?1.35:2.5,0,Math.PI*2);ctx.fill()}
    if(small)return;
    view={w,h,k,x,y};points=loc.filter(l=>l.x>0&&l.y>0&&l.x<w&&l.y<h);
    mark();
  }
  function mark(){
    markerLayer.replaceChildren();
    const picked=hover||chosen;
    const sorted=points.slice().sort((a,b)=>Number(b.p===picked)-Number(a.p===picked));
    const used=[],names=[];
    for(const point of sorted){
      const {x,y,p}=point,activePoint=p===picked;
      if(!activePoint&&used.some(pt=>Math.hypot(pt.x-x,pt.y-y)<18))continue;
      used.push(point);
      const pin=document.createElement('button');pin.type='button';pin.dataset.spot=p.i;pin.ariaLabel=p.name;pin.ariaPressed=String(activePoint);
      pin.style.left=x+'px';pin.style.top=y+'px';
      pin.innerHTML='<i></i>';markerLayer.append(pin);
      const len=p.name.length*(language<2?12:7.25)+10;
      const toLeft=x+len+15>view.w-5;
      const start=toLeft?x-len-9:x+9;
      if(start>0&&y>19&&y<view.h-40&&!(start+len>view.w-45&&y<120)&&(activePoint||!names.some(z=>Math.abs(z.y-y)<20&&start<z.start+z.len+4&&start+len>z.start-5)&&!sorted.some(pt=>pt!==point&&pt.x>start-3&&pt.x<start+len+3&&Math.abs(pt.y-y)<9))){
        const label=document.createElement('span');label.className='spot-label';label.textContent=p.name;
        label.style.left=start+'px';label.style.top=y+'px';markerLayer.append(label);names.push({start,len,y});
      }
    }
    legend.innerHTML=`<b>${esc(picked.name)}</b><span>${esc(coords(picked))}</span>`;
    directory.querySelectorAll('button').forEach(el=>el.ariaPressed=String(+el.dataset.city===chosen.i));
  }
  function paint(){draw(canvas,visible)}
  function renderIndex(){
    directory.innerHTML=visible.map(p=>`<button data-city="${p.i}" aria-pressed="${chosen===p}">${esc(p.name)}</button>`).join('');
  }
  function setRegion(index){
    area=index;visible=places.filter(p=>!area||p.area===area);scale=1;offset=[0,0];
    if(!visible.includes(chosen))chosen=visible[0];
    root.querySelectorAll('[data-area]').forEach(b=>b.ariaPressed=String(+b.dataset.area===index));
    hover=null;popup.hidden=true;renderIndex();paint();
  }
  function zoom(next,x,y){
    const k=Math.max(1,Math.min(140,next));if(k<=1.0001){scale=1;offset=[0,0]}
    else{
      const fx=x??(view.w/2-view.x)/view.k,fy=y??(view.y-view.h/2)/view.k;
      const r=fit(visible,view.w,view.h,Math.min(48,view.w*.14));
      offset=[(r.x-fx)*r.k*k,(fy-r.y)*r.k*k];scale=k;
    }
    popup.hidden=true;hover=null;paint();
  }
  function showCard(l){
    if(!l)return;
    popup.innerHTML=`<strong>${esc(l.p.name)}</strong><span>${esc(otherName(l.p))}</span><small>${esc(coords(l.p))}</small>`;
    popup.hidden=false;
    popup.style.left=Math.min(view.w-popup.offsetWidth-7,Math.max(7,l.x-popup.offsetWidth/2))+'px';
    popup.style.top=(l.y>popup.offsetHeight+40?l.y-popup.offsetHeight-36:Math.min(view.h-popup.offsetHeight-6,l.y+16))+'px';
  }
  function focusPlace(p){
    chosen=p;hover=null;
    const r=fit(visible,view.w,view.h,Math.min(48,view.w*.14));
    const nearby=visible.filter(v=>v!==p).map(v=>Math.hypot(p.x-v.x,p.y-v.y));
    const nearest=Math.min(32,...nearby);
    zoom(Math.min(140,Math.max(1.3,Math.min(view.w/5,44/Math.max(.05,nearest))/r.k)),p.x,p.y);
    showCard(points.find(l=>l.p===chosen));
  }
  const guide=q('.pin-guide'),freePin=q('.free-pin');
  function showDrag(e){
    const rect=map.getBoundingClientRect();
    const x=Math.max(2,Math.min(rect.width-2,e.clientX-rect.left)),y=Math.max(2,Math.min(rect.height-2,e.clientY-rect.top));
    const dx=x-drag.point.x,dy=y-drag.point.y;
    guide.hidden=false;freePin.hidden=false;map.classList.add('dragging-pin');
    Object.assign(guide.style,{left:drag.point.x+'px',top:drag.point.y+'px',width:Math.hypot(dx,dy)+'px',transform:'rotate('+Math.atan2(dy,dx)+'rad)'});
    Object.assign(freePin.style,{left:x+'px',top:y+'px'});
  }
  function clearDrag(){map.classList.remove('pinning','dragging-pin');guide.hidden=true;freePin.hidden=true}
  function wingImages(){
    root.querySelectorAll('.wing canvas').forEach(c=>{
      c.width=canvas.width;c.height=canvas.height;
      c.getContext('2d').drawImage(canvas,0,0);
    });
  }
  function toggle(flag){
    expanded=flag;card.setAttribute('aria-expanded',String(flag));card.hidden=flag;map.hidden=!flag;tools.hidden=!flag;foldBtn.hidden=!flag;
    if(flag){
      renderIndex();paint();wingImages();foldBtn.focus({preventScroll:true});
      map.classList.remove('creasing');
    }else{
      hover=null;drag=null;popup.hidden=true;draw(card.querySelector('canvas'),places,true);card.focus({preventScroll:true});
    }
  }
  function closeMap(){
    if(map.classList.contains('creasing'))return;
    if(reduced.matches){toggle(false);return}
    wingImages();map.classList.add('creasing');
    setTimeout(()=>{if(root.contains(map))toggle(false)},415);
  }
  card.onclick=()=>toggle(true);foldBtn.onclick=q('.map-corner').onclick=closeMap;
  root.querySelectorAll('[data-area]').forEach(b=>b.onclick=()=>setRegion(+b.dataset.area));
  root.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>zoom(scale*Number(b.dataset.zoom)));
  directory.onclick=e=>{const b=e.target.closest('[data-city]');if(!b)return;focusPlace(places[+b.dataset.city]);map.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})};
  const near=(e,distance)=>{
    const rect=map.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
    let closest;for(const p of points){const gap=Math.hypot(p.x-x,p.y-y);if(gap<distance){closest=p;distance=gap}}
    return closest;
  };
  markerLayer.onclick=e=>{const b=e.target.closest('[data-spot]');if(b&&e.detail===0){chosen=places[+b.dataset.spot];mark();showCard(points.find(l=>l.p===chosen))}};
  map.onpointerdown=e=>{
    if(e.target.closest('.map-zoom,.map-corner')||e.button!==0)return;
    const spot=e.target.closest('[data-spot]'),point=spot?points.find(l=>l.p.i===+spot.dataset.spot):near(e,15);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:offset.slice(),point,moved:false};map.setPointerCapture(e.pointerId);map.classList.add('pinning');popup.hidden=true;
  };
  map.onpointermove=e=>{
    if(drag){
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)>4)drag.moved=true;
      if(!drag.moved)return;
      if(drag.point){showDrag(e);const dest=near(e,Infinity);if(dest&&dest.p!==hover){hover=dest.p;mark();showCard(dest)}}
      else if(scale>1){offset=[drag.start[0]+dx,drag.start[1]+dy];paint()}
      return;
    }
    if(e.pointerType!=='mouse')return;
    const el=e.target.closest('[data-spot]'),point=el?points.find(l=>l.p.i===+el.dataset.spot):near(e,12);
    if(point)showCard(point);else popup.hidden=true;
  };
  map.onpointerleave=()=>{if(!drag)popup.hidden=true};
  map.onpointerup=e=>{
    if(!drag)return;
    const selected=drag.moved?hover:drag.point?.p;
    if(selected)chosen=selected;
    hover=null;drag=null;clearDrag();mark();
    if(selected)showCard(points.find(l=>l.p===chosen));
    if(!points.length)zoom(1);
  };
  map.onpointercancel=()=>{drag=null;hover=null;map.classList.remove('pinning');paint()};
  const resize=new ResizeObserver(()=>{if(expanded&&canvas.clientWidth>0){
      if(view&&view.w!==canvas.clientWidth){const focus=scale>1;scale=1;offset=[0,0];paint();if(focus)focusPlace(chosen)}else paint();
    }});
  resize.observe(map);root._dispose=()=>resize.disconnect();
  draw(card.querySelector('canvas'),places,true);
}
