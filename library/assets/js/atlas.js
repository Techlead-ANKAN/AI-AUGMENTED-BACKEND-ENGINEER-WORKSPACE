'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const {page,name:subject,doc,version}=document.body.dataset, home=page==='index';
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const syms={
bolt:'M14 1 4 14h7l-1 9 10-13h-7z',
book:'M12 6Q8 2 2 4v16q6-2 10 1 4-3 10-1V4q-6-2-10 2v15',
layers:'M2 7 12 2l10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5',
home:'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
shield:'M12 2q4 3 9 3v6q0 7-9 11-9-4-9-11V5q5 0 9-3z M8 11l3 3 5-6',
file:'M4 2h11l5 5v15H4zM14 2v6h6M8 12h8M8 16h8',
code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3 10 21',
search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
link:'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-3 3M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l3-3',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
save:'M5 3h14v19l-7-5-7 5z',down:'M6 9l6 6 6-6',menu:'M3 6h18M3 12h18M3 18h18',
copy:'M9 7h11v15H9zM6 17H4V2h11v2',play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4z',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.2',
graph:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 15l5-7m2 0 5 7M8 18h8',
gear:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M10 2h4l1 3 3-1 3 3-1 3 3 1v3l-3 1 1 3-3 3-3-1-1 3h-4l-1-3-3 1-3-3 1-3-3-1v-4l3-1-1-3 3-3 3 1z',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
alert:'M12 2 1 21h22zM12 9v5m0 3v.2',heart:'M12 21 3 12C-3 4 7 0 12 7c5-7 15-3 9 5z',
tick:'M3 12l6 6L21 5',close:'M5 5l14 14M19 5 5 19'};
function icon(id){return '<svg aria-hidden="true" class="i '+(id==='copy'?'copyIcon':id)+'" viewBox="0 0 24 24"><path d="'+(syms[id]||syms.code)+'"/></svg>'}
const icons={fastapi:'bolt',python:'code',pydantic:'shield',sqlalchemy:'layers',postgresql:'file',alembic:'graph',authentication:'shield',jwt:'link',pytest:'tick',httpx:'graph',owasp:'shield',patterns:'layers'};
const subjects=Object.keys(icons).filter(k=>ATLAS.some(r=>r.url.startsWith(k+'.'))), nameOf=k=>ATLAS.find(r=>r.url.startsWith(k+'.')).subject;
const navLink=k=>'<a href="'+k+'.library.html" class="'+(page===k?'active':'')+'">'+nameOf(k)+'</a>';
const get=(key,def)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}};
const put=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}};
let books=get('atlas-marks',[]),dark=get('atlas-dark',false);
document.body.classList.toggle('dark',dark);
$('header').innerHTML=(!home?'<button class="mobile" aria-label="Toggle sidebar">'+icon('menu')+'</button>':'')+
'<a href="index.html" class="brand"><img src="assets/icons/atlas-mark.svg" alt=""><div><b>Backend Atlas</b><small>Knowledge Library</small></div></a>'+
'<nav class="top">'+subjects.slice(0,5).map(navLink).join('')+'</nav><details id="more"><summary>More '+icon('down')+'</summary><div>'+subjects.map(navLink).join('')+'</div></details>'+
'<button class="find" aria-label="Search library">'+icon('search')+'<span>Search in '+(subject||'Atlas')+'…</span><kbd>Ctrl + K</kbd></button><button id="theme" aria-label="Toggle theme">'+icon('sun')+'</button><button id="marks" aria-label="Bookmarks">'+icon('save')+'</button>';
$('#theme').onclick=()=>{dark=!dark;document.body.classList.toggle('dark',dark);put('atlas-dark',dark)};
document.addEventListener('click',e=>{if(!e.target.closest('#more'))$('#more').open=false;if(!e.target.closest('aside,.mobile'))document.body.classList.remove('show')});
const articles=$$('#catalog article'), byId=id=>articles.find(a=>a.id===id), title=a=>$('h2',a).textContent;
const groups=[...new Set(articles.map(a=>a.dataset.group))], tabs={overview:'Overview',components:'Key Components',flow:'Execution Flow',examples:'Examples',usage:'Project Usage',practices:'Best Practices'};
const tabLink=(id,text)=>'<a href="#'+id+'">'+esc(text)+'</a>';
const glyph=(i)=>icon(['bolt','graph','layers','code','search','file'][i%6]);
const card=(a,i)=>'<a href="#'+a.id+'">'+glyph(i)+'<b>'+esc(page==='fastapi'&&a.id==='fastapi'?'FastAPI()':title(a))+'</b><small>'+esc(a.dataset.short)+'</small></a>';
const machine=right=>'<svg viewBox="0 0 88 68" aria-hidden="true" class="machine"><defs><linearGradient id="grad'+right+'" x2="1" y2="1"><stop stop-color="'+(right?'#9982ff':'#5191ff')+'"/><stop offset="1" stop-color="'+(right?'#f3eaff':'#b1d4ff')+'"/></linearGradient></defs><g stroke="#1f294b" stroke-width="3" stroke-linejoin="round"><rect x="9" y="5" width="70" height="51" rx="4" fill="url(#grad'+right+')"/>'+(right?'<path d="M9 18H79"/><path d="M15 12h3m3 0h3m3 0h3" stroke="white"/><text x="44" y="42" text-anchor="middle" font-size="18" font-weight="bold" stroke="none" fill="#391a89">{ ... }</text>':'<path d="M2 56h84l-5 6H7z" fill="#354975"/><path d="M34 57h20" stroke="white"/>')+'</g></svg>';
function setup(){
 if(home){
  $$('.subject').forEach(a=>a.insertAdjacentHTML('afterbegin','<div class="brandicon">'+icon(icons[a.dataset.slug])+'</div>'));
  return
 }
 $('.mobile').onclick=()=>document.body.classList.toggle('show');
 $('.crumb').innerHTML='<a href="index.html">'+icon('layers')+' Backend Atlas</a> <span>›</span> '+subject;
 $('.version').insertAdjacentHTML('beforeend',icon('info'));
 $('.brandicon').innerHTML=icon(icons[page]);
 if(page==='fastapi')$('.hero p').textContent='A practical, visual guide to FastAPI – concepts, components, usage and real project examples.';
 $('#tabs').innerHTML=Object.entries(tabs).map(([id,t])=>tabLink(id,t)).join('');
 const sideicons=['layers','file','file','link','alert','heart','clock','gear','book','shield','code','tick'];
 $('aside').innerHTML='<div class="sidebrand"><div class="brandicon">'+icon(icons[page])+'</div><div><b>'+subject+' Library</b><p>A practical, visual reference for '+subject+'</p></div></div><a href="#overview">'+icon('home')+'Overview</a>'+
 groups.map((g,i)=>'<details '+(!i?'open':'')+'><summary>'+icon(sideicons[i%12])+esc(g)+icon('down')+'</summary><div>'+articles.filter(a=>a.dataset.group===g).map(a=>tabLink(a.id,title(a))).join('')+'</div></details>').join('')+
 '<div class="quick"><b>'+icon('link')+'Quick Links</b><a href="#cheat">'+icon('link')+'Cheat Sheet</a><a href="#usage">'+icon('link')+'Real Project Usage (InventoryAPI)</a><a href="'+doc+'" target="_blank" rel="noopener">'+icon('link')+'Official Documentation</a></div>';
 if(page==='fastapi'&&!$('.quick').dataset.placed){
  $('.quick').dataset.placed='1';
  $$('aside details').slice(9).forEach(t=>$('aside').append(t));
  $('.how h2').textContent='How FastAPI Works';
  const arrows=$$('.arrow');arrows[0].lastChild.nodeValue=' Request';arrows[1].lastChild.nodeValue=' Response';
  $('.process').insertAdjacentHTML('beforeend','<span class="step2"><b>2</b> Process</span>');
 }
 $$('.features div').forEach((d,i)=>d.insertAdjacentHTML('afterbegin',icon(['bolt','shield','book','code'][i])));
 $$('.flow .from,.flow .to').forEach((d,i)=>{const [a,b]=d.textContent.split('|');d.innerHTML=machine(i)+'<b>'+esc(a)+'</b><small>('+esc(b)+')</small>'});
 $('.process strong').insertAdjacentHTML('afterbegin','<i>'+icon(icons[page])+'</i>');
 $$('.process button').forEach((b,i)=>{b.insertAdjacentHTML('afterbegin',icon(['graph','layers','shield','file'][i]));b.onclick=()=>location.hash=b.dataset.go});
 $$('.panel h3').forEach((d,i)=>d.insertAdjacentHTML('afterbegin',icon(['play','file','book'][i])));
 $('.components').innerHTML=$('.components').dataset.links.split(',').map(byId).map(card).join('');
 $$('.editor').forEach(ed=>{
  const lang=$('span',ed).textContent;
  $('span',ed).innerHTML=(lang==='Python'?'<i class="py">●</i> ':'')+lang;
  $('.copy',ed).insertAdjacentHTML('afterbegin',icon('copy'));
  const c=$('code',ed);c.innerHTML=c.textContent.split(/("[^"\n]*"|'[^'\n]*'|#[^\n]*|\b(?:def|return|import|from|async|await|class|yield|raise|try|finally|with|for|in|if|else|as|SELECT|FROM|WHERE|LIMIT|OFFSET|ORDER BY|GROUP BY|JOIN|ON)\b|@\w+\.\w+|\b(?:True|False|None|\d+)\b)/g).map((s,i)=>i%2?'<em class="'+(/^[\"']/.test(s)?'str':s.startsWith('#')?'comment':s.startsWith('@')?'decor':'kw')+'">'+esc(s)+'</em>':esc(s)).join('')
 });
 setupLab();route()
}
function route(target){
 if(home)return;
 let id=(typeof target==='string'?target:location.hash.slice(1))||'overview',a=byId(id);
 if(!a&&!Object.prototype.hasOwnProperty.call(tabs,id)&&id!=='cheat')id='overview';
 const w=$('#workspace'),o=$('#overview');
 o.hidden=id!=='overview';w.hidden=!o.hidden;w.textContent='';
 $('.crumb').innerHTML='<a href="index.html">'+icon('layers')+' Backend Atlas</a> <span>›</span> '+tabLink('overview',subject)+(o.hidden?' <span>›</span> '+esc(a?title(a):tabs[id]||'Cheat Sheet'):'');
 $$('aside a, #tabs a').forEach(l=>{l.classList.toggle('selected',l.hash==='#'+id);if(l.classList.contains('selected')){l.setAttribute('aria-current','page');if(l.closest('details'))l.closest('details').open=true}else l.removeAttribute('aria-current')});
 document.body.classList.remove('show');
 const focus=$('aside .selected');if(focus){const y=focus.getBoundingClientRect().top;if(y<65||y>innerHeight-50)$('aside').scrollTop+=y-innerHeight/2}
 if(a){
  const fragment=a.cloneNode(true);fragment.removeAttribute('id');fragment.className='panel detail';
  const ev=$('.evidence',a);
  fragment.insertAdjacentHTML('afterbegin','<div class="meta"><span>'+esc(a.dataset.group)+'</span> · '+a.dataset.level+' · '+(ev?'Project-used':'Reference-only')+'<button class="bookmark">'+icon('save')+'Save</button></div>');
  fragment.insertAdjacentHTML('beforeend','<div class="notes">Example snippet · imports and surrounding project context may be required. <a href="'+doc+'" target="_blank" rel="noopener">'+esc(version)+' documentation</a></div>');
  w.append(fragment);
  const others=articles.filter(b=>b!==a).sort((x,y)=>Number(y.dataset.group===a.dataset.group)-Number(x.dataset.group===a.dataset.group)).slice(0,3);
  w.insertAdjacentHTML('beforeend','<h3>Related concepts</h3><div class="components related">'+others.map(card).join('')+'</div>');
  const btn=$('.bookmark',w),url=page+'.library.html#'+id;
  function refresh(){btn.innerHTML=icon('save')+(books.includes(url)?'Saved':'Save')}
  refresh();btn.onclick=()=>{books=books.includes(url)?books.filter(k=>k!==url):[...books,url];put('atlas-marks',books);refresh()};
 }else if(id==='components'){
  w.innerHTML=groups.map(g=>'<h3>'+esc(g)+'</h3><div class="components all">'+articles.filter(a=>a.dataset.group===g).map(card).join('')+'</div>').join('')
 }else if(id==='flow'){
  const how=$('.how',o).cloneNode(true);w.append(how);
  const steps=$$('button',how);
  w.insertAdjacentHTML('beforeend','<div class="panel stage" aria-live="polite"></div>');
  function select(i){steps.forEach((b,j)=>b.classList.toggle('current',i===j));const item=byId(steps[i].dataset.go);
   $('.stage',w).innerHTML='<h3>Step '+(i+1)+' / 4 · '+esc(title(item))+'</h3><p>'+esc($('p',item).textContent)+'</p>'+$('.editor',item).outerHTML+tabLink(item.id,'Read concept →')+'<button class="primary">Next step →</button>';$('.stage button.primary').onclick=()=>select((i+1)%steps.length)}
  steps.forEach((b,i)=>b.onclick=()=>select(i)); select(0)
 }else if(id==='examples'){
  w.innerHTML='<p>Individual snippets. Some need imports or an existing application context.</p><div class="examples">'+articles.map(x=>'<div class="panel"><h3>'+tabLink(x.id,title(x))+'</h3>'+$('.editor',x).outerHTML+$('.result',x).outerHTML+'</div>').join('')+'</div>'
 }else if(id==='usage'){
  const ev=articles.filter(x=>$('.evidence',x));
  w.innerHTML='<div class="panel"><h2>InventoryAPI · Project usage</h2><p>'+(ev.length?'Source paths refer to your uploaded InventoryAPI snapshot. Later snippets come from your follow-up examples.':'This subject has no confirmed implementation in the supplied project. Explore the related working patterns below.')+'</p><div class="trail">'+['fastapi.library.html#router','pydantic.library.html#field','sqlalchemy.library.html#add','sqlalchemy.library.html#commit','fastapi.library.html#response-model'].map(url=>'<a href="'+url+'">'+esc(ATLAS.find(x=>x.url===url)?.title||'')+'</a>').join(' → ')+'</div>'+ev.map(x=>'<div class="usage">'+tabLink(x.id,title(x))+$('.evidence',x).outerHTML+'<p>'+esc($('p',x).textContent)+'</p></div>').join('')+'</div>'
 }else if(id==='practices'||id==='cheat'){
  w.innerHTML='<div class="panel"><h2>'+(tabs[id]||'Cheat Sheet')+'</h2><table>'+articles.map(x=>'<tr><td>'+tabLink(x.id,title(x))+'</td><td>'+(id==='cheat'?esc(x.dataset.short):esc($('.tip',x).textContent.slice(10)))+'</td></tr>').join('')+'</table></div>'
 }
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);
document.addEventListener('click',async e=>{
 if(e.target.closest('aside a'))document.body.classList.remove('show');
 const b=e.target.closest('.copy');if(!b)return;
 const s=$('code',b.closest('.editor')).textContent;
 try{await navigator.clipboard.writeText(s)}catch{const t=document.createElement('textarea');t.value=s;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok){b.textContent='Select text';return}}
 b.textContent='Copied';setTimeout(()=>b.innerHTML=icon('copy')+'Copy',1400)
});
// Local search and bookmarks
const search=$('#search'),saved=$('#saved');
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function opts(arr){return arr.map(s=>'<option>'+esc(s)+'</option>').join('')}
search.innerHTML='<div class="searchline">'+icon('search')+'<input type="search" aria-label="Search concepts" placeholder="Search symbols, parameters, files…" autocomplete="off"><button aria-label="Close search">'+icon('close')+'</button></div><div class="filters"><select aria-label="Subject"><option value="">All subjects</option>'+opts(subjects.map(nameOf))+'</select><select aria-label="Category"></select></div><div class="matches"></div>';
const input=$('input',search),[sf,cf]=$$('select',search),matches=$('.matches');
let pointer=0;
function category(){cf.innerHTML='<option value="">All categories</option>'+opts([...new Set(ATLAS.filter(x=>!sf.value||x.subject===sf.value).map(x=>x.group))].sort())}
function hit(x){
 return '<a href="'+esc(x.url)+'"><small>'+esc(x.subject+' › '+x.group)+'</small><b>'+esc(x.title)+'</b><span>'+esc(x.snippet)+'</span></a>'
}
function results(){
 const q=norm(input.value),terms=q.split(' ');
 const found=ATLAS.filter(x=>(!sf.value||x.subject===sf.value)&&(!cf.value||x.group===cf.value)).map(x=>{
  const a=norm(x.title),id=norm(x.url.split('#')[1]),primary=norm(x.subject+' '+x.group+' '+x.snippet),all=[a,id,primary,norm(x.aliases),norm(x.text)].join(' ');
  if(!terms.every(t=>all.includes(t)))return null;
  const score=(q&&x.title.toLowerCase()===input.value.trim().toLowerCase()?180:0)+(q&&x.aliases.toLowerCase().split(" ").some(alias=>norm(alias)===q)?85:0)+(q===a||q===id?500:a.startsWith(q)?100:a.includes(q)?75:0)+terms.reduce((v,t)=>v+(a.includes(t)?30:primary.includes(t)?6:0),0)+(x.subject===subject?2:0)+(norm(x.text).includes(q)?5:0);
  return {score,x}
 }).filter(Boolean).sort((a,b)=>b.score-a.score);
 matches.innerHTML='<small>'+found.length+' results · ↑ ↓ to navigate · Enter to open</small>'+ (found.map(y=>hit(y.x)).join('')||'<p>No matching concepts. Try a shorter name or clear the filters.</p>');
 pointer=0;matches.scrollTop=0;mark()
}
function mark(){const els=$$('a',matches);els.forEach((e,i)=>e.classList.toggle('current',i===pointer));els[pointer]?.scrollIntoView({block:'nearest'})}
function openSearch(){if(saved.open)saved.close();search.showModal();sf.value='';category();input.value='';results();input.focus()}
sf.onchange=()=>{category();results()};cf.onchange=input.oninput=results;
$$('.find').forEach(b=>b.onclick=openSearch);
$('.searchline button').onclick=()=>search.close();
$('#marks').onclick=()=>{
 saved.innerHTML='<div class="searchline"><h3>Bookmarks</h3><button aria-label="Close bookmarks">'+icon('close')+'</button></div><div class="matches">'+(ATLAS.filter(x=>books.includes(x.url)).map(hit).join('')||'<p>Open a concept and choose Save to keep it here.</p>')+'</div>';
 $('button',saved).onclick=()=>saved.close();saved.showModal()
};
[search,saved].forEach(d=>d.onclick=e=>{if(e.target===d||e.target.closest('a'))d.close()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){document.body.classList.remove('show');$('#more').open=false}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
 if(search.open&&e.target===input){
  const links=$$('a',matches);if(!links.length)return;
  if(e.key==='Enter'){e.preventDefault();links[pointer].click()}
  if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();pointer=(pointer+(e.key==='ArrowUp'?-1:1)+links.length)%links.length;mark()}
 }
});
// Simulations operate only on local examples. Never evaluate user input.
const labs={
 fastapi:['See how a FastAPI route works with different paths.',['GET','POST','DELETE'],'/items/1','Request path',(m,v)=>{
 const match=v.match(/^\/items\/([^/?]+)$/);
 if(!match)return ['404 Not Found',{detail:'Try /items/1 or /items/2'}];
 if(m!=='GET')return ['405 Method Not Allowed',{detail:'This route accepts GET'}];
 if(!/^-?\d+$/.test(match[1]))return ['422 Invalid ID',{detail:'Expected an integer'}];
 const id=Number(match[1]);return [1,2].includes(id)?['200 OK',{id,name:id===1?'Laptop':'Table Fan',in_stock:id===1}]:['404 Not Found',{detail:'Item not found'}]}],
 python:['See how strip, lower and split change a string.',['strip','lower','split'],'  Gaming Laptop  ','Text',(m,v)=>['Result',m==='strip'?v.trim():m==='lower'?v.toLowerCase():v.trim()?v.trim().split(/\s+/):[]]],
 pydantic:['Validate a positive price or a nonnegative whole quantity.',['price','quantity'],'19.99','Value',(m,v)=>{const ok=m==='price'?/^\d{1,8}(\.\d{1,2})?$/.test(v)&&+v>0:/^\d+$/.test(v);return ok?['Accepted',{[m]:+v}]:['Check input',{rule:m==='price'?'Positive, up to 8 whole and 2 fractional digits':'Whole number ≥ 0'}]}],
 sqlalchemy:['Choose a page size and enter a page number for 12 ordered IDs.',['3 rows','5 rows','10 rows'],'2','Page number',(m,v)=>{let n=parseInt(m),o=(+v-1)*n;return +v>0&&Number.isSafeInteger(o)&&Number.isInteger(+v)?['Selected page',{offset:o,limit:n,ids:Array.from({length:12},(_,i)=>i+1).slice(o,o+n)}]:['Invalid page','Use a positive whole number']}],
 postgresql:['Filter prices 100, 250, 500 and 750 by a threshold.',['>=','<=','='],'250','Price',(m,v)=>v.trim()&&Number.isFinite(+v)?['Matching rows',[100,250,500,750].filter(n=>m==='>='?n>=+v:m==='<='?n<=+v:n===+v)]:['Invalid price','Enter a number']],
 alembic:['Start at revision 2 of 4. Enter how many steps to move.',['upgrade','downgrade'],'1','Steps',(m,v)=>{const n=2+(m==='upgrade'?1:-1)*Number(v);return /^\d+$/.test(v)&&n>=0&&n<=4?['Target revision',{from:2,to:n||'base'}]:['Out of range','Available revisions: 0–4']}],
 authentication:['Choose a role. Enter read or delete to check access.',['viewer','admin','guest'],'delete','Action',(m,v)=>!['read','delete'].includes(v)?['Unknown action','Try read or delete']:[m==='guest'?'401 Sign in':m==='admin'||v==='read'?'200 Allowed':'403 Forbidden',{role:m,action:v}]],
 jwt:['Compare token age in seconds with a lifetime. This checks expiry only.',['60 sec','300 sec','900 sec'],'120','Age in seconds',(m,v)=>/^\d+$/.test(v)?[+v<parseInt(m)?'Within lifetime':'Expired',{age:+v,expires_after:parseInt(m)}]:['Invalid age','Enter whole seconds']],
 pytest:['Check whether a quantity would pass assert quantity >= 0.',['>= 0','> 0','== 0'],'0','Quantity',(m,v)=>v.trim()&&Number.isFinite(+v)?[(m==='>= 0'?+v>=0:m==='> 0'?+v>0:+v===0)?'Passed':'Failed','assert '+v+' '+m]:['Invalid quantity','Enter a number']],
 httpx:['Set a read timeout and enter the delay before the next chunk in ms.',['100 ms','500 ms','1 s'],'250','Delay in ms',(m,v)=>/^\d+$/.test(v)?[+v>(m==='1 s'?1000:parseInt(m))?'ReadTimeout':'Received',{wait_ms:+v}]:['Invalid delay','Enter whole milliseconds']],
 owasp:['Order 7 belongs to user 2. Enter your user ID to check object access.',['GET','PATCH'],'3','User ID',(m,v)=>[v==='2'?'200 Allowed':'403 Forbidden',{method:m,owner:2,caller:v}]],
 patterns:['Choose a layer and enter a resource name to trace a module path.',['routers','services','models','schemas'],'product','Resource',(m,v)=>/^[a-z_]+$/.test(v)?['Module',{file:'app/'+m+'/'+v+'.py',role:{routers:'HTTP contract',services:'Business logic',models:'Persistence',schemas:'Validation'}[m]}]:['Invalid name','Use lowercase letters and underscores']]
};
function setupLab(){
 const [desc,options,initial,label,fn]=labs[page],box=$('#simulation');
 box.innerHTML='<p>'+esc(desc)+'</p><form><select aria-label="Scenario">'+opts(options)+'</select><input aria-label="'+label+'" value="'+esc(initial)+'"><button class="primary">Send</button></form><div class="answer" role="status"><b></b><pre></pre></div>';
 function run(e){e?.preventDefault();const [status,value]=fn($('select',box).value,$('input',box).value);
 const answer=$('.answer',box);answer.classList.toggle('bad',/^(4|Check|Invalid|Expired|Failed|Out|Unknown|ReadTimeout)/.test(status));$('b',answer).textContent=status;$('pre',answer).textContent=JSON.stringify(value,null,2);
 if(e&&!matchMedia('(prefers-reduced-motion: reduce)').matches)answer.animate([{opacity:.3},{opacity:1}],{duration:260})
 }
 $('form',box).onsubmit=run;run()
}
setup();
