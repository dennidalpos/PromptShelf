// Checks that every source URL used by directives.json answers with HTTP 2xx. Usage: node tools/check-sources.mjs
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../data/directives.json',import.meta.url),'utf8'));
let bad=0;
await Promise.all(Object.entries(d.sources).map(async([k,[title,url]])=>{
 try{const r=await fetch(url,{redirect:'follow',headers:{'user-agent':'Mozilla/5.0 source-check'},signal:AbortSignal.timeout(20000)});
  if(!r.ok){bad++;console.log('FAIL',r.status,k,url)}}catch(e){bad++;console.log('FAIL',e.message,k,url)}}));
console.log(bad?`${bad} source(s) failed`:`all ${Object.keys(d.sources).length} sources OK`);process.exit(bad?1:0);
