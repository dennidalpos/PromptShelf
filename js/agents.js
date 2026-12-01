/* View: agent builder. Pick directives by category and generate the instruction file (always English).
   Data: App.data.directives, translations: I18N[lang].directives */
App.view('agents',D=>{
const S=D.sources,FM=Object.fromEntries(D.formats.map(f=>[f.id,f])),byId=Object.fromEntries(D.directives.map(d=>[d.id,d]));
/* output templates per format (frontmatter + title); the body is identical Markdown */
const TPL={
 claude:{title:'Project instructions'},
 agents:{title:'AGENTS.md'},
 gemini:{title:'Project instructions'},
 copilot:{title:'Copilot instructions'},
 cursor:{front:'---\ndescription: Project directives\nalwaysApply: true\n---\n\n',title:'Project directives'},
 windsurf:{front:'---\ntrigger: always_on\n---\n\n',title:'Project directives'},
 aider:{title:'Coding conventions'}};
const ld=d=>loc('directives',d.id,'text',d.text),lc=locCat;
const ss=makeStore('pa-ag');
let FMT='claude',CAT='',REFS=false,SEL=new Set();

/* A configuration link is self-contained. Only the bare route resumes the session. */
function readState(h){
 const st=ss.get();
 const linked=['f','d','r','c'].some(k=>h.has(k));
 const f=linked?h.get('f'):st.f;FMT=Object.hasOwn(FM,f)?f:'claude';
 const ids=linked?(h.get('d')||'').split(','):(Array.isArray(st.sel)?st.sel:[]);
 SEL=new Set(ids.filter(i=>Object.hasOwn(byId,i)));
 REFS=linked?h.get('r')==='1':!!st.r;
 const c=linked?h.get('c'):st.c;CAT=D.categories.includes(c)?c:'';
}
function saveState(){ss.set({f:FMT,sel:[...SEL],r:REFS,c:CAT});
 if(App.cur!=='agents')return;
 const p=new URLSearchParams({f:FMT,d:[...SEL].join(','),r:REFS?'1':'0'});if(CAT)p.set('c',CAT);
 history.replaceState(null,'','#/agents?'+p.toString())}

const ok=d=>!d.fmt||d.fmt.includes(FMT);
const inCat=c=>D.directives.filter(d=>d.cat===c);
const selIn=list=>list.filter(d=>SEL.has(d.id)&&ok(d)).length;

function buildHeader(){
 $('#fmt').innerHTML=D.formats.map(f=>`<option value="${esc(f.id)}">${esc(f.file)}</option>`).join('');$('#fmt').value=FMT;
 $('#pre').innerHTML=`<option value="">${esc(t('agPresetPick'))}</option>`+['minimal',...D.presets].map(p=>`<option value="${esc(p)}">${esc(t('preset_'+p))}</option>`).join('');$('#pre').value='';
 $('#refs').checked=REFS}

function renderCats(){
 const cats=$('#cats'),active=document.activeElement;
 const focused=active&&cats.contains(active)?active.dataset.c:undefined;
 const row=(c,label,list)=>`<button data-c="${esc(c)}" aria-current="${CAT===c}"><span>${esc(label)}</span><span class="n">${selIn(list)}/${list.filter(ok).length}</span></button>`;
 cats.innerHTML=row('',t('agAllCats'),D.directives)+D.categories.map(c=>row(c,lc(c),inCat(c))).join('');
 if(focused!==undefined)[...cats.querySelectorAll('button')].find(b=>b.dataset.c===focused)?.focus();
}

function renderDirs(){
 const cats=CAT?[CAT]:D.categories;let h='';
 const list=CAT?inCat(CAT).filter(ok):D.directives.filter(ok);
 const allOn=list.length&&list.every(d=>SEL.has(d.id));
 h+=`<div class="tb"><h2>${esc(CAT?lc(CAT):t('agAllCats'))}</h2><span class="muted">${t('agSel',{n:selIn(list),t:list.length})}</span><button id="all">${t(allOn?'agUnselectAll':'agSelectAll')}</button><button id="ag-jump" aria-controls="pv">${esc(t('agJump'))}</button></div>`;
 for(const c of cats){const items=inCat(c);if(!CAT)h+=`<h3 class="cat" style="margin:18px 0 4px">${esc(lc(c))}</h3>`;
  for(const d of items){const on=ok(d);
   const srcs=d.src.map(({id})=>`<a class="rel" href="${esc(S[id][1])}" target="_blank" rel="noopener">${esc(S[id][0])}</a>`).join('');
   h+=`<div class="dr${on?'':' off'}"><input type="checkbox" id="c_${esc(d.id)}" data-id="${esc(d.id)}" ${SEL.has(d.id)&&on?'checked':''} ${on?'':'disabled'}>
   <label for="c_${esc(d.id)}">${esc(ld(d))}</label>
   <div class="meta2"><span class="tag ${esc(d.sev)}">${esc(t('sev_'+d.sev))}</span>${d.fmt?`<span class="tag">${esc(t('agFmtOnly',{f:d.fmt.join(', ')}))}</span>`:''}${srcs}</div></div>`}}
 $('#dirs').innerHTML=h}

/* the generated file: always the English canonical text */
function build(){
 const tpl=TPL[FMT];const items=D.directives.filter(d=>SEL.has(d.id)&&ok(d));
 if(!items.length)return'';
 let o=(tpl.front||'')+'# '+tpl.title+'\n';
 for(const c of D.categories){
  const rows=items.filter(d=>d.cat===c).sort((a,b)=>(a.sev==='must'?0:1)-(b.sev==='must'?0:1));
  if(!rows.length)continue;
  o+=`\n## ${c}\n\n`+rows.map(d=>'- '+d.text+(REFS?' ('+d.src.map(({id})=>`[${S[id][0]}](${S[id][1]})`).join('; ')+')':'')).join('\n')+'\n'}
 return o}

function renderPreview(){
 const f=FM[FMT],o=build(),lines=o?o.trimEnd().split('\n').length:0;
 $('#file').textContent=f.file;
 $('#out').textContent=o||t('agEmpty');$('#out').classList.toggle('muted',!o);
 $('#stat').textContent=o?t('agLines',{n:lines})+' · '+t('agTokens',{n:Math.ceil(o.length/4)}):'';
 $('#acp').disabled=$('#adl').disabled=!o;
 const w=$('#warn');w.hidden=!(FMT==='claude'&&lines>200);if(!w.hidden)w.textContent=t('agLong',{n:lines});
 $('#note').textContent=t('fmtNote_'+FMT);
 const r=S[f.ref];$('#fref').href=r[1];$('#fref').textContent=t('agRef')+': '+r[0]}

function renderAll(){renderCats();renderDirs();renderPreview();saveState()}
function refresh(){renderCats();renderPreview();saveState();
 const lbl=$('#all');if(lbl){const list=CAT?inCat(CAT).filter(ok):D.directives.filter(ok);const allOn=list.length&&list.every(d=>SEL.has(d.id));
  lbl.textContent=t(allOn?'agUnselectAll':'agSelectAll');const m=$('#dirs .tb .muted');if(m)m.textContent=t('agSel',{n:selIn(list),t:list.length})}}

/* events */
$('#cats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;CAT=b.dataset.c;renderAll();$('#dirs').scrollTop=0});
$('#dirs').addEventListener('change',e=>{const i=e.target.closest('[data-id]');if(!i)return;i.checked?SEL.add(i.dataset.id):SEL.delete(i.dataset.id);refresh()});
$('#dirs').addEventListener('click',e=>{
 if(e.target.id==='ag-jump'){const preview=$('#pv');preview.focus({preventScroll:true});preview.scrollIntoView();return}
 if(e.target.id!=='all')return;
 const list=(CAT?inCat(CAT):D.directives).filter(ok),allOn=list.every(d=>SEL.has(d.id));
 list.forEach(d=>{if(allOn)SEL.delete(d.id);else SEL.add(d.id);$('#c_'+d.id).checked=!allOn});refresh()});
$('#fmt').onchange=e=>{FMT=e.target.value;renderAll()};
$('#refs').onchange=e=>{REFS=e.target.checked;renderPreview();saveState()};
$('#pre').onchange=e=>{const p=e.target.value;if(!p)return;
 SEL=new Set(D.directives.filter(d=>p==='minimal'?(d.sev==='must'&&d.profiles.includes('all')):(d.profiles.includes('all')||d.profiles.includes(p))).map(d=>d.id));
 e.target.value='';renderAll();toast(t('agPresetDone',{n:selIn(D.directives)}))};
$('#clr').onclick=()=>{SEL.clear();renderAll()};
$('#acp').onclick=()=>copy(build(),t('agCopied'));
$('#adl').onclick=()=>{const f=FM[FMT];dl(f.file.split('/').pop(),build(),'text/markdown')};
readState(new URLSearchParams());buildHeader();renderAll();
return{
 route(arg,params){readState(params);buildHeader();renderAll()},
 relang(){buildHeader();renderAll()}};
},'directives');
