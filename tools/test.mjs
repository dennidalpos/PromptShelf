// Unit tests for js/template.js, plus a stubbed-DOM harness for core.js, prompts.js and agents.js. Usage: node tools/test.mjs   (no dependencies)
import {createRequire} from 'node:module';import assert from 'node:assert/strict';
const TPL=createRequire(import.meta.url)('../js/template.js');
let n=0;const t=(name,fn)=>{try{fn();n++}catch(e){console.error('FAIL',name,'\n',e.message);process.exitCode=1}};

t('fills a variable',()=>assert.equal(TPL.fill('Hi {{a}}.',{a:'x'}),'Hi x.\n'));
t('empty or missing value gives empty text',()=>assert.equal(TPL.fill('A{{a}}B{{b}}',{a:'',}),'AB\n'));
t('values retain indentation, trailing spaces and blank lines',()=>{
 const text='    one  \n\n\n    two  ';
 assert.equal(TPL.fill('Sample:\n{{a}}\nEnd',{a:text}),`Sample:\n${text}\nEnd\n`);
 assert.equal(TPL.fill('{{a}}',{a:'  x \n'}),'  x \n\n');
 assert.equal(TPL.fill('A\n{{#a}}{{a}}\n{{/a}}B',{a:'  \n'}),'A\nB\n');
});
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
 assert.equal(TPL.build(c,{a:'x',custom:' be brief '}),'Do x.\n\n<custom_directives>\n be brief \n</custom_directives>\n');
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
 vm.createContext(ctx);for(const f of files)vm.runInContext(rd(f),ctx);ctx.el=get;ctx.out=()=>get('#out').textContent;return ctx};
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

t('prompt JSON exports keep the old array and offer a complete catalog separately',()=>{
 const ctx=mkCtx(['js/core.js','js/template.js','js/prompts.js']);
 const captured=[];
 ctx.captureDownload=(name,text)=>captured.push([name,JSON.parse(text)]);
 vm.runInContext('dl=captureDownload',ctx);
 vm.runInContext('App.factories.prompts[0]',ctx)(clone(PD));
 ctx.el('#dj').onclick();ctx.el('#df').onclick();
 assert.deepEqual(captured,[
  ['prompts-archive.json',PD.prompts],['prompts-archive-with-sources.json',PD]
 ]);
 for(const p of captured[1][1].prompts)
  for(const source of p.sources)assert.ok(captured[1][1].sources[source.id]);
});
function searchView(prompts, translations={}) {
  const ctx=mkCtx(['js/core.js','js/template.js','js/prompts.js']);
  const query=ctx.el('#q');
  const handlers=new Map();
  query.addEventListener=(type, handler)=>handlers.set(type, handler);
  ctx.translations={prompts:translations};
  vm.runInContext('I18N.it=translations; LANG="it"', ctx);
  vm.runInContext('App.factories.prompts[0]', ctx)({domains:['test'], prompts});
  return value=>{
    query.value=value;
    handlers.get('input')();
    return ctx.el('#list').innerHTML;
  };
}

t('prompt search ranks codes, summaries, categories and body while requiring every term',()=>{
  const prompt=(code, summary, category, body)=>({code, summary, category, body, domain:'test', kind:'create'});
  const search=searchView([
    prompt('BBB02','Another title','Other','Needle thread'),
    prompt('AAA04','Other title','Other','Needle thread'),
    prompt('AAA03','Other title','Needle','Thread'),
    prompt('AAA02','Needle guide','Other','Thread'),
    prompt('AAA01','AAA02 example','Other','Unrelated'),
    prompt('BBB01','AAA needle tips','Other','Thread')
  ],{AAA04:{summary:'Ago needle'}});
  const codes=value=>Array.from(search(value).matchAll(/data-c="([^"]+)"/g), match=>match[1]);
  assert.deepEqual(codes('  AaA02  '), ['AAA02','AAA01']);
  assert.deepEqual(codes('aaa'), ['AAA04','AAA03','AAA02','AAA01','BBB01']);
  assert.deepEqual(codes('needle thread'), ['AAA04','AAA02','BBB01','AAA03','BBB02']);
  assert.deepEqual(codes('needle absent'), []);
});

t('prompt search highlights literal terms without breaking escaped text',()=>{
  const search=searchView([{
    code:'COD01', summary:'Compile C++ & "Amp" <tag> [x].',
    category:'other', body:'Build source', domain:'test', kind:'create'
  }]);
  assert.ok(search('c++ [x] .').includes('Compile <mark>C++</mark> &amp; &quot;Amp&quot; &lt;tag&gt; <mark>[x]</mark><mark>.</mark>'));
  assert.ok(search('amp').includes('Compile C++ &amp; &quot;<mark>Amp</mark>&quot; &lt;tag&gt; [x].'));
});

function agentsView(data) {
  const ctx=mkCtx(['js/core.js','js/agents.js']);
  ctx.english=JSON.parse(rd('i18n/en.json'));
  vm.runInContext('I18N.en=english', ctx);
  const view=vm.runInContext('App.factories.agents[0]', ctx)(clone(data));
  return {ctx, route(format, ids, refs=false) {
    view.route('', new URLSearchParams({f:format, d:ids.join(','), r:refs?'1':'0'}));
    return ctx.out();
  }};
}

t('agents view: boots on the real directives and honours the shared-link state',()=>{
  const {route}=agentsView(DD);
  const ids=DD.directives.map(d=>d.id);
  assert.ok(!route('cursor', ids).includes('](https:'), 'no references unless requested');
  assert.ok(route('cursor', ids, true).includes('](https:'), 'references on request');
  assert.ok(!route('agents', ['nope']).includes('- '), 'unknown ids are ignored');
});

const directive=(id,cat,sev,text)=>({id,cat,sev,text,src:[]});
const exportFixture={...DD, categories:['Basics','Checks'], directives:[
  directive('suggest-format','Basics','should','Use the usual formatting.'),
  directive('require-format','Basics','must','Preserve line endings.'),
  directive('suggest-check','Checks','should','Review generated files.'),
  directive('require-check','Checks','must','Run the local checks.')
]};
const agentFormats=[
  ['claude','CLAUDE.md','# Project instructions'],
  ['agents','AGENTS.md','# AGENTS.md'],
  ['gemini','GEMINI.md','# Project instructions'],
  ['copilot','.github/copilot-instructions.md','# Copilot instructions'],
  ['cursor','.cursor/rules/directives.mdc','---\ndescription: Project directives\nalwaysApply: true\n---\n\n# Project directives'],
  ['windsurf','.windsurf/rules/directives.md','---\ntrigger: always_on\n---\n\n# Project directives'],
  ['aider','CONVENTIONS.md','# Coding conventions']
];
t('agent format cases cover every configured format',()=>{
  assert.deepEqual(agentFormats.map(([id])=>id).sort(), DD.formats.map(f=>f.id).sort());
});
for (const [format, path, header] of agentFormats) {
  t(`Agent Builder ${format}: destination, header, and must-before-should order`,()=>{
    const {ctx, route}=agentsView(exportFixture);
    const output=route(format, exportFixture.directives.map(d=>d.id));
    assert.equal(ctx.el('#file').textContent, path);
    assert.equal(output, [header,
      '', '## Basics', '', '- Preserve line endings.', '- Use the usual formatting.',
      '', '## Checks', '', '- Run the local checks.', '- Review generated files.', ''
    ].join('\n'));
    let download;
    ctx.captureDownload=(...args)=>{download=args};
    vm.runInContext('dl=captureDownload', ctx);
    ctx.el('#adl').onclick();
    assert.deepEqual(download, [path.split('/').at(-1), output, 'text/markdown']);
  });
}

t('Agent Builder shows the CLAUDE.md warning only above 200 lines',()=>{
  const directives=Array.from({length:197}, (_,i)=>directive(`check-${i}`,'Checks','must',`Check ${i}.`));
  const {ctx, route}=agentsView({...DD, categories:['Checks'], directives});
  const warn=ctx.el('#warn');
  const ids=directives.map(d=>d.id);
  for (const lines of [199,200,201]) {
    const output=route('claude', ids.slice(0,lines-4));
    assert.equal(output.trimEnd().split('\n').length, lines);
    assert.equal(warn.hidden, lines<=200, `${lines} lines`);
  }
  assert.match(warn.textContent, /\bCLAUDE\.md\b.*\b201\b/);
  assert.equal(route('agents', ids).trimEnd().split('\n').length, 201);
  assert.equal(warn.hidden, true);
});

if(!process.exitCode)console.log(`${n} tests passed`);
