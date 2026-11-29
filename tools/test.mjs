// Unit tests for js/template.js, plus a stubbed-DOM harness for core.js, prompts.js and agents.js. Usage: node tools/test.mjs   (no dependencies)
import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const TPL=createRequire(import.meta.url)('../js/template.js');
let n=0;const t=(name,fn)=>{try{fn();n++}catch(e){console.error('FAIL',name,'\n',e.message);process.exitCode=1}};

t('fills a variable',()=>assert.equal(TPL.fill('Hi {{a}}.',{a:'x'}),'Hi x.\n'));
t('empty or missing value gives empty text',()=>assert.equal(TPL.fill('A{{a}}B{{b}}',{a:'',}),'AB\n'));
t('values are trimmed',()=>assert.equal(TPL.fill('{{a}}',{a:'  x \n'}),'x\n'));
t('optional block kept when filled',()=>assert.equal(TPL.fill('A\n{{#b}}Goal: {{b}}\n{{/b}}C',{b:'g'}),'A\nGoal: g\nC\n'));
t('optional block dropped when empty',()=>assert.equal(TPL.fill('A\n{{#b}}Goal: {{b}}\n{{/b}}C',{}),'A\nC\n'));
t('a value is never re-interpreted',()=>assert.equal(TPL.fill('{{a}} {{b}}',{a:'{{b}}',b:'x'}),'{{b}} x\n'));
t('a value cannot open a block',()=>assert.equal(TPL.fill('{{a}}',{a:'{{#b}}x{{/b}}',b:'y'}),'{{#b}}x{{/b}}\n'));
t('value with $ patterns is literal',()=>assert.equal(TPL.fill('{{a}}',{a:'$& $1 $$'}),'$& $1 $$\n'));
t('collapses blank runs',()=>assert.equal(TPL.fill('A\n\n\n\nB',{}),'A\n\nB\n'));
t('placeholders reports vars, blocks and malformed braces',()=>{
 const p=TPL.placeholders('{{a}} {{#b}}{{c}}{{/b}}');assert.deepEqual([...p.vars].sort(),['a','c']);assert.deepEqual([...p.blocks],['b']);assert.equal(p.malformed,false);
 assert.equal(TPL.placeholders('oops {{a').malformed,true);assert.equal(TPL.placeholders('{{#a}}x').malformed,true)});
t('build appends custom directives only when filled and allowed',()=>{
 const c={body:'Do {{a}}.',fields:[{key:'a',required:true}],custom:true};
 assert.equal(TPL.build(c,{a:'x'}),'Do x.\n');
 assert.equal(TPL.build(c,{a:'x',custom:' be brief '}),'Do x.\n\n<custom_directives>\nbe brief\n</custom_directives>\n');
 assert.equal(TPL.build({...c,custom:false},{a:'x',custom:'ignored'}),'Do x.\n')});
t('fieldsOf adds the standard field',()=>{
 assert.deepEqual(TPL.fieldsOf({fields:[{key:'a'}],custom:true}).map(f=>f.key),['a','custom']);assert.deepEqual(TPL.fieldsOf({fields:[{key:'a'}]}).map(f=>f.key),['a']);assert.deepEqual(TPL.fieldsOf({}).length,0)});
t('missing lists empty required fields',()=>{
 const c={fields:[{key:'a',required:true},{key:'b',required:true},{key:'c'}]};assert.deepEqual(TPL.missing(c,{a:'x',c:''}),['b'])});
t('standalone has no placeholders and lists every field',()=>{
 const c={body:'Do {{a}}.\n{{#b}}Goal: {{b}}\n{{/b}}Mode {{m}}.',fields:[{key:'a',label:'Task',hint:'what',required:true},{key:'b',label:'Goal',required:false},{key:'m',label:'Mode',type:'select',options:['x','y'],required:true}],custom:true};
 const s=TPL.standalone(c);assert.ok(!/\{\{|\}\}/.test(s));
 for(const x of ['1. Task (required): what','2. Goal (optional)','Choose one of: x / y','4. Custom directives (optional)','Do ‹Task›.','Goal: ‹Goal›','Mode ‹Mode›.'])assert.ok(s.includes(x),x);
 assert.ok(!TPL.standalone({...c,custom:false}).includes('Custom directives'))});


/* ---- views: run the real scripts in a vm with a universal DOM stub ---- */
import vm from 'node:vm';import fs from 'node:fs';
const root=new URL('../',import.meta.url),rd=f=>fs.readFileSync(new URL(f,root),'utf8'),clone=o=>JSON.parse(JSON.stringify(o));
const stub=(own={})=>{own={querySelectorAll:()=>[],...own};const p=new Proxy(function(){},{get:(_,k)=>k in own?own[k]:k===Symbol.toPrimitive?()=>'':typeof k==='symbol'?undefined:k==='children'?[]:k==='length'?0:p,set:(_,k,v)=>(own[k]=v,true),apply:()=>p,construct:()=>p,has:()=>true});return p};
const mkCtx=files=>{const els=new Map(),get=s=>{if(!els.has(s))els.set(s,stub(['#out','#q','#fc','#fm','#fp'].includes(s)?{value:'',textContent:''}:{}));return els.get(s)};
 const ctx={document:{querySelector:get,querySelectorAll:()=>[],documentElement:stub(),body:stub(),head:stub(),createElement:stub,addEventListener(){}},
  window:{addEventListener(){},dispatchEvent(){}},navigator:{language:'en'},location:{hash:'',protocol:'file:'},localStorage:{getItem:()=>null,setItem(){}},sessionStorage:{getItem:()=>null,setItem(){}},
  matchMedia:()=>({matches:false}),MutationObserver:class{observe(){}},ResizeObserver:class{observe(){}},history:{replaceState(){}},URLSearchParams,Event:class{},console};
 vm.createContext(ctx);for(const f of files)vm.runInContext(rd(f),ctx);ctx.out=()=>get('#out').textContent;return ctx};
const PD=JSON.parse(rd('data/prompts.json')),DD=JSON.parse(rd('data/directives.json'));

const core=mkCtx(['js/core.js']);
const hash=h=>{core.location.hash=h;return vm.runInContext('parseHash()',core)};
t('esc escapes HTML specials',()=>assert.equal(vm.runInContext(`esc('<a href="x">&</a>')`,core),'&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;'));
t('router: a bare code opens that prompt',()=>{const r=hash('#COD01');assert.equal(r.view+','+r.arg,'prompts,COD01')});
t('router: unknown view falls back to prompts',()=>assert.equal(hash('#/nope').view,'prompts'));
t('router: agents with params',()=>{vm.runInContext('App.views.agents={}',core);const r=hash('#/agents?f=cursor&d=a,b');assert.equal(r.view,'agents');assert.equal(r.params.get('f'),'cursor');assert.equal(r.params.get('d'),'a,b')});
t('i18n: falls back to English, then to the key',()=>{
 vm.runInContext("I18N.en={ui:{a:'A {n}'}};I18N.it={ui:{},prompts:{X:{summary:'tx'}}};LANG='it'",core);
 assert.equal(vm.runInContext("t('a',{n:1})",core),'A 1');assert.equal(vm.runInContext("t('zzz')",core),'zzz');
 assert.equal(vm.runInContext("loc('prompts','X','summary','fb')",core),'tx');assert.equal(vm.runInContext("loc('prompts','Y','summary','fb')",core),'fb')});

t('prompts view: boots on the real catalog and opens every card, in both modes',()=>{
 for(const mode of ['fill','auto']){const c=mkCtx(['js/core.js','js/template.js']);c.localStorage.getItem=k=>k==='pa-mode'?mode:null;vm.runInContext(rd('js/prompts.js'),c);
  const v=vm.runInContext('App.factories.prompts[0]',c)(clone(PD));for(const p of PD.prompts)v.route(p.code);v.route('NOPE00');v.relang()}});
t('agents view: boots on the real directives and honours the shared-link state',()=>{
 const c=mkCtx(['js/core.js','js/agents.js']),ids=DD.directives.map(d=>d.id),route=q=>v.route('',new URLSearchParams(q));
 const v=vm.runInContext('App.factories.agents[0]',c)(clone(DD));
 route('f=cursor&d='+ids.join(','));const o=c.out();
 assert.ok(o.startsWith('---\ndescription: Project directives\nalwaysApply: true\n---\n\n# Project directives\n'),'cursor frontmatter');
 assert.ok(!o.includes('](https:'),'no references unless requested');
 route('f=cursor&r=1&d='+ids.join(','));assert.ok(c.out().includes('](https:'),'references on request');
 route('f=agents&d=nope');assert.ok(!c.out().includes('- '),'unknown ids are ignored');
 route('f=agents&d='+ids.join(','));const must=l=>DD.directives.some(d=>l==='- '+d.text&&d.sev==='must');
 for(const s of c.out().split('\n## ').slice(1)){const r=s.split('\n').filter(l=>l.startsWith('- ')),m=r.findIndex(l=>!must(l));
  assert.ok(r.length&&(m<0||r.slice(m).every(l=>!must(l))),'must directives come first')}});

if(!process.exitCode)console.log(`${n} tests passed`);
