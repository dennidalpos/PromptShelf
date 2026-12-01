/* View: prompt archive (data: App.data.prompts, translations: I18N[lang].prompts).
   A card may declare input fields; the detail view builds the finished prompt from them (see js/template.js). */
App.view('prompts',D=>{
const byCode=Object.fromEntries(D.prompts.map(p=>[p.code,p])),SRC=D.sources||{};
/* display text: translated if available, else the English canonical one */
const lp=(p,f)=>loc('prompts',p.code,f,p[f]),lc=locCat;
const tr=p=>I18N[LANG]?.prompts?.[p.code]?.fields||{};
const flabel=(p,f)=>f.standard?t('fldCustom'):(tr(p)[f.key]?.label??f.label);
const fhint=(p,f)=>f.standard?t('fldCustomHint'):(tr(p)[f.key]?.hint??f.hint??'');
const fopt=(p,f,i)=>tr(p)[f.key]?.options?.[i]??f.options[i];
const labels=p=>(D.labels?.[p.code]||[]).map(id=>locEnum('label',id));
/* search index: English + current language */
const searchable=new Map();
function index(){for(const p of D.prompts){
 const summary=lp(p,'summary').toLowerCase();
 const englishLabels=(D.labels?.[p.code]||[]).map(id=>I18N.en?.ui?.['label_'+id]??id);
 const header=[p.code,p.summary,p.category,p.domain,summary,lc(p.category),locEnum('domain',p.domain),...labels(p),...englishLabels];
 searchable.set(p.code,{summary,header:header.join(' ').toLowerCase(),body:(p.body+' '+lp(p,'body')).toLowerCase()});
}}
index();
const cats=[...new Set(D.prompts.map(p=>p.category))];
const kinds=['analyze','plan','create','build','review'].filter(k=>D.prompts.some(p=>p.kind===k));
const doms=D.domains.filter(d=>D.prompts.some(p=>p.domain===d));
function buildSel(){const v={c:$('#fc').value,m:$('#fm').value,p:$('#fp').value};
 $('#fc').innerHTML=`<option value="">${t('allCat')}</option>`+cats.map(c=>`<option value="${esc(c)}">${esc(lc(c))}</option>`).join('');
 $('#fm').innerHTML=`<option value="">${t('allKind')}</option>`+kinds.map(m=>`<option value="${m}">${esc(locEnum('kind',m))}</option>`).join('');
 $('#fp').innerHTML=`<option value="">${t('allDomain')}</option>`+doms.map(c=>`<option value="${esc(c)}">${esc(locEnum('domain',c))}</option>`).join('');
 $('#fc').value=v.c;$('#fm').value=v.m;$('#fp').value=v.p}
const store=makeStore('pa'),vstore=makeStore('pa-fld');/* vstore: field values per card, this tab only, never in the URL */
let sel=null,kb=false;
function score(p,q){q=q.toLowerCase().trim();if(!q)return 1;let s=0;const c=p.code.toLowerCase();
 if(c===q)return 1000;if(c.startsWith(q))s+=500;
 const {summary,header,body}=searchable.get(p.code);
 for(const t of q.split(/\s+/)){let m=0;if(c.includes(t))m=60;else if(p.summary.toLowerCase().includes(t)||summary.includes(t))m=40;else if(header.includes(t))m=20;else if(body.includes(t))m=5;if(!m)return 0;s+=m}
 return s}
/* highlight on the raw text, escape each piece afterwards (so a query like "amp" never cuts an &amp; entity) */
function hl(t,q){t=String(t);const ts=q.trim().split(/\s+/).filter(Boolean).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));if(!ts.length)return esc(t);
 return t.split(new RegExp('('+ts.join('|')+')','ig')).map((s,i)=>i%2?'<mark>'+esc(s)+'</mark>':esc(s)).join('')}
const F=()=>({c:$('#fc').value,m:$('#fm').value,p:$('#fp').value});
function filtered(q){const f=F();return D.prompts.map(p=>[p,score(p,q)]).filter(([p,s])=>s&&(!f.c||p.category===f.c)&&(!f.m||p.kind===f.m)&&(!f.p||p.domain===f.p))}
const pool=()=>D.prompts;
const tagsOf=p=>`<span class="tag k-${esc(p.kind)}">${esc(locEnum('kind',p.kind))}</span>${p.effect==='edits'?`<span class="tag e-edits">${t('eff_edits')}</span>`:''}${p.effect==='destructive'?`<span class="tag dest">${t('dest')}</span>`:''}`;
function chrome(){const f=F(),q=$('#q').value.trim(),n=[f.c,f.m,f.p].filter(Boolean).length+(q?1:0);
 $('#rs').hidden=!n;$('#ft').textContent=n?t('filtersN',{n}):t('filters');store.set({q:$('#q').value,...f})}
function render(){const q=$('#q').value;const r=filtered(q);if(q.trim())r.sort((a,b)=>b[1]-a[1]);
 const tot=pool().length;$('#cnt').textContent=r.length===tot?t('cntAll',{n:tot}):t('cntSome',{n:r.length,t:tot});
 const grouped=!q.trim();let h='',last=null,open=false,n=0;
 for(const [p] of r){if(grouped&&p.category!==last){if(open)h+='</div>';last=p.category;n++;h+=`<div role="group" aria-labelledby="g${n}"><div class="cat" id="g${n}">${esc(lc(p.category))}</div>`;open=true}
  const context=[...(grouped?[]:[lc(p.category)]),...labels(p)].join(' · ');
  h+=`<div class="it${sel===p.code?' sel':''}" data-c="${esc(p.code)}" role="option" aria-selected="${sel===p.code}" tabindex="-1"><span class="cd">${hl(p.code,q)}</span><span class="sm">${hl(lp(p,'summary'),q)}${context?`<span class="ct">${hl(context,q)}</span>`:''}</span><span class="tags">${tagsOf(p)}</span></div>`}
 if(open)h+='</div>';
 const L=$('#list');L.setAttribute('role',h?'listbox':'region');
 L.innerHTML=h||`<p class="muted" style="padding:12px">${t('none')} <a href="#" id="nr" class="rel">${t('noneLink')}</a></p>`;
 rove();chrome();$('#sr').textContent=t('shown',{n:r.length})}
function rove(){const all=[...$('#list').querySelectorAll('.it')];all.forEach(x=>x.tabIndex=-1);const t=$('#list .it.sel')||all[0];if(t)t.tabIndex=0}
function updateSel(){document.querySelectorAll('#list .it').forEach(x=>{const on=x.dataset.c===sel;x.classList.toggle('sel',on);x.setAttribute('aria-selected',on)});rove()}
const HP='#/prompts/';
function go(code){if(location.hash===HP+code)open(code);else location.hash=HP+code}
const srcs=p=>(p.sources||[]).map(s=>{const r=SRC[s.id];return r?`<div class="src"><a class="rel" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a> <span class="muted">· ${esc(r.publisher)}</span><span class="muted">${t('secLbl')}: ${esc(s.section)}</span><span class="muted">${t('claimLbl')}: ${esc(s.claim)}</span></div>`:''}).join('')||`<span class="muted">${t('noSrc')}</span>`;
function fieldHtml(p,f){const id='f_'+f.key,h=fhint(p,f);
 const ctl=f.type==='select'?`<select id="${id}" data-k="${f.key}"><option value="">${esc(t('fldPick'))}</option>${f.options.map((o,i)=>`<option value="${esc(o)}">${esc(fopt(p,f,i))}</option>`).join('')}</select>`
  :f.type==='text'?`<input id="${id}" data-k="${f.key}" type="text" autocomplete="off">`
  :`<textarea id="${id}" data-k="${f.key}" rows="${f.standard?3:6}"></textarea>`;
 return `<div class="fl"><label for="${id}">${esc(flabel(p,f))}${f.required?` <span class="rq">· ${t('fldReq')}</span>`:''}</label>${ctl}${h?`<small id="h_${f.key}" class="muted">${esc(h)}</small>`:''}</div>`}
function open(code){const p=byCode[code];if(!p){home();return}
 sel=code;updateSel();document.body.classList.add('view-detail');
 const rel=(p.related||[]).filter(c=>byCode[c]).map(c=>`<a class="rel" href="${HP}${esc(c)}">${esc(c)}</a>`).join('');
 const auto=modeGet()==='auto';/* self-contained: no form, the copied prompt asks the user for the data */
 const D2=$('#det'),tb=LANG!=='en'?loc('prompts',p.code,'body',''):'',FL=auto?[]:TPL.fieldsOf(p),has=FL.length>0;let showEn=false;
 const all0=vstore.get(),vals=all0[code]&&typeof all0[code]==='object'?all0[code]:{};
 /* what the page shows: translated template when available, required fields not yet filled appear as ‹Label› */
 /* localized copy of the card for the preview (labels, hints, options, body, wording); the copied text stays English */
 const saLoc=()=>({...p,body:loc('prompts',p.code,'body',p.body),fields:(p.fields||[]).map(f=>({...f,label:flabel(p,f),hint:fhint(p,f),options:f.options&&f.options.map((_,i)=>fopt(p,f,i))}))});
 const saS=()=>Object.fromEntries(['intro','req','opt','choose','custom','customHint','go','customTail','omit'].map(k=>[k,t('sa_'+k)]));
 const shown=()=>{if(auto)return showEn||!tb?TPL.standalone(p):TPL.standalone(saLoc(),saS());const v={};for(const f of FL){const x=String(vals[f.key]||'');v[f.key]=x.trim()?x:(f.required?`‹${flabel(p,f)}›`:'')}return TPL.build({...p,body:showEn||!tb?p.body:tb},v)};
 D2.innerHTML=`<div class="bar"><button class="mo ghost" id="bk">${t('back')}</button><span class="cd big">${esc(p.code)}</span><button id="cc">${t('copyCode')}</button>${has?`<button id="ct">${t('copyTemplate')}</button>`:''}<button class="p" id="cp">${t('copyPrompt')}</button></div>
 <article class="doc in"><h2 id="dt" tabindex="-1">${esc(lp(p,'summary'))}</h2><div class="tags">${tagsOf(p)}<span class="tag">${esc(lc(p.category))}</span></div>
 ${has?`<section class="build" aria-labelledby="bh"><h3 id="bh">${t('buildH')}</h3><p class="muted">${t('buildP')}</p><form id="ff" autocomplete="off">${FL.map(f=>fieldHtml(p,f)).join('')}</form><button id="fx" class="ghost">${t('fldClear')}</button></section>`:''}
 ${auto?`<p class="muted">${t('autoNote')}</p>`:''}
 ${tb?`<p class="muted tr">${t('trNote')} <button class="lk" id="to">${t('trShowEn')}</button></p>`:''}
 <h3>${t('previewH')}</h3><pre id="bd" lang="${tb?LANG:'en'}"></pre>
 ${rel?`<h3>${t('rel')}</h3><div class="chips">${rel}</div>`:''}
 <details class="meta"><summary>${t('meta')}</summary><dl><dt>${t('domLbl')}</dt><dd>${esc(locEnum('domain',p.domain))}</dd><dt>${t('sources')}</dt><dd>${srcs(p)}</dd><dt>${t('id')}</dt><dd class="muted">${esc(p.id||p.code)}</dd></dl></details></article>`;
 const bd=$('#bd'),upd=()=>{bd.textContent=shown()};
 for(const f of FL){const el=$('#f_'+f.key);el.value=vals[f.key]||'';if(fhint(p,f))el.setAttribute('aria-describedby','h_'+f.key);if(f.required)el.setAttribute('aria-required','true')}
 upd();
 const save=()=>{const a=vstore.get();if(Object.values(vals).some(v=>String(v).trim()))a[code]=vals;else delete a[code];vstore.set(a)};
 if(has){const ff=$('#ff');ff.addEventListener('submit',e=>e.preventDefault());
  ff.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;vals[k]=e.target.value;e.target.removeAttribute('aria-invalid');save();upd()});
  $('#fx').onclick=()=>{for(const k of Object.keys(vals))delete vals[k];for(const f of FL){const el=$('#f_'+f.key);el.value='';el.removeAttribute('aria-invalid')}save();upd();const first=$('#f_'+FL[0].key);if(first)first.focus()};
  $('#ct').onclick=()=>{const v={};for(const f of FL)v[f.key]=`[${f.standard?'Custom directives':f.label}]`;copy(TPL.build(p,v),t('tCopyT'))}}
 /* the copied prompt is always built from the English original */
 $('#cp').onclick=()=>{if(auto){copy(TPL.standalone(p),t('tCopyP'));return}
  const m=has?TPL.missing(p,vals):[];
  if(m.length){toast(t('tFillReq'));for(const k of m)$('#f_'+k).setAttribute('aria-invalid','true');$('#f_'+m[0]).focus();return}
  copy(TPL.build(p,vals),t('tCopyP'))};
 if(tb)$('#to').onclick=()=>{showEn=!showEn;upd();bd.lang=showEn?'en':LANG;$('#to').textContent=t(showEn?'trShowTr':'trShowEn')};
 $('#cc').onclick=()=>copy(p.code,t('tCopyC'));
 $('#bk').onclick=()=>{document.body.classList.remove('view-detail');const s=$('#list .it.sel');if(s){s.scrollIntoView({block:'center'});s.focus()}};
 const sl=$('#list .it.sel');if(sl&&!mob())sl.scrollIntoView({block:'nearest'});
 D2.scrollTop=0;if(mob()){window.scrollTo(0,0);if(kb)$('#dt').focus()}
 $('#sr').textContent=t('opened',{c:p.code,s:lp(p,'summary')});kb=false}
function home(){sel=null;updateSel();document.body.classList.remove('view-detail');
 const g={};D.prompts.forEach(p=>{g[p.domain]=(g[p.domain]||0)+1});
 const rows=doms.map(d=>`<tr><td><button class="lk" data-dom="${esc(d)}">${esc(d.toUpperCase())}</button></td><td>${esc(locEnum('domain',d))}</td><td>${g[d]}</td></tr>`).join('');
 $('#det').innerHTML=`<div class="home"><h2>${t('homeH')}</h2><p class="muted">${t('homeP')}</p>
 <h3>${t('namingH')}</h3><p>${t('namingP')}</p>
 <table><tr><th>${t('thPre')}</th><th>${t('thCat')}</th><th>${t('thCnt')}</th></tr>${rows}</table></div>`}
/* autocomplete */
function syncAc(){const o=$("#ac").style.display==="block";$("#q").setAttribute("aria-expanded",o);const on=$("#ac .on");if(o&&on)$("#q").setAttribute("aria-activedescendant",on.id);else $("#q").removeAttribute("aria-activedescendant")}
new MutationObserver(syncAc).observe($("#ac"),{attributes:true,subtree:true,childList:true,attributeFilter:["style","class"]});
let ai=-1,al=[];
const acOpen=()=>$('#ac').style.display==='block';
function ac(){const q=$('#q').value;if(!q.trim()){$('#ac').style.display='none';return}
 al=filtered(q).sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>x[0]);ai=al.length?0:-1;
 $('#ac').innerHTML=al.map((p,i)=>`<div id="ao${i}" role="option" class="${i?'':'on'}" data-c="${esc(p.code)}"><b>${hl(p.code,q)}</b><span>${hl(lp(p,'summary'),q)}</span></div>`).join('');$('#ac').style.display=al.length?'block':'none'}
function mv(d){const k=[...$('#ac').children];if(!k.length)return;k[ai]?.classList.remove('on');ai=(ai+d+k.length)%k.length;k[ai].classList.add('on');k[ai].scrollIntoView({block:'nearest'})}
$('#q').addEventListener('input',()=>{render();ac()});
$('#q').addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'){e.preventDefault();if(acOpen())mv(1);else{const f=$('#list .it');if(f)f.focus()}}
 else if(e.key==='ArrowUp'&&acOpen()){e.preventDefault();mv(-1)}
 else if(e.key==='Enter'&&acOpen()&&al[ai]){kb=true;go(al[ai].code);$('#ac').style.display='none'}
 else if(e.key==='Escape'){if(acOpen())$('#ac').style.display='none';else if($('#q').value){$('#q').value='';render()}}});
$('#ac').addEventListener('mousedown',e=>{const d=e.target.closest('[data-c]');if(d){go(d.dataset.c);$('#ac').style.display='none'}});
document.addEventListener('click',e=>{if(!e.target.closest('.sw'))$('#ac').style.display='none';if(!e.target.closest('#exp'))$('#exp').open=false});
document.addEventListener('keydown',e=>{if(App.cur!=='prompts')return;const t=document.activeElement.tagName;if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','SELECT','TEXTAREA'].includes(t)){e.preventDefault();$('#q').focus()}
 if(e.key==='Escape'&&$('#exp').open){$('#exp').open=false;$('#exp summary').focus()}});
/* list: roving focus */
$('#list').addEventListener('keydown',e=>{const it=e.target.closest('.it');if(!it)return;const all=[...$('#list').querySelectorAll('.it')],i=all.indexOf(it);
 const to=j=>{e.preventDefault();if(j<0){$('#q').focus();return}all.forEach(x=>x.tabIndex=-1);const t=all[Math.min(all.length-1,j)];t.tabIndex=0;t.focus()};
 if(e.key==='ArrowDown')to(i+1);else if(e.key==='ArrowUp')to(i-1);else if(e.key==='Home')to(0);else if(e.key==='End')to(all.length-1);
 else if(e.key==='Enter'||e.key===' '){e.preventDefault();kb=true;go(it.dataset.c)}});
$('#list').addEventListener('click',e=>{if(e.target.id==='nr'){e.preventDefault();$('#rs').click();return}const d=e.target.closest('[data-c]');if(d)go(d.dataset.c)});
$('#det').addEventListener('click',e=>{const b=e.target.closest('[data-dom]');if(b){$('#fp').value=b.dataset.dom;render()}});
['#fc','#fm','#fp'].forEach(s=>$(s).onchange=render);
$('#rs').onclick=()=>{$('#q').value='';['#fc','#fm','#fp'].forEach(s=>$(s).value='');$('#ac').style.display='none';render();$('#q').focus()};
$('#ft').onclick=()=>{const o=$('#flt').classList.toggle('open');$('#ft').setAttribute('aria-expanded',o)};
$('#dm').onclick=()=>dl('prompts-archive.md',D.prompts.map(p=>p.body.trim()).join('\n\n---\n\n'),'text/markdown');
$('#dj').onclick=()=>dl('prompts-archive.json',JSON.stringify(D.prompts,null,1),'application/json');
$('#df').onclick=()=>dl('prompts-archive-with-sources.json',JSON.stringify(D,null,1),'application/json');
const syncMode=()=>{const a=modeGet()==='auto';$('#mfill').setAttribute('aria-pressed',!a);$('#mauto').setAttribute('aria-pressed',a)};
for(const [id,m] of [['#mfill','fill'],['#mauto','auto']])$(id).onclick=()=>{if(modeGet()===m)return;modeSet(m);syncMode();if(sel&&byCode[sel])open(sel)};
syncMode();
buildSel();
const st=store.get();if(st.q)$('#q').value=st.q;['c','m','p'].forEach(k=>{if(st[k])$('#f'+k).value=st[k]});
render();home();
return{
 route(arg){const c=byCode[arg]?arg:(arg?null:sel);c?open(c):home()},
 relang(){index();buildSel();render();sel&&byCode[sel]?open(sel):home()}};
});
