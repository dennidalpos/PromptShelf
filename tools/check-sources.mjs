// Checks that every source URL used by directives.json and prompts.json answers with HTTP 2xx. Usage: node tools/check-sources.mjs
import fs from 'node:fs';
const rd=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url),'utf8'));
const urls=new Map();
for(const [k,[,url]] of Object.entries(rd('../data/directives.json').sources))urls.set('d:'+k,url);
for(const [k,s] of Object.entries(rd('../data/prompts.json').sources))urls.set('p:'+k,s.url);
let bad=0;
await Promise.all([...urls].map(async([k,url])=>{
 try{const r=await fetch(url,{redirect:'follow',headers:{'user-agent':'Mozilla/5.0 source-check'},signal:AbortSignal.timeout(30000)});
  if(!r.ok){bad++;console.log('FAIL',r.status,k,url)}}catch(e){bad++;console.log('FAIL',e.message,k,url)}}));
console.log(bad?`${bad} source(s) failed`:`all ${urls.size} sources OK`);process.exit(bad?1:0);
