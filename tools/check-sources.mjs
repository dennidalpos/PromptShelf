// Checks each distinct source URL for HTTP 2xx. Usage: node tools/check-sources.mjs
import fs from 'node:fs';
const rd=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url),'utf8'));
const urls=new Map();
function add(source,id){
 const parsed=new URL(source);
 parsed.hash='';
 const url=parsed.href;
 if(!urls.has(url))urls.set(url,[]);
 urls.get(url).push(id);
}
for(const [k,[,url]] of Object.entries(rd('../data/directives.json').sources))add(url,'d:'+k);
for(const [k,s] of Object.entries(rd('../data/prompts.json').sources))add(s.url,'p:'+k);
let bad=0;
const pending=urls.entries();
async function worker(){
 for(const [url,ids] of pending){
  try{
   const response=await fetch(url,{redirect:'follow',headers:{'user-agent':'Mozilla/5.0 source-check'},signal:AbortSignal.timeout(15000)});
   await response.body?.cancel();
   if(response.ok)continue;
   bad++;console.log('FAIL',response.status,ids.join(', '),url);
  }catch(e){bad++;console.log('FAIL',e.message,ids.join(', '),url)}
 }
}
await Promise.all(Array.from({length:8},worker));
console.log(bad?`${bad} of ${urls.size} source URLs failed`:`all ${urls.size} source URLs OK`);
process.exitCode=bad?1:0;
