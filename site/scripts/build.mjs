import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const types={js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',png:'image/png',ttf:'font/ttf',woff2:'font/woff2',txt:'text/plain; charset=utf-8',html:'text/html; charset=utf-8'};
const assets={};
for(const name of fs.readdirSync('web',{recursive:true})){
 const p=path.join('web',name),ext=path.extname(name).slice(1);
 if(fs.statSync(p).isDirectory()||!types[ext])continue;
 const data=fs.readFileSync(p),tag='"'+createHash('sha256').update(data).digest('hex').slice(0,22)+'"';
 assets['/'+name]=[types[ext],data.toString('base64'),tag];
}
fs.mkdirSync('dist/server',{recursive:true});
fs.mkdirSync('dist/.openai',{recursive:true});
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
fs.writeFileSync('dist/server/index.js','const ASSETS='+JSON.stringify(assets)+';\n'+fs.readFileSync('worker/index.mjs','utf8'));
console.log(Object.keys(assets).length+' files packaged.');
