{
const app=$('#app'), all=COURSE.flatMap(c=>c[2]), smooth=matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
Store.start(['prefs','words',...all.map(t=>t[0])],t=>$('#saved').textContent=t,()=>route());
const MEANDER='<svg class="meander" viewBox="0 0 300 100" aria-hidden="true"><path d="M0 85H60V15H15V60H37V38M75 85H135V15H90V60H112V38M150 85H210V15H165V60H187V38M225 85H285V15H240V60H262V38M60 85H75M135 85H150M210 85H225"/></svg>';
const band=(h,p,x='',crumb='')=>`<div class="band${crumb?' topic':''}"><div>${crumb?`<p class="crumb">${crumb}</p>`:''}<h1>${h}</h1><p>${p}</p>${x}${MEANDER}</div></div>`;
const status=id=>{const d=data[id]||{};return d.spot!=null?`Forms: ${d.spot}/10`:d.learn?'Read, not tested':'Ready to start';};
const learnt=s=>s.items.filter(x=>wd(x[0])).length, dueNow=()=>due().length;
function map(){
 const d=dueNow();
 app.innerHTML=band('Classical Greek revision','Read the rule, learn the endings, then use them until they stick.',`<p class="next"><a href="#past-learn">Start with: Imperfect and aorist</a><a class="alt" href="#words-verbs1-test">Learn 14 verbs</a></p>`)+
 `<div class="wrap">${d?`<div class="today"><div><h2>${d} word${d>1?'s':''} to go over today</h2><p>About ${Math.max(1,Math.round(d/6))} minute${d>9?'s':''}, before you forget them.</p></div><a class="go2" href="#words-due-test">Go over them</a></div>`:''}<p class="key2">${[1,3,6,4].map(n=>`<span data-sec="${n}"><i></i>${SECTIONS[n]}</span>`).join('')}</p>${COURSE.map(([h,p,T])=>`<section class="sec"><h2>${h}</h2><p>${p}</p><div class="tiles">${T.map(([id,sy,nm,sec])=>{const on=TOPICS[id];return `<${on?`a href="#${id}-learn"`:'div'} class="tile" data-sec="${sec}"><span class="no">${SECTIONS[sec]}</span><span class="sy">${gk(sy)}</span><span class="nm">${greek(nm)}</span><span class="st">${on?status(id):'Not written yet'}</span></${on?'a':'div'}>`;}).join('')}</div></section>`).join('')}</div>`;
}
function words(){
 app.innerHTML=band('Vocabulary','OCR’s list in small sets. Words you know come back less and less often.')+`<div class="wrap">${dueNow()?`<div class="today"><h2>${dueNow()} to go over today</h2><a class="go2" href="#words-due-test">Go over them</a></div>`:''}<ol class="stops" style="margin-top:24px">${SETS.map((s,i)=>`<li><a href="#words-${s.id}-learn"><span class="num">${i+1}</span><span><b>${s.name}</b>${s.why}</span><small>${learnt(s)} of ${s.items.length} started</small></a></li>`).join('')}</ol><p>To look up any of the ${WORDS.length} words on the list, use <b>Words and endings</b> at the top of the page.</p></div>`;
}
function set(s,tab){
 const tabs=s.id==='due'?'':`<div class="tbar"><div><nav class="tabs" aria-label="${s.name}">${[['learn','Learn'],['test','Practise']].map(([k,t])=>`<a href="#words-${s.id}-${k}"${k===tab?' aria-current="page"':''}>${t}</a>`).join('')}</nav>${tab==='learn'?'<button id="hide" class="switch" role="switch" aria-checked="false"><span>Hide <span class="lg">the </span>English</span><i></i></button>':''}</div></div>`;
 app.innerHTML=band(s.name,s.why,'','<a href="#words">Vocabulary</a>')+tabs+'<div class="wrap" id="tab"></div>'; const el=$('#tab');
 if(tab==='learn'){
  el.innerHTML=`<p id="hint" role="status">Read down the list, then hide the English and test yourself.</p><div class="scroll"><table class="vt"><thead><tr><th>Greek</th><th>Aorist</th><th>Meaning</th><th class="hk">How to remember it</th><th>Known</th></tr></thead><tbody>${s.items.map(x=>`<tr><th scope="row">${gk(x[0])}</th><td class="gk" lang="grc">${x[1]}</td><td><button class="k" tabindex="-1">${mean(x)}</button></td><td class="hk"><span class="kh">${inline(x[3])}</span></td><td><span class="lvl" role="img" aria-label="Level ${wd(x[0])?.b||0} of 5">${[1,2,3,4,5].map(i=>`<i${i<=(wd(x[0])?.b||0)?' class="on"':''}></i>`).join('')}</span></td></tr>`).join('')}</tbody></table></div><div class="bar"><a class="main" href="#words-${s.id}-test">Practise these</a>${s.topic?`<a href="#${s.topic}-learn">Notes: ${TOPICS[s.topic].name}</a>`:''}</div>`;
  hider($('#hide'),el,'.k','Say each meaning, then tap the gap to check.');
 } else { el.innerHTML='<div class="dr vset" style="margin-top:26px"></div>'; const b=$('.dr',el); s.items.length?trainer(b,s.items,{}):b.innerHTML='<p>Nothing is due today.</p><a href="#words">All vocabulary</a>'; }
}
// A switch that covers answers (sel) inside el. Tapping one uncovers it.
function hider(sw,el,sel,say){ const was=$('#hint').textContent; let on=false; const lab=x=>on&&!x.classList.contains('show')?x.setAttribute('aria-label','Hidden, press to reveal'):x.removeAttribute('aria-label');
 sw.onclick=()=>{on=!on;el.classList.toggle('hide',on);$$(sel,el).forEach(x=>{x.classList.remove('show');x.tabIndex=on?0:-1;lab(x);});sw.setAttribute('aria-checked',on);$('#hint').textContent=on?say:was;$$('.kh',el).forEach(x=>x.style.visibility=on?'hidden':'');};
 const flip=e=>{const x=e.target.closest(sel);if(x&&on){x.classList.toggle('show');lab(x);}}; el.addEventListener('click',flip); el.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('i.en'))flip(e);}); }
let jump='', spy=null;
document.addEventListener('click',e=>{const a=e.target.closest('[data-to]');if(a)jump=a.dataset.to;});
function topic(T,tab){
 const side={learn:'',recap:'<button id="hide" class="switch" role="switch" aria-checked="false"><span>Hide <span class="lg">the </span>answers</span><i></i></button>',test:`<div class="jumps">${[['t-spot','Forms'],['t-fill','Endings'],['t-sent','Sentences'],['t-exam','Exam']].map(([k,t])=>`<button data-j="${k}">${t}</button>`).join('')}</div>`}[tab];
 app.innerHTML=band(T.name,T.lead,'',T.crumb)+`<div class="tbar"><div><nav class="tabs" aria-label="${T.name}">${['learn','recap','test'].map(t=>`<a href="#${T.id}-${t}"${t===tab?' aria-current="page"':''}>${t[0].toUpperCase()+t.slice(1)}</a>`).join('')}</nav>${side}</div></div><div class="wrap" id="tab"></div>`;
 const el=$('#tab'), d=()=>data[T.id]||{};
 if(tab==='learn'){
  el.innerHTML=`<div class="learn"><nav class="toc" aria-label="On this page">${T.sections.map(x=>`<button data-s="s-${x.id}">${x.nav}</button>`).join('')}</nav><div class="body">${T.sections.map(x=>`<section id="s-${x.id}">${x.html}</section>`).join('')}<div class="bar" id="end"></div></div></div>`;
  const end=()=>{$('#end').innerHTML=`<button id="rd" aria-pressed="${!!d().learn}">${d().learn?'Marked as read':'Mark as read'}</button><a class="main" href="#${T.id}-test">Practise it</a>`;$('#rd').onclick=()=>{save(T.id,{learn:!d().learn});end();};}; end();
  const nav=$('.toc'), bs=$$('button',nav); nav.onclick=e=>{const b=e.target.closest('button');if(b)$('#'+b.dataset.s).scrollIntoView({behavior:smooth});};
  let was; spy=()=>{const y=($('.tbar').offsetHeight)+(getComputedStyle(nav).flexDirection==='row'?nav.offsetHeight:0)+90;let on=bs[0];for(const b of bs)if($('#'+b.dataset.s).getBoundingClientRect().top<y)on=b;if(on===was)return;was=on;bs.forEach(b=>b===on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));if(nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:on.offsetLeft-nav.offsetLeft-16,behavior:smooth});}; spy();
  if(jump){const j=jump;jump='';setTimeout(()=>$('#s-'+j)?.scrollIntoView(),60);}
 } else if(tab==='recap'){
  el.innerHTML=`<p id="hint" role="status">Read it through, then hide the answers and see what you remember.</p><div class="rtab">${T.endings.map(i=>DIAGRAM.table(i)).join('')}</div>${KEY}<div class="recap">${T.rec.map(([h,L])=>`<section><h2>${h}</h2><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('')}</div><div class="bar"><a class="main" href="#${T.id}-test">Practise it</a></div>`;
  hider($('#hide'),el,'.k,.et i.en','Say each answer, then tap the gap to check.');
 } else {
  el.className='wrap test'; el.innerHTML=`<section id="t-spot"><h2>Which form is this?</h2><div class="dr"></div></section><section id="t-fill"><h2>Fill in the endings</h2><div class="dr"></div></section><section id="t-sent"><h2>Sentences</h2><p>Tap any word to look it up. You get its meaning, but not its tense.</p><div id="se"></div><h2 style="margin-top:34px">${T.story.title}</h2><p>${T.story.intro}</p><div id="st"></div></section><section id="t-exam"><h2>Exam-style questions</h2><p>Write your answer first, then tick the marks you got.</p><div id="ex"></div></section>`;
  $('.jumps').onclick=e=>{const b=e.target.closest('button');if(b)$('#'+b.dataset.j).scrollIntoView({behavior:smooth});};
  spot($('#t-spot .dr'),T.drill,{best:()=>d().spot,keep:n=>save(T.id,{spot:Math.max(d().spot??0,n)})});
  fill($('#t-fill .dr'),T.endings,{done:i=>d().fill?.includes(i),keep:i=>save(T.id,{fill:[...new Set([...(d().fill||[]),i])]})});
  const m=k=>({get:i=>d()[k]?.[i],set:(i,v)=>save(T.id,{[k]:{...d()[k],[i]:v}})});
  sentences($('#se'),T.sentences,m('sent')); sentences($('#st'),T.story.lines,m('story')); examqs($('#ex'),T.qs,m('exam'));
 }
}
const seen={}; let here='';
function route(){
 spy=null; const h=location.hash.slice(1), m=h.match(/^(words-)?(.+)-(learn|recap|test)$/);
 const s=m&&m[1]&&(m[2]==='due'?{id:'due',name:'Words to go over today',why:'Type each meaning. Miss one and it comes back tomorrow.',items:due()}:SETS.find(x=>x.id===m[2])), T=m&&!m[1]&&TOPICS[m[2]];
 const sec=T?all.find(x=>x[0]===T.id)[3]:''; if(sec) app.dataset.sec=sec; else delete app.dataset.sec;
 $$('#top nav a').forEach(a=>a.removeAttribute('aria-current'));
 if(T) topic(T,m[3]); else if(s){ $('#nav-words').setAttribute('aria-current','page'); set(s,m[3]==='recap'?'learn':m[3]); } else if(h==='words'){ $('#nav-words').setAttribute('aria-current','page'); words(); } else { $('#nav-map').setAttribute('aria-current','page'); map(); }
 document.title=(T?T.name+' · ':s?s.name+' · ':h==='words'?'Vocabulary · ':'')+'Classical Greek J292'; here=h;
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
