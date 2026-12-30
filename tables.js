// Endings. Each cell is "start|stem|ending": the parts are coloured, and the start (the augment) may be empty.
// "v" verbs have rows by person; "n" tables have rows by case. note = the pattern to notice.
const PERSONS=[['1s','I'],['2s','you (one person)'],['3s','he, she, it'],['1p','we'],['2p','you (more than one)'],['3p','they']];
const V=(a,b,e)=>e.map((x,i)=>`${i===3||i===4?b:a}|${x}`);
const END={pres:['ω','εις','ει','ομεν','ετε','ουσι(ν)'],imp:['ον','ες','ε(ν)','ομεν','ετε','ον'],weak:['α','ας','ε(ν)','αμεν','ατε','αν']};
// The verbs in the drills: present stem, imperfect and aorist (short form for I, you, he and they | long form for we and you all),
// type of aorist, then the English: base, -s, past, -ing. why = what the aorist does to the stem.
const VERBS=[
 ['λύω','λύ','ἔ|λυ ἐ|λύ','ἔ|λυσ ἐ|λύσ','weak','set free','sets free','set free','setting free','λυ- + σ = λυσ-'],
 ['διώκω','διώκ','ἐ|δίωκ ἐ|διώκ','ἐ|δίωξ ἐ|διώξ','weak','chase','chases','chased','chasing','διωκ- + σ = διωξ-'],
 ['φυλάσσω','φυλάσσ','ἐ|φύλασσ ἐ|φυλάσσ','ἐ|φύλαξ ἐ|φυλάξ','weak','guard','guards','guarded','guarding','φυλασσ- + σ becomes φυλαξ-'],
 ['γράφω','γράφ','ἔ|γραφ ἐ|γράφ','ἔ|γραψ ἐ|γράψ','weak','write','writes','wrote','writing','γραφ- + σ = γραψ-'],
 ['πέμπω','πέμπ','ἔ|πεμπ ἐ|πέμπ','ἔ|πεμψ ἐ|πέμψ','weak','send','sends','sent','sending','πεμπ- + σ = πεμψ-'],
 ['κελεύω','κελεύ','ἐ|κέλευ ἐ|κελεύ','ἐ|κέλευσ ἐ|κελεύσ','weak','order','orders','ordered','ordering','κελευ- + σ = κελευσ-'],
 ['κρύπτω','κρύπτ','ἔ|κρυπτ ἐ|κρύπτ','ἔ|κρυψ ἐ|κρύψ','weak','hide','hides','hid','hiding','κρυπτ- + σ becomes κρυψ-'],
 ['θαυμάζω','θαυμάζ','ἐ|θαύμαζ ἐ|θαυμάζ','ἐ|θαύμασ ἐ|θαυμάσ','weak','admire','admires','admired','admiring','θαυμαζ- loses its ζ before σ: θαυμασ-'],
 ['ἀκούω','ἀκού','ἤ|κου ἠ|κού','ἤ|κουσ ἠ|κούσ','weak','hear','hears','heard','hearing','ἀκου- + σ = ἀκουσ-, and the augment turns ἀ- into ἠ-'],
 ['λαμβάνω','λαμβάν','ἐ|λάμβαν ἐ|λαμβάν','ἔ|λαβ ἐ|λάβ','strong','take','takes','took','taking','the stem shrinks from λαμβαν- to λαβ-'],
 ['βάλλω','βάλλ','ἔ|βαλλ ἐ|βάλλ','ἔ|βαλ ἐ|βάλ','strong','throw','throws','threw','throwing','βαλλ- loses a λ: βαλ-'],
 ['λείπω','λείπ','ἔ|λειπ ἐ|λείπ','ἔ|λιπ ἐ|λίπ','strong','leave','leaves','left','leaving','λειπ- loses its ε: λιπ-'],
 ['φεύγω','φεύγ','ἔ|φευγ ἐ|φεύγ','ἔ|φυγ ἐ|φύγ','strong','run away','runs away','ran away','running away','φευγ- loses its ε: φυγ-'],
 ['μανθάνω','μανθάν','ἐ|μάνθαν ἐ|μανθάν','ἔ|μαθ ἐ|μάθ','strong','learn','learns','learnt','learning','the stem shrinks from μανθαν- to μαθ-'],
 ['εὑρίσκω','εὑρίσκ','ηὕ|ρισκ ηὑ|ρίσκ','ηὗ|ρ ηὕ|ρ','strong','find','finds','found','finding','the stem shrinks from εὑρισκ- to εὑρ-, and the augment makes it ηὑρ-']
].map(([g,p,i,a,type,base,s,past,ing,why])=>{const [i1,i2]=i.split(' '),[a1,a2]=a.split(' ');return {g,type,base,s,past,ing,why,
 present:V('|'+p,'|'+p,END.pres),imperfect:V(i1,i2,END.imp),aorist:V(a1,a2,type==='weak'?END.weak:END.imp)};});
const verb=g=>VERBS.find(v=>v.g===g);
const NOUN=(...r)=>[['nom','nominative'],['acc','accusative'],['gen','genitive'],['dat','dative']].map(([k,n],i)=>[k,n,r[i]]);
const LY=verb('λύω'), LA=verb('λαμβάνω');
const TABLES=[
 {id:'present',kind:'v',name:'Present',of:'λύω',say:'I set free, I am setting free',cols:[['',LY.present]],note:'No augment. The stem is the one you see in the vocabulary list.'},
 {id:'imperfect',kind:'v',name:'Imperfect',of:'λύω',say:'I was setting free, I used to set free',cols:[['',LY.imperfect]],note:'Augment + present stem. “I” and “they” look the same: ἔλυον.'},
 {id:'weak',kind:'v',name:'Weak aorist',of:'λύω',say:'I set free (past)',cols:[['',LY.aorist]],note:'Augment + σ + endings in α, except ε for “he, she, it”.'},
 {id:'strong',kind:'v',name:'Strong aorist',of:'λαμβάνω',say:'I took',cols:[['',LA.aorist]],note:'Augment + a new, shorter stem + exactly the imperfect endings.'},
 {id:'article',kind:'n',name:'The: ὁ, ἡ, τό',of:'ὁ',cols:[['masculine',['||ὁ','|τ|όν','|τ|οῦ','|τ|ῷ','||οἱ','|τ|ούς','|τ|ῶν','|τ|οῖς']],['feminine',['||ἡ','|τ|ήν','|τ|ῆς','|τ|ῇ','||αἱ','|τ|άς','|τ|ῶν','|τ|αῖς']],['neuter',['|τ|ό','|τ|ό','|τ|οῦ','|τ|ῷ','|τ|ά','|τ|ά','|τ|ῶν','|τ|οῖς']]],note:'Learn this one first. Most noun endings copy it, and in a passage it tells you the case even when you don’t know the noun.'},
 {id:'hippos',kind:'n',name:'ἵππος (masculine -ος)',of:'ἵππος',say:'horse',cols:[['',['|ἵππ|ος','|ἵππ|ον','|ἵππ|ου','|ἵππ|ῳ','|ἵππ|οι','|ἵππ|ους','|ἵππ|ων','|ἵππ|οις']]],note:'A few -ος nouns are feminine, such as ἡ νῆσος and ἡ ὁδός. The endings are the same, but the article is ἡ.'},
 {id:'ergon',kind:'n',name:'ἔργον (neuter -ον)',of:'ἔργον',say:'work, deed',cols:[['',['|ἔργ|ον','|ἔργ|ον','|ἔργ|ου','|ἔργ|ῳ','|ἔργ|α','|ἔργ|α','|ἔργ|ων','|ἔργ|οις']]],note:'Neuter nominative and accusative are always the same, and always end in -α in the plural.'},
 {id:'phone',kind:'n',name:'φωνή (feminine -η)',of:'φωνή',say:'voice',cols:[['',['|φων|ή','|φων|ήν','|φων|ῆς','|φων|ῇ','|φων|αί','|φων|άς','|φων|ῶν','|φων|αῖς']]],note:'The plural endings are shared by every noun of this family.'},
 {id:'chora',kind:'n',name:'χώρα (feminine -α)',of:'χώρα',say:'country',cols:[['',['|χώρ|α','|χώρ|αν','|χώρ|ας','|χώρ|ᾳ','|χῶρ|αι','|χώρ|ας','|χωρ|ῶν','|χώρ|αις']]],note:'After ε, ι or ρ the α stays all the way through. χώρας can be genitive singular or accusative plural, so check the article: τῆς or τάς.'},
 {id:'thalassa',kind:'n',name:'θάλασσα (feminine -α/-ης)',of:'θάλασσα',say:'sea',cols:[['',['|θάλασσ|α','|θάλασσ|αν','|θαλάσσ|ης','|θαλάσσ|ῃ','|θάλασσ|αι','|θαλάσσ|ας','|θαλασσ|ῶν','|θαλάσσ|αις']]],note:'α in the nominative and accusative singular, η in the genitive and dative singular.'},
 {id:'polites',kind:'n',name:'πολίτης (masculine -ης)',of:'πολίτης',say:'citizen',cols:[['',['|πολίτ|ης','|πολίτ|ην','|πολίτ|ου','|πολίτ|ῃ','|πολῖτ|αι','|πολίτ|ας','|πολιτ|ῶν','|πολίτ|αις']]],note:'Masculine, so the article is ὁ. The genitive singular borrows -ου from ἵππος.'},
 {id:'neanias',kind:'n',name:'νεανίας (masculine -ας)',of:'νεανίας',say:'young man',cols:[['',['|νεανί|ας','|νεανί|αν','|νεανί|ου','|νεανί|ᾳ','|νεανί|αι','|νεανί|ας','|νεανι|ῶν','|νεανί|αις']]],note:'The same as πολίτης, but with α instead of η.'}
];
