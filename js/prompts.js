/* View: prompt archive (data: App.data.prompts, translations: I18N[lang].prompts) */
App.view('prompts',D=>{
const byCode=Object.fromEntries(D.prompts.map(p=>[p.code,p]));
/* display text: translated if available, else the English canonical one */
const lp=(p,f)=>loc('prompts',p.code,f,p[f]),lc=locCat;
/* search index: English + current language */
function index(){D.prompts.forEach(p=>{p._h=(p.code+' '+p.summary+' '+p.example+' '+p.requires+' '+p.category+' '+p.pack+' '+lp(p,'summary')+' '+lp(p,'example')+' '+lp(p,'requires')+' '+lc(p.category)).toLowerCase();p._b=(p.body+' '+lp(p,'body')).toLowerCase();p._s=lp(p,'summary').toLowerCase()})}
index();
const cats=[...new Set(D.prompts.map(p=>p.category))];
const packs=[...new Set(D.prompts.map(p=>p.pack))];
function buildSel(){const v={c:$('#fc').value,m:$('#fm').value,p:$('#fp').value};
 $('#fc').innerHTML=`<option value="">${t('allCat')}</option>`+cats.map(c=>`<option value="${esc(c)}">${esc(lc(c))}</option>`).join('');
 $('#fm').innerHTML=`<option value="">${t('allMode')}</option>`+['read','write','verify'].map(m=>`<option value="${m}">${esc(locEnum('mode',m))}</option>`).join('');
 $('#fp').innerHTML=`<option value="">${t('allPack')}</option>`+packs.map(c=>`<option value="${esc(c)}">${esc(locEnum('pack',c))}</option>`).join('');
 $('#fc').value=v.c;$('#fm').value=v.m;$('#fp').value=v.p}
const store=makeStore('pa');
let sel=null,kb=false;
function score(p,q){q=q.toLowerCase().trim();if(!q)return 1;let s=0;const c=p.code.toLowerCase();
 if(c===q)return 1000;if(c.startsWith(q))s+=500;
 for(const t of q.split(/\s+/)){let m=0;if(c.includes(t))m=60;else if(p.summary.toLowerCase().includes(t)||p._s.includes(t))m=40;else if(p._h.includes(t))m=20;else if(p._b.includes(t))m=5;if(!m)return 0;s+=m}
 return s}
/* highlight on the raw text, escape each piece afterwards (so a query like "amp" never cuts an &amp; entity) */
function hl(t,q){t=String(t);const ts=q.trim().split(/\s+/).filter(Boolean).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));if(!ts.length)return esc(t);
 return t.split(new RegExp('('+ts.join('|')+')','ig')).map((s,i)=>i%2?'<mark>'+esc(s)+'</mark>':esc(s)).join('')}
const F=()=>({c:$('#fc').value,m:$('#fm').value,p:$('#fp').value});
function filtered(q){const f=F();return D.prompts.map(p=>[p,score(p,q)]).filter(([p,s])=>s&&(!f.c||p.category===f.c)&&(!f.m||p.mode===f.m)&&(f.p?p.pack===f.p:p.pack!=='internal'))}
const pool=()=>{const f=F();return D.prompts.filter(p=>f.p?p.pack===f.p:p.pack!=='internal')};
const tagsOf=p=>`<span class="tag ${p.mode}">${esc(locEnum('mode',p.mode))}</span>${p.destructive?`<span class="tag dest">${t('dest')}</span>`:''}`;
function chrome(){const f=F(),q=$('#q').value.trim(),n=[f.c,f.m,f.p].filter(Boolean).length+(q?1:0);
 $('#rs').hidden=!n;$('#ft').textContent=n?t('filtersN',{n}):t('filters');store.set({q:$('#q').value,...f})}
function render(){const q=$('#q').value;const r=filtered(q);if(q.trim())r.sort((a,b)=>b[1]-a[1]);
 const tot=pool().length;$('#cnt').textContent=r.length===tot?t('cntAll',{n:tot}):t('cntSome',{n:r.length,t:tot});
 const grouped=!q.trim();let h='',last=null,open=false,n=0;
 for(const [p] of r){if(grouped&&p.category!==last){if(open)h+='</div>';last=p.category;n++;h+=`<div role="group" aria-labelledby="g${n}"><div class="cat" id="g${n}">${esc(lc(p.category))}</div>`;open=true}
  h+=`<div class="it${sel===p.code?' sel':''}" data-c="${p.code}" role="option" aria-selected="${sel===p.code}" tabindex="-1"><span class="cd">${hl(p.code,q)}</span><span class="sm">${hl(lp(p,'summary'),q)}${grouped?'':`<span class="ct">${esc(lc(p.category))}</span>`}</span><span class="tags">${tagsOf(p)}</span></div>`}
 if(open)h+='</div>';
 const L=$('#list');L.setAttribute('role',h?'listbox':'region');
 L.innerHTML=h||`<p class="muted" style="padding:12px">${t('none')} <a href="#" id="nr" class="rel">${t('noneLink')}</a></p>`;
 rove();chrome();$('#sr').textContent=t('shown',{n:r.length})}
function rove(){const all=[...$('#list').querySelectorAll('.it')];all.forEach(x=>x.tabIndex=-1);const t=$('#list .it.sel')||all[0];if(t)t.tabIndex=0}
function updateSel(){document.querySelectorAll('#list .it').forEach(x=>{const on=x.dataset.c===sel;x.classList.toggle('sel',on);x.setAttribute('aria-selected',on)});rove()}
const HP='#/prompts/';
function go(code){if(location.hash===HP+code)open(code);else location.hash=HP+code}
function open(code){const p=byCode[code];if(!p){home();return}
 sel=code;updateSel();document.body.classList.add('view-detail');
 const rel=(p.related||[]).filter(c=>byCode[c]).map(c=>`<a class="rel" href="${HP}${c}">${c}</a>`).join('');
 const D2=$('#det');const tb=LANG!=='en'?loc('prompts',p.code,'body',''):'';let showEn=false;
 D2.innerHTML=`<div class="bar"><button class="mo ghost" id="bk">${t('back')}</button><span class="cd big">${p.code}</span><button id="cc">${t('copyCode')}</button><button class="p" id="cp">${t('copyPrompt')}</button></div>
 <article class="doc in"><h2 id="dt" tabindex="-1">${esc(lp(p,'summary'))}</h2><div class="tags">${tagsOf(p)}<span class="tag">${esc(lc(p.category))}</span></div>
 <dl class="facts"><dt>${t('req')}</dt><dd>${esc(lp(p,'requires'))}</dd><dt>${t('ex')}</dt><dd>${esc(lp(p,'example'))}</dd></dl>
 ${tb?`<p class="muted tr">${t('trNote')} <button class="lk" id="to">${t('trShowEn')}</button></p>`:''}
 <pre id="bd" lang="${tb?LANG:'en'}">${esc(tb||p.body)}</pre>
 ${rel?`<h3>${t('rel')}</h3><div class="chips">${rel}</div>`:''}
 <details class="meta"><summary>${t('meta')}</summary><dl><dt>${t('scope')}</dt><dd>${esc(p.scope)} · ${t('packLbl')} ${esc(locEnum('pack',p.pack))}</dd><dt>${t('origin')}</dt><dd>${p.derived?`<b>${t('rewritten')}</b>`:`<span class="muted">${t('original')}</span>`}</dd><dt>${t('sources')}</dt><dd>${srcs(p)}</dd><dt>${t('id')}</dt><dd class="muted">${esc(p.id)}</dd></dl></details></article>`;
 $('#cp').onclick=()=>copy(p.body,t('tCopyP'));/* always the English original */
 if(tb)$('#to').onclick=()=>{showEn=!showEn;$('#bd').textContent=showEn?p.body:tb;$('#bd').lang=showEn?'en':LANG;$('#to').textContent=t(showEn?'trShowTr':'trShowEn')};$('#cc').onclick=()=>copy(p.code,t('tCopyC'));
 $('#bk').onclick=()=>{document.body.classList.remove('view-detail');const s=$('#list .it.sel');if(s){s.scrollIntoView({block:'center'});s.focus()}};
 const sl=$('#list .it.sel');if(sl&&!mob())sl.scrollIntoView({block:'nearest'});
 D2.scrollTop=0;if(mob()){window.scrollTo(0,0);if(kb)$('#dt').focus()}
 $('#sr').textContent=t('opened',{c:p.code,s:lp(p,'summary')});kb=false}
function home(){sel=null;updateSel();document.body.classList.remove('view-detail');
 const g={};pool().forEach(p=>{const m=p.code.match(/^([A-Z]+)/);(g[m[1]]=g[m[1]]||{c:p.category,n:0}).n++});
 const rows=Object.entries(g).map(([k,v])=>`<tr><td><button class="lk" data-cat="${esc(v.c)}">${k}</button></td><td>${esc(lc(v.c))}</td><td>${v.n}</td></tr>`).join('');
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
 $('#ac').innerHTML=al.map((p,i)=>`<div id="ao${i}" role="option" class="${i?'':'on'}" data-c="${p.code}"><b>${hl(p.code,q)}</b><span>${hl(lp(p,'summary'),q)}</span></div>`).join('');$('#ac').style.display=al.length?'block':'none'}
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
$('#det').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b){$('#fc').value=b.dataset.cat;render()}});
['#fc','#fm','#fp'].forEach(s=>$(s).onchange=render);
$('#rs').onclick=()=>{$('#q').value='';['#fc','#fm','#fp'].forEach(s=>$(s).value='');$('#ac').style.display='none';render();$('#q').focus()};
$('#ft').onclick=()=>{const o=$('#flt').classList.toggle('open');$('#ft').setAttribute('aria-expanded',o)};
const srcs=p=>p.sources&&p.sources.length?p.sources.map(s=>'<div><a class="rel" href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(s[0])+'</a></div>').join(''):'<span class="muted">'+esc(p.note||t('noSrc'))+'</span>';
$('#dm').onclick=()=>dl('prompts-archive.md',D.prompts.map(p=>p.body.trim()).join('\n\n---\n\n'),'text/markdown');
$('#dj').onclick=()=>dl('prompts-archive.json',JSON.stringify(D.prompts.map(({_h,_b,_s,...p})=>p),null,1),'application/json');
buildSel();
const st=store.get();if(st.q)$('#q').value=st.q;['c','m','p'].forEach(k=>{if(st[k])$('#f'+k).value=st[k]});
render();home();
return{
 route(arg){const c=byCode[arg]?arg:(arg?null:sel);c?open(c):home()},
 relang(){index();buildSel();render();sel&&byCode[sel]?open(sel):home()}};
});
