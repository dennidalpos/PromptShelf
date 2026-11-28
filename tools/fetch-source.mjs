// Downloads a web page as plain text so a card author can read the source before writing a card.
// Usage: node tools/fetch-source.mjs <url> <output-file>      Keep the output OUTSIDE the repository (it is not committed).
import fs from 'node:fs';
const [url,out]=process.argv.slice(2);
if(!/^https:\/\//.test(url||'')||!out){console.error('usage: node tools/fetch-source.mjs https://… <output-file>');process.exit(2)}
const ent={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',rsquo:"'",lsquo:"'",rdquo:'"',ldquo:'"',ndash:'-',mdash:'-',hellip:'...'};
const r=await fetch(url,{redirect:'follow',headers:{'user-agent':'Mozilla/5.0 source-reader'},signal:AbortSignal.timeout(30000)});
if(!r.ok){console.error('HTTP',r.status,url);process.exit(1)}
const html=await r.text();
const text=html.replace(/<(script|style|noscript|svg|nav|footer|header)[\s\S]*?<\/\1>/gi,' ')
 .replace(/<\/(p|div|li|h\d|tr|section|article|br)>|<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,' ')
 .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi,(m,e)=>e[0]==='#'?String.fromCodePoint(e[1].toLowerCase()==='x'?parseInt(e.slice(2),16):+e.slice(1)):(ent[e.toLowerCase()]??m))
 .replace(/[ \t\f\v ]+/g,' ').replace(/ ?\n ?/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
fs.writeFileSync(out,`SOURCE ${url}\nFETCHED ${new Date().toISOString()}\n\n${text}\n`);
console.log(`${text.length} chars -> ${out}`);
