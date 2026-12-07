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
// Hosts that answer automated requests with 403/404 although the page exists (bot protection).
// Their failures are listed as skipped, to check in a browser, and do not fail the run.
const BOT_BLOCKED=new Set(['www.ftc.gov','helpx.adobe.com','www.icmje.org']);
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36';
async function get(url,agent){
 const response=await fetch(url,{redirect:'follow',headers:{'user-agent':agent,'accept':'text/html,application/xhtml+xml,*/*','accept-language':'en'},signal:AbortSignal.timeout(15000)});
 await response.body?.cancel();
 return response;
}
let bad=0,skipped=0;
const pending=urls.entries();
async function worker(){
 for(const [url,ids] of pending){
  try{
   let response=await get(url,'Mozilla/5.0 source-check');
   // Some sites refuse the short agent but answer a browser one; others refuse the browser one.
   if(!response.ok)response=await get(url,UA);
   if(response.ok)continue;
   if([403,404].includes(response.status)&&BOT_BLOCKED.has(new URL(url).hostname)){skipped++;console.log('SKIP',response.status,'(bot protection; check in a browser)',ids.join(', '),url);continue}
   bad++;console.log('FAIL',response.status,ids.join(', '),url);
  }catch(e){bad++;console.log('FAIL',e.message,ids.join(', '),url)}
 }
}
await Promise.all(Array.from({length:8},worker));
const note=skipped?`, ${skipped} skipped behind bot protection`:'';
console.log(bad?`${bad} of ${urls.size} source URLs failed${note}`:`all ${urls.size} source URLs OK${note}`);
process.exitCode=bad?1:0;
