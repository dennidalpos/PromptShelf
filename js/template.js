/* Prompt templates. Pure functions, no DOM: used by the page and by tools/ (Node).
   Syntax in a card body:  {{key}}  = the value of a field;  {{#key}}...{{/key}}  = a block kept only when the field is not empty.
   A card with "custom":true also accepts the standard field "custom" (personal directives), appended as a delimited block. */
const TPL=(()=>{
 const KEY='[a-z][a-z0-9_]*',RESERVED='custom';
 const blockRe=()=>new RegExp(`\\{\\{#(${KEY})\\}\\}([\\s\\S]*?)\\{\\{/\\1\\}\\}`,'g'),varRe=()=>new RegExp(`\\{\\{(${KEY})\\}\\}`,'g');
 const val=(values,k)=>String(values&&Object.hasOwn(values,k)?values[k]??'':'');
 const has=(values,k)=>Boolean(val(values,k).trim());
 /* keys used by a body: vars (also those inside blocks) and blocks; also reports malformed braces */
 function placeholders(body){const vars=new Set(),blocks=new Set();
  for(const m of body.matchAll(blockRe())){blocks.add(m[1]);for(const v of m[2].matchAll(varRe()))vars.add(v[1])}
  const rest=body.replace(blockRe(),'');for(const v of rest.matchAll(varRe()))vars.add(v[1]);
  const stray=rest.replace(varRe(),'').match(/\{\{|\}\}/g)?1:0;
  return{vars,blocks,malformed:!!stray}}
 /* Clean only the template. Substituted text may contain significant spaces, blank lines or braces. */
 function fill(body,values){
  return body.replace(blockRe(),(_,k,inner)=>has(values,k)?inner:'')
   .replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()
   .replace(varRe(),(_,k)=>has(values,k)?val(values,k):'')+'\n'}
 /* field list of a card, including the standard one when the card allows personal directives */
 const fieldsOf=card=>[...(card.fields||[]),...(card.custom?[{key:RESERVED,type:'textarea',required:false,standard:true}]:[])];
 /* the finished prompt (always from the English body) */
 function build(card,values){
  const prompt=fill(card.body,values);
  return card.custom&&has(values,RESERVED)
   ?prompt+`\n<custom_directives>\n${val(values,RESERVED)}\n</custom_directives>\n`:prompt}
 const missing=(card,values)=>(card.fields||[]).filter(f=>f.required&&!has(values,f.key)).map(f=>f.key);
 /* self-contained version: no placeholder left to fill. The prompt makes the model ask for each field first,
    then run the task with the answers in place of the ‹Label› markers. S = wording (English by default; the page passes a translation for the preview). */
 const SA={intro:'Before doing the task below, collect the information you need. Ask me for the following items one at a time, wait for each answer, and do not invent missing details. If I say to skip an optional item, move on.',
  req:'required',opt:'optional',choose:'Choose one of:',custom:'Custom directives',customHint:'any extra rules or constraints I want applied.',
  go:'When you have the answers, perform the task, using my answers wherever a ‹Label› marker appears.',customTail:'If I give custom directives, apply them as well.',omit:'A part of the task that depends on an optional item I left empty must be omitted.'};
 function standalone(card,S){S={...SA,...S};
  const lab=new Map((card.fields||[]).map(f=>[f.key,f.label]));
  const items=(card.fields||[]).map((f,i)=>{const o=f.type==='select'&&f.options?` ${S.choose} ${f.options.join(' / ')}.`:'';
   return `${i+1}. ${f.label} (${f.required?S.req:S.opt})${f.hint?`: ${f.hint}`:''}${o}`});
  if(card.custom)items.push(`${items.length+1}. ${S.custom} (${S.opt}): ${S.customHint}`);
  const body=card.body.replace(blockRe(),(_,k,inner)=>inner).replace(varRe(),(_,k)=>`‹${lab.get(k)||k}›`).trim();
  const tail=(card.custom?'\n'+S.customTail:'')+'\n'+S.omit;
  return `${S.intro}\n\n${items.join('\n')}\n\n${S.go}${tail}\n\n---\n\n${body}\n`}
 return{KEY,RESERVED,placeholders,fill,fieldsOf,build,missing,standalone}})();
if(typeof module!=='undefined')module.exports=TPL;
