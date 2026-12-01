// Minimal static server (no dependencies). Usage: node tools/serve.mjs [port] [folder]
// Without folder it serves the repository root but only the app files (index.html, bundle.js, css, js, data, i18n).
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const repo=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),folder=process.argv[3],root=path.resolve(repo,folder||'.'),port=process.argv[2]==='0'?0:(+process.argv[2]||8080);
const appOnly=!folder,allowed=/^\/(index\.html|bundle\.js|(css|js|data|i18n)\/[\w.-]+)$/;
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.md':'text/markdown'};
/* only local Host names: blocks DNS rebinding from a web page the user visits */
const localHost=h=>/^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/i.test(h||'');
const send=(res,code,msg)=>{res.writeHead(code,{'Content-Type':'text/plain; charset=utf-8'});res.end(msg)};
const server=http.createServer((req,res)=>{
 if(!localHost(req.headers.host))return send(res,403,'Forbidden');
 if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,'Method not allowed');
 let p;try{p=decodeURIComponent(new URL(req.url,'http://x').pathname)}catch(e){return send(res,400,'Bad request')}
 if(p.includes('\0')||p.split(/[\\/]/).includes('..'))return send(res,404,'Not found');
 if(p.endsWith('/'))p+='index.html';
 const f=path.resolve(root,'.'+p);
 let ok=(f===root||f.startsWith(root+path.sep))&&(!appOnly||allowed.test(p));
 try{ok=ok&&fs.statSync(f).isFile()}catch(e){ok=false}
 // Browsers request this path even when the preview has no favicon.
 if(!ok&&p==='/favicon.ico'){res.writeHead(204);return res.end()}
 if(!ok)return send(res,404,'Not found');
 res.writeHead(200,{'Content-Type':(types[path.extname(f)]||'application/octet-stream')+'; charset=utf-8','X-Content-Type-Options':'nosniff'});
 if(req.method==='HEAD')return res.end();
 fs.createReadStream(f).pipe(res)});
server.listen(port,'127.0.0.1',()=>console.log(`http://127.0.0.1:${server.address().port}/`));
