/* Core: DOM helpers, one data layer, centralized i18n, hash router for the views. */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---- data: fetched from a web server; bundle.js (or the single-file build) embeds the same JSON for file://.
   bundle.js is loaded on demand (file:// or fetch failure) so a web server never downloads the data twice. ---- */
const bundleReady=()=>window.__BUNDLE__?Promise.resolve():new Promise(r=>{const s=document.createElement('script');s.src='bundle.js';s.onload=s.onerror=()=>r();document.head.append(s)});
const loadJSON=async p=>{const file=location.protocol==='file:';if(file)await bundleReady();
 const has=()=>window.__BUNDLE__&&p in window.__BUNDLE__;
 if(has()&&(window.__BUNDLE_FIRST__||file))return window.__BUNDLE__[p];
 try{const r=await fetch(p);if(!r.ok)throw 0;return await r.json()}catch(e){await bundleReady();if(has())return window.__BUNDLE__[p];throw new Error('cannot load '+p)}};
const loadOpt=async p=>{try{return await loadJSON(p)}catch(e){return{}}};

/* ---- i18n: one file per language, i18n/<lang>.json = {ui, cat, prompts, directives}.
   Canonical data is always English; translations only change what is displayed. ---- */
const LANGS=['en','it'],LANG_KEY='pa-lang';
let LANG=(()=>{try{const v=localStorage.getItem(LANG_KEY);if(LANGS.includes(v))return v}catch(e){}
 const n=(navigator.language||'en').slice(0,2).toLowerCase();return LANGS.includes(n)?n:'en'})();
const I18N={};
async function loadLang(){for(const l of new Set(['en',LANG]))if(!I18N[l])I18N[l]=await loadOpt(`i18n/${l}.json`)}
const t=(k,v={})=>String(I18N[LANG]?.ui?.[k]??I18N.en?.ui?.[k]??k).replace(/\{(\w+)\}/g,(_,x)=>v[x]??'');
/* displayed text of a catalog item: kind = 'prompts' | 'directives'; falls back to the English value */
const loc=(kind,id,field,fb)=>I18N[LANG]?.[kind]?.[id]?.[field]??fb;
const locCat=c=>I18N[LANG]?.cat?.[c]??c;
const locEnum=(g,v)=>I18N[LANG]?.ui?.[g+'_'+v]??I18N.en?.ui?.[g+'_'+v]??v;
function applyStatic(){document.documentElement.lang=LANG;document.title=t(document.body.dataset.title||'title');
 document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll('[data-i18n-ph]').forEach(e=>e.placeholder=t(e.dataset.i18nPh));
 document.querySelectorAll('[data-i18n-al]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.i18nAl)));
 const lg=$('#lg');if(lg)lg.value=LANG}

/* ---- UI helpers ---- */
async function copy(text,msg){
 try{await navigator.clipboard.writeText(text);toast(msg);return}catch{}
 const active=document.activeElement,field=document.createElement('textarea');
 field.value=text;field.readOnly=true;field.className='sr';document.body.append(field);
 let copied=false;
 try{field.select();copied=document.execCommand('copy')}catch{}
 finally{field.remove();active?.focus()}
 if(copied){toast(msg);return}
 toast('');
 const dialog=$('#copy-help'),manual=$('#copy-text');
 manual.value=text;
 if(!dialog.open)dialog.showModal();
 manual.select();
}
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.style.opacity=m?1:0;clearTimeout(tt);if(m)tt=setTimeout(()=>e.style.opacity=0,1400)}
function dl(name,text,mime){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:mime+';charset=utf-8'}));a.download=name;document.body.append(a);a.click();a.remove();
 const x=$('#exp');if(x)x.open=false;toast(t('tDl',{n:name}))}
/* prompt mode: 'fill' (user fills placeholders) | 'auto' (self-contained, the model asks for the data) */
const modeGet=()=>{try{return localStorage.getItem('pa-mode')==='auto'?'auto':'fill'}catch(e){return'fill'}};
const modeSet=m=>{try{localStorage.setItem('pa-mode',m)}catch(e){}};
const mob=()=>matchMedia('(max-width:800px)').matches;
const makeStore=key=>({get(){try{return JSON.parse(sessionStorage.getItem(key)||'{}')}catch(e){return{}}},set(v){try{sessionStorage.setItem(key,JSON.stringify(v))}catch(e){}}});

/* ---- views + router ----
   Routes: #/prompts, #/prompts/CODE, #/agents?f=claude&d=id,id  (a bare #CODE still opens that prompt).
   A view is registered with App.view(name, factory, dataKey); factory(App.data[dataKey]) returns {route(arg, params), relang()}. */
const App={factories:{},views:{},data:{},cur:null,stale:new Set(),titles:{prompts:'title',agents:'titleAgents'}};
App.view=(name,factory,dataKey=name)=>{App.factories[name]=[factory,dataKey]};
function parseHash(){const [path,qs='']=location.hash.replace(/^#\/?/,'').split('?'),parts=path.split('/').filter(Boolean),params=new URLSearchParams(qs);
 if(parts.length===1&&/^[A-Z]{3}\d{2}$/.test(parts[0]))return{view:'prompts',arg:parts[0],params};
 return{view:App.views[parts[0]]?parts[0]:'prompts',arg:parts[1]||'',params}}
function route(){const r=parseHash();
 if(App.cur!==r.view){document.body.classList.remove('view-detail');App.cur=r.view;
  document.querySelectorAll('[data-view]').forEach(e=>e.hidden=e.dataset.view!==r.view);
  document.querySelectorAll('[data-bar]').forEach(e=>e.hidden=e.dataset.bar!==r.view);
  document.querySelectorAll('[data-nav]').forEach(a=>a.dataset.nav===r.view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  document.body.dataset.title=App.titles[r.view];applyStatic();
  if(App.stale.delete(r.view))App.views[r.view].relang();
  window.dispatchEvent(new Event('resize'))}
 App.views[r.view].route(r.arg,r.params)}
async function boot(){
 $('#copy-close').onclick=()=>$('#copy-help').close();
 await loadLang();
 App.data.prompts=await loadJSON('data/prompts.json');App.data.directives=await loadJSON('data/directives.json');
 for(const [name,[f,key]] of Object.entries(App.factories))App.views[name]=f(App.data[key]);
 $('#lg').onchange=async e=>{LANG=e.target.value;try{localStorage.setItem(LANG_KEY,LANG)}catch(_){}
  await loadLang();applyStatic();App.stale=new Set(Object.keys(App.views).filter(v=>v!==App.cur));App.views[App.cur].relang()};
 const hh=()=>document.documentElement.style.setProperty('--hh',$('header').offsetHeight+'px');new ResizeObserver(hh).observe($('header'));
 window.addEventListener('hashchange',route);applyStatic();route()}
