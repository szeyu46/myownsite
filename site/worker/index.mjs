// Static site gateway. Content is read-only; editors have been retired.
const respond=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
const media=new Map([
 ['/books/zero.epub',{key:'books/zero-to-one-v1.epub',bytes:847652,hash:'bc49e9ef611de3a3887ff9f822cfd5d45145bbfd936c07da5f458d0a041c6e5a',mime:'application/epub+zip',filename:'Zero-to-One.epub'}],
 ['/books/models.pdf',{key:'books/mental-models-v1.pdf',bytes:19658036,hash:'32d2d5d18b2d89187b94f29979fc8c97163601a2b1d2c754ef0cc5b7886463e3',mime:'application/pdf',filename:'Mental-Models-85.pdf'}],
 ['/films/hangzhou-f1.mp4',{key:'films/hangzhou-f1-720p-v1.mp4',bytes:16446766,hash:'05e6db44a653fd750aa12d50385c8ec38b74b40d0c0004abcaad02029398cb33',mime:'video/mp4',filename:'Hangzhou-F1.mp4'}]
]);
async function serveMedia(request,env,{key,bytes,hash,mime,filename}){
  const method=request.method;
  if(!['GET','HEAD'].includes(method))return new Response(null,{status:405});
  const headers=new Headers({'Content-Type':mime,'Content-Disposition':'inline; filename="'+filename+'"','X-Content-Type-Options':'nosniff','Cache-Control':'private, max-age=600','Accept-Ranges':'bytes','ETag':'"'+hash+'"'});
  if(request.headers.get('if-none-match')===headers.get('ETag'))return new Response(null,{status:304,headers});
  let range;
  const spec=request.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);
  if(method==='GET'&&spec&&(spec[1]||spec[2])){
    const offset=spec[1]?Number(spec[1]):Math.max(0,bytes-Number(spec[2]));
    const end=spec[1]&&spec[2]?Math.min(Number(spec[2]),bytes-1):bytes-1;
    if(offset>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes}});
    range={offset,length:end-offset+1};
    headers.set('Content-Range','bytes '+offset+'-'+end+'/'+bytes);
  }
  const file=method==='HEAD'?await env.BUCKET.head(key):await env.BUCKET.get(key,range?{range}:{});
  if(!file||file.size!==bytes)return new Response(null,{status:404,headers:{'Cache-Control':'no-store'}});
  headers.set('Content-Length',String(range?.length||file.size));
  return new Response(method==='HEAD'?null:file.body,{status:range?206:200,headers});
}

export default {
 async fetch(request,env){
  const path=new URL(request.url).pathname;
  if(media.has(path)){
    try{return await serveMedia(request,env,media.get(path))}catch{return respond({error:'Media unavailable'},503)}
  }
  if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});
  const file=ASSETS[path==='/'?'/index.html':path];
  if(!Array.isArray(file))return new Response('Not found',{status:404});
  const [type,raw,etag]=file;
  const headers={'Content-Type':type,'ETag':etag,'Cache-Control':'private, max-age=0, must-revalidate','Referrer-Policy':'strict-origin-when-cross-origin','X-Content-Type-Options':'nosniff'};
  if(request.headers.get('If-None-Match')===etag)return new Response(null,{status:304,headers});
  const bytes=request.method==='HEAD'?null:Uint8Array.from(atob(raw),c=>c.charCodeAt(0));
  return new Response(bytes,{headers});
 }
};
