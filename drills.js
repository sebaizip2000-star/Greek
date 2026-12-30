// The practice on each Test tab and the vocabulary trainer. Each function draws into el; keep(score) saves the best score.
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const any=a=>a[Math.random()*a.length|0];
const {data,save}=Store;
// Accents and breathings are never marked. An iota subscript is, but only as a reminder.
const bare=s=>s.normalize('NFD').replace(/[\u0300-\u0344\u0346-\u036f]/g,'').replace(/ς/g,'σ').toLowerCase().trim(), noIota=s=>bare(s).replace(/\u0345/g,'');
const LAT={a:'α',b:'β',g:'γ',d:'δ',e:'ε',z:'ζ',h:'η',q:'θ',i:'ι',k:'κ',l:'λ',m:'μ',n:'ν',c:'ξ',x:'χ',o:'ο',p:'π',r:'ρ',s:'σ',t:'τ',u:'υ',f:'φ',y:'ψ',w:'ω'};
const toGreek=s=>s.toLowerCase().replace(/[a-z]/g,c=>LAT[c]||c).replace(/ς(?=\p{L})/gu,'σ').replace(/σ(?!\p{L})/gu,'ς');
const greekBox=i=>i.addEventListener('input',()=>{const at=i.selectionStart,v=toGreek(i.value);if(v!==i.value){i.value=v;i.setSelectionRange(at,at);}});

// ---- Which form is this? Greek in, tense, person and number out. The answer is then shown in its full table.
function spot(el,verbs,o){
 const TEN=['present','imperfect','aorist'], N=10; let run;
 const make=()=>{const v=verb(any(verbs)),t=any(['present','imperfect','imperfect','aorist','aorist','aorist']),i=Math.random()*6|0;return {v,t,i};};
 const intro=()=>{el.innerHTML=`<p>You see one form. Say which tense, person and number it is. When you answer, you’ll see where it sits in its table.${o.best()!=null?` Your best is <b>${o.best()} out of ${N}</b>.`:''}</p><button class="main" id="sp-go">Start: ${N} forms</button>`;$('#sp-go').onclick=()=>{run={n:0,ok:0,seen:new Set(),again:[]};ask();};};
 const next=()=>{if(run.again.length&&run.n-run.again[0].at>=3)return run.again.shift().f;let f;do f=make();while(run.seen.has(plain(f.v[f.t][f.i])));return f;};
 const ask=()=>{const f=next(),{v,t}=f,form=plain(v[t][f.i]).replace('(ν)',Math.random()<.5?'ν':'');run.seen.add(plain(v[t][f.i]));
  const fits=[];for(const T of TEN)v[T].forEach((c,i)=>{if(plain(c)===plain(v[t][f.i]))fits.push([T,i]);}); // ἔλυον is both “I” and “they”
  const ax=[['Tense',TEN.map(x=>[x,x])],['Person',[[0,'1st (I, we)'],[1,'2nd (you)'],[2,'3rd (he, she, they)']]],['Number',[[0,'singular'],[3,'plural']]]], pick=[];
  el.innerHTML=`<div class="track"><i style="width:${run.n/N*100}%"></i></div><p class="pts">${run.n+1} of ${N} · from ${gk(v.g)}, ${v.base}</p><span class="gk big" lang="grc">${form}</span>${ax.map(([n,c],a)=>`<div class="ax"><span>${n}</span><div class="pick" data-a="${a}" role="group" aria-label="${n}">${c.map(([k,l])=>`<button data-k="${k}" aria-pressed="false">${l}</button>`).join('')}</div></div>`).join('')}<div class="ctl"><button class="main" id="sp-ok" disabled>Check</button></div><div id="sp-fb" aria-live="polite"></div>`;
  el.onclick=e=>{const b=e.target.closest('.pick button');if(!b||b.disabled)return;const a=+b.parentNode.dataset.a;pick[a]=b.dataset.k;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));$('#sp-ok').disabled=[0,1,2].some(i=>pick[i]==null);};
  $('#sp-ok').onclick=()=>{
   const key=([T,i])=>[T,String(i%3),i>2?'3':'0'], score=k=>k.filter((x,i)=>x===pick[i]).length, best=fits.map(key).sort((x,y)=>score(y)-score(x))[0], ok=score(best)===3;
   $$('.pick',el).forEach((g,a)=>$$('button',g).forEach(b=>{b.disabled=true;if(b.dataset.k===best[a])b.classList.add('right');else if(b.dataset.k===pick[a])b.classList.add('wrong');}));
   run.n++;if(ok)run.ok++;else run.again.push({f,at:run.n});
   const c=v[t][f.i], how={present:`There is no augment, so it is present.`,imperfect:`It has the augment and the same stem as the present ${gk(v.g)}, so it is imperfect.`,aorist:`It has the augment, and ${v.why}. That makes it aorist.`}[t], two=fits.length>1;
   $('#sp-ok').parentNode.remove();
   $('#sp-fb').innerHTML=`<div class="after"><div><p><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span> <span class="et">${`<span class="gk" lang="grc" style="font-size:24px">${parts(c)}</span>`}</span></p><p>${greek(how)}</p><p>${two?`${greek('The ending -ον')} is both “I” and “they”, so either is right here. In a passage, look for the subject.`:`${greek(`The ending -${c.split('|')[2]}`)} is “${WHO[f.i]}”.`}</p><p>So it means <b>${fits.map(([T,i])=>english(v,T,i)).join('</b> or <b>')}</b>.</p><button class="main" id="sp-nx">${run.n<N?'Next form':'See your score'}</button></div><div class="scroll">${endings({kind:'v',cols:TEN.map(T=>[T[0].toUpperCase()+T.slice(1),v[T]])},fits.map(([T,i])=>TEN.indexOf(T)+PERSONS[i][0]),true)}</div></div>`;
   $('#sp-nx').onclick=()=>run.n<N?ask():end();$('#sp-nx').focus({preventScroll:true});};
 };
 const end=()=>{el.onclick=null;o.keep(run.ok);el.innerHTML=`<p class="stem" style="font-size:21px;font-weight:700">You got ${run.ok} out of ${N}.</p><p>${run.ok===N?'Every one right.':run.ok>6?'Nearly there. Go again, and the forms will be different.':'Look back at the three checks, then go again.'}</p><div class="ctl"><button class="main" id="sp-ag">Go again</button><a href="#past-learn" data-to="checks">The three checks</a></div>`;$('#sp-ag').onclick=()=>{run={n:0,ok:0,seen:new Set(),again:[]};ask();};};
 intro();
}

// ---- Who is doing it? One tense only: a form in, a person out, then its place in that tense's table.
function who(el,T,o){
 const N=8, t=T.tense, tab=byId(T.table); let run;
 const start=()=>{run={n:0,ok:0,seen:new Set()};ask();};
 const intro=()=>{el.innerHTML=`<p>${N} forms, all ${tab.name.toLowerCase()}. Say who is doing it.${o.best()!=null?` Your best is <b>${o.best()} out of ${N}</b>.`:''}</p><button class="main" id="wh-go">Start</button>`;$('#wh-go').onclick=start;};
 const ask=()=>{let v,i;do{v=verb(any(T.drill));i=Math.random()*6|0;}while(run.seen.has(plain(v[t][i])));const c=v[t][i],form=plain(c).replace('(ν)','');run.seen.add(plain(c));const fits=v[t].map((x,j)=>x===c?j:-1).filter(j=>j>=0);
  el.innerHTML=`<div class="track"><i style="width:${run.n/N*100}%"></i></div><p class="pts">${run.n+1} of ${N} · from ${gk(v.g)}, ${v.base}</p><span class="gk big" lang="grc">${form}</span><div class="pick six" role="group" aria-label="Who">${WHO.map((w,j)=>`<button data-i="${j}" aria-pressed="false">${w}</button>`).join('')}</div><div id="wh-fb" aria-live="polite"></div>`;
  $('.six',el).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=fits.includes(+b.dataset.i);b.setAttribute('aria-pressed','true');$$('.six button',el).forEach(x=>{x.disabled=true;if(fits.includes(+x.dataset.i))x.classList.add('right');});if(!ok)b.classList.add('wrong');run.n++;if(ok)run.ok++;
   $('#wh-fb').innerHTML=`<div class="after"><div><p><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span></p><p><b>${fits.map(j=>english(v,t,j)).join('</b> or <b>')}</b></p>${fits.length>1?`<p>${greek('The ending -ον')} is both, so either is right here.</p>`:''}<button class="main" id="wh-nx">${run.n<N?'Next':'See your score'}</button></div><div>${endings({kind:'v',cols:[[tab.name,v[t]]]},fits.map(j=>'0'+PERSONS[j][0]),true)}</div></div>`;
   $('#wh-nx').onclick=()=>run.n<N?ask():end();$('#wh-nx').focus({preventScroll:true});};};
 const end=()=>{o.keep(run.ok);el.innerHTML=`<p style="font-size:21px;font-weight:700">You got ${run.ok} out of ${N}.</p><button class="main" id="wh-go">Go again</button>`;$('#wh-go').onclick=start;};
 intro();
}

// ---- Look, cover, write, check. rows: [label, start of the word, what to write]. Six rows are learnt as three, three, then all six.
function lcwc(el,rows,o){
 const n=rows.length, rounds=n>4?[rows.slice(0,3),rows.slice(3),rows]:[rows]; let r=0, set=rounds[0], missed=[];
 const names=n>4?[o.half?.[0]||'First three',o.half?.[1]||'The rest',o.half?.[2]||`All ${n} from memory`]:['All of them'];
 const head=k=>`<div class="lch"><b>${names[r]}</b><ol>${['Look','Cover and write','Check'].map((x,i)=>`<li${i===k?' aria-current="step"':''}>${x}</li>`).join('')}</ol></div>`;
 const line=(x,cell,c='')=>`<tr class="${c}"><th scope="row">${greek(x[0])}</th><td class="gk" lang="grc">${x[1]}${cell}</td></tr>`;
 const goal=x=>`<i class="en">${x[2]}</i>`;
 const focus=b=>b.focus({preventScroll:true});
 const look=()=>{el.innerHTML=`${head(0)}<table class="et lct"><tbody>${set.map(x=>line(x,goal(x),missed.includes(x)?'mis':'')).join('')}</tbody></table><p class="tip">${missed.length?'Look hardest at the ones marked.':'Read each one aloud. Take as long as you like.'}</p><button class="main" data-go>Cover it</button>`;$('[data-go]',el).onclick=write;};
 const write=()=>{el.innerHTML=`${head(1)}<form><table class="et lct"><tbody>${set.map((x,i)=>line(x,`<input data-i="${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${x[0].replace(/<[^>]+>/g,'')}">`)).join('')}</tbody></table><div class="keys" aria-label="Greek letters">${[...(o.keys||'αειοηωυμνσςτ')].map(k=>`<button type="button" class="gk" tabindex="-1">${k}</button>`).join('')}<button type="button" tabindex="-1" data-del aria-label="Delete">⌫</button></div><p class="tip">Your keyboard types Greek here: h is η, w is ω${o.keys?', q is θ, f is φ, x is χ':''}. Leave out accents.</p><div class="ctl"><button class="main">Check</button><button type="button" data-back>Look again</button></div></form>`;
  const I=$$('input',el);let cur=I[0];I.forEach((x,i)=>{greekBox(x);x.onfocus=()=>cur=x;x.onkeydown=e=>{if(e.key==='Enter'&&I[i+1]){e.preventDefault();I[i+1].focus();}};});focus(I[0]);
  const K=$('.keys',el);K.onmousedown=e=>e.preventDefault();K.onclick=e=>{const b=e.target.closest('button');if(b)cur.value=toGreek(b.hasAttribute('data-del')?cur.value.slice(0,-1):cur.value+b.textContent);};
  $('[data-back]',el).onclick=look;$('form',el).onsubmit=e=>{e.preventDefault();check(I.map(x=>x.value));};};
 const check=got=>{const ok=set.map((x,i)=>[x[2].replace('(ν)',''),x[2].replace('(ν)','ν')].map(noIota).includes(noIota(got[i].replace(/[()]/g,''))));missed=set.filter((x,i)=>!ok[i]);
  const last=r===rounds.length-1, more=missed.length;
  el.innerHTML=`${head(2)}<table class="et lct"><tbody>${set.map((x,i)=>line(x,`${goal(x)} <small>${ok[i]?'<span class="good">✓</span>':`<span class="miss">✗</span> ${got[i].trim()?`you wrote ${gk(bare(got[i]).replace(/σ(?!\p{L})/gu,'ς').replace(/[^\p{L}]/gu,''))}`:'left blank'}`}</small>`,ok[i]?'':'mis')).join('')}</tbody></table><p role="status"><span class="${more?'miss':'good'}">${more?`${set.length-more} of ${set.length}.`:'All right.'}</span> ${more?'Look again, then have another go.':last?'You know this one.':''}</p><div class="ctl"><button class="main" data-go>${more?'Look again':last?'Do it again':'Next: '+names[r+1].toLowerCase()}</button></div>`;
  if(!more&&last)o.done?.();
  $('[data-go]',el).onclick=()=>{if(!more){missed=[];r=last?rounds.length-1:r+1;set=rounds[r];last||r===rounds.length-1&&n>4?write():look();}else look();};focus($('[data-go]',el));};
 look();
}
const lcTable=(el,id,o)=>{const t=byId(id);lcwc(el,PERSONS.map(([,n],i)=>{const [a,s,e]=t.cols[0][1][i].split('|');return [n,`<i class="au">${a}</i><i class="ste">${s}</i>`,e];}),{half:['Singular','Plural','All six'],...o});};
const lcParts=(el,s,o)=>lcwc(el,s.split('; ').map(x=>{const [g,a,m]=x.split('=');return [`${g} <small>${m}</small>`,'',a];}),{keys:'αβγδεηθικλμνοπρσςτυφχω',...o});

// ---- Sentences and stories. Tap a word for its meaning; your own translation, then ours.
const GLOSS={τὰ:'ὁ, ἡ, τό: the (accusative neuter plural)',διὰ:'διὰ τί; why?',τί:'διὰ τί; why?',ἀεὶ:'ἀεί: always',πολλοὺς:'πολλοί, πολλαί, πολλά: many',τις:'τις, τι: a certain (after a noun)',τῇ:'ὁ, ἡ, τό: the (dative feminine singular)',τὴν:'ὁ, ἡ, τό: the (accusative feminine singular)',τὸν:'ὁ, ἡ, τό: the (accusative masculine singular)',τοῦ:'ὁ, ἡ, τό: of the (genitive masculine singular)',τοὺς:'ὁ, ἡ, τό: the (accusative masculine plural)',ὁ:'ὁ, ἡ, τό: the (nominative masculine singular)',οἱ:'ὁ, ἡ, τό: the (nominative masculine plural)',μὲν:'μέν … δέ: on the one hand … on the other (often just “and” or “but”)',δὲ:'δέ: but, and (always second in its phrase)',εἰς:'εἰς + accusative: into, to',ἐν:'ἐν + dative: in',καὶ:'καί: and'};
const HEADS={πολλάκις:'πολλάκις',ἐπιστολὰς:'ἐπιστολή',δούλους:'δοῦλος',ὅπλα:'ὅπλα',λόγους:'λόγος',στρατιώτης:'στρατιώτης',λίθον:'λίθος',ὕλην:'ὕλη',δοῦλός:'δοῦλος',δοῦλος:'δοῦλος',δοῦλον:'δοῦλος',ἵππον:'ἵππος',στρατιῶται:'στρατιώτης',στρατιώτας:'στρατιώτης',πύλην:'πύλη',ξένου:'ξένος',φωνὴν:'φωνή',πολῖται:'πολίτης',λίθους:'λίθος',στρατηγὸς:'στρατηγός',ἐπιστολὴν:'ἐπιστολή',ἄγγελον:'ἄγγελος',εὐθὺς:'εὐθύς',χρυσὸν:'χρυσός',οἰκίᾳ:'οἰκία',ὕλῃ:'ὕλη',δεσπότης:'δεσπότης',διώκειν:'διώκω',τέλος:'τέλος',νῆσον:'νῆσος',νῦν:'νῦν',οὖν:'οὖν',φυλάσσουσιν:'φυλάσσω'};
function gloss(w){ if(GLOSS[w]) return GLOSS[w]; let h=HEADS[w]; if(!h){ const v=VERBS.find(v=>['imperfect','aorist'].some(t=>v[t].some(c=>{const p=plain(c);return p.replace('(ν)','')===w||p.replace('(ν)','ν')===w;}))); h=v&&v.g; } const x=WORDS.find(x=>x.h===h); return x?`${x.g}: ${x.m}`:''; } // the verb’s dictionary form only: working out the tense is the exercise
function sentences(el,list,o){
 let i=Math.max(0,list.findIndex((_,k)=>o.get(k)==null));
 const draw=()=>{const [g,en,why]=list[i];el.innerHTML=`<p class="pts">Sentence ${i+1} of ${list.length}. Tap a word to look it up.</p><p class="g gk" lang="grc">${g.replace(/[\u0300-\u036f\u0370-\u037d\u037f-\u03ff\u1f00-\u1fff’]+/g,m=>`<button class="w" aria-expanded="false">${m}</button>`)}</p><p class="gl" hidden aria-live="polite"></p><textarea aria-label="Your translation" placeholder="Your translation"></textarea><button class="main" data-show>Check</button><div class="mod" hidden></div>`;
  $('[data-show]',el).onclick=e=>{e.target.remove();const m=$('.mod',el);m.hidden=false;m.innerHTML=`<p class="t">${en}</p><p>${inline(why)}</p><div class="self" role="group" aria-label="How did you do?">${['Got it','Small slip','Missed it'].map((t,k)=>`<button data-r="${k}">${t}</button>`).join('')}</div>`;};};
 el.onclick=e=>{const w=e.target.closest('.w'),r=e.target.closest('[data-r]');
  if(w){const p=$('.gl',el),on=w.getAttribute('aria-expanded')==='true';$$('.w',el).forEach(x=>x.setAttribute('aria-expanded','false'));p.hidden=on;if(!on){w.setAttribute('aria-expanded','true');p.innerHTML=greek(gloss(w.textContent)||'Not on the list.');}}
  if(r){o.set(i,+r.dataset.r);i++;if(i<list.length)draw();else{const ok=list.filter((_,k)=>o.get(k)===0).length;el.innerHTML=`<p style="font-size:21px;font-weight:700">Done. You got ${ok} of ${list.length} exactly right.</p><button class="main" data-re>Go through them again</button>`;$('[data-re]',el).onclick=()=>{i=0;draw();};}}};
 draw();
}

// ---- Exam-style questions with tickable marks
function examqs(el,qs,o){
 let n=0;const F=qs.map(q=>({...q,parts:q.parts.map(p=>({...p,id:n++}))}));
 el.innerHTML=F.map(q=>`<div class="eq"><h3>${inline(q.title)}</h3><p>${inline(q.intro)}</p>${q.parts.map((p,j)=>`<div class="part" data-id="${p.id}"><p><span class="mk">${p.m.length} mark${p.m.length>1?'s':''}</span><b>(${'abcdefg'[j]})</b> ${inline(p.q)}</p><textarea class="ans1" style="min-height:48px" aria-label="Your answer" placeholder="Your answer"></textarea><button data-open aria-expanded="false">Show the answer</button><div class="sch" hidden><p><b>${inline(p.a)}</b></p>${p.m.map((m,k)=>`<label><input type="checkbox" data-k="${k}"${(o.get(p.id)||[]).includes(k)?' checked':''}> <span>${inline(m)}</span></label>`).join('')}${p.w?`<p>${inline(p.w)}</p>`:''}</div></div>`).join('')}</div>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-open]');if(!b)return;const s=b.nextElementSibling;s.hidden=!s.hidden;b.textContent=s.hidden?'Show the answer':'Hide the answer';b.setAttribute('aria-expanded',!s.hidden);};
 el.onchange=e=>{const p=e.target.closest('.part');if(p&&e.target.matches('[type=checkbox]'))o.set(+p.dataset.id,$$('input:checked',p).map(x=>+x.dataset.k));};
}

// ---- Vocabulary trainer. New words are shown a few at a time, then each word is asked once, on one screen, for whichever parts are chosen.
// A word you miss comes back once more. After that it returns after 1, 3, 7, 16 and 35 days.
const GAPS=[0,1,3,7,16,35], today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const wd=k=>(data.words||{})[k], allItems=SETS.flatMap(s=>s.items), due=()=>allItems.filter(x=>{const d=wd(x[0]);return d&&d.d<=today();});
const mean=x=>part(x,'mean');
const typed=s=>s.toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim().replace(/^(i|to|a|an|the) /,'');
const right=(x,p,s)=>{ if(p==='mean') return x[1].split(',').includes(typed(s)); const all=p==='fut'?x[3].split(' ')[0].split('/'):[part(x,p)]; return all.some(a=>noIota(a)===noIota(s)); };
// Which parts are chosen, for showing (mode "show") or testing ("test"). Kept between visits.
const chosen=(mode,k)=>data.prefs[mode+k]||(mode==='show'?['mean']:['mean']);
const partPick=(mode,k,say)=>`<div class="parts" data-mode="${mode}" data-kind="${k}"><span>${say}</span><div class="pick" role="group" aria-label="${say}">${PARTS[k].map(([p,n])=>`<button data-p="${p}" aria-pressed="${chosen(mode,k).includes(p)}">${n}</button>`).join('')}</div></div>`;
function onParts(el,then){ el.addEventListener('click',e=>{const b=e.target.closest('.parts button');if(!b)return;const w=b.closest('.parts'),{mode,kind}=w.dataset,p=b.dataset.p,now=chosen(mode,kind),next=PARTS[kind].map(x=>x[0]).filter(x=>x===p?!now.includes(p):now.includes(x));if(!next.length)return;save('prefs',{[mode+kind]:next});$$('button',w).forEach(x=>x.setAttribute('aria-pressed',next.includes(x.dataset.p)));then();}); }
function trainer(el,items){
 const kinds=[...new Set(items.map(kindOf))], ask=x=>chosen('test',kindOf(x)).filter(p=>part(x,p));
 const intro=()=>{const L=items.filter(x=>ask(x).length), q=L.length;el.innerHTML=`${kinds.map(k=>partPick('test',k,kinds.length>1?(k==='v'?'Verbs, test my':'Nouns, test my'):'Test my')).join('')}<p>${q} word${q===1?'':'s'}, one question each.</p><button class="main" id="tg">Start</button>`;$('#tg').onclick=()=>run(L);};
 onParts(el,intro);
 const run=L=>{
  const fresh=L.filter(x=>!wd(x[0])), q=shuffle(L.filter(x=>wd(x[0]))).map(x=>({x}));
  for(let i=0;i<fresh.length;){const left=fresh.length-i,n=left<=6?left:5,g=fresh.slice(i,i+n);i+=n;q.push({look:g},...shuffle(g).map(x=>({x})));}
  const N=L.length; let done=0; const miss=[];
  const bar=()=>`<div class="track"><i style="width:${done/N*100}%"></i></div>`;
  const go=()=>{const s=q[0];if(!s)return end();s.look?look(s.look):test(s);};
  const look=g=>{el.innerHTML=`${bar()}<p class="pts">New words: read these, then you’ll be asked each one once</p><div class="scroll"><table class="vt"><tbody>${g.map(x=>`<tr><th scope="row">${gk(x[0])}</th>${ask(x).map(p=>p==='mean'?`<td><b>${mean(x)}</b></td>`:`<td>${gk(part(x,p))}</td>`).join('')}<td class="hk">${inline(x[2])}</td></tr>`).join('')}</tbody></table></div><button class="main" id="tn">Ready</button>`;$('#tn').onclick=()=>{q.shift();go();};$('#tn').focus({preventScroll:true});};
  const test=s=>{const x=s.x,P=ask(x),nm=Object.fromEntries(PARTS[kindOf(x)]);
   el.innerHTML=`${bar()}<p class="pts">${s.again?'Once more':`${done+1} of ${N}`}</p><span class="gk big" lang="grc">${x[0]}</span><form class="tq">${P.map(p=>`<label><span>${nm[p]}</span><input data-p="${p}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"${p==='mean'?'':' class="gk" lang="grc"'}><em></em></label>`).join('')}${P.some(p=>p!=='mean')?'<p class="tip">Your keyboard types Greek in the Greek boxes: h is η, w is ω, q is θ, f is φ, x is χ, y is ψ, c is ξ. Leave out accents.</p>':''}<button class="main">Check</button></form><div id="tf" aria-live="polite"></div>`;
   const I=$$('input',el);I.forEach((i,n)=>{if(i.dataset.p!=='mean')greekBox(i);i.onkeydown=e=>{if(e.key==='Enter'&&I[n+1]){e.preventDefault();I[n+1].focus();}};});I[0].focus({preventScroll:true});
   $('form',el).onsubmit=e=>{e.preventDefault();let ok=true;for(const i of I){const p=i.dataset.p,r=right(x,p,i.value);if(!r)ok=false;i.className+=r?' right':' wrong';i.disabled=true;i.nextElementSibling.innerHTML=p==='mean'?(r?'':mean(x)):r&&bare(part(x,p))===bare(i.value)?'':gk(part(x,p));}
    $('form button',el).remove();$('.tip',el)?.remove();
    $('#tf').innerHTML=`<p><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span></p>${ok?'':`<p class="hook">${inline(x[2])}</p>`}<div class="ctl"><button class="main" id="tn">Next</button>${ok?'':'<button id="tr">I was right</button>'}</div>`;
    const next=ok=>{q.shift();if(!s.again){done++;const d=wd(x[0]),b=ok?Math.min(5,(d?.b||0)+1):1;save('words',{[x[0]]:{b,d:today()+GAPS[b]}});if(!ok){miss.push(x);q.splice(Math.min(3,q.length),0,{x,again:true});}}go();};
    $('#tn').onclick=()=>next(ok);if($('#tr'))$('#tr').onclick=()=>next(true);$('#tn').focus({preventScroll:true});};};
  const end=()=>{el.innerHTML=`<p style="font-size:21px;font-weight:700">Done. ${N-miss.length} of ${N} first time.</p>${miss.length?`<p>To look at again:</p><ul>${miss.map(x=>`<li>${gk(x[0])}: ${mean(x)}</li>`).join('')}</ul>`:''}<p>They’ll come back tomorrow, then less and less often.</p><button class="main" id="ta">Test something else</button>`;$('#ta').onclick=intro;};
  go();};
 intro();
}
