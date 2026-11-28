// Unit tests for js/template.js. Usage: node tools/test.mjs   (no dependencies)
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

if(!process.exitCode)console.log(`${n} tests passed`);
