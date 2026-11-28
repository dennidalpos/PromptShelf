/* Prompt templates. Pure functions, no DOM: used by the page and by tools/ (Node).
   Syntax in a card body:  {{key}}  = the value of a field;  {{#key}}...{{/key}}  = a block kept only when the field is not empty.
   A card with "custom":true also accepts the standard field "custom" (personal directives), appended as a delimited block. */
const TPL=(()=>{
 const KEY='[a-z][a-z0-9_]*',RESERVED='custom';
 const blockRe=()=>new RegExp(`\\{\\{#(${KEY})\\}\\}([\\s\\S]*?)\\{\\{/\\1\\}\\}`,'g'),varRe=()=>new RegExp(`\\{\\{(${KEY})\\}\\}`,'g');
 const val=(values,k)=>String(values&&values[k]!=null?values[k]:'').trim();
 /* keys used by a body: vars (also those inside blocks) and blocks; also reports malformed braces */
 function placeholders(body){const vars=new Set(),blocks=new Set();
  for(const m of body.matchAll(blockRe())){blocks.add(m[1]);for(const v of m[2].matchAll(varRe()))vars.add(v[1])}
  const rest=body.replace(blockRe(),'');for(const v of rest.matchAll(varRe()))vars.add(v[1]);
  const stray=rest.replace(varRe(),'').match(/\{\{|\}\}/g)?1:0;
  return{vars,blocks,malformed:!!stray}}
 /* fill a body: blocks first, then variables in ONE pass, so a value that contains {{x}} is never interpreted again */
 function fill(body,values){
  const out=body.replace(blockRe(),(_,k,inner)=>val(values,k)?inner:'').replace(varRe(),(_,k)=>val(values,k));
  return out.replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()+'\n'}
 /* field list of a card, including the standard one when the card allows personal directives */
 const fieldsOf=card=>[...(card.fields||[]),...(card.custom?[{key:RESERVED,type:'textarea',required:false,standard:true}]:[])];
 /* the finished prompt (always from the English body) */
 function build(card,values){let o=fill(card.body,values);const c=card.custom?val(values,RESERVED):'';
  if(c)o=o.trimEnd()+`\n\n<custom_directives>\n${c}\n</custom_directives>\n`;return o}
 const missing=(card,values)=>(card.fields||[]).filter(f=>f.required&&!val(values,f.key)).map(f=>f.key);
 return{KEY,RESERVED,placeholders,fill,fieldsOf,build,missing}})();
if(typeof module!=='undefined')module.exports=TPL;
