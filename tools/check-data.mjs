// Structural checks on data/*.json (no network). Usage: node tools/check-data.mjs   Exit code 1 on any problem.
// Prompts use schema v2: domains, sources registry, per-card fields with {{key}} placeholders (see js/template.js).
import fs from 'node:fs';import {createRequire} from 'node:module';
const rd=f=>JSON.parse(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'));
const TPL=createRequire(import.meta.url)('../js/template.js');
const PD=rd('data/prompts.json'),D=rd('data/directives.json'),P=PD.prompts;
const errs=[],err=m=>errs.push(m),dup=a=>a.filter((x,i)=>a.indexOf(x)!==i);
const https=u=>typeof u==='string'&&/^https:\/\/[^\s]+$/.test(u);
const KINDS=['analyze','plan','create','build','review'],EFFECTS=['none','edits','destructive'],TYPES=['text','textarea','select'];
const codes=P.map(p=>p.code),ids=D.directives.map(d=>d.id);
for(const c of dup(codes))err('duplicate prompt code '+c);for(const c of dup(ids))err('duplicate directive id '+c);
for(const d of dup(PD.domains))err('duplicate domain '+d);
for(const d of PD.domains)if(!/^[a-z]{3}$/.test(d))err('bad domain id '+d);

/* explicit topic or jurisdiction labels shown alongside a card's category */
const ui=rd('i18n/en.json').ui;
for(const [code,labels] of Object.entries(PD.labels||{})){
 if(!codes.includes(code))err('labels for unknown prompt '+code);
 if(!Array.isArray(labels)||!labels.length){err(code+': labels must be a non-empty array');continue}
 if(dup(labels).length)err(code+': duplicate labels');
 for(const label of labels)
  if(typeof label!=='string'||!Object.hasOwn(ui,'label_'+label))err(code+': unknown label '+String(label));
}

/* sources registry */
for(const [k,s] of Object.entries(PD.sources)){
 if(!s.title||!s.publisher)err(`source ${k}: title and publisher are required`);
 if(!https(s.url))err(`source ${k}: bad url`);
 if(![1,2].includes(s.tier))err(`source ${k}: tier must be 1 (standard, regulator, official documentation) or 2 (recognized practice)`);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s.read||''))err(`source ${k}: "read" must be the date the page was read (YYYY-MM-DD)`)}

/* cards */
for(const p of P){const w=m=>err(`${p.code}: ${m}`);
 if(!/^[A-Z]{3}\d{2}$/.test(p.code)){w('bad code');continue}
 if(!PD.domains.includes(p.domain))w('unknown domain '+p.domain);
 else if(p.code.slice(0,3)!==p.domain.toUpperCase())w(`code prefix must be the domain id (${p.domain.toUpperCase()})`);
 for(const f of ['summary','body','category'])if(typeof p[f]!=='string'||!p[f].trim())w('empty '+f);
 if(!KINDS.includes(p.kind))w('bad kind '+p.kind);if(!EFFECTS.includes(p.effect))w('bad effect '+p.effect);
 if(/^Basis:/m.test(p.body||''))w('the body must not carry a "Basis:" paragraph; sources belong in "sources"');
 if(/\[replace this line/i.test(p.body||''))w('use fields, not a "replace this line" placeholder');
 if((p.body||'').length>6000)w('body is longer than 6000 characters');
 for(const r of p.related||[])if(!codes.includes(r))w('unknown related '+r);
 /* fields <-> placeholders */
 const fk=(p.fields||[]).map(f=>f.key);for(const k of dup(fk))w('duplicate field '+k);
 for(const f of p.fields||[]){
  if(!new RegExp('^'+TPL.KEY+'$').test(f.key||'')||f.key===TPL.RESERVED)w(`bad field key "${f.key}"`);
  if(!f.label||!f.label.trim())w(`field ${f.key}: label is required`);
  if(!TYPES.includes(f.type))w(`field ${f.key}: bad type`);
  if(typeof f.required!=='boolean')w(`field ${f.key}: "required" must be true or false`);
  if(f.type==='select'&&!(Array.isArray(f.options)&&f.options.length>1&&f.options.every(o=>typeof o==='string'&&o.trim())))w(`field ${f.key}: a select needs at least two options`);
  if(f.type!=='select'&&f.options)w(`field ${f.key}: only a select has options`)}
 const ph=TPL.placeholders(p.body||'');
 if(ph.malformed)w('unbalanced or malformed {{ }} in body');
 for(const k of ph.vars)if(!fk.includes(k))w(`placeholder {{${k}}} has no field`);
 for(const k of ph.blocks)if(!fk.includes(k))w(`block {{#${k}}} has no field`);
 for(const f of p.fields||[]){if(!ph.vars.has(f.key)&&!ph.blocks.has(f.key))w(`field ${f.key} is never used in the body`);
  if(f.required&&ph.blocks.has(f.key))w(`field ${f.key} is required but sits in an optional block`)}
 if(/\{\{|\}\}/.test(TPL.standalone(p)))w('self-contained version still contains {{ }}');
 if(p.custom!==undefined&&typeof p.custom!=='boolean')w('"custom" must be true or false');
 if(/\{\{custom\}\}/.test(p.body||''))w('the standard "custom" field is appended automatically; do not use it in the body');
 /* sources: every card needs at least one, with the section read and what it was used for */
 if(!(p.sources&&p.sources.length))w('at least one source is required');
 for(const s of p.sources||[]){if(!PD.sources[s.id])w('unknown source '+s.id);
  if(!s.section||!s.section.trim())w(`source ${s.id}: "section" is required`);
  if(!s.claim||s.claim.trim().length<20)w(`source ${s.id}: "claim" (what the card takes from it) is required`);
  if(s.claim&&s.claim.length>500)w(`source ${s.id}: "claim" is longer than 500 characters; paraphrase, do not quote at length`)}}
for(const k of Object.keys(PD.sources))if(!P.some(p=>(p.sources||[]).some(s=>s.id===k)))err(`source ${k} is not used by any card`);

/* directives (Agent builder) */
const prof=new Set(['all',...D.presets]);
for(const [k,[t,u]] of Object.entries(D.sources))if(!t||!https(u))err(`source ${k}: bad title/url`);
for(const d of D.directives){
 if(!D.categories.includes(d.cat))err(`${d.id}: unknown category ${d.cat}`);
 if(!['must','should'].includes(d.sev))err(`${d.id}: bad severity ${d.sev}`);
 if(!d.text||!d.text.trim())err(`${d.id}: empty text`);
 if(!Array.isArray(d.src)||!d.src.length)err(`${d.id}: no source`);
 else{
  const seen=new Set();
  for(const source of d.src){
   const {id,section,claim}=source||{};
   if(typeof id!=='string'||!Object.hasOwn(D.sources,id))err(`${d.id}: unknown source ${id}`);
   if(seen.has(id))err(`${d.id}: duplicate source ${id}`);
   seen.add(id);
   if(typeof section!=='string'||!section.trim())err(`${d.id}: source ${id} requires a section`);
   if(typeof claim!=='string'||claim.trim().length<20||claim.length>500)err(`${d.id}: source ${id} requires a paraphrased claim (20–500 characters)`);
  }
 }
 for(const q of d.profiles||[])if(!prof.has(q))err(`${d.id}: unknown profile ${q}`);
 const fm=new Set(D.formats.map(f=>f.id));for(const f of d.fmt||[])if(!fm.has(f))err(`${d.id}: unknown format ${f}`)}
for(const f of D.formats)if(!D.sources[f.ref])err(`format ${f.id}: unknown ref ${f.ref}`);

/* i18n: ui strings are injected as HTML only for these keys, and only with these tags; everything else must be plain text */
const HTML_KEYS=['homeP','namingP'];
for(const f of fs.readdirSync(new URL('../i18n/',import.meta.url)).filter(f=>/^[a-z]{2}\.json$/.test(f)))
 for(const [k,v] of Object.entries(rd('i18n/'+f).ui||{})){const tags=String(v).match(/<[^>]*>|[<>]/g)||[];
  if(HTML_KEYS.includes(k)){if(tags.some(x=>!/^<\/?(kbd|b)>$/.test(x)))err(`i18n/${f} ui.${k}: only <b> and <kbd> are allowed`)}
  else if(tags.length)err(`i18n/${f} ui.${k}: markup is only allowed in ${HTML_KEYS.join(', ')}`)}

if(errs.length){console.error(errs.join('\n'));console.error(`${errs.length} data problem(s)`);process.exit(1)}
console.log(`data OK: ${P.length} prompts in ${new Set(P.map(p=>p.domain)).size} domains, ${Object.keys(PD.sources).length} prompt sources; ${D.directives.length} directives, ${Object.keys(D.sources).length} directive sources`);
