// The window that opens over any page: every word on OCR's list, and every table of endings.
{const d=$('#lk'); let v='w', kind='', q='', cov=false;
const KIND=[['','All'],['v','Verbs'],['n','Nouns'],['a','Adjectives'],['p','Pronouns'],['r','Prepositions'],['o','Other']], NAME={v:'verb',n:'noun',a:'adjective',p:'pronoun',r:'preposition',o:'other'};
d.innerHTML=`<header><h2 id="lk-h">Words and endings</h2><div class="seg" id="lk-v" role="group" aria-label="View"><button data-k="w">Vocabulary</button><button data-k="e">Endings</button></div><button id="lk-x" aria-label="Close" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
<div class="lkc" id="lk-c"><input type="search" id="lk-q" placeholder="Search Greek or English" aria-label="Search words"><div class="pick" id="lk-k" role="group" aria-label="Kind of word">${KIND.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div><label><input type="checkbox" id="lk-m"> Hide meanings</label></div><div id="lk-b" tabindex="0"></div>`;
const keys=WORDS.map(w=>noIota(w.g)), LK=s=>noIota(toGreek(s));
const draw=()=>{ $$('#lk-v button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===v)); $('#lk-c').hidden=v!=='w'; const b=$('#lk-b');
 if(v==='e'){ b.innerHTML=`${KEY}<div class="lkt">${[['v','Verbs'],['n','Nouns and “the”']].map(([k,h])=>TABLES.filter(t=>t.kind===k).map(t=>`<figure class="etf"><figcaption><b>${greek(t.name)}</b>${k==='v'?' '+gk(t.of):''}${t.say?` ${t.say}`:''}</figcaption>${endings(t)}<p>${greek(t.note)}</p></figure>`).join('')).join('')}</div>`; return; }
 $$('#lk-k button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===kind));
 const e=q.trim().toLowerCase(), g=LK(q), latin=/[a-z]/.test(e);
 let L=WORDS.map((w,i)=>[w,i]).filter(([w])=>!kind||w.k===kind); if(e) L=L.map(([w,i])=>{const m=(' '+w.m.toLowerCase()).search(new RegExp('[ (“]'+e.replace(/[^\p{L}\p{N} ]/gu,'.'),'u'))>=0, k=keys[i], s=k.startsWith(g)||k.split(/[ ,(]+/).some(x=>x.startsWith(g)); return [w,i,latin?(m?1:s?2:0):s?1:k.includes(g)?2:0];}).filter(x=>x[2]).sort((a,b)=>a[2]-b[2]||a[1]-b[1]);
 b.innerHTML=`<p class="pts" role="status">${L.length} word${L.length===1?'':'s'}</p><ul class="wl${cov?' cov':''}">${L.map(([w])=>`<li><span class="gk" lang="grc"><b>${w.h}</b>${w.g.slice(w.h.length).replace(/ \+ (gen|dat|acc|infin|fut infin|participle|subjunctive or optative)\b.*| \((?:from|imperfect|or).*/,m=>`<small> ${m}</small>`)}</span><span class="me2">${greek(w.m)}</span><small>${NAME[w.k]}</small></li>`).join('')}</ul>${L.length?'':'<p>No word matches. Only words on OCR’s list are here.</p>'}`; };
$('#lk-v').onclick=e=>{const b=e.target.closest('button');if(b){v=b.dataset.k;draw();$('#lk-b').scrollTop=0;}};
$('#lk-k').onclick=e=>{const b=e.target.closest('button');if(b){kind=b.dataset.k;draw();$('#lk-b').scrollTop=0;}};
$('#lk-q').oninput=e=>{q=e.target.value;draw();$('#lk-b').scrollTop=0;}; $('#lk-m').onchange=e=>{cov=e.target.checked;draw();};
$('#lk-b').onclick=e=>{const m=e.target.closest('.cov li');if(m)$('.me2',m).classList.toggle('show');};
$('#pt-open').onclick=()=>{draw();d.showModal();if(v==='w'&&innerWidth>700)$('#lk-q').focus();}; $('#lk-x').onclick=()=>d.close(); d.addEventListener('mousedown',e=>{if(e.target===d)d.close();});}
