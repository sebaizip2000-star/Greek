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
 const end=()=>{el.onclick=null;o.keep(run.ok);el.innerHTML=`<p class="stem" style="font-size:21px;font-weight:700">You got ${run.ok} out of ${N}.</p><p>${run.ok===N?'Every one right.':run.ok>6?'Nearly there. Go again, and the forms will be different.':'Look back at the three checks, then go again.'}</p><div class="ctl"><button class="main" id="sp-ag">Go again</button><a href="#past-learn" data-to="which">The three checks</a></div>`;$('#sp-ag').onclick=()=>{run={n:0,ok:0,seen:new Set(),again:[]};ask();};};
 intro();
}

// ---- Fill in a table from memory. Some gaps first, then every ending.
function fill(el,ids,o){
 let id=ids[0], all=false;
 const draw=()=>{const t=byId(id),c=t.cols[0][1],gaps=all?[0,1,2,3,4,5]:shuffle([0,1,2,3,4,5]).slice(0,3);
  el.innerHTML=`<div class="pick" id="fl-t" role="group" aria-label="Table">${ids.map(i=>`<button data-i="${i}" aria-pressed="${i===id}">${byId(i).name}${o.done(i)?' ✓':''}</button>`).join('')}</div><div class="pick" id="fl-n" role="group" aria-label="How much to fill in"><button data-n="" aria-pressed="${!all}">Three gaps</button><button data-n="1" aria-pressed="${all}">Every ending</button></div>
  <p>${gk(t.of)}, ${t.say}. Type the endings. Your ordinary keyboard types Greek here (h is η, w is ω, u is υ), and accents don’t matter.</p>
  <table class="et fill"><tbody>${PERSONS.map(([k,n],i)=>{const [a,s,e]=c[i].split('|');return `<tr${i===3?' class="pl1"':''}><th scope="row">${n}</th><td class="gk" lang="grc">${a?`<i class="au">${a}</i>`:''}<i class="ste">${s}</i>${gaps.includes(i)?`<input data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ending for ${n}">`:`<i class="en">${e}</i>`}<small></small></td></tr>`;}).join('')}</tbody></table>
  <div class="keys" id="fl-k" aria-label="Greek letters">${[...'αειοηωυμνσςτ'].map(x=>`<button class="gk" tabindex="-1">${x}</button>`).join('')}<button tabindex="-1" data-del aria-label="Delete">⌫</button></div><div class="ctl"><button class="main" id="fl-ok">Check</button><p id="fl-s" role="status"></p></div>`;
  const ins=$$('input',el);let cur=ins[0];ins.forEach((x,n)=>{greekBox(x);x.onfocus=()=>cur=x;x.onkeydown=e=>{if(e.key==='Enter')ins[n+1]?ins[n+1].focus():$('#fl-ok').click();};});
  $('#fl-k').onmousedown=e=>e.preventDefault();$('#fl-k').onclick=e=>{const b=e.target.closest('button');if(!b)return;cur.value=toGreek(b.hasAttribute('data-del')?cur.value.slice(0,-1):cur.value+b.textContent);};
  $('#fl-t').onclick=e=>{const b=e.target.closest('button');if(b){id=b.dataset.i;all=false;draw();}};
  $('#fl-n').onclick=e=>{const b=e.target.closest('button');if(b){all=!!b.dataset.n;draw();}};
  let first=true;
  $('#fl-ok').onclick=()=>{let bad=0;for(const x of ins){const e=c[+x.dataset.i].split('|')[2],w=[e.replace('(ν)',''),e.replace('(ν)','ν')].map(bare),ok=w.includes(bare(x.value.replace(/[()]/g,'')));x.className=ok?'right':'wrong';x.nextElementSibling.innerHTML=ok?'':`it is <b class="gk">-${e}</b>`;if(!ok)bad++;}
   $('#fl-s').innerHTML=bad?`<span class="miss">${ins.length-bad} of ${ins.length}.</span> Look at the answers, then type those again.`:`<span class="good">All right.</span> ${first&&all?'From memory, too.':all?'Now try it again without help.':'Now try every ending.'}`;
   if(!bad&&first&&all)o.keep(id);
   first=false;$('#fl-ok').textContent=bad?'Try those again':all?'Do it again':'Every ending';
   $('#fl-ok').onclick=bad?()=>{ins.forEach(x=>{x.nextElementSibling.innerHTML='';if(x.className==='wrong')x.value='';x.className='';});$('#fl-ok').textContent='Check';$('#fl-ok').onclick=check;ins.find(x=>!x.value)?.focus();}:()=>{all=true;draw();$('input',el).focus({preventScroll:true});};};
  const check=$('#fl-ok').onclick;};
 draw();
}

// ---- Sentences and stories. Tap a word for its meaning; your own translation, then ours.
const GLOSS={τις:'τις, τι: a certain (after a noun)',τῇ:'ὁ, ἡ, τό: the (dative feminine singular)',τὴν:'ὁ, ἡ, τό: the (accusative feminine singular)',τὸν:'ὁ, ἡ, τό: the (accusative masculine singular)',τοῦ:'ὁ, ἡ, τό: of the (genitive masculine singular)',τοὺς:'ὁ, ἡ, τό: the (accusative masculine plural)',ὁ:'ὁ, ἡ, τό: the (nominative masculine singular)',οἱ:'ὁ, ἡ, τό: the (nominative masculine plural)',μὲν:'μέν … δέ: on the one hand … on the other (often just “and” or “but”)',δὲ:'δέ: but, and (always second in its phrase)',εἰς:'εἰς + accusative: into, to',ἐν:'ἐν + dative: in',καὶ:'καί: and'};
const HEADS={δοῦλός:'δοῦλος',δοῦλος:'δοῦλος',δοῦλον:'δοῦλος',ἵππον:'ἵππος',στρατιῶται:'στρατιώτης',στρατιώτας:'στρατιώτης',πύλην:'πύλη',ξένου:'ξένος',φωνὴν:'φωνή',πολῖται:'πολίτης',λίθους:'λίθος',στρατηγὸς:'στρατηγός',ἐπιστολὴν:'ἐπιστολή',ἄγγελον:'ἄγγελος',εὐθὺς:'εὐθύς',χρυσὸν:'χρυσός',οἰκίᾳ:'οἰκία',ὕλῃ:'ὕλη',δεσπότης:'δεσπότης',διώκειν:'διώκω',τέλος:'τέλος',νῆσον:'νῆσος',νῦν:'νῦν',οὖν:'οὖν',φυλάσσουσιν:'φυλάσσω'};
function gloss(w){ if(GLOSS[w]) return GLOSS[w]; let h=HEADS[w]; if(!h){ const v=VERBS.find(v=>['imperfect','aorist'].some(t=>v[t].some(c=>{const p=plain(c);return p.replace('(ν)','')===w||p.replace('(ν)','ν')===w;}))); h=v&&v.g; } const x=WORDS.find(x=>x.h===h); return x?`${x.g}: ${x.m}`:''; } // the verb’s dictionary form only: working out the tense is the exercise
function sentences(el,list,o){
 el.innerHTML=list.map(([g],i)=>`<div class="sent" data-i="${i}"><p class="g gk" lang="grc"><span class="pts" style="font-family:inherit">${i+1}. </span>${g.replace(/[\u0300-\u036f\u0370-\u037d\u037f-\u03ff\u1f00-\u1fff’]+/g,m=>`<button class="w" aria-expanded="false">${m}</button>`)}</p><p class="gl" hidden aria-live="polite"></p><textarea aria-label="Your translation of sentence ${i+1}" placeholder="Your translation"></textarea><button data-show>Show the translation</button><div class="mod" hidden></div></div>`).join('');
 el.onclick=e=>{const s=e.target.closest('.sent');if(!s)return;const i=+s.dataset.i,[,en,why]=list[i],w=e.target.closest('.w');
  if(w){const p=$('.gl',s),on=w.getAttribute('aria-expanded')==='true';$$('.w',s).forEach(x=>x.setAttribute('aria-expanded','false'));p.hidden=on;if(!on){w.setAttribute('aria-expanded','true');p.innerHTML=greek(gloss(w.textContent)||'Not on the list.');}return;}
  if(e.target.closest('[data-show]')){const m=$('.mod',s),r=o.get(i);m.hidden=!m.hidden;e.target.textContent=m.hidden?'Show the translation':'Hide the translation';m.innerHTML=`<p class="t">${en}</p><p>${inline(why)}</p><div class="self" role="group" aria-label="How did you do?">${['Got it','Small slip','Missed it'].map((t,k)=>`<button data-r="${k}" aria-pressed="${r===k}">${t}</button>`).join('')}</div>`;return;}
  const r=e.target.closest('[data-r]');if(r){o.set(i,+r.dataset.r);$$('[data-r]',s).forEach(x=>x.setAttribute('aria-pressed',x===r));}};
}

// ---- Exam-style questions with tickable marks
function examqs(el,qs,o){
 let n=0;const F=qs.map(q=>({...q,parts:q.parts.map(p=>({...p,id:n++}))}));
 el.innerHTML=F.map(q=>`<div class="eq"><h3>${inline(q.title)}</h3><p>${inline(q.intro)}</p>${q.parts.map((p,j)=>`<div class="part" data-id="${p.id}"><p><span class="mk">${p.m.length} mark${p.m.length>1?'s':''}</span><b>(${'abcdefg'[j]})</b> ${inline(p.q)}</p><textarea class="ans1" style="min-height:48px" aria-label="Your answer" placeholder="Your answer"></textarea><button data-open aria-expanded="false">Show the answer</button><div class="sch" hidden><p><b>${inline(p.a)}</b></p>${p.m.map((m,k)=>`<label><input type="checkbox" data-k="${k}"${(o.get(p.id)||[]).includes(k)?' checked':''}> <span>${inline(m)}</span></label>`).join('')}${p.w?`<p>${inline(p.w)}</p>`:''}</div></div>`).join('')}</div>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-open]');if(!b)return;const s=b.nextElementSibling;s.hidden=!s.hidden;b.textContent=s.hidden?'Show the answer':'Hide the answer';b.setAttribute('aria-expanded',!s.hidden);};
 el.onchange=e=>{const p=e.target.closest('.part');if(p&&e.target.matches('[type=checkbox]'))o.set(+p.dataset.id,$$('input:checked',p).map(x=>+x.dataset.k));};
}

// ---- Vocabulary trainer. A word is met, picked from four, then typed. After that it comes back after 1, 3, 7, 16 and 35 days.
const GAPS=[0,1,3,7,16,35], today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const wd=k=>(data.words||{})[k], allItems=SETS.flatMap(s=>s.items), due=()=>allItems.filter(x=>{const d=wd(x[0]);return d&&d.d<=today();});
const mean=x=>WORDS.find(w=>w.h===x[0]).m;
const typed=s=>s.toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim().replace(/^i /,'').replace(/^to /,'');
const fits=(x,s)=>x[2].split(',').includes(typed(s));
function trainer(el,items,o){
 // Each word that is new goes through three steps, four words at a time. Known words are only typed.
 const fresh=items.filter(x=>!wd(x[0])), old=items.filter(x=>wd(x[0])); let q=[...shuffle(old).map(x=>({x,k:'type'}))];
 for(let i=0;i<fresh.length;){const left=fresh.length-i,n=left===5?5:left<7&&left>4?3:Math.min(4,left),g=fresh.slice(i,i+n);i+=n;q.push(...g.map(x=>({x,k:'meet'})),...shuffle(g).map(x=>({x,k:'pick'})),...shuffle(g).map(x=>({x,k:'type'})),...shuffle(g).map(x=>({x,k:'aor'})));}
 const total=q.length,miss=new Set(),done=new Set(); let at=0;
 const head=()=>`<div class="track"><i style="width:${Math.min(100,at/(at+q.length)*100)}%"></i></div>`;
 const go=()=>{const s=q[0];if(!s)return end();({meet,pick,type,aor})[s.k](s.x);};
 const step=(ok,x,k)=>{at++;const s=q.shift();if(!ok){miss.add(x[0]);q.splice(Math.min(3,q.length),0,{...s});}
  if(k==='type'&&!done.has(x[0])){done.add(x[0]);const d=wd(x[0]),b=ok&&!miss.has(x[0])?Math.min(5,(d?.b||0)+1):1;save('words',{[x[0]]:{b,d:today()+GAPS[b]}});}go();};
 const meet=x=>{el.innerHTML=`${head()}<p class="pts">New word</p><span class="gk big" lang="grc">${x[0]}</span><p style="font-size:21px;margin:0"><b>${mean(x)}</b></p><p>Aorist: <span class="gk" lang="grc" style="font-size:23px">${x[1]}</span></p><p class="hook">${inline(x[3])}</p><button class="main" id="tn">Next</button>`;$('#tn').onclick=()=>{at++;q.shift();go();};$('#tn').focus({preventScroll:true});};
 const said=(ok,x,k,extra='')=>{$('#tf').innerHTML=`<p><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span> ${extra}</p><p class="hook">${inline(x[3])}</p><div class="ctl"><button class="main" id="tn">Next</button>${!ok&&k==='type'?'<button id="tr">My answer was right</button>':''}</div>`;$('#tn').onclick=()=>step(ok,x,k);if($('#tr'))$('#tr').onclick=()=>step(true,x,k);$('#tn').focus({preventScroll:true});};
 const pick=x=>{const o4=shuffle([x,...shuffle(allItems.filter(y=>y!==x)).slice(0,3)]);el.innerHTML=`${head()}<p class="pts">What does it mean?</p><span class="gk big" lang="grc">${x[0]}</span><div class="opts qz">${o4.map(y=>`<button data-g="${y[0]}">${mean(y)}</button>`).join('')}</div><div id="tf" aria-live="polite"></div>`;$('.opts',el).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.g===x[0];$$('.opts button',el).forEach(z=>{z.disabled=true;if(z.dataset.g===x[0])z.classList.add('right');});if(!ok)b.classList.add('wrong');said(ok,x,'pick');};};
 const box=(x,k,cue,big,lab,test,ans)=>{el.innerHTML=`${head()}<p class="pts">${cue}</p><span class="gk big" lang="grc">${big}</span><form class="type"><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${lab}" placeholder="${lab}"${k==='aor'?' class="gk" lang="grc"':''}><button class="main">Check</button></form><div id="tf" aria-live="polite"></div>`;const i=$('#ti');if(k==='aor')greekBox(i);i.focus({preventScroll:true});$('form',el).onsubmit=e=>{e.preventDefault();if(i.disabled)return;const ok=test(i.value);i.disabled=true;$('form button',el).remove();said(ok,x,k,ans);};};
 const type=x=>box(x,'type','Type the meaning',x[0],'In English',s=>fits(x,s),`${gk(x[0])}: <b>${mean(x)}</b>`);
 const aor=x=>box(x,'aor','Type its aorist (“I …” form). Accents don’t matter.',x[0],'Aorist',s=>noIota(s)===noIota(x[1]),`The aorist is <b>${gk(x[1])}</b>.`);
 const end=()=>{const bad=items.filter(x=>miss.has(x[0]));el.innerHTML=`<p style="font-size:21px;font-weight:700">Done: ${items.length} word${items.length>1?'s':''}.</p>${bad.length?`<p>These slipped at least once:</p><ul>${bad.map(x=>`<li>${gk(x[0]+', '+x[1])}: ${mean(x)}</li>`).join('')}</ul>`:'<p>No mistakes.</p>'}<p>Come back tomorrow and they’ll be waiting. Each time you get a word right, it stays away for longer.</p><div class="ctl"><button class="main" id="ta">Practise them again now</button></div>`;$('#ta').onclick=()=>trainer(el,items,o);o.end?.();};
 go();
}
