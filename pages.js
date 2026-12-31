// Exam guide, Emergency course and Specification. Checked against OCR's specification and the 2025 mark scheme and examiners' report.
const GUIDE=`
## paper | The paper
# The language paper: J292/01
| | |
| **Time** | 1 hour 30 minutes |
| **Marks** | 100, worth **50%** of your GCSE |
| **Section A** | 30 marks |
| **Section B** | 70 marks |
| **Words** | OCR’s list of 409. Others should be given to you beside the passage |
### What is in it
| Part | Marks |
| Section A: questions in English on a story, ending with derivations | 20 |
| Section A: **either** grammar questions **or** three sentences into Greek | 10 |
| Section B: questions in English on a second story | 20 |
| Section B: translate a passage into English | 50 |
The translation is **half the marks**, so leave it about **40 minutes**.

## read | Questions on a story
# Comprehension: 40 marks
1. Read the title, the introduction and all the questions first.
2. Go to the line the question names.
3. Give as many separate details as there are marks.
You can answer in short phrases.
!!! Two ways to lose an easy mark
Leaving out a small word, such as “**many** soldiers” or “**immediately**”.
Adding a guess. A wrong extra can cancel a right answer.
!!!
@src m25 r25

## deriv | Derivations
# “Give an English word that comes from…”
One mark is for the **word**, and one is for its **meaning**. The meaning has to show the link with the Greek.
| Greek | English word | Meaning |
| γράφω, I write | autograph | a person’s name **written** by themselves |
| ὕδωρ, water | hydrant | a pipe that supplies **water** |
Every set in [Vocabulary](#words) gives you some to learn.

## grammar | Grammar questions
# Question 10: 10 marks
| Asked for | Say |
| **case** | nominative, accusative, genitive or dative |
| **why** that case | “it follows **εἰς**”, “it is the object of **ἔλυσε**” |
| **tense** | present, future, imperfect or aorist |
| **person** | first, second or third |
| “pick out” | the Greek word, copied from the passage, and only one |
!!! Give what’s asked, then stop
“Past” isn’t a tense name, so it scores nothing. If you add “singular” and it’s wrong, you can lose the mark you had.
!!!
@src m25 r25

## into | English into Greek
# Question 11: the other choice, 10 marks
Three short sentences. You get marks for each word or phrase, so always write something for every part.
### What can come up
| | |
| **Nouns** | like χώρα, θάλασσα, φωνή, πολίτης, νεανίας, ἵππος and ἔργον |
| **Adjectives** | like ἀγαθός and ἀνδρεῖος |
| **Verbs** | present, imperfect and aorist active, and the present infinitive |
| **“To be”** | present and imperfect |
| **Also** | “the”, prepositions, and questions |
Word order is flexible. “The” and its noun only score if **both** are right.
!!! Hardest in 2025
“You are”, adjectives that didn’t agree, and the **nominative** after “is”.
!!!
Practise with **Into Greek** on the Test page of a topic.
@src m25 r25

## trans | Translation
# 50 marks: ten sections of 5
Each section is marked by itself. If one goes wrong, the next one starts fresh.
| Marks | What it takes |
| **5** | perfect, or one tiny slip |
| **4** | two small slips, or one serious error |
| **3** | the meaning is clear, with more errors |
| **2** | partly right, but the sense is lost |
| **1** | a few words known |
A **serious** error is a wrong case, tense or construction.
### How to do it
- Find the **main verb** first, then its **subject**.
- Check **singular or plural** for every noun.
- Check the **tense** of every verb.
- Tick off **every** Greek word, even οὖν and δέ.
- Never leave a gap. Make a sensible guess from the story.
Practise with [The boy and the wolf](#passage1-learn).
@src m25 r25

## choose | Grammar or Greek?
# Which one to do
**Do grammar** if you know your endings when you see them. **Do Greek** if you can write the endings from memory.
Decide before the exam, and practise that one. Look at both on the day in case one is unusually hard.
`;
// Each stop: id (saved progress uses it), name, why, from = [topic, [sections]], quiz = topics whose Choose questions make the check.
const EMERGENCY=[
{id:'cases',name:'Who does what',why:'Subjects and objects turned round are one of the commonest mistakes.',from:[['first-nouns',['idea','two']],['cases',['idea','gen','dat']]],quiz:['cases']},
{id:'the',name:'“The” tells you the case',why:'Learn one table, and you can read the case of almost any noun.',from:[['article',['all','clues']]],quiz:['article']},
{id:'tenses',name:'Spot the tense',why:'A wrong tense is a serious error in the translation.',from:[['past',['checks','lyo','lambano']]],quiz:['past']},
{id:'aorists',name:'The aorists that change',why:'Stories are told in the aorist, and these don’t look like their presents.',from:[['aorist',['weak','strong','know']]],quiz:['aorist']},
{id:'passives',name:'Passives',why:'In 2025 many translated them the wrong way round.',from:[['passive',['idea','by','with','forms']]],quiz:['passive']},
{id:'middles',name:'Verbs in -ομαι',why:'They look passive but aren’t, and stories are full of them.',from:[['middle',['dep','pas']]],quiz:['middle']},
{id:'participles',name:'Participles',why:'Nearly every long sentence has one.',from:[['participles',['idea','active','who']],['aorist-parts',['idea','weak','strong']]],quiz:['participles','aorist-parts']},
{id:'genabs',name:'Genitive absolute',why:'Who does what was often mixed up in 2025.',from:[['gen-abs',['idea','how','kaiper']]],quiz:['gen-abs']},
{id:'pronouns',name:'Him, himself, the same',why:'αὐτός and ἑαυτόν are small words that are often got wrong.',from:[['autos',['idea','him','his']],['self',['idea','his']]],quiz:['autos','self']},
{id:'that',name:'He said that…',why:'There are three patterns for one English word.',from:[['indirect',['idea','hoti','inf','part']]],quiz:['indirect']},
{id:'clauses',name:'So that, in order to, if',why:'Three small words unlock three kinds of sentence.',from:[['purpose',['hina']],['result',['idea','signs']],['conditions',['open','past']]],quiz:['purpose','result','conditions']},
{id:'small',name:'Question words and “no” words',why:'ποῦ, πῶς and οὐδέποτε lost marks in 2025.',from:[['questions',['words','indirect']],['negatives',['pairs']]],quiz:['questions','negatives']},
{id:'greek',name:'Grammar or Greek: 10 marks',why:'Easy marks if you know exactly how to answer.',from:[['passage3',['choice','ten','eleven']]],quiz:['be','adjectives']},
{id:'translate',name:'The translation',why:'It’s half the paper. A method stops you leaving words out.',from:[['passage1',['marks','method','lose']]],quiz:[]}
];
// OCR's list of what can be tested, reworded. It has no numbers of its own there, so these are ours. [number, what, topic, section]
const SPEC=[
 {n:3,id:'nouns',name:'Nouns and “the”',pts:[['1.1','The definite article, all forms','article','all'],['1.2','Nouns like χώρα, θάλασσα and φωνή','nouns1','all'],['1.3','Nouns like πολίτης and νεανίας','nouns1m','all'],['1.4','Nouns like ἵππος and ἔργον','nouns2','all'],['1.5','Nouns like φύλαξ','third','all'],['1.6','Nouns like σῶμα','third','all'],['1.7','Nouns like πόλις','city','city'],['1.8','Nouns like βασιλεύς','city','king'],['1.9','Nouns like τεῖχος','city','wall'],['1.10','Irregular nouns on the list: ἀνήρ, γυνή, παῖς, πατήρ, ναῦς, Ζεύς','family','people']]},
 {n:6,id:'adjectives',name:'Adjectives, adverbs, pronouns, numbers',pts:[['2.1','Adjectives like σοφός','adjectives','all'],['2.2','Adjectives like ἀληθής','adjectives3','true'],['2.3','Adjectives like εὐρύς','adjectives3','quick'],['2.4','The irregular μέγας, πολύς and πᾶς','adjectives3','big'],['2.5','Comparatives and superlatives, regular and irregular','comparing','odd'],['2.6','Comparatives like καλλίων','comparing','ion'],['2.7','Adverbs, and comparing them','comparing','adverbs'],['2.8','ἐγώ, σύ, ἡμεῖς, ὑμεῖς','you-me','all'],['2.9','αὐτός and its three uses','autos','idea'],['2.10','οὗτος, ὅδε and ἐκεῖνος','this-that','houtos'],['2.11','τίς and τις','who','idea'],['2.12','ὅς','relative','forms'],['2.13','ἑαυτόν','self','forms'],['2.14','οὐδείς and μηδείς','negatives','pairs'],['2.15','Numbers','all-none','count']]},
 {n:1,id:'verbs',name:'Verbs',pts:[['3.1','Present: active, middle and passive','present','endings'],['3.2','Imperfect: active, middle and passive','imperfect','endings'],['3.3','Future: active, middle and passive','future','endings'],['3.4','Weak aorist: active and middle','aorist','weak'],['3.5','Strong aorist: active and middle','aorist','strong'],['3.6','Aorist passive','aorist','passive'],['3.7','Verbs that change completely, such as λέγω and ὁράω','aorist','know'],['3.8','Commands to “you”, present and aorist','commands','present'],['3.9','Infinitives: present, future and aorist','infinitive','forms'],['3.10','Present participles','participles','active'],['3.11','Aorist participles','aorist-parts','weak'],['3.12','Future participles','gen-abs','map'],['3.13','Subjunctive, present and aorist','subjunctive','pres'],['3.14','Optative, present and aorist','optative','pres'],['3.15','Contracted verbs in -έω','epsilon','pres'],['3.16','Contracted verbs in -άω','alpha','pres'],['3.17','εἰμί','be','endings'],['3.18','εἶμι: present, infinitive and participle','irregular','go'],['3.19','οἶδα: present, infinitive and participle','irregular','know'],['3.20','φημί','irregular','say'],['3.21','δίδωμι: future, aorist and infinitives','irregular','give'],['3.22','Verbs in -ομαι with an active meaning','middle','dep'],['3.23','Compound verbs','compounds','front']]},
 {n:4,id:'sentences',name:'Sentences',pts:[['4.1','What each case does','cases','idea'],['4.2','Comparing with the genitive or ἤ','comparing','than'],['4.3','Verbs with the genitive or dative','middle','case'],['4.4','Prepositions and their cases','prepositions','one'],['4.5','Time','time','idea'],['4.6','Commands, and “don’t”','commands','dont'],['4.7','“Don’t” with μή and the subjunctive','subjunctive','dont'],['4.8','Direct questions','questions','words'],['4.9','Indirect questions','questions','indirect'],['4.10','Indirect statement with ὅτι','indirect','hoti'],['4.11','Indirect statement with an infinitive','indirect','inf'],['4.12','Indirect statement with a participle','indirect','part'],['4.13','Indirect commands','tell','idea'],['4.14','Purpose with ἵνα','purpose','hina'],['4.15','Purpose with ὡς and a future participle','purpose','part'],['4.16','Result with ὥστε','result','two'],['4.17','Relative clauses','relative','match'],['4.18','Conditions about the future','conditions','open'],['4.19','Conditions that didn’t happen','conditions','past'],['4.20','“When” clauses','time','when'],['4.21','Genitive absolute','gen-abs','idea'],['4.22','καίπερ with a participle','gen-abs','kaiper'],['4.23','“The” with a participle','participles','who'],['4.24','“The” by itself, and with μέν and δέ','article-uses','men'],['4.25','The passive with ὑπό or the dative','passive','by'],['4.26','Must and may: δεῖ, χρή, ἔξεστι, δοκεῖ','must','four']]},
 {n:2,id:'vocab',name:'Words',pts:[['5.1','All 409 words on OCR’s list, with their meanings','words'],['5.2','English words that come from Greek','guide','deriv']]}
];
const PAGES=['guide','emergency','checklist',...EMERGENCY.map(x=>'emergency-'+x.id)]; // the check opens each of these
const pages=(()=>{
 const app=$('#app'), band=(h,p,x='',c='')=>`<div class="band${c?' topic':''}"><div>${c?`<p class="crumb">${c}</p>`:''}<h1>${h}</h1><p>${p}</p>${x}</div></div>`;
 const wire=el=>{$$('[data-learn]',el).forEach(x=>learnTables(x,()=>{}));$$('[data-parts]',el).forEach(x=>lcParts(x,x.dataset.parts,{}));};
 // A page of sections with a menu that follows the reader. Returns what to call on scroll.
 const following=el=>{const nav=$('.toc',el),bs=$$('button',nav),row=()=>getComputedStyle(nav).flexDirection==='row',under=()=>($('.tbar')?.offsetHeight||0)+(row()?nav.offsetHeight:0),at=b=>$('#'+b.dataset.s);
  const to=(id,b='auto')=>{const s=$('#'+id);if(s)scrollTo({top:s.getBoundingClientRect().top+scrollY-under()-12,behavior:b});};
  nav.onclick=e=>{const b=e.target.closest('button');if(b)to(b.dataset.s,matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth');};
  let was=null;const spy=()=>{let on=bs[0];for(const b of bs)if(at(b).getBoundingClientRect().top<under()+90)on=b;if(on===was)return;was=on;bs.forEach(b=>b===on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));if(row())nav.scrollTo({left:on.offsetLeft-nav.offsetLeft-16});};spy();return {spy,to};};
 const learn=S=>`<div class="learn"><nav class="toc" aria-label="On this page">${S.map(x=>`<button data-s="${x.id}">${x.nav}</button>`).join('')}</nav><div class="body">${S.map(x=>`<section id="${x.id}">${x.html}</section>`).join('')}<div class="bar" id="end"></div></div></div>`;
 function guide(jump){
  const G=GUIDE.trim().split(/^## /m).filter(x=>x.trim()).map(s=>{const n=s.indexOf('\n'),[id,nav]=s.slice(0,n).split('|').map(x=>x.trim());return {id:'s-'+id,nav,html:blocks(s.slice(n+1))};});
  app.innerHTML=band('Exam guide','What each kind of question wants, and what loses marks.')+`<div class="wrap" id="tab">${learn(G)}</div>`; $('#end').innerHTML='<a class="main" href="#passage1-learn">Try a whole passage</a>';
  const f=following(app); if(jump)setTimeout(()=>f.to('s-'+jump),30); return f.spy;
 }
 const eD=id=>(data.emergency||{})[id]||{};
 function emergency(){
  const done=EMERGENCY.filter(x=>eD(x.id).done).length, go=EMERGENCY.find(x=>!eD(x.id).done)||EMERGENCY[0];
  app.innerHTML=band('Emergency course',`${EMERGENCY.length} short stops on what most often loses marks.`,`<p class="next"><a href="#emergency-${go.id}">${done===EMERGENCY.length?'Go round again':done?'Carry on':'Start'}: ${go.name}</a><a class="alt" href="#words">Words matter most</a></p>`)+
  `<div class="wrap"><p class="edone">${done} of ${EMERGENCY.length} stops done</p><ol class="stops">${EMERGENCY.map((x,i)=>{const d=eD(x.id);return `<li><a href="#emergency-${x.id}"><span class="num">${d.done?'✓':i+1}</span><span><b>${x.name}</b>${greek(x.why)}</span><small>${d.done?'Done':''}</small></a></li>`;}).join('')}</ol></div>`;
 }
 function stop(x){
  const i=EMERGENCY.indexOf(x), prev=EMERGENCY[i-1], next=EMERGENCY[i+1], S=x.from.flatMap(([t,ids])=>ids.map(id=>{const s=TOPICS[t].sections.find(y=>y.id===id);return {id:`s-${t}-${id}`,nav:s.nav,html:s.html};}));
  const Q=x.quiz.flatMap(t=>(TOPICS[t].pick||[]).slice(0,Math.ceil(8/x.quiz.length)));
  if(Q.length)S.push({id:'s-check',nav:'Quick check',html:'<h2>Quick check</h2><div class="dr" id="qk"></div>'});
  app.innerHTML=band(x.name,greek(x.why),'',`<a href="#emergency">Emergency course</a> · stop ${i+1} of ${EMERGENCY.length}`)+`<div class="wrap" id="tab">${learn(S)}</div>`; wire(app);
  if(Q.length)choose($('#qk'),Q,{best:()=>eD(x.id).quiz,keep:n=>save('emergency',{[x.id]:{...eD(x.id),quiz:Math.max(eD(x.id).quiz??0,n)}})});
  const end=()=>{const d=eD(x.id).done;$('#end').innerHTML=`<button id="edone" aria-pressed="${!!d}">${d?'Stop done':'Mark this stop as done'}</button>${next?`<a href="#emergency-${next.id}">Next: ${next.name}</a>`:'<a href="#emergency">Back to the list</a>'}${prev?`<a href="#emergency-${prev.id}">Back a stop</a>`:''}`;$('#edone').onclick=()=>{save('emergency',{[x.id]:{...eD(x.id),done:!d}});end();$('#edone').focus({preventScroll:true});};}; end();
  return following(app).spy;
 }
 const RAG=[[1,'Red','not confident'],[2,'Amber','nearly there'],[3,'Green','confident']], conf=n=>data.confidence?.[n]||0;
 let cf='all', cq='';
 const tally=P=>{const c=[0,0,0,0];P.forEach(p=>c[conf(p[0])]++);return c;}, meter=P=>{const c=tally(P);return `<span class="meter" role="img" aria-label="${c[3]} green, ${c[2]} amber, ${c[1]} red, ${c[0]} not rated">${[3,2,1].map(v=>`<i data-v="${v}" style="width:${c[v]/P.length*100}%"></i>`).join('')}</span>`;};
 const bare=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const rag=n=>`<div class="rag" data-n="${n}" role="group" aria-label="How confident you are with ${n}">${RAG.map(([v,c,t])=>`<button data-v="${v}" aria-label="${c}: ${t}" title="${c}: ${t}" aria-pressed="${conf(n)===v}"><i></i></button>`).join('')}</div>`;
 function checklist(){
  const all=SPEC.flatMap(s=>s.pts);
  app.innerHTML=band('Specification',`All ${all.length} things the language paper can test. Open one to read its notes, and use the circles to say how confident you are.`)+`<div class="wrap cl"><div id="sum"></div><div class="filters tbar2"><input id="find" type="search" placeholder="Search, e.g. aorist" aria-label="Search the specification"><div class="pick" id="cf">${[['all','All'],['1','Red'],['2','Amber'],['3','Green'],['0','Not rated']].map(([v,t])=>`<button data-v="${v}" aria-pressed="${v===cf}">${t}</button>`).join('')}</div></div><p id="count" role="status"></p><div id="list"></div></div>`;
  const sum=()=>{const c=tally(all);$('#sum').innerHTML=`${meter(all)}<p class="key">${[3,2,1].map(v=>`<span><i class="dot" data-v="${v}"></i>${c[v]} ${RAG[v-1][2]}</span>`).join('')}<span>${c[0]} not rated</span></p>`;};
  const list=()=>{let n=0;$('#list').innerHTML=SPEC.map(S=>{const P=S.pts.filter(p=>(!cq||bare(p.join(' ')+S.name).includes(bare(cq)))&&(cf==='all'||conf(p[0])===+cf));n+=P.length;return P.length?`<section class="group" data-id="${S.id}" data-sec="${S.n}"><h2 class="sech">${S.name}</h2>${meter(S.pts)}${P.map(p=>`<div class="pt"><a class="go" href="#${TOPICS[p[2]]?p[2]+'-learn':p[2]}"${p[3]?` data-to="${p[3]}"`:''}><span class="n">${p[0]}</span><span class="tx">${greek(p[1])}</span></a>${rag(p[0])}</div>`).join('')}</section>`:'';}).join('')||'<p>Nothing matches that.</p>';$('#count').textContent=`${n} of ${all.length} shown`;};
  $('#find').value=cq; $('#find').oninput=e=>{cq=e.target.value.trim();list();};
  $('#cf').onclick=e=>{const b=e.target.closest('button');if(!b)return;cf=b.dataset.v;$$('#cf button').forEach(x=>x.setAttribute('aria-pressed',x===b));list();};
  $('#list').onclick=e=>{const b=e.target.closest('.rag button');if(!b)return;const n=b.parentNode.dataset.n,v=+b.dataset.v,now=conf(n)===v?0:v;save('confidence',{[n]:now});$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',+x.dataset.v===now));sum();const g=b.closest('.group');$('.meter',g).outerHTML=meter(SPEC.find(s=>s.id===g.dataset.id).pts);};
  sum(); list();
 }
 return {guide,emergency,stop,checklist};
})();
