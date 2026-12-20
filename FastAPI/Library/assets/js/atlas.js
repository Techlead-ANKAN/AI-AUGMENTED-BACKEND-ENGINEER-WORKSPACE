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
const icons={fastapi:'bolt',python:'code',pydantic:'shield',sqlalchemy:'layers',postgresql:'file','status-codes':'info',alembic:'graph',authentication:'shield',jwt:'link',pytest:'tick',httpx:'graph',owasp:'shield',patterns:'layers'};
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
 if(page==='fastapi')$('.hero p').textContent='A practical, visual guide to FastAPI — concepts, implementation and backend architecture.';
 $('#tabs').innerHTML=Object.entries(tabs).map(([id,t])=>tabLink(id,t)).join('');
 const sideicons=['layers','file','file','link','alert','heart','clock','gear','book','shield','code','tick'];
 $('aside').innerHTML='<div class="sidebrand"><div class="brandicon">'+icon(icons[page])+'</div><div><b>'+subject+' Library</b><p>A practical, visual reference for '+subject+'</p></div></div><a href="#overview">'+icon('home')+'Overview</a>'+
 groups.map((g,i)=>'<details '+(!i?'open':'')+'><summary>'+icon(sideicons[i%12])+esc(g)+icon('down')+'</summary><div>'+(page==='status-codes'?tabLink('family-'+(i+1),'Family overview'):'')+articles.filter(a=>a.dataset.group===g).map(a=>tabLink(a.id,title(a))).join('')+'</div></details>').join('')+
 '<a href="#build">'+icon('graph')+'Project Building Guide</a><div class="quick"><b>'+icon('link')+'Quick Links</b><a href="#cheat">'+icon('link')+'Cheat Sheet</a><a href="#usage">'+icon('link')+'Project Case Studies</a><a href="'+doc+'" target="_blank" rel="noopener">'+icon('link')+'Official Documentation</a></div>';
 const buildLink=$('aside a[href="#build"]'),overviewLink=$('aside a[href="#overview"]');overviewLink.after(buildLink);buildLink.after($('aside a[href="#cheat"]'));
 if(page==='fastapi'&&!$('.quick').dataset.placed){
  $('.quick').dataset.placed='1';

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
// Topic-specific routes use #concept/tab. Old #concept anchors remain valid.
let animationTimer=null;
const allTabs={...tabs,build:'Project Building Guide',cheat:'Cheat Sheet',...(page==='status-codes'?Object.fromEntries(groups.map((g,i)=>['family-'+(i+1),g])):{})};
const contentOf=(a,c)=>$(c,a)?.outerHTML||'';
const textOf=(a,c)=>$(c,a)?.textContent.trim()||'';
const stripLabel=(a,c)=>textOf(a,c).replace(/^(Result|Watch for)\s*/,'');
const topicLink=(url,label)=>'<a href="'+esc(url)+'">'+esc(label)+'</a>';
const button=(label,cls='')=>'<button type="button" class="v2-button '+cls+'">'+esc(label)+'</button>';
function sourceLinks(a){
 const s=a.dataset.source||doc;
 return '<div class="notes">Reference example · verify environment and imports for your project. <a href="'+esc(s)+'" target="_blank" rel="noopener">Official reference</a>'+(a.dataset.spec?' · '+esc(a.dataset.spec):'')+'</div>'
}
function related(a){
 const own=page+'.library.html#'+a.id, row=ATLAS.find(r=>r.url===own), words=new Set(norm((row?.title||'')+' '+(row?.snippet||'')).split(' ').filter(t=>t.length>3&&!['with','from','that','when','your','this','into','before','after','return','value','using','data'].includes(t)));
 const links=ATLAS.filter(r=>r.url!==own).map(r=>({r,score:norm(r.title+' '+r.aliases+' '+r.snippet).split(' ').reduce((s,t)=>s+(words.has(t)?(t.length>6?3:1):0),0)+(r.subject===subject&&r.group===a.dataset.group?2:0)})).sort((x,y)=>y.score-x.score);
 const chosen=links.slice(0,3);
 const other=links.find(x=>x.r.subject!==subject&&x.score>0);if(other&&!chosen.includes(other))chosen[2]=other;
 return '<section class="panel related-panel"><h3>Related concepts</h3><div class="components related">'+chosen.map(({r})=>'<a href="'+esc(r.url)+'">'+glyph(0)+'<b>'+esc(r.title)+'</b><small>'+esc(r.subject+' · '+r.group)+'</small></a>').join('')+'</div></section>'
}
function scenarioLab(a){
 const id=a.id;
 const demos={
 'fastapi/body':['JSON body for quantity (embedded, integer ≥ 0)','{"quantity":3}','{"quantity":-1}',v=>{try{const d=JSON.parse(v);const x=d?.quantity;const y=typeof x==='number'?x:(typeof x==='string'&&/^-?\d+$/.test(x)?Number(x):NaN);return Number.isSafeInteger(y)&&y>=0?[true,{new_quantity:y}]:[false,{detail:'quantity must be a nonnegative integer'}]}catch{return [false,{detail:'Malformed JSON'}]}}],
 'fastapi/path':['URL segment (positive integer)','56','abc',v=>[/^\d+$/.test(v)&&Number(v)>0,{item_id:v}]],
 'fastapi/query':['Page size, 1–100','10','0',v=>[/^\d+$/.test(v)&&+v>=1&&+v<=100,{limit:+v}]],
 'pydantic/field':['Price greater than 0','19.99','-2',v=>[v.trim()!==''&&Number.isFinite(+v)&&+v>0,{price:v}]],
 'pydantic/strict':['JSON integer, strict type','3','"3"',v=>{try{const x=JSON.parse(v);return [Number.isInteger(x)&&typeof x==='number',{value:x}]}catch{return [false,{error:'Invalid JSON'}]}}],
 'python/strip':['Text to normalize','  Ada  ','   ',v=>[true,{value:v.trim()}]],
 'python/get':['Lookup key: admin or viewer','admin','missing',v=>[true,{permission:(v==='admin'?'write':v==='viewer'?'read':'default: deny')}]],
 'sqlalchemy/offset':['Page number (size 5)','2','0',v=>[/^\d+$/.test(v)&&+v>0&&Number.isSafeInteger(+v),{offset:(+v-1)*5,limit:5}]],
 'postgresql/where':['Minimum amount','250','abc',v=>[v.trim()!==''&&Number.isFinite(+v),{rows:[100,250,500,750].filter(n=>n>=+v)}]],
 'jwt/expiry':['Age in seconds (lifespan 300)','120','400',v=>[/^\d+$/.test(v)&&+v<300,{age_seconds:+v,expired:+v>=300}]],
 'pytest/assert':['Quantity assertion: >= 0','3','-1',v=>[v.trim()!==''&&Number.isFinite(+v)&&+v>=0,{assertion:'quantity >= 0',actual:+v}]],
 'httpx/timeout':['Simulated read delay in ms (budget 500)','200','800',v=>[/^\d+$/.test(v)&&+v<=500,{delay_ms:+v}]]
 };
 const d=demos[page+'/'+id]; if(!d)return '';
 return '<section class="panel concept-lab"><h3>Try the input</h3><p>Illustrative local model of this rule. No Python, server or database is executed.</p><form><label>'+esc(d[0])+'<input class="scenario-input" value="'+esc(d[1])+'"></label><button class="primary">Run simulation</button></form><div class="lab-presets">'+button('Valid example')+button('Edge / invalid example')+'</div><div class="answer" role="status"><b></b><pre></pre></div></section>';
}
function bindLab(a,w){
 const lab=$('.concept-lab',w);if(!lab)return;
 const examples={
 'fastapi/body':['{"quantity":3}','{"quantity":-1}',v=>{try{const d=JSON.parse(v),x=d?.quantity,y=typeof x==='number'?x:(typeof x==='string'&&/^-?\d+$/.test(x)?Number(x):NaN);return Number.isSafeInteger(y)&&y>=0?[true,{new_quantity:y}]:[false,{detail:'quantity must be a nonnegative integer'}]}catch{return [false,{detail:'Invalid JSON'}]}}],
 'fastapi/path':['56','abc',v=>[/^\d+$/.test(v)&&Number(v)>0,{item_id:v}]],
 'fastapi/query':['10','0',v=>[/^\d+$/.test(v)&&+v>=1&&+v<=100,{limit:+v}]],
 'pydantic/field':['19.99','-2',v=>[v.trim()!==''&&Number.isFinite(+v)&&+v>0,{price:v}]],
 'pydantic/strict':['3','"3"',v=>{try{const x=JSON.parse(v);return [Number.isInteger(x),{value:x}]}catch{return [false,{error:'Invalid JSON'}]}}],
 'python/strip':['  Ada  ','   ',v=>[true,{value:v.trim()}]],
 'python/get':['admin','missing',v=>[true,{permission:(v==='admin'?'write':v==='viewer'?'read':'default: deny')}]],
 'sqlalchemy/offset':['2','0',v=>[/^\d+$/.test(v)&&+v>0&&Number.isSafeInteger(+v),{offset:(+v-1)*5,limit:5}]],
 'postgresql/where':['250','abc',v=>[v.trim()!==''&&Number.isFinite(+v),{rows:[100,250,500,750].filter(n=>n>=+v)}]],
 'jwt/expiry':['120','400',v=>[/^\d+$/.test(v)&&+v<300,{age_seconds:+v,expired:+v>=300}]],
 'pytest/assert':['3','-1',v=>[v.trim()!==''&&Number.isFinite(+v)&&+v>=0,{assertion:'quantity >= 0',actual:+v}]],
 'httpx/timeout':['200','800',v=>[/^\d+$/.test(v)&&+v<=500,{delay_ms:+v}]]
 };
 const [good,bad,fn]=examples[page+'/'+a.id],inp=$('input',lab),answer=$('.answer',lab);
 function run(e){e?.preventDefault();const [ok,value]=fn(inp.value);answer.classList.toggle('bad',!ok);$('b',answer).textContent=ok?'Accepted / completed':page==='fastapi'?'422 · invalid input':'Rejected / failed';$('pre',answer).textContent=JSON.stringify(value,null,2);}
 $('form',lab).onsubmit=run;$$('.lab-presets button',lab).forEach((b,i)=>b.onclick=()=>{inp.value=i?bad:good;run()});run();
}
function flowMarkup(a){
 const steps=$$('.walk-steps li',a).map(x=>x.textContent.trim());
 if(!steps.length)return '';
 const isStatus=!!a.dataset.status, status=Number(a.dataset.status),endClass=isStatus?' family-'+Math.floor(status/100):'';
 const historic=['102','104','305','306','418','510'].includes(a.dataset.status);
 return '<section class="panel concept-flow"><div class="section-head"><div><h3>'+ (isStatus?'Request to response':'Execution walkthrough')+'</h3><small>Illustrative step-by-step visualization</small></div><span class="flow-counter" aria-live="polite">1 / '+steps.length+'</span></div><div class="concept-steps">'+steps.map((s,i)=>'<button type="button" class="step-node'+(i===0?' current':'')+(i===steps.length-1?endClass:'')+'" data-i="'+i+'"><span class="step-index">'+(i+1)+'</span><b>'+esc(s)+'</b></button>').join('')+'</div><div class="stage-note" aria-live="polite"></div><div class="flow-controls">'+button('Play','play-flow')+button('Pause','pause-flow')+button('Previous','prev-flow')+button('Next step','next-flow')+button('Reset','reset-flow')+'</div>'+(historic?'<p class="tip">Historical, reserved or temporary code. Walkthrough illustrates its documented context only.</p>':'')+'</section>'
}
function bindFlow(a,w){
 const box=$('.concept-flow',w);if(!box)return;
 const nodes=$$('.step-node',box),stage=$('.stage-note',box),counter=$('.flow-counter',box);let i=0;
 const tips=[$('p',a).textContent,textOf(a,'.concept-walkthrough p'),a.dataset.layer?'Responsible component: '+a.dataset.layer:stripLabel(a,'.tip'),stripLabel(a,'.result')];
 function stop(){clearInterval(animationTimer);animationTimer=null;$('.play-flow',box).disabled=false;$('.pause-flow',box).disabled=true}
 function show(n){i=Math.max(0,Math.min(nodes.length-1,n));nodes.forEach((b,j)=>{b.classList.toggle('current',i===j);b.classList.toggle('done',j<i);b.setAttribute('aria-pressed',i===j?'true':'false')});counter.textContent=(i+1)+' / '+nodes.length;
 stage.innerHTML='<b>'+esc(nodes[i].querySelector('b').textContent)+'</b><p>'+esc(tips[Math.min(i,tips.length-1)]||tips[0])+'</p>';$('.prev-flow',box).disabled=i===0;$('.next-flow',box).disabled=i===nodes.length-1}
 nodes.forEach((n,j)=>n.onclick=()=>{stop();show(j)});
 $('.play-flow',box).onclick=()=>{stop();if(i===nodes.length-1)show(0);$('.play-flow',box).disabled=true;$('.pause-flow',box).disabled=false;animationTimer=setInterval(()=>{if(i===nodes.length-1){stop();return;}show(i+1);if(i===nodes.length-1)stop()},1600)};
 $('.pause-flow',box).onclick=stop;$('.prev-flow',box).onclick=()=>{stop();show(i-1)};$('.next-flow',box).onclick=()=>{stop();show(i+1)};$('.reset-flow',box).onclick=()=>{stop();show(0)};stop();show(0)
}
function revision(a){
 return '<details class="panel revision"><summary>Quick recall · predict the result</summary><p>Given the example, identify its output or observable behavior before revealing the answer. What could make it fail?</p>'+contentOf(a,'.editor')+'<details><summary>Reveal expected outcome and common mistake</summary>'+contentOf(a,'.result')+contentOf(a,'.tip')+'</details></details>'
}
function guide(w){
 const data=$('#build-data'), subjectRows=$('[data-guide="subject"]',data),fullRows=$('[data-guide="full"]',data);
 const modes=page==='fastapi'?['Full project sequence']:['Subject workflow','Full project sequence'];
 w.innerHTML='<div class="panel guide-heading"><h2>Project Building Guide</h2><p>Suggested architecture for a new backend. Plan the contract and dependencies, then implement and test a vertical slice. Revisit earlier files as requirements evolve.</p><div class="guide-modes">'+modes.map((m,i)=>button(m,i===0?'active-mode':'')).join('')+'</div></div><div class="guide-layout"><section class="panel tree-panel"><div class="section-head"><h3>Project explorer</h3><button class="v2-button expand-all">Expand all</button></div><div class="file-tree"></div></section><div class="guide-main"><section class="panel guide-progress"><div class="section-head"><h3 class="guide-count"></h3><button class="v2-button clear-progress">Reset checklist</button></div><progress max="1" value="0"></progress><div class="guide-milestones"></div></section><section class="panel guide-detail"></section></div></div>';
 let current=0, mode=page==='fastapi'?1:0, rows=[],done=[],key='';
 const tree=$('.file-tree',w),milestones=$('.guide-milestones',w),detail=$('.guide-detail',w);
 const folderIcon='<svg class="folder-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6a2 2 0 0 1 2-2h6l2 3h8a2 2 0 0 1 2 2v10H2Z" fill="#f4ba55" stroke="#a36b16" stroke-width="1.2"/></svg>';
 const fileIcon=path=>'<span class="file-icon '+(path.endsWith('.py')?'python-icon':'')+'">'+(path.endsWith('.py')?'Py':path.endsWith('.md')?'MD':path.split('.').pop().slice(0,3).toUpperCase())+'</span>';
 const connections=[
 ['app/main.py','app/routers/account.py','includes router'],
 ['app/main.py','app/errors.py','registers handlers'],
 ['app/routers/account.py','app/schemas/account.py','validates request and response'],
 ['app/routers/account.py','app/dependencies.py','resolves dependency'],
 ['app/routers/account.py','app/services/account.py','calls business operation'],
 ['app/services/account.py','app/models/account.py','uses persistence model'],
 ['app/services/account.py','app/database.py','uses injected session'],
 ['app/dependencies.py','app/database.py','opens and closes session'],
 ['app/dependencies.py','app/security.py','checks authentication'],
 ['app/database.py','app/config.py','reads database settings'],
 ['alembic/env.py','app/models/account.py','loads model metadata'],
 ['alembic/versions/001_initial.py','alembic/env.py','runs through migration environment'],
 ['tests/test_accounts.py','app/main.py','exercises ASGI application'],
 ['tests/test_accounts.py','tests/conftest.py','consumes fixtures'],
 ['Dockerfile','pyproject.toml','installs runtime dependencies']
 ];
 function wiring(n){
  if(mode!==1)return '';
  const file=rows[n].dataset.file, edges=connections.filter(e=>e[0]===file||e[1]===file);
  if(!edges.length)return '';
  const node=p=>{const i=rows.findIndex(r=>r.dataset.file===p);return i<0?'<span>'+esc(p)+'</span>':'<button type="button" data-wire="'+i+'">'+esc(p)+'</button>'};
  return '<h3>Runtime and build connections</h3><div class="wire-list">'+edges.map(([a,b,rel])=>'<div>'+node(a)+'<span>'+esc(rel)+' →</span>'+node(b)+'</div>').join('')+'</div>';
 }
 function refresh(){
  $('.guide-count',w).textContent=done.length+' of '+rows.length+' milestones complete';$('progress',w).max=rows.length;$('progress',w).value=done.length;
  $$('[data-step]',w).forEach(b=>{let n=+b.dataset.step;b.classList.toggle('active-file',n===current);b.classList.toggle('completed',done.includes(n));if(b.closest('.guide-milestones'))b.querySelector('span').textContent=done.includes(n)?'✓':String(n+1).padStart(2,'0')});
 }
 function choose(n){
  current=n;const r=rows[n],f=r.dataset.file;detail.innerHTML='<div class="file-crumb">'+esc(f.replaceAll('/','  ›  '))+'</div><h2>'+esc(r.dataset.title)+'</h2><p class="file-purpose">'+esc($('p',r).textContent)+'</p><div class="guide-columns"><div><h3>Before this step</h3><p>'+esc(n?rows[n-1].dataset.title:'Confirm requirements and project context')+'</p></div><div><h3>Check completion</h3><p>'+esc($('.checkpoint',r).textContent)+'</p></div></div><h3>Related handbook entries</h3>'+$('.guide-links',r).outerHTML+wiring(n)+'<h3>Build sequence</h3><div class="guide-connection">'+(n?'<button type="button" class="jump-prev">'+esc(rows[n-1].dataset.file)+'</button>':'<div>Requirements</div>')+'<span>→</span><div class="selected-file">'+esc(f)+'</div><span>→</span>'+(n+1<rows.length?'<button type="button" class="jump-next">'+esc(rows[n+1].dataset.file)+'</button>':'<div>Review &amp; iterate</div>')+'</div><div class="flow-controls">'+button('Previous','guide-prev')+button(done.includes(n)?'Mark incomplete':'Mark complete','guide-done')+button('Next step','guide-next')+'</div>';
  $$('[data-wire]',detail).forEach(b=>b.onclick=()=>choose(+b.dataset.wire));if($('.jump-prev',detail))$('.jump-prev',detail).onclick=()=>choose(n-1);if($('.jump-next',detail))$('.jump-next',detail).onclick=()=>choose(n+1);$('.guide-prev',detail).disabled=n===0;$('.guide-next',detail).disabled=n===rows.length-1;
  $('.guide-prev',detail).onclick=()=>choose(n-1);$('.guide-next',detail).onclick=()=>choose(n+1);
  $('.guide-done',detail).onclick=()=>{done=done.includes(n)?done.filter(x=>x!==n):[...done,n];put(key,done);choose(n)};
  $$('button[data-step]',tree).find(b=>+b.dataset.step===n)?.closest('details')?.setAttribute('open','');let active=$$('button[data-step]',tree).find(b=>+b.dataset.step===n);while(active){let anc=active.parentElement.closest('details');if(!anc)break;anc.open=true;active=anc}refresh()
 }
 function render(){
  rows=$$('li',mode===1?fullRows:subjectRows);key='atlas-guide-v2-'+(mode===1?'full':page);done=get(key,[]).filter(n=>Number.isInteger(n)&&n>=0&&n<rows.length);current=0;
  const root={dirs:new Map(),files:[]};
  rows.forEach((r,i)=>{const parts=r.dataset.file.split('/');let node=root;parts.slice(0,-1).forEach(p=>{if(!node.dirs.has(p))node.dirs.set(p,{dirs:new Map(),files:[]});node=node.dirs.get(p)});node.files.push([parts.at(-1),i])});
  function draw(node,depth=0){return [...node.dirs].map(([name,child])=>'<details '+(depth===0?'open':'')+'><summary>'+folderIcon+'<b>'+esc(name)+'</b></summary><div>'+draw(child,depth+1)+'</div></details>').join('')+node.files.map(([name,i])=>'<button type="button" data-step="'+i+'">'+fileIcon(name)+'<span>'+esc(name)+'</span></button>').join('')}
  tree.innerHTML='<div class="tree-root">'+folderIcon+'<b>backend-project/</b></div>'+draw(root);
  milestones.innerHTML=rows.map((r,i)=>'<button type="button" data-step="'+i+'"><span></span>'+esc(r.dataset.title)+'</button>').join('');
  $$('[data-step]',w).forEach(b=>b.onclick=()=>choose(+b.dataset.step));choose(0);
 }
 $$('.guide-modes button',w).forEach((b,i)=>b.onclick=()=>{mode=page==='fastapi'?1:i;$$('.guide-modes button',w).forEach((x,j)=>x.classList.toggle('active-mode',i===j));render()});
 $('.expand-all',w).onclick=()=>{const all=$$('details',tree),open=all.some(x=>!x.open);all.forEach(x=>x.open=open);$('.expand-all',w).textContent=open?'Collapse all':'Expand all'};
 $('.clear-progress',w).onclick=()=>{done=[];put(key,done);choose(current)};
 render();
}
function cheat(w){
 w.innerHTML='<section class="panel cheat-panel"><h2>'+esc(subject)+' Cheat Sheet</h2><p>Find the concept, copy its example, and test your recall. Expand detailed snippets when you need them.</p><div class="cheat-filter"><input aria-label="Filter cheat sheet" placeholder="Filter concepts or syntax…"><span class="cheat-count"></span><button type="button" class="v2-button print-cheat">Print / PDF</button></div><div class="cheat-list">'+groups.map(g=>'<section><h3>'+esc(g)+'</h3>'+articles.filter(a=>a.dataset.group===g).map(a=>'<article class="cheat-entry"><div><b>'+tabLink(a.id,title(a))+'</b><p>'+esc(a.dataset.short)+'</p><code class="quick-syntax">'+esc(textOf(a,'.editor code').split('\n').filter(l=>l.trim()&&!l.trim().startsWith('#')).slice(0,2).join('\n'))+'</code></div><div>'+contentOf(a,'.result')+contentOf(a,'.tip')+'<details><summary>Full syntax and example</summary>'+contentOf(a,'.editor')+'</details></div></article>').join('')+'</section>').join('')+'</div></section>';
 const input=$('input',w),entries=$$('.cheat-entry',w);
 function filter(){let q=norm(input.value),n=0;entries.forEach(e=>{e.hidden=!norm(e.textContent).includes(q);if(!e.hidden)n++});$$('.cheat-list>section',w).forEach(s=>s.hidden=!$$('.cheat-entry',s).some(x=>!x.hidden));$('.cheat-count',w).textContent=n+' entries'}
 input.oninput=filter;$('.print-cheat',w).onclick=()=>window.print();const comparisons=$('#comparisons');if(comparisons)w.insertAdjacentHTML('beforeend','<section class="panel">'+comparisons.innerHTML+'</section>');filter()
}
function route(target){
 if(home)return;clearInterval(animationTimer);animationTimer=null;
 const raw=(typeof target==='string'?target:location.hash.slice(1))||'overview';
 let [id,tab='overview']=raw.split('/'),a=byId(id);
 if(!a&&!Object.prototype.hasOwnProperty.call(allTabs,id))id='overview';
 if(a&&!Object.prototype.hasOwnProperty.call(tabs,tab))tab='overview';
 const w=$('#workspace'),o=$('#overview');
 o.hidden=!!a||id!=='overview';w.hidden=!o.hidden;w.textContent='';
 $('.crumb').innerHTML='<a href="index.html">'+icon('layers')+' Backend Atlas</a> <span>›</span> '+tabLink('overview',subject)+(o.hidden?' <span>›</span> '+(a?esc(a.dataset.group)+' <span>›</span> '+tabLink(a.id,title(a)):esc(allTabs[id])):'');
 $('#tabs').innerHTML=Object.entries(tabs).map(([t,label])=>'<a href="#'+(a?a.id+(t==='overview'?'':'/'+t):t)+'" class="'+((a?tab:id)===t?'selected':'')+'" '+((a?tab:id)===t?'aria-current="page"':'')+'>'+esc(label)+'</a>').join('');
 $$('aside a').forEach(l=>{const selected=l.hash==='#'+id;l.classList.toggle('selected',selected);if(selected){l.setAttribute('aria-current','page');if(l.closest('details'))l.closest('details').open=true}else l.removeAttribute('aria-current')});
 document.body.classList.remove('show');
 const focus=$('aside .selected');if(focus){const y=focus.getBoundingClientRect().top;if(y<65||y>innerHeight-50)$('aside').scrollTop+=y-innerHeight/2}
 if(a){
  const evidence=$('.evidence',a),status=a.dataset.status;
  const head='<div class="concept-heading panel"><div class="meta"><span>'+esc(a.dataset.group)+'</span> · '+esc(a.dataset.level)+(status?' · HTTP semantics':'')+'<button class="bookmark">'+icon('save')+'Save</button></div><h2>'+esc(title(a))+'</h2><p>'+esc($('p',a).textContent)+'</p></div>';
  const purpose='<div class="purpose"><h3>When and where to use it</h3><p>'+esc(textOf(a,'.concept-walkthrough p'))+'</p></div>';
  const keys='<div class="key-wrap"><h3>Key components</h3>'+contentOf(a,'.keys')+contentOf(a,'.params')+'</div>';
  const sample='<div class="example-wrap"><h3>Implementation example</h3>'+contentOf(a,'.editor')+contentOf(a,'.result')+contentOf(a,'.tip')+'</div>';
  let body='';
  if(tab==='overview')body='<section class="panel concept-split">'+keys+sample+'<div class="wide">'+purpose+(status?contentOf(a,'.status-source'):'')+'</div></section>'+flowMarkup(a)+scenarioLab(a);
  if(tab==='components')body='<section class="panel concept-split">'+keys+'<div>'+purpose+sample+'</div></section>';
  if(tab==='flow')body=flowMarkup(a)+scenarioLab(a)+'<section class="panel concept-split">'+keys+sample+'</section>';
  if(tab==='examples')body='<section class="panel">'+sample+purpose+'</section>'+scenarioLab(a)+revision(a);
  if(tab==='usage')body='<section class="panel"><h3>Reusable project pattern</h3>'+purpose+sample+'<p><a href="#build">Open project building guide</a></p></section><section class="panel"><h3>Optional project case studies</h3>'+(evidence?'<p>Recorded excerpt from an earlier learning project. Check the source version before reuse.</p>'+evidence.outerHTML:'<p>No verified project excerpt is recorded for this concept. The independent example above remains applicable to new projects.</p>')+'</section>';
  if(tab==='practices')body='<section class="panel">'+purpose+'<h3>Common mistakes and debugging</h3>'+contentOf(a,'.tip')+'<h3>Verification checkpoint</h3>'+contentOf(a,'.result')+'<p>Exercise the expected outcome and at least one failure case. Confirm the observed output against the documented behavior in your own environment.</p></section>'+revision(a);
  w.innerHTML=head+body+sourceLinks(a)+related(a);
  const btn=$('.bookmark',w),url=page+'.library.html#'+id;
  function refresh(){btn.innerHTML=icon('save')+(books.includes(url)?'Saved':'Save');btn.setAttribute('aria-pressed',books.includes(url))}
  refresh();btn.onclick=()=>{books=books.includes(url)?books.filter(k=>k!==url):[...books,url];put('atlas-marks',books);refresh()};
  bindFlow(a,w);bindLab(a,w);
 }else if(id==='build')guide(w);
 else if(id==='cheat')cheat(w);
 else if(id.startsWith('family-')&&page==='status-codes'){
  const g=allTabs[id],members=articles.filter(a=>a.dataset.group===g),family=Number(id.slice(-1));
  const meanings=['','Interim responses before a final response. Learn the protocol handshake or early response context.','Successful outcomes: representation returned, creation, acceptance or specialized processing.','Redirects and cache-related outcomes. Inspect Location, validators and method handling.','The request cannot be fulfilled as supplied. Inspect authentication, routing, syntax, constraints and policy.','The server or intermediary could not complete a valid request. Inspect application logs, capacity and upstream services.'];
  w.innerHTML='<section class="panel"><h2>'+esc(g)+'</h2><p>'+esc(meanings[family])+'</p><div class="components all">'+members.map(card).join('')+'</div></section><section class="panel"><h3>Explore individual status flows</h3><p>Each code explains the originating component, configuration, trigger, protocol response and diagnostics.</p></section>';
 }
 else if(id==='components')w.innerHTML=groups.map(g=>'<h3>'+esc(g)+'</h3><div class="components all">'+articles.filter(a=>a.dataset.group===g).map(card).join('')+'</div>').join('');
 else if(id==='flow'){
  const how=$('.how',o).cloneNode(true);w.append(how);$$('button',how).forEach(b=>b.onclick=()=>location.hash=b.dataset.go+'/flow');w.insertAdjacentHTML('beforeend','<div class="panel"><h3>Explore individual execution flows</h3><div class="components all">'+articles.map(a=>'<a href="#'+a.id+'/flow"><b>'+esc(title(a))+'</b><small>'+esc(a.dataset.short)+'</small></a>').join('')+'</div></div>')
 }else if(id==='examples')w.innerHTML='<p>Independent examples. Some require the surrounding application or database context.</p><div class="examples">'+articles.map(a=>'<div class="panel"><h3>'+tabLink(a.id+'/examples',title(a))+'</h3>'+contentOf(a,'.editor')+contentOf(a,'.result')+'</div>').join('')+'</div>';
 else if(id==='usage'){
  const ev=articles.filter(x=>$('.evidence',x));
  w.innerHTML='<div class="panel"><h2>Project case studies</h2><p>Optional examples from previous learning projects. The handbook covers all reference concepts independently.</p><a href="#build">Project building guide →</a>'+ (ev.length?ev.map(x=>'<div class="usage">'+tabLink(x.id+'/usage',title(x))+contentOf(x,'.evidence')+'</div>').join(''):'<p>No verified project excerpts recorded in this subject.</p>')+'</div>'
 }else if(id==='practices')w.innerHTML='<div class="panel"><h2>Best practices by concept</h2><table><tbody>'+articles.map(x=>'<tr><td>'+tabLink(x.id+'/practices',title(x))+'</td><td>'+esc(stripLabel(x,'.tip'))+'</td></tr>').join('')+'</tbody></table></div>';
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
function openSearch(){if(saved.open)saved.close();search.showModal();sf.value=home?'':subject;category();input.value='';results();input.focus()}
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
 if(page==='status-codes'){
  $('.components').innerHTML=groups.map((g,i)=>'<a href="#family-'+(i+1)+'">'+icon('info')+'<b>'+esc(g)+'</b><small>'+articles.filter(a=>a.dataset.group===g).length+' registered entries</small></a>').join('');
  const box=$('#simulation');box.innerHTML='<p>Select a status to see its meaning and responsible layer.</p><label>HTTP code <select aria-label="HTTP code">'+articles.map(a=>'<option value="'+a.id+'">'+esc(title(a))+'</option>').join('')+'</select></label><div class="answer" aria-live="polite"></div>';
  const select=$('select',box);select.value='code-201';const show=()=>{const a=byId(select.value);$('.answer',box).innerHTML='<b>'+esc(title(a))+'</b><p>'+esc(a.dataset.layer)+'</p><p>'+esc(a.dataset.response)+'</p><a href="#'+a.id+'/flow">Explore the execution walkthrough →</a>'};select.onchange=show;show();return;
 }
 const [desc,options,initial,label,fn]=labs[page],box=$('#simulation');
 box.innerHTML='<p>'+esc(desc)+'</p><form><select aria-label="Scenario">'+opts(options)+'</select><input aria-label="'+label+'" value="'+esc(initial)+'"><button class="primary">Send</button></form><div class="answer" role="status"><b></b><pre></pre></div>';
 function run(e){e?.preventDefault();const [status,value]=fn($('select',box).value,$('input',box).value);
 const answer=$('.answer',box);answer.classList.toggle('bad',/^(4|Check|Invalid|Expired|Failed|Out|Unknown|ReadTimeout)/.test(status));$('b',answer).textContent=status;$('pre',answer).textContent=JSON.stringify(value,null,2);
 if(e&&!matchMedia('(prefers-reduced-motion: reduce)').matches)answer.animate([{opacity:.3},{opacity:1}],{duration:260})
 }
 $('form',box).onsubmit=run;run()
}
setup();
