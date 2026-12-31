// Every other table of endings. Regular verb tables are built from a stem and a list of endings, and rec() puts the accent as far back as Greek allows.
// In a stem, ᾱ ῑ ῡ (typed with a macron, \u0304) mark a long vowel. The macron is only for the accent rules and is never shown.
const rec=(a,s,e,opt)=>{
 const nu=e.endsWith('(ν)'), P=[a,s,nu?e.slice(0,-3):e], ch=[];
 P.forEach((p,k)=>{for(const c of p.normalize('NFD').replace(/[\u0301\u0342]/g,'')) /[\u0300-\u036f]/.test(c)?ch.at(-1).m+=c:ch.push({c,m:'',k});});
 const V='αεηιουω', N=[];
 for(let i=0;i<ch.length;i++){ if(!V.includes(ch[i].c.toLowerCase()))continue; const d=ch[i+1], two=d&&!ch[i].m.includes('\u0345')&&!/[\u0313\u0314\u0304]/.test(ch[i].m)&&!d.m.includes('\u0308')&&/^(αι|ει|οι|υι|αυ|ευ|ου|ηυ)$/.test((ch[i].c+d.c).toLowerCase());
  const at=two?i+1:i; N.push({at,two,long:two||/[ηω]/i.test(ch[i].c)||/[\u0304\u0345]/.test(ch[i].m),fin:two&&at===ch.length-1&&/[αο]/i.test(ch[i].c)&&d.c==='ι'}); if(two)i++; }
 const n=N.length, u=N[n-1], ul=u.long&&!(u.fin&&!opt), t=n===1?0:ul?n-2:n>2?n-3:0, circ=n===1?u.long:n===2&&!ul&&N[0].long;
 const x=ch[N[t].at]; x.m=x.m.replace('\u0304','').replace(/^([\u0313\u0314\u0308]*)/,`$1${circ?'\u0342':'\u0301'}`);
 const out=['','','']; ch.forEach(c=>out[c.k]+=c.c+c.m.replace('\u0304','')); return out.map(o=>o.normalize('NFC')).join('|')+(nu?'(ν)':''); };
const E6={
 fut:'ω εις ει ομεν ετε ουσι(ν)', mp:'ομαι ῃ εται ομεθα εσθε ονται', imp:'ομην ου ετο ομεθα εσθε οντο', am:'αμην ω ατο αμεθα ασθε αντο', ap:'ην ης η ημεν ητε ησαν',
 sj:'ω ῃς ῃ ωμεν ητε ωσι(ν)', sm:'ωμαι ῃ ηται ωμεθα ησθε ωνται', op:'οιμι οις οι οιμεν οιτε οιεν', oa:'αιμι ειας ειε(ν) αιμεν αιτε ειαν', om:'οιμην οιο οιτο οιμεθα οισθε οιντο', oam:'αιμην αιο αιτο αιμεθα αισθε αιντο'};
// Endings that carry their own accent, because two vowels have joined.
const C6={ec:'ῶ εῖς εῖ οῦμεν εῖτε οῦσι(ν)',em:'οῦμαι ῇ εῖται ούμεθα εῖσθε οῦνται',eim:'ούμην οῦ εῖτο ούμεθα εῖσθε οῦντο',ac:'ῶ ᾷς ᾷ ῶμεν ᾶτε ῶσι(ν)',am2:'ῶμαι ᾷ ᾶται ώμεθα ᾶσθε ῶνται',aim:'ώμην ῶ ᾶτο ώμεθα ᾶσθε ῶντο',sp:'ῶ ῇς ῇ ῶμεν ῆτε ῶσι(ν)',opp:'είην είης είη εῖμεν εῖτε εῖεν'};
const cells6=(a,s,k)=>E6[k]?E6[k].split(' ').map(e=>rec(a,s,e,/^o/.test(k))):C6[k].split(' ').map(e=>`${a}|${s}|${e}`);
const PRO=['I','you','he or she','we','you (plural)','they'];
// {am} {was} {has} change with the person; {go/goes} picks the third person singular.
const sayAs=t=>i=>`${PRO[i]} `+t.replace('{am}',i===0?'am':i===2?'is':'are').replace('{was}',i===0||i===2?'was':'were').replace(/\{([^/{}]+)\/([^}]+)\}/g,(m,x,y)=>i===2?y:x);
const POOL={}; // table id: the verbs its drill uses, [dictionary form, English, six forms, what each person means]
const vt=(id,grp,name,of,say,k,L,note)=>{ const R=L.map(([g,a,s,en,kk])=>({g,cells:cells6(a,s,kk||k),say:sayAs(en),en})); POOL[id]=R; TABLES.push({id,kind:'v',grp,name,of,say,cols:[['',R[0].cells]],note}); };
const vh=(id,grp,name,of,say,forms,en,note)=>{ const c=forms.split(' '); POOL[id]=[{g:of,cells:c,say:Array.isArray(en)?i=>en[i]:sayAs(en),en:''}]; TABLES.push({id,kind:'v',grp,name,of,say,cols:[['',c]],note}); };
// Nouns, adjectives, pronouns: 'stem:eight endings', and an ending with | in it gives its own stem.
const col=s=>{const i=s.indexOf(':'),st=s.slice(0,i);return s.slice(i+1).trim().split(/\s+/).map(e=>e.includes('|')?'|'+e:e==='-'?'||–':`|${st}|${e}`);};
const nt=(id,grp,name,of,say,cols,note)=>TABLES.push({id,kind:'n',grp,name,of,say,cols:Object.entries(cols).map(([g,s])=>[g,col(s)]),note});
const xt=(id,grp,name,say,rows,cols,note)=>TABLES.push({id,kind:'x',grp,name,of:'',say,rows,cols:Object.entries(cols).map(([g,s])=>[g,s.split(' ')]),note});
TABLES.forEach(t=>t.grp=t.kind==='v'?'act':t.id==='article'?'pro':'noun');
for(const [id,t] of [['present','present'],['imperfect','imperfect'],['weak','aorist'],['strong','aorist']]) POOL[id]=VERBS.filter(v=>t!=='aorist'||v.type===id).map(v=>({g:v.g,cells:v[t],say:i=>english(v,t,i),en:v.base}));

// ---- Active verbs
vt('future','act','Future','λύω','I will set free','fut',[['λύω','','λῡσ','will set free'],['διώκω','','διωξ','will chase'],['γράφω','','γραψ','will write'],['πέμπω','','πεμψ','will send'],['κελεύω','','κελευσ','will order'],['φυλάσσω','','φυλαξ','will guard'],['λείπω','','λειψ','will leave'],['πείθω','','πεισ','will persuade']],'The present endings, with σ in front of them.');
vt('fut-con','act','Future in -ῶ','μένω','I will stay','ec',[['μένω','','μεν','will stay'],['βάλλω','','βαλ','will throw'],['ἀγγέλλω','','ἀγγελ','will announce'],['ἀποκτείνω','','ἀποκτεν','will kill'],['νομίζω','','νομι','will think'],['διαφθείρω','','διαφθερ','will destroy']],'No σ. Look for the circumflex and the short stem.');
vh('be-pres','irr','I am','εἰμί','I am','||εἰμί ||εἶ ||ἐστί(ν) ||ἐσμέν ||ἐστέ ||εἰσί(ν)','{am}','Learn it whole. There is no stem to spot.');
vh('be-imp','irr','I was','εἰμί','I was','||ἦν ||ἦσθα ||ἦν ||ἦμεν ||ἦτε ||ἦσαν','{was}','ἦν is “I was” and “he, she, it was”. You may also meet ἦ for “I was”.');
vh('be-fut','irr','I will be','εἰμί','I will be','|ἔσ|ομαι |ἔσ|ῃ |ἔσ|ται |ἐσ|όμεθα |ἔσ|εσθε |ἔσ|ονται','will be','Middle endings on ἐσ-. Only ἔσται drops its ε.');
vt('eps-pres','con','Verbs in -έω: present','φιλέω','I love','ec',[['φιλέω','','φιλ','{love/loves}'],['ποιέω','','ποι','{make/makes}'],['ζητέω','','ζητ','{seek/seeks}'],['οἰκέω','','οἰκ','{live/lives} in'],['βοηθέω','','βοηθ','{help/helps}'],['μισέω','','μισ','{hate/hates}'],['αἰτέω','','αἰτ','{ask for/asks for}']],'ε + ε = ει, ε + ο = ου, and ε disappears before a long vowel or ου.');
vh('eps-imp','con','Verbs in -έω: imperfect','φιλέω','I was loving','ἐ|φίλ|ουν ἐ|φίλ|εις ἐ|φίλ|ει ἐ|φιλ|οῦμεν ἐ|φιλ|εῖτε ἐ|φίλ|ουν','{was} loving','ἐφίλουν is “I” or “they”.');
POOL['eps-imp'].push(...[['ποιέω','ἐ','ποί','ποι','{was} making'],['ζητέω','ἐ','ζήτ','ζητ','{was} seeking'],['οἰκέω','ᾤ','κ','κ','{was} living in'],['μισέω','ἐ','μίσ','μισ','{was} hating']].map(([g,a,s,s2,en])=>({g,en,say:sayAs(en),cells:'ουν εις ει οῦμεν εῖτε ουν'.split(' ').map((e,i)=>i===3||i===4?`${g==='οἰκέω'?'ᾠ':a}|${s2}|${e}`:`${a}|${s}|${e}`)})));
vt('eps-mid','con','Deponents in -έομαι','φοβέομαι','I am afraid','em',[['φοβέομαι','','φοβ','{fear/fears}'],['ἀφικνέομαι','','ἀφικν','{arrive/arrives}'],['ὑπισχνέομαι','','ὑπισχν','{promise/promises}']],'The ordinary -ομαι endings, with ε joined on.');
vt('alp-pres','con','Verbs in -άω: present','τιμάω','I honour','ac',[['τιμάω','','τιμ','{honour/honours}'],['νικάω','','νικ','{win/wins}'],['βοάω','','βο','{shout/shouts}'],['ὁράω','','ὁρ','{see/sees}'],['ἐρωτάω','','ἐρωτ','{ask/asks}'],['γελάω','','γελ','{laugh/laughs}']],'α wins over ε. ο and ω win over α.');
vh('alp-imp','con','Verbs in -άω: imperfect','τιμάω','I was honouring','ἐ|τίμ|ων ἐ|τίμ|ας ἐ|τίμ|α ἐ|τιμ|ῶμεν ἐ|τιμ|ᾶτε ἐ|τίμ|ων','{was} honouring','ἐτίμων is “I” or “they”. ἐτίμα has no ν and means “he was honouring”.');
POOL['alp-imp'].push(...[['νικάω','ἐ','νίκ','νικ','{was} winning'],['βοάω','ἐ','βό','βο','{was} shouting'],['γελάω','ἐ','γέλ','γελ','{was} laughing']].map(([g,a,s,s2,en])=>({g,en,say:sayAs(en),cells:'ων ας α ῶμεν ᾶτε ων'.split(' ').map((e,i)=>`${a}|${i===3||i===4?s2:s}|${e}`)})));
vt('alp-mid','con','Deponents in -άομαι','πειράομαι','I try','am2',[['πειράομαι','','πειρ','{try/tries}'],['κτάομαι','','κτ','{obtain/obtains}']],'χράομαι, I use, has η instead of α: χρῆται, he uses.');
// ---- Middle and passive
vt('mid-pres','mid','Present in -ομαι','ἔρχομαι','I come','mp',[['ἔρχομαι','','ἐρχ','{come/comes}'],['δέχομαι','','δεχ','{receive/receives}'],['μάχομαι','','μαχ','{fight/fights}'],['βούλομαι','','βουλ','{want/wants}'],['γίγνομαι','','γιγν','{become/becomes}'],['πορεύομαι','','πορευ','{march/marches}'],['ἕπομαι','','ἑπ','{follow/follows}'],['πείθομαι','','πειθ','{obey/obeys}']],'The same endings are used for the middle and the passive.');
vt('mid-imp','mid','Imperfect in -ομην','δέχομαι','I was receiving','imp',[['δέχομαι','ἐ','δεχ','{was} receiving'],['μάχομαι','ἐ','μαχ','{was} fighting'],['βούλομαι','ἐ','βουλ','{was} wanting'],['πορεύομαι','ἐ','πορευ','{was} marching'],['πείθομαι','ἐ','πειθ','{was} obeying'],['ἕπομαι','εἱ','π','{was} following']],'Augment, present stem, then these endings.');
vt('pas-pres','pas','Present passive','λύω','I am being set free','mp',[['λύω','','λῡ','{am} being set free'],['διώκω','','διωκ','{am} being chased'],['φυλάσσω','','φυλασσ','{am} being guarded'],['πέμπω','','πεμπ','{am} being sent'],['κελεύω','','κελευ','{am} being ordered'],['λαμβάνω','','λαμβαν','{am} being taken'],['λείπω','','λειπ','{am} being left']],'The ending tells you it is passive. The stem has not changed.');
vt('pas-imp','pas','Imperfect passive','λύω','I was being set free','imp',[['λύω','ἐ','λῡ','{was} being set free'],['διώκω','ἐ','διωκ','{was} being chased'],['φυλάσσω','ἐ','φυλασσ','{was} being guarded'],['πέμπω','ἐ','πεμπ','{was} being sent'],['κελεύω','ἐ','κελευ','{was} being ordered'],['λαμβάνω','ἐ','λαμβαν','{was} being taken']],'Augment, present stem, then these endings.');
vt('pas-aor','pas','Aorist passive','λύω','I was set free','ap',[['λύω','ἐ','λυθ','{was} set free'],['διώκω','ἐ','διωχθ','{was} chased'],['φυλάσσω','ἐ','φυλαχθ','{was} guarded'],['πέμπω','ἐ','πεμφθ','{was} sent'],['κελεύω','ἐ','κελευσθ','{was} ordered'],['λαμβάνω','ἐ','ληφθ','{was} taken'],['λείπω','ἐ','λειφθ','{was} left'],['βάλλω','ἐ','βληθ','{was} hit']],'Look for θη. The endings are active ones, even though the meaning is passive.');
vt('pas-fut','pas','Future passive','λύω','I will be set free','mp',[['λύω','','λυθησ','will be set free'],['διώκω','','διωχθησ','will be chased'],['πέμπω','','πεμφθησ','will be sent'],['κελεύω','','κελευσθησ','will be ordered'],['λαμβάνω','','ληφθησ','will be taken']],'Look for θησ, then the -ομαι endings.');
vt('mid-aor','mid','Weak aorist middle','λύω','I set free (for myself)','am',[['λύω','ἐ','λῡσ','set free (for {myself/himself or herself})'],['δέχομαι','ἐ','δεξ','received'],['πειράομαι','ἐ','πειρασ','tried'],['ἀποκρίνομαι','ἀπε','κρῑν','answered'],['κτάομαι','ἐ','κτησ','obtained'],['μάχομαι','ἐ','μαχεσ','fought']],'Look for σ and α. The only odd one is -ω for “you”.');
POOL['mid-aor'].shift();
vt('mid-str','mid','Strong aorist middle','γίγνομαι','I became','imp',[['γίγνομαι','ἐ','γεν','became'],['ἀφικνέομαι','ἀ','φῑκ','arrived'],['πυνθάνομαι','ἐ','πυθ','found out'],['ἕπομαι','ἑ','σπ','followed'],['αἰσθάνομαι','ᾐ','σθ','noticed']],'A new stem, then the endings.');
vt('mid-fut','mid','Future in -σομαι','δέχομαι','I will receive','mp',[['δέχομαι','','δεξ','will receive'],['λαμβάνω','','ληψ','will take'],['ἀκούω','','ἀκουσ','will hear'],['μανθάνω','','μαθησ','will learn'],['γίγνομαι','','γενησ','will become'],['φεύγω','','φευξ','will flee'],['ὁράω','','ὀψ','will see'],['πείθομαι','','πεισ','will obey']],'σ, then the -ομαι endings.');
vt('mid-futc','mid','Future in -οῦμαι','μάχομαι','I will fight','em',[['μάχομαι','','μαχ','will fight'],['ἀποθνῄσκω','','ἀποθαν','will die'],['πίπτω','','πεσ','will fall'],['τρέχω','','δραμ','will run'],['πίνω','','πι','will drink']],'No σ. Learn which verbs do this with their principal parts.');
// ---- Irregular
vh('root-bain','irr','I went','βαίνω','I went','ἔ|βη|ν ἔ|βη|ς ἔ|βη| ἔ|βη|μεν ἔ|βη|τε ἔ|βη|σαν','went','The η stays all the way through.');
vh('root-gno','irr','I got to know','γιγνώσκω','I got to know','ἔ|γνω|ν ἔ|γνω|ς ἔ|γνω| ἔ|γνω|μεν ἔ|γνω|τε ἔ|γνω|σαν','got to know','The ω stays all the way through.');
vh('go','irr','I will go','εἶμι','I will go','||εἶμι ||εἶ ||εἶσι(ν) ||ἴμεν ||ἴτε ||ἴασι(ν)','will go','Long εἰ- in the singular, short ἰ- in the plural.');
vh('know','irr','I know','οἶδα','I know','||οἶδα ||οἶσθα ||οἶδε(ν) ||ἴσμεν ||ἴστε ||ἴσασι(ν)','{know/knows}','οἰδ- in the singular, ἰσ- in the plural.');
vh('say','irr','I say','φημί','I say','|φη|μί |φῄ|ς |φη|σί(ν) |φα|μέν |φα|τέ |φα|σί(ν)','{say/says}','η in the singular, α in the plural.');
vh('said','irr','I said','φημί','I said','ἔ|φη|ν ἔ|φη|σθα ἔ|φη| ἔ|φα|μεν ἔ|φα|τε ἔ|φα|σαν','said','ἔφη, he or she said, is by far the most useful one.');
vh('gave','irr','I gave','δίδωμι','I gave','ἔ|δωκ|α ἔ|δωκ|ας ἔ|δωκ|ε(ν) ἔ|δο|μεν ἔ|δο|τε ἔ|δο|σαν','gave','δωκ- in the singular, δο- in the plural.');
// ---- Subjunctive and optative: no fixed English
vt('sj-pres','sub','Present subjunctive','λύω','','sj',[['λύω','','λῡ','…']],'The present endings, made long.');
vt('sj-aor','sub','Aorist subjunctive','λύω','','sj',[['λύω','','λῡσ','…']],'No augment, and the same endings as the present subjunctive.');
vt('sj-str','sub','Strong aorist subjunctive','λαμβάνω','','sj',[['λαμβάνω','','λαβ','…']],'The aorist stem, with no augment.');
vt('sj-mid','sub','Present subjunctive, middle and passive','λύω','','sm',[['λύω','','λῡ','…']],'The -ομαι endings, made long.');
vt('sj-aom','sub','Aorist subjunctive middle','λύω','','sm',[['λύω','','λῡσ','…']],'As the present, with σ.');
vt('sj-pas','sub','Aorist subjunctive passive','λύω','','sp',[['λύω','','λυθ','…']],'θ with no augment. The endings are active and have a circumflex.');
vh('sj-be','sub','Subjunctive of “I am”','εἰμί','','||ὦ ||ᾖς ||ᾖ ||ὦμεν ||ἦτε ||ὦσι(ν)','…','Just the subjunctive endings by themselves.');
vt('op-pres','opt','Present optative','λύω','','op',[['λύω','','λῡ','…']],'Look for οι.');
vt('op-aor','opt','Aorist optative','λύω','','oa',[['λύω','','λῡσ','…']],'Look for σαι or σει. You may also meet λύσαις, λύσαι and λύσαιεν.');
vt('op-str','opt','Strong aorist optative','λαμβάνω','','op',[['λαμβάνω','','λαβ','…']],'The aorist stem, with no augment.');
vt('op-mid','opt','Present optative, middle and passive','λύω','','om',[['λύω','','λῡ','…']],'Look for οι again.');
vt('op-aom','opt','Aorist optative middle','λύω','','oam',[['λύω','','λῡσ','…']],'Look for σαι.');
vt('op-pas','opt','Aorist optative passive','λύω','','opp',[['λύω','','λυθ','…']],'Look for θει.');
vh('op-be','opt','Optative of “I am”','εἰμί','','||εἴην ||εἴης ||εἴη ||εἶμεν ||εἶτε ||εἶεν','…','You may also meet εἴημεν, εἴητε and εἴησαν.');
// ---- Nouns
nt('phylax','noun','φύλαξ (third declension)','φύλαξ','guard',{'':'φύλα: φύλα|ξ φύλα|κα φύλα|κος φύλα|κι φύλα|κες φύλα|κας φυλά|κων φύλα|ξι(ν)'},'The stem is φυλακ-. In the nominative and the dative plural, κ + σ = ξ.');
nt('soma','noun','σῶμα (third declension, neuter)','σῶμα','body',{'':'σῶμα: σῶμα| σῶμα| σώμα|τος σώμα|τι σώμα|τα σώμα|τα σωμά|των σώμα|σι(ν)'},'The stem is σωματ-. Nominative and accusative are the same, as in every neuter noun.');
nt('geron','noun','γέρων (third declension, -ντ-)','γέρων','old man',{'':'γέρ: ων οντα οντος οντι οντες οντας γερ|όντων ουσι(ν)'},'The stem is γεροντ-. γέρουσι(ν) is dative plural here, not a verb.');
nt('teichos','noun','τεῖχος (neuter -ος)','τεῖχος','wall',{'':'τείχ: τεῖχ|ος τεῖχ|ος ους ει η η τειχ|ῶν εσι(ν)'},'It looks like ἵππος in the nominative, but it is neuter: τὸ τεῖχος, and the plural is τὰ τείχη.');
nt('polis','noun','πόλις','πόλις','city',{'':'πόλ: ις ιν εως ει εις εις εων εσι(ν)'},'πόλεις is nominative or accusative plural. The genitives πόλεως and πόλεων keep the accent on πόλ-.');
nt('basileus','noun','βασιλεύς','βασιλεύς','king',{'':'βασιλ: εύς έα έως εῖ ῆς έας έων εῦσι(ν)'},'ἱππεύς goes the same way. You may also meet βασιλεῖς in the plural.');
nt('pater','noun','πατήρ','πατήρ','father',{'':'πατ: ήρ έρα ρός ρί έρες έρας έρων ράσι(ν)'},'μήτηρ, mother, and θυγάτηρ, daughter, have the same endings.');
nt('aner','noun','ἀνήρ','ἀνήρ','man, husband',{'':'ἄνδρ: ἀν|ήρ α ἀνδρ|ός ἀνδρ|ί ες ας ἀνδρ|ῶν ἀνδρ|άσι(ν)'},'After the nominative the stem is ἀνδρ-.');
nt('gyne','noun','γυνή','γυνή','woman, wife',{'':'γυναῖκ: γυν|ή γυναῖκ|α γυναικ|ός γυναικ|ί ες ας γυναικ|ῶν γυναι|ξί(ν)'},'After the nominative the stem is γυναικ-.');
nt('naus','noun','ναῦς','ναῦς','ship',{'':'ν: αῦς αῦν εώς ηί ῆες αῦς εῶν αυσί(ν)'},'ναῦς can be “ship” or “ships” (accusative). The article tells you: ἡ ναῦς or τὰς ναῦς.');
nt('zeus','noun','Ζεύς','Ζεύς','Zeus (singular only)',{'':'Δ: Ζ|εύς ία ιός ιί - - - -'},'After the nominative the stem is Δι-.');
nt('child','noun','παῖς','παῖς','child',{'':'παῖδ: πα|ῖς παῖδ|α παιδ|ός παιδ|ί ες ας παίδ|ων παι|σί(ν)'},'ὁ παῖς is a boy, ἡ παῖς is a girl.');
// ---- Adjectives
const FE='ή ήν ῆς ῇ αί άς ῶν αῖς';
nt('sophos','adj','σοφός','σοφός','wise',{masculine:'σοφ:ός όν οῦ ῷ οί ούς ῶν οῖς',feminine:'σοφ:'+FE,neuter:'σοφ:όν όν οῦ ῷ ά ά ῶν οῖς'},'The endings of ἵππος, φωνή and ἔργον.');
nt('andreios','adj','ἀνδρεῖος (feminine in -α)','ἀνδρεῖος','brave',{masculine:'ἀνδρεί: ἀνδρεῖ|ος ἀνδρεῖ|ον ου ῳ ἀνδρεῖ|οι ους ων οις',feminine:'ἀνδρεί: α αν ας ᾳ ἀνδρεῖ|αι ας ων αις',neuter:'ἀνδρεί: ἀνδρεῖ|ον ἀνδρεῖ|ον ου ῳ ἀνδρεῖ|α ἀνδρεῖ|α ων οις'},'After ε, ι or ρ the feminine has α, not η.');
nt('tachys','adj','ταχύς','ταχύς','quick',{masculine:'ταχ:ύς ύν έος εῖ εῖς εῖς έων έσι(ν)',feminine:'ταχεί: ταχεῖ|α ταχεῖ|αν ας ᾳ ταχεῖ|αι ας ταχει|ῶν αις',neuter:'ταχ:ύ ύ έος εῖ έα έα έων έσι(ν)'},'Third declension, first, then third again. That is why it is called 3-1-3.');
nt('megas','adj','μέγας','μέγας','big, great',{masculine:'μεγάλ: μέγ|ας μέγ|αν ου ῳ οι ους ων οις',feminine:'μεγάλ: η ην ης ῃ αι ας ων αις',neuter:'μεγάλ: μέγ|α μέγ|α ου ῳ α α ων οις'},'Only μέγας, μέγαν and μέγα are odd. Everything else is μεγαλ- with the endings of σοφός.');
nt('polys','adj','πολύς','πολύς','much, many',{masculine:'πολλ: πολ|ύς πολ|ύν οῦ ῷ οί ούς ῶν οῖς',feminine:'πολλ:'+FE,neuter:'πολλ: πολ|ύ πολ|ύ οῦ ῷ ά ά ῶν οῖς'},'Only πολύς, πολύν and πολύ are odd. Everything else is πολλ-.');
nt('alethes','adj','ἀληθής','ἀληθής','true',{'masc. and fem.':'ἀληθ:ής ῆ οῦς εῖ εῖς εῖς ῶν έσι(ν)',neuter:'ἀληθ:ές ές οῦς εῖ ῆ ῆ ῶν έσι(ν)'},'Masculine and feminine are the same. ἀληθῆ is masculine singular or neuter plural.');
nt('adikos','adj','ἄδικος (two endings)','ἄδικος','unjust',{'masc. and fem.':'ἀδίκ: ἄδικ|ος ἄδικ|ον ου ῳ ἄδικ|οι ους ων οις',neuter:'ἀδίκ: ἄδικ|ον ἄδικ|ον ου ῳ ἄδικ|α ἄδικ|α ων οις'},'There is no separate feminine, so a woman is ἄδικος too.');
nt('kallion','adj','καλλίων','καλλίων','finer, more beautiful',{'masc. and fem.':'καλλί: ων ονα ονος ονι ονες ονας καλλι|όνων οσι(ν)',neuter:'καλλί: κάλλι|ον κάλλι|ον ονος ονι ονα ονα καλλι|όνων οσι(ν)'},'You may also meet καλλίω for -ονα, and καλλίους for -ονες or -ονας.');
nt('pas','adj','πᾶς','πᾶς','all, every',{masculine:'πάντ: π|ᾶς α παντ|ός παντ|ί ες ας ων π|ᾶσι(ν)',feminine:'πάσ: πᾶσ|α πᾶσ|αν ης ῃ πᾶσ|αι ας πασ|ῶν αις',neuter:'πάντ: π|ᾶν π|ᾶν παντ|ός παντ|ί α α ων π|ᾶσι(ν)'},'Stem παντ- for masculine and neuter, πασ- for feminine.');
nt('heis','adj','εἷς','εἷς','one (singular only)',{masculine:'ἕν: ε|ἷς α ἑν|ός ἑν|ί - - - -',feminine:'μι: μί|α μί|αν ᾶς ᾷ - - - -',neuter:'ἕν: ἕν| ἕν| ἑν|ός ἑν|ί - - - -'},'οὐδείς and μηδείς, no one, are οὐδ- or μηδ- with this on the end.');
nt('oudeis','adj','οὐδείς','οὐδείς','no one, nothing (singular only)',{masculine:'οὐδέν: οὐδ|είς α οὐδεν|ός οὐδεν|ί - - - -',feminine:'οὐδεμι: οὐδεμί|α οὐδεμί|αν ᾶς ᾷ - - - -',neuter:'οὐδέν: οὐδέν| οὐδέν| οὐδεν|ός οὐδεν|ί - - - -'},'μηδείς goes the same way.');
nt('treis','adj','τρεῖς','τρεῖς','three (plural only)',{'masc. and fem.':'τρ: - - - - εῖς εῖς ιῶν ισί(ν)',neuter:'τρ: - - - - ία ία ιῶν ισί(ν)'},'δύο, two, has only one other form: δυοῖν for the genitive and dative.');
nt('tettares','adj','τέσσαρες','τέσσαρες','four (plural only)',{'masc. and fem.':'τέσσαρ: - - - - ες ας τεσσάρ|ων σι(ν)',neuter:'τέσσαρ: - - - - α α τεσσάρ|ων σι(ν)'},'From five to ten the numbers never change.');
// ---- Pronouns
nt('tis','pro','τίς; who?','τίς;','who? which? what?',{'masc. and fem.':'τίν: τί|ς α ος ι ες ας ων τί|σι(ν)',neuter:'τίν: τί| τί| ος ι α α ων τί|σι(ν)'},'The accent never leaves the first syllable, and it never becomes a grave.');
nt('tis2','pro','τις, someone','τις','someone, a certain',{'masc. and fem.':'τιν: τι|ς ά ός ί ές άς ῶν τι|σί(ν)',neuter:'τιν: τι| τι| ός ί ά ά ῶν τι|σί(ν)'},'No accent, or an accent on the ending, means “someone”. It comes after its noun.');
nt('ego','pro','ἐγώ and ἡμεῖς','ἐγώ','I, we',{'':': ||ἐγώ ||ἐμέ ||ἐμοῦ ||ἐμοί |ἡμ|εῖς |ἡμ|ᾶς |ἡμ|ῶν |ἡμ|ῖν'},'The short forms με, μου and μοι mean the same.');
nt('sy','pro','σύ and ὑμεῖς','σύ','you',{'':': ||σύ ||σέ ||σοῦ ||σοί |ὑμ|εῖς |ὑμ|ᾶς |ὑμ|ῶν |ὑμ|ῖν'},'ἡμ- is “we, us”. ὑμ- is “you”.');
nt('autos','pro','αὐτός','αὐτός','self; him, her, it, them',{masculine:'αὐτ:ός όν οῦ ῷ οί ούς ῶν οῖς',feminine:'αὐτ:'+FE,neuter:'αὐτ:ό ό οῦ ῷ ά ά ῶν οῖς'},'As σοφός, but the neuter singular is αὐτό, with no ν.');
nt('houtos','pro','οὗτος, this','οὗτος','this, these',{masculine:'τούτ: οὗτ|ος τοῦτ|ον ου ῳ οὗτ|οι ους ων οις',feminine:'ταύτ: αὕτ|η ην ης ῃ αὗτ|αι ας τούτ|ων αις',neuter:'τούτ: τοῦτ|ο τοῦτ|ο ου ῳ ταῦτ|α ταῦτ|α ων οις'},'It starts with τ wherever “the” does. ου goes with an o sound in the ending, αυ with an a or e sound.');
nt('hode','pro','ὅδε, this here','ὅδε','this, these',{masculine:': |ὅ|δε |τόν|δε |τοῦ|δε |τῷ|δε |οἵ|δε |τούσ|δε |τῶν|δε |τοῖσ|δε',feminine:': |ἥ|δε |τήν|δε |τῆσ|δε |τῇ|δε |αἵ|δε |τάσ|δε |τῶν|δε |ταῖσ|δε',neuter:': |τό|δε |τό|δε |τοῦ|δε |τῷ|δε |τά|δε |τά|δε |τῶν|δε |τοῖσ|δε'},'“The” with -δε on the end.');
nt('ekeinos','pro','ἐκεῖνος, that','ἐκεῖνος','that, those',{masculine:'ἐκείν: ἐκεῖν|ος ἐκεῖν|ον ου ῳ ἐκεῖν|οι ους ων οις',feminine:'ἐκείν: η ην ης ῃ ἐκεῖν|αι ας ων αις',neuter:'ἐκείν: ἐκεῖν|ο ἐκεῖν|ο ου ῳ ἐκεῖν|α ἐκεῖν|α ων οις'},'The neuter singular is ἐκεῖνο, with no ν.');
nt('hos','pro','ὅς, who and which','ὅς','who, which',{masculine:': ||ὅς ||ὅν ||οὗ ||ᾧ ||οἵ ||οὕς ||ὧν ||οἷς',feminine:': ||ἥ ||ἥν ||ἧς ||ᾗ ||αἵ ||ἅς ||ὧν ||αἷς',neuter:': ||ὅ ||ὅ ||οὗ ||ᾧ ||ἅ ||ἅ ||ὧν ||οἷς'},'Almost “the” without its τ. Every form has a rough breathing and an accent.');
nt('heauton','pro','ἑαυτόν','ἑαυτόν','himself, herself, itself',{masculine:'ἑαυτ:- όν οῦ ῷ - ούς ῶν οῖς',feminine:'ἑαυτ:- ήν ῆς ῇ - άς ῶν αῖς',neuter:'ἑαυτ:- ό οῦ ῷ - ά ῶν οῖς'},'It has no nominative, because it always points back to the subject.');
// ---- Participles
nt('p-pres','par','Present participle','λύων','setting free',{masculine:'λύ: ων οντα οντος οντι οντες οντας λυ|όντων ουσι(ν)',feminine:'λύ: ουσα ουσαν λυ|ούσης λυ|ούσῃ ουσαι λυ|ούσας λυ|ουσῶν λυ|ούσαις',neuter:'λύ: λῦ|ον λῦ|ον οντος οντι οντα οντα λυ|όντων ουσι(ν)'},'Masculine and neuter go like γέρων. The feminine goes like θάλασσα.');
nt('p-be','par','Participle of “I am”','ὤν','being',{masculine:': ||ὤν ||ὄντα ||ὄντος ||ὄντι ||ὄντες ||ὄντας ||ὄντων ||οὖσι(ν)',feminine:': ||οὖσα ||οὖσαν ||οὔσης ||οὔσῃ ||οὖσαι ||οὔσας ||οὐσῶν ||οὔσαις',neuter:': ||ὄν ||ὄν ||ὄντος ||ὄντι ||ὄντα ||ὄντα ||ὄντων ||οὖσι(ν)'},'The endings of λύων by themselves.');
nt('p-weak','par','Weak aorist participle','λύσας','having set free',{masculine:'λύσ: ας αντα αντος αντι αντες αντας λυσ|άντων ασι(ν)',feminine:'λύσ: ασα ασαν λυσ|άσης λυσ|άσῃ ασαι λυσ|άσας λυσ|ασῶν λυσ|άσαις',neuter:'λύσ: λῦσ|αν λῦσ|αν αντος αντι αντα αντα λυσ|άντων ασι(ν)'},'Look for σα and no augment.');
nt('p-str','par','Strong aorist participle','λαβών','having taken',{masculine:'λαβ:ών όντα όντος όντι όντες όντας όντων οῦσι(ν)',feminine:'λαβ:οῦσα οῦσαν ούσης ούσῃ οῦσαι ούσας ουσῶν ούσαις',neuter:'λαβ:όν όν όντος όντι όντα όντα όντων οῦσι(ν)'},'The aorist stem, no augment, and the accent on the ending.');
nt('p-mp','par','Present participle in -ομενος','λυόμενος','being set free',{masculine:'λυομέν: λυόμεν|ος λυόμεν|ον ου ῳ λυόμεν|οι ους ων οις',feminine:'λυομέν: η ην ης ῃ λυόμεν|αι ας ων αις',neuter:'λυομέν: λυόμεν|ον λυόμεν|ον ου ῳ λυόμεν|α λυόμεν|α ων οις'},'-ομεν- in the middle, then the endings of σοφός.');
nt('p-am','par','Aorist participle in -αμενος','λυσάμενος','having set free (for oneself)',{masculine:'λυσαμέν: λυσάμεν|ος λυσάμεν|ον ου ῳ λυσάμεν|οι ους ων οις',feminine:'λυσαμέν: η ην ης ῃ λυσάμεν|αι ας ων αις',neuter:'λυσαμέν: λυσάμεν|ον λυσάμεν|ον ου ῳ λυσάμεν|α λυσάμεν|α ων οις'},'-αμεν- in the middle, then the endings of σοφός.');
nt('p-pas','par','Aorist passive participle','λυθείς','having been set free',{masculine:'λυθ:είς έντα έντος έντι έντες έντας έντων εῖσι(ν)',feminine:'λυθ:εῖσα εῖσαν είσης είσῃ εῖσαι είσας εισῶν είσαις',neuter:'λυθ:έν έν έντος έντι έντα έντα έντων εῖσι(ν)'},'Look for θε and no augment.');
// ---- Commands and infinitives
xt('ive-pres','cmd','Present commands','set free!',['to one person','to several'],{active:'|λῦ|ε |λύ|ετε','-ομαι verbs':'|δέχ|ου |δέχ|εσθε'},'-ετε and -εσθε look the same as “you” in the present tense. The sense tells you.');
xt('ive-aor','cmd','Aorist commands','set free!',['to one person','to several'],{weak:'|λῦσ|ον |λύσ|ατε',strong:'|λίπ|ε |λίπ|ετε','weak -μαι':'|δέξ|αι |δέξ|ασθε','strong -μαι':'|γεν|οῦ |γέν|εσθε'},'No augment, because nothing is past. Three strong ones move the accent: λαβέ, εἰπέ, ἐλθέ.');
xt('infs','cmd','Infinitives','to set free',['active','middle','passive'],{present:'|λύ|ειν |λύ|εσθαι |λύ|εσθαι',future:'|λύσ|ειν |λύσ|εσθαι |λυθήσ|εσθαι',aorist:'|λῦσ|αι |λύσ|ασθαι |λυθ|ῆναι'},'Strong aorists have λαβεῖν, to take, and γενέσθαι, to become.');
const GRP=[['act','Verbs: active'],['mid','Verbs in -ομαι'],['pas','Verbs: passive'],['con','Verbs in -έω and -άω'],['irr','Irregular verbs'],['cmd','Commands and infinitives'],['par','Participles'],['sub','Subjunctive'],['opt','Optative'],['noun','Nouns'],['adj','Adjectives'],['pro','Pronouns and “the”']];
