// Minimal static server (no dependencies). Usage: node tools/serve.mjs [port] [folder]
// Without folder it serves the repository root but only the app files (index.html, css, js, data, i18n).
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const repo=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),folder=process.argv[3],root=path.join(repo,folder||'.'),port=+process.argv[2]||8080;
const appOnly=!folder,allowed=/^\/(index\.html|bundle\.js|(css|js|data|i18n)\/.+)$/;
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.md':'text/markdown'};
http.createServer((req,res)=>{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);if(p.endsWith('/'))p+='index.html';
 const f=path.join(root,p);if(!f.startsWith(root)||(appOnly&&!allowed.test(p))||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end('Not found')}
 res.writeHead(200,{'Content-Type':(types[path.extname(f)]||'application/octet-stream')+'; charset=utf-8'});fs.createReadStream(f).pipe(res)})
 .listen(port,'127.0.0.1',()=>console.log(`http://127.0.0.1:${port}/`));
