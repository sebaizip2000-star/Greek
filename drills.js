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
const whoIds=T=>T.who||[].concat(T.table||[]).filter(t=>POOL[t]&&!/^(sj|op)-/.test(t));
function scored(el,N,o,intro,ask){ // start screen, N questions, score. ask(run, next) draws one question.
 let run; const start=()=>{run={n:0,ok:0,seen:new Set()};go();}, go=()=>run.n<N?ask(run,go):end();
 const end=()=>{o.keep(run.ok);el.onclick=null;el.innerHTML=`<p style="font-size:21px;font-weight:700">You got ${run.ok} out of ${N}.</p><button class="main" data-go>Go again</button>`;$('[data-go]',el).onclick=start;};
 el.innerHTML=`<p>${intro}${o.best()!=null?` Your best is <b>${o.best()} out of ${N}</b>.`:''}</p><button class="main" data-go>Start</button>`;$('[data-go]',el).onclick=start; }
const track=(n,N)=>`<div class="track"><i style="width:${n/N*100}%"></i></div>`;
const nextBtn=(box,run,N,go)=>{box.insertAdjacentHTML('beforeend',`<button class="main" data-nx>${run.n<N?'Next':'See your score'}</button>`);const b=$('[data-nx]',box);b.onclick=go;b.focus({preventScroll:true});};
const verdict=ok=>`<p><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span></p>`;
function who(el,T,o){
 const N=8, L=whoIds(T).flatMap(id=>POOL[id].map(v=>({v,tab:byId(id)})));
 scored(el,N,o,`${N} forms${whoIds(T).length===1?`, all ${greek(byId(whoIds(T)[0]).name.replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase()))}`:''}. Say who is doing it.`,(run,go)=>{
  let v,i,tab,k=0;do{({v,tab}=any(L));i=Math.random()*6|0;}while(run.seen.has(plain(v.cells[i]))&&k++<60);const c=v.cells[i],form=plain(c).replace('(ν)','');run.seen.add(plain(c));const fits=v.cells.map((x,j)=>x===c?j:-1).filter(j=>j>=0);
  el.dataset.fit=fits[0];
  el.innerHTML=`${track(run.n,N)}<p class="pts">${run.n+1} of ${N} · from ${gk(v.g)}${v.en==='…'?`, ${greek(tab.name.toLowerCase())}`:''}</p><span class="gk big" lang="grc">${form}</span><div class="pick six" role="group" aria-label="Who">${WHO.map((w,j)=>`<button data-i="${j}" aria-pressed="false">${w}</button>`).join('')}</div><div data-fb aria-live="polite"></div>`;
  $('.six',el).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=fits.includes(+b.dataset.i);b.setAttribute('aria-pressed','true');$$('.six button',el).forEach(x=>{x.disabled=true;if(fits.includes(+x.dataset.i))x.classList.add('right');});if(!ok)b.classList.add('wrong');run.n++;if(ok)run.ok++;
   $('[data-fb]',el).innerHTML=`<div class="after"><div data-l>${verdict(ok)}<p><b>${fits.map(j=>v.en==='…'?WHO[j]:v.say(j)).join('</b> or <b>')}</b></p>${fits.length>1?'<p>This form is both, so either is right here.</p>':''}</div><div>${endings({kind:'v',cols:[[tab.name,v.cells]]},fits.map(j=>'0'+PERSONS[j][0]),true)}</div></div>`;
   nextBtn($('[data-l]',el),run,N,go);};});
}
// ---- Which case? A noun, adjective, pronoun or participle in; case and number (and gender) out.
function caseq(el,T,o){
 const N=8, L=T.forms.map(byId);
 scored(el,N,o,`${N} forms. Say the case and number of each one. When two answers fit, either is right.`,(run,go)=>{
  let t,j,i,f,k=0;do{t=any(L);j=Math.random()*t.cols.length|0;i=Math.random()*2*NC|0;f=plain(t.cols[j][1][i]);}while(f==='–'||run.seen.has(f)&&k++<60);run.seen.add(f);
  const form=f.replace('(ν)',''),fits=[];t.cols.forEach((c,a)=>c[1].forEach((x,b)=>{if(plain(x)===f)fits.push([a,b]);})); const pick=[];
  const ax=[['Case',NCASES.map((n,x)=>[x,n[1]])],['Number',[[0,'singular'],[NC,'plural']]]]; if(t.cols.length>1)ax.push(['Gender',t.cols.map((c,x)=>[x,c[0]])]);
  const key=([a,b])=>[b%NC,b>=NC?NC:0,...(t.cols.length>1?[a]:[])].map(String); el.dataset.fit=key(fits[0]).join(' ');
  el.innerHTML=`${track(run.n,N)}<p class="pts">${run.n+1} of ${N} · from ${gk(t.of)}, ${t.say}</p><span class="gk big" lang="grc">${form}</span>${ax.map(([n,c],a)=>`<div class="ax"><span>${n}</span><div class="pick" data-a="${a}" role="group" aria-label="${n}">${c.map(([k,l])=>`<button data-k="${k}" aria-pressed="false">${l}</button>`).join('')}</div></div>`).join('')}<div class="ctl"><button class="main" data-ok disabled>Check</button></div><div data-fb aria-live="polite"></div>`;
  el.onclick=e=>{const b=e.target.closest('.pick button');if(!b||b.disabled)return;const a=+b.parentNode.dataset.a;pick[a]=b.dataset.k;$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));$('[data-ok]',el).disabled=ax.some((_,i)=>pick[i]==null);};
  $('[data-ok]',el).onclick=()=>{const score=k=>k.filter((x,i)=>x===pick[i]).length,best=fits.map(key).sort((x,y)=>score(y)-score(x))[0],ok=score(best)===ax.length;
   $$('.pick',el).forEach((g,a)=>$$('button',g).forEach(b=>{b.disabled=true;if(b.dataset.k===best[a])b.classList.add('right');else if(b.dataset.k===pick[a])b.classList.add('wrong');}));run.n++;if(ok)run.ok++;$('[data-ok]',el).parentNode.remove();
   const names=[...new Set(fits.map(([a,b])=>`${NCASES[b%NC][1]} ${b>=NC?'plural':'singular'}`))];
   $('[data-fb]',el).innerHTML=`<div class="after"><div data-l>${verdict(ok)}<p><b>${names.join('</b> or <b>')}</b></p>${names.length>1?'<p>In a passage, the article or the rest of the sentence tells you which.</p>':''}</div><div>${endings(t,fits.map(([a,b])=>a+'n'+b),true)}</div></div>`;
   nextBtn($('[data-l]',el),run,N,go);};});
}
// ---- Choose the right one. Each line: question | right answer | wrong | wrong | why
function choose(el,L,o){
 const N=L.length; let order;
 scored(el,N,o,`${N} short questions. Choose the right answer.`,(run,go)=>{ if(!run.n)order=shuffle(L); const x=order[run.n], G=/[\u0370-\u03ff\u1f00-\u1fff]/.test(x.q)&&!/[a-z]{2}/i.test(x.q); el.dataset.fit=L.indexOf(x);
  el.innerHTML=`${track(run.n,N)}<p class="pts">${run.n+1} of ${N}</p><p class="cq${G?' gk':''}"${G?' lang="grc"':''}>${G?x.q:inline(x.q)}</p><div class="cho">${shuffle(x.a.map((a,i)=>[a,i])).map(([a,i])=>`<button data-i="${i}">${inline(a)}</button>`).join('')}</div><div data-fb aria-live="polite"></div>`;
  $('.cho',el).onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const ok=b.dataset.i==='0';$$('.cho button',el).forEach(y=>{y.disabled=true;if(y.dataset.i==='0')y.classList.add('right');});if(!ok)b.classList.add('wrong');run.n++;if(ok)run.ok++;$('[data-fb]',el).innerHTML=`${verdict(ok)}<p>${inline(x.why)}</p>`;nextBtn($('[data-fb]',el),run,N,go);};});
}

// ---- Look, cover, write, check. rows: [label, start of the word, what to write]. Six rows are learnt as three, three, then all six.
function lcwc(el,rows,o){
 let missed=[]; const n=rows.length;
 const head=k=>`<div class="lch">${o.title?`<b>${greek(o.title)}</b>`:''}<ol>${['Look','Cover and write','Check'].map((x,i)=>`<li${i===k?' aria-current="step"':''}>${x}</li>`).join('')}</ol></div>`;
 const line=(x,cell,c='')=>`<tr class="${c}"><th scope="row">${greek(x[0])}</th><td class="gk" lang="grc">${x[1]}${cell}</td></tr>`;
 const goal=x=>`<i class="en">${x[2]}</i>`, back=o.back?'<button type="button" data-out>Back to the table</button>':'', out=()=>{const b=$('[data-out]',el);if(b)b.onclick=o.back;};
 const focus=b=>b.focus({preventScroll:true});
 const look=()=>{el.innerHTML=`${head(0)}<table class="et lct"><tbody>${rows.map(x=>line(x,goal(x),missed.includes(x)?'mis':'')).join('')}</tbody></table>${missed.length?'<p class="tip">Look hardest at the ones marked.</p>':''}<div class="ctl"><button class="main" data-go>Cover it</button>${back}</div>`;$('[data-go]',el).onclick=write;out();};
 const write=()=>{el.innerHTML=`${head(1)}<form><table class="et lct"><tbody>${rows.map((x,i)=>line(x,`<input data-i="${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${x[0].replace(/<[^>]+>/g,'')}">`)).join('')}</tbody></table><div class="keys" aria-label="Greek letters">${[...(o.keys||'αειοηωυμνσςτ')].map(k=>`<button type="button" class="gk" tabindex="-1">${k}</button>`).join('')}<button type="button" tabindex="-1" data-del aria-label="Delete">⌫</button></div><p class="tip">Your keyboard types Greek here: h is η, w is ω, q is θ, f is φ, x is χ, y is ψ, c is ξ. Leave out accents.</p><div class="ctl"><button class="main">Check</button><button type="button" data-back>Look again</button></div></form>`;
  const I=$$('input',el);let cur=I[0];I.forEach((x,i)=>{greekBox(x);x.onfocus=()=>cur=x;x.onkeydown=e=>{if(e.key==='Enter'&&I[i+1]){e.preventDefault();I[i+1].focus();}};});focus(I[0]);
  const K=$('.keys',el);K.onmousedown=e=>e.preventDefault();K.onclick=e=>{const b=e.target.closest('button');if(b)cur.value=toGreek(b.hasAttribute('data-del')?cur.value.slice(0,-1):cur.value+b.textContent);};
  $('[data-back]',el).onclick=look;$('form',el).onsubmit=e=>{e.preventDefault();check(I.map(x=>x.value));};};
 const check=got=>{const strip=s=>noIota(s.replace(/[()]/g,'')),ok=rows.map((x,i)=>[x[2].replace('(ν)',''),x[2].replace('(ν)','ν')].map(strip).includes(strip(got[i])));missed=rows.filter((x,i)=>!ok[i]);
  const more=missed.length;
  el.innerHTML=`${head(2)}<table class="et lct"><tbody>${rows.map((x,i)=>line(x,`${goal(x)} <small>${ok[i]?'<span class="good">✓</span>':`<span class="miss">✗</span> ${got[i].trim()?`you wrote ${gk(bare(got[i]).replace(/σ(?!\p{L})/gu,'ς').replace(/[^\p{L}]/gu,''))}`:'left blank'}`}</small>`,ok[i]?'':'mis')).join('')}</tbody></table><p role="status"><span class="${more?'miss':'good'}">${more?`${n-more} of ${n}.`:`All ${n} right.`}</span> ${more?'Look again, then have another go.':'You know this one.'}</p><div class="ctl"><button class="main" data-go>${more?'Look again':'Do it again'}</button>${back}</div>`;
  if(!more)o.done?.();
  $('[data-go]',el).onclick=()=>{if(more)look();else{missed=[];write();}};out();focus($('[data-go]',el));};
 o.write?write():look();
}
const lcTable=(el,spec,o)=>{const [id,c=0]=spec.split(' '),t=byId(id),C=t.cols[+c][1];
 const names=t.kind==='v'?PERSONS.map(p=>p[1]):t.kind==='x'?t.rows:C.map((_,i)=>`${NCASES[i%NC][1]} <small>${i>=NC?'plural':'singular'}</small>`);
 const R=names.map((n,i)=>{const [a,s,e]=C[i].split('|');return e?[n,`<i class="au">${a}</i><i class="ste">${s}</i>`,e]:[n,'',s];}).filter((_,i)=>C[i]!=='||–');
 const L=[...new Set([...'αειοηωυνσςμτ',...R.map(r=>noIota(r[2].replace(/[()]/g,''))).join('')])].sort().join('');
 lcwc(el,R,{keys:L,...o});};
// The full table, which turns into a writing box for one of its columns.
function learnTables(el,done){ const spec=el.dataset.learn, show=f=>{el.innerHTML=DIAGRAM.learn(spec).replace(/^<div[^>]*>|<\/div>$/g,'');$$('[data-c]',el).forEach(b=>b.onclick=()=>{const i=LEARN(spec)[+b.dataset.c];el.innerHTML='<div class="dr lc"></div>';lcTable(el.firstChild,i.spec,{title:i.t.name+(i.h&&!i.t.name.includes(i.h)&&i.t.cols.length>1?`, ${i.h}`:''),write:true,back:()=>show(+b.dataset.c),done});});if(f!=null)$$('[data-c]',el)[f].focus({preventScroll:true});}; show(); }
const lcParts=(el,s,o)=>lcwc(el,s.split('; ').map(x=>{const [g,a,m]=x.split('=');return [`${g} <small>${m}</small>`,'',a];}),{keys:'αβγδεηθικλμνοπρσςτυφχω',...o});

// ---- Sentences and stories. Tap a word for its meaning; your own translation, then ours.
function sentences(el,list,o){
 let i=Math.max(0,list.findIndex((_,k)=>o.get(k)==null));
 const draw=()=>{const [g,en,why]=list[i];el.innerHTML=`<p class="pts">Sentence ${i+1} of ${list.length}. ${o.into?'Write it in Greek, on paper or here.':'Tap a word to look it up.'}</p>${o.into?`<p class="cq">${en}</p>`:`<p class="g gk" lang="grc">${g.replace(/[\u0300-\u036f\u0370-\u037d\u037f-\u03ff\u1f00-\u1fff’]+/g,m=>`<button class="w" aria-expanded="false">${m}</button>`)}</p>`}<p class="gl" hidden aria-live="polite"></p><textarea${o.into?' class="gk" lang="grc" autocapitalize="off" spellcheck="false"':''} aria-label="Your ${o.into?'Greek':'translation'}" placeholder="Your ${o.into?'Greek':'translation'}"></textarea>${o.into?'<p class="tip">Your keyboard types Greek here: h is η, w is ω, q is θ, f is φ, x is χ, y is ψ, c is ξ. Leave out accents.</p>':''}<button class="main" data-show>Check</button><div class="mod" hidden></div>`;
  if(o.into)greekBox($('textarea',el));$('[data-show]',el).onclick=e=>{e.target.remove();const m=$('.mod',el);m.hidden=false;m.innerHTML=`<p class="t">${o.into?gk(g):en}</p><p>${inline(why)}</p><div class="self" role="group" aria-label="How did you do?">${['Got it','Small slip','Missed it'].map((t,k)=>`<button data-r="${k}">${t}</button>`).join('')}</div>`;};};
 el.onclick=e=>{const w=e.target.closest('.w'),r=e.target.closest('[data-r]');
  if(w){const p=$('.gl',el),on=w.getAttribute('aria-expanded')==='true';$$('.w',el).forEach(x=>x.setAttribute('aria-expanded','false'));p.hidden=on;if(!on){w.setAttribute('aria-expanded','true');p.innerHTML=greek(gloss(w.textContent)||'Not on the list.');}}
  if(r){o.set(i,+r.dataset.r);i++;if(i<list.length)draw();else{const ok=list.filter((_,k)=>o.get(k)===0).length;el.innerHTML=`<p style="font-size:21px;font-weight:700">Done. You got ${ok} of ${list.length} exactly right.</p><button class="main" data-re>Go through them again</button>`;$('[data-re]',el).onclick=()=>{i=0;draw();};}}};
 draw();
}

// ---- Exam-style questions with tickable marks
function examqs(el,qs,o){
 let n=0;const F=qs.map(q=>({...q,parts:q.parts.map(p=>({...p,id:n++}))}));
 el.innerHTML=F.map(q=>`<div class="eq"><h3>${inline(q.title)}</h3><p>${inline(q.intro)}</p>${q.parts.map((p,j)=>`<div class="part" data-id="${p.id}"><p><span class="mk">${p.m.length} mark${p.m.length>1?'s':''}</span><b>(${'abcdefghijklmn'[j]})</b> ${inline(p.q)}</p><textarea class="ans1" style="min-height:48px" aria-label="Your answer" placeholder="Your answer"></textarea><button data-open aria-expanded="false">Show the answer</button><div class="sch" hidden><p><b>${inline(p.a)}</b></p>${p.m.map((m,k)=>`<label><input type="checkbox" data-k="${k}"${(o.get(p.id)||[]).includes(k)?' checked':''}> <span>${inline(m)}</span></label>`).join('')}${p.w?`<p>${inline(p.w)}</p>`:''}</div></div>`).join('')}</div>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-open]');if(!b)return;const s=b.nextElementSibling;s.hidden=!s.hidden;b.textContent=s.hidden?'Show the answer':'Hide the answer';b.setAttribute('aria-expanded',!s.hidden);};
 el.onchange=e=>{const p=e.target.closest('.part');if(p&&e.target.matches('[type=checkbox]'))o.set(+p.dataset.id,$$('input:checked',p).map(x=>+x.dataset.k));};
}

// ---- Vocabulary trainer. New words are shown a few at a time, then each word is asked once, on one screen, for whichever parts are chosen.
// A word you miss comes back once more. After that it returns after 1, 3, 7, 16 and 35 days.
const GAPS=[0,1,3,7,16,35], today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const wd=k=>(data.words||{})[k], allItems=SETS.flatMap(s=>s.items), due=()=>allItems.filter(x=>{const d=wd(x[0]);return d&&d.d<=today();});
const isEn=p=>p==='mean'||p==='case';
const mean=x=>meanHtml(entry(x));
// Right answers for each separate meaning: the item's own list, or worked out from the word list.
const accepts=x=>{const own=x[1]?x[1].split(';').map(s=>s.split(',')):[];return senses(entry(x)).map((s,i)=>[...new Set([...(own[i]||[]),...s.replace(/\([^)]*\)/g,'').split(',').map(typed),typed(s)])].filter(Boolean));};
// Several meanings, in any order: which boxes are right?
const markMeans=(x,got)=>{const A=accepts(x),used=new Set();return got.map(g=>{const t=typed(g),i=A.findIndex((a,k)=>!used.has(k)&&a.includes(t));if(i<0)return false;used.add(i);return true;});};
const KN={v:'Verbs',n:'Nouns',a:'Adjectives',p:'Pronouns',r:'Prepositions',o:'Small words'};
const typed=s=>s.toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim().replace(/^(i|to(?! where)|a|an|the) /,'');
const right=(x,p,s)=>{ if(p==='mean') return accepts(x).some(a=>a.includes(typed(s))); if(p==='case') return part(x,p).split(' ')[0].startsWith(typed(s).slice(0,3)||'?'); const all=x[3]?(x[3].split(' ')[{fut:0,aor:1,pas:2}[p]]||'').split('/'):[part(x,p)]; return all.some(a=>noIota(a)===noIota(s)); };
// Which parts are chosen, for showing (mode "show") or testing ("test"). Kept between visits.
const chosen=(mode,k)=>data.prefs[mode+k]||(mode==='show'?['mean']:['mean']);
// Only the parts that some word in the set has are offered.
const partsOf=(k,L)=>PARTS[k].filter(([p])=>L.some(x=>kindOf(x)===k&&part(x,p)));
const partPick=(mode,k,say,L)=>partsOf(k,L).length<2?'':`<div class="parts" data-mode="${mode}" data-kind="${k}"><span>${say}</span><div class="pick" role="group" aria-label="${say}">${partsOf(k,L).map(([p,n])=>`<button data-p="${p}" aria-pressed="${chosen(mode,k).includes(p)}">${n}</button>`).join('')}</div></div>`;
function onParts(el,then){ el.addEventListener('click',e=>{const b=e.target.closest('.parts button');if(!b)return;const w=b.closest('.parts'),{mode,kind}=w.dataset,p=b.dataset.p,now=chosen(mode,kind),next=PARTS[kind].map(x=>x[0]).filter(x=>x===p?!now.includes(p):now.includes(x));if(!next.length)return;save('prefs',{[mode+kind]:next});$$('button',w).forEach(x=>x.setAttribute('aria-pressed',next.includes(x.dataset.p)));then();}); }
function trainer(el,items){
 const kinds=[...new Set(items.map(kindOf))], ask=x=>chosen('test',kindOf(x)).filter(p=>part(x,p));
 const intro=()=>{const L=items.filter(x=>ask(x).length), q=L.length;el.innerHTML=`${kinds.map(k=>partPick('test',k,kinds.length>1?`${KN[k]}, test my`:'Test my',items)).join('')}<p>${q} word${q===1?'':'s'}, one question each.</p><button class="main" id="tg">Start</button>`;$('#tg').onclick=()=>run(L);};
 onParts(el,intro);
 const run=L=>{
  const fresh=L.filter(x=>!wd(x[0])), q=shuffle(L.filter(x=>wd(x[0]))).map(x=>({x}));
  for(let i=0;i<fresh.length;){const left=fresh.length-i,n=left<=6?left:5,g=fresh.slice(i,i+n);i+=n;q.push({look:g},...shuffle(g).map(x=>({x})));}
  const N=L.length; let done=0; const miss=[];
  const bar=()=>`<div class="track"><i style="width:${done/N*100}%"></i></div>`;
  const go=()=>{const s=q[0];if(!s)return end();s.look?look(s.look):test(s);};
  const look=g=>{el.innerHTML=`${bar()}<p class="pts">New words: read these, then you’ll be asked each one once</p><div class="scroll"><table class="vt"><tbody>${g.map(x=>`<tr><th scope="row">${gk(shown(x))}${plus(x)}</th>${ask(x).map(p=>isEn(p)?`<td>${p==='mean'?mean(x):part(x,p)}</td>`:`<td>${gk(part(x,p))}</td>`).join('')}<td class="hk">${inline(x[2])}</td></tr>`).join('')}</tbody></table></div><button class="main" id="tn">Ready</button>`;$('#tn').onclick=()=>{q.shift();go();};$('#tn').focus({preventScroll:true});};
  const test=s=>{const x=s.x,P=ask(x),nm=Object.fromEntries(PARTS[kindOf(x)]);
   el.innerHTML=`${bar()}<p class="pts">${s.again?'Once more':`${done+1} of ${N}`}</p><span class="gk big" lang="grc">${shown(x)}</span><form class="tq">${P.flatMap(p=>p==='mean'?senses(entry(x)).map((_,i,a)=>[p,a.length>1?`Meaning ${i+1}`:nm[p]]):[[p,nm[p]]]).map(([p,n])=>`<label><span>${n}</span><input data-p="${p}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"${isEn(p)?'':' class="gk" lang="grc"'}><em></em></label>`).join('')}${P.some(p=>!isEn(p))?'<p class="tip">Your keyboard types Greek in the Greek boxes: h is η, w is ω, q is θ, f is φ, x is χ, y is ψ, c is ξ. Leave out accents.</p>':''}<button class="main">Check</button></form><div id="tf" aria-live="polite"></div>`;
   const I=$$('input',el);I.forEach((i,n)=>{if(!isEn(i.dataset.p))greekBox(i);i.onkeydown=e=>{if(e.key==='Enter'&&I[n+1]){e.preventDefault();I[n+1].focus();}};});I[0].focus({preventScroll:true});
   $('form',el).onsubmit=e=>{e.preventDefault();let ok=true;const Mi=I.filter(i=>i.dataset.p==='mean'),mm=markMeans(x,Mi.map(i=>i.value)),left=Mi.length>1?accepts(x).map((a,k)=>k).filter(k=>!Mi.some((i,n)=>mm[n]&&accepts(x)[k].includes(typed(i.value)))):[0];for(const i of I){const p=i.dataset.p,r=p==='mean'?mm[Mi.indexOf(i)]:right(x,p,i.value);if(!r)ok=false;i.className+=r?' right':' wrong';i.disabled=true;i.nextElementSibling.innerHTML=isEn(p)?(r?'':p==='mean'?senses(entry(x))[left.length>1?left.shift():left[0]]||'':part(x,p)):r&&bare(part(x,p))===bare(i.value)?'':gk(part(x,p));}
    $('form button',el).remove();$('.tip',el)?.remove();
    $('#tf').innerHTML=`<p><span class="${ok?'good':'miss'}">${ok?'Correct.':'Not quite.'}</span></p>${ok||!x[2]?'':`<p class="hook">${inline(x[2])}</p>`}<div class="ctl"><button class="main" id="tn">Next</button>${ok?'':'<button id="tr">I was right</button>'}</div>`;
    const next=ok=>{q.shift();if(!s.again){done++;const d=wd(x[0]),b=ok?Math.min(5,(d?.b||0)+1):1;save('words',{[x[0]]:{b,d:today()+GAPS[b]}});if(!ok){miss.push(x);q.splice(Math.min(3,q.length),0,{x,again:true});}}go();};
    $('#tn').onclick=()=>next(ok);if($('#tr'))$('#tr').onclick=()=>next(true);$('#tn').focus({preventScroll:true});};};
  const end=()=>{el.innerHTML=`<p style="font-size:21px;font-weight:700">Done. ${N-miss.length} of ${N} first time.</p>${miss.length?`<p>To look at again:</p><ul>${miss.map(x=>`<li>${gk(shown(x))}: ${mean(x)}</li>`).join('')}</ul>`:''}<p>They’ll come back tomorrow, then less and less often.</p><button class="main" id="ta">Test something else</button>`;$('#ta').onclick=intro;};
  go();};
 intro();
}
