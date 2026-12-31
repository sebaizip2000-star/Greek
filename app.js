{
const app=$('#app'), all=COURSE.flatMap(c=>c[2]), smooth=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
Store.start(['prefs','words','emergency','confidence',...all.map(t=>t[0])],t=>$('#saved').textContent=t,()=>route());
const MEANDER='<svg class="meander" viewBox="0 0 300 100" aria-hidden="true"><path d="M0 85H60V15H15V60H37V38M75 85H135V15H90V60H112V38M150 85H210V15H165V60H187V38M225 85H285V15H240V60H262V38M60 85H75M135 85H150M210 85H225"/></svg>';
const band=(h,p,x='',crumb='')=>`<div class="band${crumb?' topic':''}"><div>${crumb?`<p class="crumb">${crumb}</p>`:''}<h1>${h}</h1><p>${p}</p>${x}${MEANDER}</div></div>`;
const status=id=>{const d=data[id]||{};return d.learn?(['who','spot','case','pick'].some(k=>d[k]!=null)?'Read and tested':'Read, not tested'):'Ready to start';};
const learnt=s=>s.items.filter(x=>wd(x[0])).length, dueNow=()=>due().length;
// Vocabulary sets by kind of word, and the ways to practise: the same place as Quick learn on the other sites.
const openSets=new Set();
const side=()=>`<aside class="heart"><h2>Vocabulary</h2><p>${WORDS.length} words in small sets.</p><ul>${Object.entries(KN).map(([k,n])=>[k,n,SETS.filter(s=>s.kind===k)]).filter(x=>x[2].length).map(([k,n,L])=>`<li><details data-f="${k}"${openSets.has(k)?' open':''}><summary><b>${n}</b></summary>${L.map(s=>`<a href="#words-${s.id}-learn">${greek(s.name)}<small>${learnt(s)} of ${s.items.length}</small></a>`).join('')}</details></li>`).join('')}</ul><p class="game"><a href="#quickfire">Play: ten quick-fire questions</a></p><p class="game"><a href="#practice">Practise exam questions</a></p></aside>`;
function map(){
 const d=dueNow(), up=all.filter(t=>TOPICS[t[0]]), go=up.find(t=>!(data[t[0]]||{}).learn)||up[0], any=up.some(t=>(data[t[0]]||{}).learn), byType=data.prefs.order==='type';
 // Textbook order, or the same topics grouped by type. Each keeps its number, so it is easy to find in both.
 const groups=byType?[1,3,6,4].map(n=>[SECTIONS[n],'',all.filter(t=>t[3]===n),n]):COURSE;
 app.innerHTML=band('Classical Greek revision','One tense or pattern at a time: look, cover, write, check.',`<p class="next"><a href="#${go[0]}-learn">${any?'Next up':'Start with'}: ${greek(go[2])}</a><a class="alt" href="#words">Learn some words</a><a class="alt" href="#emergency">Short on time? Emergency course</a></p>`)+
 `<div class="wrap home">${side()}<div>${d?`<div class="today"><div><h2>${d} word${d>1?'s':''} to go over today</h2><p>About ${Math.max(1,Math.round(d/6))} minute${d>9?'s':''}, before you forget them.</p></div><a class="go2" href="#words-due-test">Go over them</a></div>`:''}<div class="mode order" id="order"><div class="pick" role="group" aria-label="Order of topics"><button data-o="" aria-pressed="${!byType}">Textbook order</button><button data-o="type" aria-pressed="${byType}">By type</button></div><p>${byType?'The same topics grouped together, for revising one kind at a time.':'Each topic builds on the ones before it.'}</p></div>${byType?'':`<p class="key2">${[1,3,6,4].map(n=>`<span data-sec="${n}"><i></i>${SECTIONS[n]}</span>`).join('')}</p>`}${groups.map(([h,p,T,g])=>`<section class="sec"${g?` data-sec="${g}"`:''}><h2>${h}</h2>${p?`<p>${p}</p>`:''}<div class="tiles">${T.map(t=>{const [id,sy,nm,sec]=t;const on=TOPICS[id];return `<${on?`a href="#${id}-learn"`:'div'} class="tile" data-sec="${sec}"><span class="no">${all.indexOf(t)+1}</span><span class="sy">${gk(sy)}</span><span class="nm">${greek(nm)}</span><span class="st">${on?status(id):'Not written yet'}</span></${on?'a':'div'}>`;}).join('')}</div></section>`).join('')}</div></div>`;
 $('#order').onclick=e=>{const b=e.target.closest('button');if(!b)return;save('prefs',{order:b.dataset.o});map();$(`#order [data-o="${b.dataset.o}"]`).focus({preventScroll:true});};
 $$('.heart details').forEach(x=>x.ontoggle=()=>x.open?openSets.add(x.dataset.f):openSets.delete(x.dataset.f));
}
function words(){
 app.innerHTML=band('Vocabulary','OCR’s list in small sets. Words you know come back less and less often.','<p class="next"><a href="#quickfire">Play: ten quick-fire questions</a></p>')+`<div class="wrap">${dueNow()?`<div class="today"><h2>${dueNow()} to go over today</h2><a class="go2" href="#words-due-test">Go over them</a></div>`:''}<ol class="stops" style="margin-top:24px">${SETS.map((s,i)=>`<li><a href="#words-${s.id}-learn"><span class="num">${i+1}</span><span><b>${s.name}</b>${s.why}</span><small>${learnt(s)} of ${s.items.length} started</small></a></li>`).join('')}</ol><p>To look up any of the ${WORDS.length} words on the list, use <b>Words and endings</b> at the top of the page.</p></div>`;
}
function set(s,tab){
 const tabs=s.id==='due'?'':`<div class="tbar"><div><nav class="tabs" aria-label="${s.name}">${[['learn','Learn'],['test','Test']].map(([k,t])=>`<a href="#words-${s.id}-${k}"${k===tab?' aria-current="page"':''}>${t}</a>`).join('')}</nav>${tab==='learn'?'<button id="hide" class="switch" role="switch" aria-checked="false"><span>Hide <span class="lg">the </span>answers</span><i></i></button>':''}</div></div>`;
 app.innerHTML=band(s.name,s.why,'','<a href="#words">Vocabulary</a>')+tabs+'<div class="wrap" id="tab"></div>'; const el=$('#tab');
 if(tab==='learn'){
  const k=s.kind, col=()=>chosen('show',k), n=()=>{ $('#vl').innerHTML=`<table class="vt"><thead><tr><th>Greek</th>${partsOf(k,s.items).filter(x=>col().includes(x[0])).map(x=>`<th>${x[1]}</th>`).join('')}</tr></thead><tbody>${s.items.map(x=>`<tr><th scope="row">${gk(shown(x))}${plus(x)}</th>${partsOf(k,s.items).filter(y=>col().includes(y[0])).map(([p])=>`<td><button class="k" tabindex="-1">${part(x,p)?(p==='mean'?mean(x):isEn(p)?part(x,p):gk(part(x,p))):'–'}</button></td>`).join('')}</tr>`).join('')}</tbody></table>`; const sw=$('#hide'); if(sw.getAttribute('aria-checked')==='true')sw.click(); };
  el.innerHTML=`${partPick('show',k,'Show',s.items)}<p id="hint" role="status">${s.items.length} words. Read them, then cover the answers and test yourself.</p><div class="scroll" id="vl"></div><div class="bar"><a class="main" href="#words-${s.id}-test">Test these</a></div>`;
  hider($('#hide'),el,'.k','Say each answer, then tap the gap to check.'); n(); onParts(el,n);
 } else { el.innerHTML='<div class="dr vset" style="margin-top:26px"></div>'; const b=$('.dr',el); s.items.length?trainer(b,s.items):b.innerHTML='<p>Nothing is due today.</p><a href="#words">All vocabulary</a>'; }
}
// A switch that covers answers (sel) inside el. Tapping one uncovers it.
function hider(sw,el,sel,say){ const was=$('#hint').textContent; let on=false; const lab=x=>on&&!x.classList.contains('show')?x.setAttribute('aria-label','Hidden, press to reveal'):x.removeAttribute('aria-label');
 sw.onclick=()=>{on=!on;el.classList.toggle('hide',on);$$(sel,el).forEach(x=>{x.classList.remove('show');x.tabIndex=on?0:-1;lab(x);});sw.setAttribute('aria-checked',on);$('#hint').textContent=on?say:was;$$('.kh',el).forEach(x=>x.style.visibility=on?'hidden':'');};
 const flip=e=>{const x=e.target.closest(sel);if(x&&on){x.classList.toggle('show');lab(x);}}; el.addEventListener('click',flip); el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('i.en'))flip(e);}); }
let jump='', spy=null;
document.addEventListener('click',e=>{const a=e.target.closest('[data-to]');if(a)jump=a.dataset.to;});
const ACTS={pick:'Choose',who:'Who is it?',case:'Which case?',spot:'Which tense?',sent:'Sentences',into:'Into Greek',story:'Story',exam:'Exam questions'};
function topic(T,tab){
 const side=tab==='recap'?'<button id="hide" class="switch" role="switch" aria-checked="false"><span>Hide <span class="lg">the </span>answers</span><i></i></button>':'';
 app.innerHTML=band(T.name,T.lead,'',T.crumb)+`<div class="tbar"><div><nav class="tabs" aria-label="${T.name}">${['learn','recap','test'].map(t=>`<a href="#${T.id}-${t}"${t===tab?' aria-current="page"':''}>${t[0].toUpperCase()+t.slice(1)}</a>`).join('')}</nav>${side}</div></div><div class="wrap" id="tab"></div>`;
 const el=$('#tab'), up=all.filter(t=>TOPICS[t[0]]), d=()=>data[T.id]||{}, m=k=>({get:i=>d()[k]?.[i],set:(i,v)=>save(T.id,{[k]:{...d()[k],[i]:v}})});
 if(tab==='learn'){ // the whole topic on one page, with a menu that follows the reader
  const S=T.sections;
  el.innerHTML=`<div class="learn"><nav class="toc" aria-label="On this page">${S.map(x=>`<button data-s="${x.id}">${x.nav}</button>`).join('')}</nav><div class="body">${S.map(x=>`<section id="s-${x.id}" tabindex="-1">${x.html}</section>`).join('')}<div class="bar" id="end"><a class="main" href="#${T.id}-test">Test yourself</a><button id="rd" aria-pressed="${!!d().learn}">${d().learn?'Marked as read':'Mark as read'}</button></div></div></div>`;
  $$('[data-learn]',el).forEach(x=>learnTables(x,()=>save(T.id,{wrote:true}))); $$('[data-parts]',el).forEach(x=>lcParts(x,x.dataset.parts,{}));
  $('#rd').onclick=()=>{save(T.id,{learn:!d().learn});$('#rd').textContent=d().learn?'Marked as read':'Mark as read';$('#rd').setAttribute('aria-pressed',!!d().learn);};
  const nav=$('.toc'), bs=$$('button',nav), at=b=>$('#s-'+b.dataset.s), row=()=>getComputedStyle(nav).flexDirection==='row', under=()=>$('.tbar').offsetHeight+(row()?nav.offsetHeight:0);
  const to=(id,b)=>{const s=$('#s-'+id);if(!s)return;scrollTo({top:s.getBoundingClientRect().top+scrollY-under()-12,behavior:b});};
  nav.onclick=e=>{const b=e.target.closest('button');if(b)to(b.dataset.s,smooth);};
  let was=null; spy=()=>{const y=under()+90;let on=bs[0];for(const b of bs)if(at(b).getBoundingClientRect().top<y)on=b;if(on===was)return;was=on;bs.forEach(b=>b===on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));if(row())nav.scrollTo({left:on.offsetLeft-nav.offsetLeft-16});}; spy();
  if(jump){const j=jump;jump='';setTimeout(()=>to(j,'auto'),30);}
 } else if(tab==='recap'){
  el.innerHTML=`<p id="hint" role="status">Read it through, then hide the answers and see what you remember.</p><div class="rc2">${T.table?`<div>${DIAGRAM.table(T.table)}</div>`:''}<div>${T.rec.map(([h,L])=>`<section><h2>${h}</h2><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('')}</div></div>`;
  hider($('#hide'),el,'.k,.et i.en','Say each answer, then tap the gap to check.');
 } else { // one activity at a time
  const A=[T.pick&&'pick',T.mixed?'spot':whoIds(T).length&&'who',T.forms&&'case',T.sentences&&'sent',T.into&&'into',T.story&&'story',T.exam&&'exam'].filter(Boolean); el.className='wrap test'; el.innerHTML=`<div class="pick act" role="group" aria-label="Activity">${A.map(a=>`<button data-a="${a}">${ACTS[a]}</button>`).join('')}</div><div id="act"></div>${T.exam||T.story||T.into?'<p><a href="#guide">How each question works</a></p>':''}<section id="rts"></section>`; pages.ratings($('#rts'),T.id,up[up.findIndex(t=>t[0]===T.id)+1]);
  const go=a=>{ $$('.act button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===a)); const box=$('#act'); box.innerHTML=`${a==='story'?`<h2>${T.story.title}</h2><p>${T.story.intro}</p>`:''}<div class="${a==='exam'?'':'dr'}"></div>`; const x=box.lastElementChild;
   if(a==='who') who(x,T,{best:()=>d().who,keep:n=>save(T.id,{who:Math.max(d().who??0,n)})});
   if(a==='case') caseq(x,T,{best:()=>d().case,keep:n=>save(T.id,{case:Math.max(d().case??0,n)})});
   if(a==='pick') choose(x,T.pick,{best:()=>d().pick,keep:n=>save(T.id,{pick:Math.max(d().pick??0,n)})});
   if(a==='into') sentences(x,T.into,{...m('into'),into:true});
   if(a==='spot') spot(x,T.drill,{best:()=>d().spot,keep:n=>save(T.id,{spot:Math.max(d().spot??0,n)})});
   if(a==='sent') sentences(x,T.sentences,m('sent')); if(a==='story') sentences(x,T.story.lines,m('story'));
   if(a==='exam'){ const u=document.createElement('details'); u.className='eng'; u.innerHTML=`<summary>The story these questions use</summary><ol class="gk" lang="grc">${T.story.lines.map(l=>`<li>${l[0]}</li>`).join('')}</ol>`; box.prepend(u); u.open=true; examqs(x,T.qs,m('exam')); } };
  $('.act').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.a);}; go(A[0]);
 }
}
const seen={}; let here='';
function route(){
 spy=null; const h=location.hash.slice(1).replace(/^(weak|strong)(?=-)/,'aorist'), m=h.match(/^(words-)?(.+)-(learn|recap|test)$/);
 const s=m&&m[1]&&(m[2]==='due'?{id:'due',name:'Words to go over today',why:'Type each meaning. Miss one and it comes back tomorrow.',items:due()}:SETS.find(x=>x.id===m[2])), T=m&&!m[1]&&TOPICS[m[2]];
 const E=EMERGENCY.find(x=>'emergency-'+x.id===h), P={guide:'Exam guide',emergency:'Emergency course',checklist:'Specification',practice:'Exam practice',quickfire:'Quick-fire questions'}[h]; const sec=T?all.find(x=>x[0]===T.id)[3]:''; if(sec) app.dataset.sec=sec; else delete app.dataset.sec;
 $$('#top nav a').forEach(a=>a.removeAttribute('aria-current'));
 if(T) topic(T,m[3]); else if(s){ $('#nav-words').setAttribute('aria-current','page'); set(s,m[3]==='recap'?'learn':m[3]); } else if(h==='words'){ $('#nav-words').setAttribute('aria-current','page'); words(); } else if(E){ $('#nav-emergency').setAttribute('aria-current','page'); spy=pages.stop(E); } else if(['guide','emergency','checklist','practice','quickfire'].includes(h)){ $('#nav-'+(h==='quickfire'?'words':h)).setAttribute('aria-current','page'); const j=jump; if(h==='guide')jump=''; spy=pages[h](j)||null; } else { $('#nav-map').setAttribute('aria-current','page'); map(); }
 document.title=(T?T.name+' · ':E?E.name+' · ':P?P+' · ':s?s.name+' · ':h==='words'?'Vocabulary · ':'')+'Classical Greek J292'; here=h;
}
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, ICON={sun:icon('M12 7.500a4.500 4.500 0 1 0 0 9a4.500 4.500 0 0 0 0-9M12 1.500V4M12 20v2.500M1.500 12H4M20 12h2.500M4.600 4.600l1.700 1.700M17.700 17.700l1.700 1.700M4.600 19.400l1.700-1.700M17.700 6.300l1.700-1.700'),moon:icon('M20.500 14.500A9 9 0 1 1 9.500 3.500a7 7 0 0 0 11 11z'),grow:icon('M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6'),shrink:icon('M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6')};
const th=$('#theme'), root=document.documentElement, night=matchMedia('(prefers-color-scheme:dark)'), dark=()=>root.dataset.theme?root.dataset.theme==='dark':night.matches;
const theme=()=>{ if(data.prefs.theme) root.dataset.theme=data.prefs.theme; const to=dark()?'Light mode':'Dark mode'; th.innerHTML=ICON[dark()?'sun':'moon']; th.title=to; th.setAttribute('aria-label',to); };
th.hidden=false; th.onclick=()=>{ save('prefs',{theme:dark()?'light':'dark'}); theme(); }; night.addEventListener('change',theme); theme();
const fs=$('#full'); if(document.fullscreenEnabled){ fs.hidden=false; fs.onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();p?.catch(()=>{fs.hidden=true;});}; const lab=()=>{const on=document.fullscreenElement,t=on?'Exit full screen':'Full screen';fs.innerHTML=ICON[on?'shrink':'grow'];fs.title=t;fs.setAttribute('aria-label',t);}; lab(); document.addEventListener('fullscreenchange',lab); }
addEventListener('scroll',()=>{ if(location.hash.slice(1)===here) seen[here]=scrollY; spy?.(); },{passive:true});
let back=false, clicked=false; addEventListener('popstate',()=>{ back=!clicked; });
document.addEventListener('click',e=>{ clicked=!!e.target.closest('a[href^="#"]'); if(clicked) setTimeout(()=>clicked=false,80); },true);
addEventListener('hashchange',()=>{ const base=h=>h.replace(/-(learn|recap|test)$/,''), old=here, now=location.hash.slice(1), prev=seen[old]||0, y=seen[now], j=jump; route(); if(j) return;
 const b=$('.band'), to=back?y||0:old!==now&&base(old)===base(now)?y??Math.min(prev,b.offsetTop+b.offsetHeight):0; back=false; scrollTo(0,to); if(to) setTimeout(()=>{ if(location.hash.slice(1)===now) scrollTo(0,to); },70); });
route();
}
