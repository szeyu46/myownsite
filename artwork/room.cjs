/* Pre-render the room's vector shelf, the separately generated die-cast car
   and the house emblem. Run with Node + sharp from this folder only when
   artwork changes. The pre-rendered assets ship with both editions.
   Independent of the dependency-free site build. */
const fs=require('node:fs');
const {join}=require('node:path');
const sharp=require('sharp');
const root=join(__dirname,'..');
const originals=join(root,'originals/art');
const target=join(root,'site/web/assets');
const offline=join(root,'preview/assets');
const save=(key,b)=>{for(const dir of [target,offline])fs.writeFileSync(join(dir,key+'.webp'),b)};
const scenes={
// Shelf coordinates correspond to the 1672 × 941 layout. Light from the top bounces off the inner panel.
 afternoon:{x:550.5,y:333.7,w:127,d:22.8,h:48.7,tone:['#252419','#85613b','#daa35a','#433122','#817154','#211b12'],lamp:.66},
 sunset:   {x:537,y:330,w:130,d:24.6,h:46,tone:['#281b13','#a96838','#ffb05f','#562b17','#a67a45','#23150e'],lamp:.82},
 night:    {x:537,y:336,w:139,d:24.9,h:52,tone:['#21190f','#82502a','#e99d46','#4a2d15','#c08640','#281907'],lamp:.96},
 working:  {x:552,y:336.8,w:117.5,d:20,h:51.4,tone:['#201d16','#70512c','#d89a49','#413523','#85704e','#1a160c'],lamp:.82}
};
function display(p,png){
 const {x,y,w,h,d,lamp,tone:[dark,mid,light,side,base,ink]}=p;
 const rim=w-1.5;
 const carW=w*.64,carH=carW*.355;
 const plinthH=w*.034,plinthW=carW*1.16,plinthX=(w-plinthW)/2,plinthTop=h-plinthH;
 const carBottom=plinthTop+carH*.075;
 const lights=[.18,.54,.82].map(i=>'<ellipse cx="'+(i*w)+'" cy="3" rx="13" ry="7" fill="url(#lamp)" opacity=".34"/>').join('');
 return `<defs>
 <linearGradient id="outer" x2="0" y2="1"><stop stop-color="${ink}"/><stop offset=".42" stop-color="${mid}"/><stop offset="1" stop-color="${side}"/></linearGradient>
 <linearGradient id="floor" x2=".08" y2="1"><stop stop-color="${dark}"/><stop offset=".56" stop-color="${base}"/><stop offset="1" stop-color="${light}"/></linearGradient>
 <linearGradient id="plinth" x2="0" y2="1"><stop stop-color="${light}"/><stop offset=".3" stop-color="${mid}"/><stop offset="1" stop-color="${side}"/></linearGradient>
 <linearGradient id="rim"><stop stop-color="${side}"/><stop offset=".16" stop-color="${light}"/><stop offset=".55" stop-color="#ffe3a8"/><stop offset=".95" stop-color="${base}"/><stop offset="1" stop-color="${side}"/></linearGradient>
 <radialGradient id="lamp"><stop stop-color="#fff2bd"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
 <radialGradient id="cast"><stop stop-color="#0a0805"/><stop offset=".65" stop-color="#110d08" stop-opacity=".93"/><stop offset="1" stop-color="#110d08" stop-opacity="0"/></radialGradient>
 <linearGradient id="air" x2="0" y2="1"><stop stop-color="${light}" stop-opacity=".2"/><stop offset=".48" stop-color="${light}" stop-opacity=".015"/><stop offset="1" stop-color="${ink}" stop-opacity=".18"/></linearGradient>
 <filter id="carSoft" x="-20%" y="-45%" width="140%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.35" result="blur"/><feOffset dx=".7" dy="1.6" result="offset"/><feComponentTransfer in="offset" result="shadow"><feFuncA type="linear" slope=".56"/></feComponentTransfer><feGaussianBlur in="SourceGraphic" stdDeviation=".38" result="soft"/><feMerge><feMergeNode in="shadow"/><feMergeNode in="soft"/></feMerge></filter>
 <clipPath id="bay"><rect width="${w}" height="${h}" rx="1.05"/></clipPath>
 </defs>
 <g transform="matrix(1 ${-d/w} 0 1 ${x} ${y-h})" clip-path="url(#bay)">
 <rect x="0" width="${w}" height="${h}" fill="url(#outer)"/>
 <ellipse cx="${w*.55}" cy="11" rx="${w*.53}" ry="38" fill="url(#lamp)" opacity="${lamp*.64}"/>
 <path d="M0 0 L6 5 V${h-10} L0 ${h}Z" fill="${ink}" opacity=".8"/>
 <path d="M${w} 0 l-8 4.8 V${h-11} L${w} ${h}Z" fill="${dark}" opacity=".77"/>
 <path d="M0 0 H${w} L${w-8} 5 H6Z" fill="${ink}" opacity=".85"/>
 <g opacity="${lamp}">${lights}<path d="M5 3 H${w-7}" stroke="url(#rim)" stroke-width="1.05" /></g>
 <path d="M0 ${h-2.3} L6 ${h-11} H${w-8} L${w} ${h-2.3} V${h} H0Z" fill="url(#floor)"/>
 <ellipse cx="${w*.5}" cy="${plinthTop+plinthH*.5}" rx="${plinthW*.56}" ry="${plinthH*1.05}" fill="url(#cast)" opacity=".62"/>
 <image x="${(w-carW)/2}" y="${carBottom-carH}" width="${carW}" height="${carH}" preserveAspectRatio="none" filter="url(#carSoft)" opacity=".95" xlink:href="data:image/png;base64,${png}"/>
 <rect x="0" y="0" width="${w}" height="${h}" fill="url(#air)"/>
 <path d="M0 ${h-2.85} H${w} V${h} H0Z" fill="${side}"/>
 <path d="M0 ${h-2.6} H${rim}" stroke="url(#rim)" stroke-width="1.05"/>
 <path d="M0 ${h-.4} H${w}" stroke="${dark}" stroke-width=".7"/>
 <path d="M.4 0 V${h} M${w-.65} 0 V${h}" stroke="${ink}" stroke-width="1.2" opacity=".55"/>
 <g>
  <rect x="${plinthX}" y="${plinthTop}" width="${plinthW}" height="${h-plinthTop-1}" rx=".7" fill="url(#plinth)"/>
  <path d="M${plinthX+.9} ${plinthTop+.75} H${plinthX+plinthW-.9}" stroke="${light}" stroke-width=".75" opacity=".68"/>
  <rect x="${plinthX+plinthW*.43}" y="${plinthTop+plinthH*.5}" width="${plinthW*.14}" height="${plinthH*.24}" rx=".35" fill="#e7c58b" opacity=".72"/>
 </g>
 </g>`;
}
function emblem(first){
 const matrix=first?'matrix(1.33 -.163 0 1.34 145.1 228.5)':'matrix(1 -.162 0 1 372.5 298)';
 return `<defs><linearGradient id="panel" x2=".35" y2="1"><stop stop-color="#4b2819"/><stop offset="1" stop-color="#21130f"/></linearGradient></defs>
 <g transform="${matrix}">
 <rect x="0" y="0" width="48.4" height="27.4" rx="1.8" fill="url(#panel)"/>
 <path d="M14 16c0-12 20-12 20 0M11 12l-3-1m6-4-2-2m6 0-1-2m7 1V1.8m5.5 3 1-2m3.5 5 2-2m1.5 6 2-1M8.5 18q4 3 8 0t8 0t8 0t8 0M13 22.3q3 2 6 0t6 0t6 0t6 0" stroke="#ffdea0" stroke-width="1.5" opacity=".92" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
 </g>`;
}
async function render(){
 const png=fs.readFileSync(join(originals,'w17-12.png'));
 save('w17-12',await sharp(png).webp({quality:94,alphaQuality:100,effort:6}).toBuffer());
 const thumb=(await sharp(png).resize(756).modulate({saturation:.72}).recomb([[1.05,0,0],[0,.99,0],[0,0,.87]]).linear(.93,6).png().toBuffer()).toString('base64');
 for(const key of [...Object.keys(scenes),'village']){
  const bg=sharp(join(originals,key+'.png'));
  const {width,height}=await bg.metadata();
  const first=key==='village';
  const layer=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="3360" height="960" viewBox="0 0 840 240"><g transform="translate(0,-160) scale(${first?1:width/1672} 1)">${emblem(first)}${first?'':display(scenes[key],thumb)}</g></svg>`;
  const overlay=await sharp(Buffer.from(layer)).resize(840,240).png().toBuffer();
  const data=await bg.composite([{input:overlay,top:160,left:0}]).webp({quality:92,effort:5,smartSubsample:true}).toBuffer();
  save(key,data);console.log(key,width,height,data.length);
 }
}
render().catch(e=>{console.error(e);process.exitCode=1});
