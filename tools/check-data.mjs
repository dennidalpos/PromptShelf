// Structural checks on data/*.json (no network). Usage: node tools/check-data.mjs   Exit code 1 on any problem.
import fs from 'node:fs';
const rd=f=>JSON.parse(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'));
const P=rd('data/prompts.json').prompts,D=rd('data/directives.json');
const errs=[],err=m=>errs.push(m),dup=a=>a.filter((x,i)=>a.indexOf(x)!==i);
const codes=P.map(p=>p.code),ids=D.directives.map(d=>d.id);
for(const c of dup(codes))err('duplicate prompt code '+c);for(const c of dup(ids))err('duplicate directive id '+c);
const https=u=>typeof u==='string'&&/^https:\/\/[^\s]+$/.test(u);
for(const p of P){
 if(!/^[A-Z]{3}\d{2}$/.test(p.code))err('bad code '+p.code);
 for(const f of ['summary','body','category','requires','example'])if(typeof p[f]!=='string'||!p[f].trim())err(`${p.code}: empty ${f}`);
 if(!['read','write','verify'].includes(p.mode))err(`${p.code}: bad mode ${p.mode}`);
 for(const r of p.related||[])if(!codes.includes(r))err(`${p.code}: unknown related ${r}`);
 if(!(p.sources&&p.sources.length)&&!p.note)err(`${p.code}: no sources and no note`);
 for(const s of p.sources||[])if(!https(s[1]))err(`${p.code}: bad source url ${s[1]}`)}
const prof=new Set(['all',...D.presets]);
for(const [k,[t,u]] of Object.entries(D.sources))if(!t||!https(u))err(`source ${k}: bad title/url`);
for(const d of D.directives){
 if(!D.categories.includes(d.cat))err(`${d.id}: unknown category ${d.cat}`);
 if(!['must','should'].includes(d.sev))err(`${d.id}: bad severity ${d.sev}`);
 if(!d.text||!d.text.trim())err(`${d.id}: empty text`);
 if(!d.src||!d.src.length)err(`${d.id}: no source`);
 for(const k of d.src||[])if(!D.sources[k])err(`${d.id}: unknown source ${k}`);
 for(const q of d.profiles||[])if(!prof.has(q))err(`${d.id}: unknown profile ${q}`);
 const fm=new Set(D.formats.map(f=>f.id));for(const f of d.fmt||[])if(!fm.has(f))err(`${d.id}: unknown format ${f}`)}
for(const f of D.formats)if(!D.sources[f.ref])err(`format ${f.id}: unknown ref ${f.ref}`);
if(errs.length){console.error(errs.join('\n'));console.error(`${errs.length} data problem(s)`);process.exit(1)}
console.log(`data OK: ${P.length} prompts, ${D.directives.length} directives, ${Object.keys(D.sources).length} sources`);
