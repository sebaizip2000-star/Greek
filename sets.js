// The rest of the vocabulary sets. One word a line: Greek | extra right answers (; between separate meanings) | future aorist aorist-passive if OCR's list leaves them out | how to remember it.
// Every "comes from" is a real derivation, because question 9 asks for them.
const SET=(id,name,why,kind,text)=>SETS.push({id,name,why,kind,items:text.trim().split('\n').map(l=>{const [g,a='',f='',h='']=l.split('|').map(x=>x.trim());return [g,a,h,f||undefined];})});
SET('verbs2','Verbs 2','20 everyday verbs','v',`
λύω|set free,release,untie||**Analysis**: untying something to see how it works. | 
λέγω|say,speak,tell||**Dialect** and **lecture**’s cousins: words about speaking.
ὁράω|see||**Panorama**: a view of everything, πᾶς + ὁράω.
ἔρχομαι|come;go||**Proselyte**: someone who has come over to a new religion, from ἦλθον.
ἔχω|have,hold||**Epoch**: a “holding point” in time.
ἄγω|lead,bring||**Synagogue**: a place where people are brought together.
φέρω|carry,bring;endure,bear||**Metaphor**: carries a meaning across. **Christopher**: “Christ carrier”.
βαίνω|go||**Acrobat**: someone who goes on tiptoe.
τρέχω|run||The aorist ἔδραμον gives **hippodrome**: a running track for horses.
μένω|stay,remain;wait for,wait||Its future, μενῶ, differs from the present only in the circumflex.
πίπτω|fall||**Symptom**: something that “falls” at the same time as an illness.
πίνω|drink|πιοῦμαι/πίομαι ἔπιον -|**Symposium**: at first, a drinking party.
ἐσθίω|eat||The aorist ἔφαγον gives **sarcophagus**: “flesh eater”.
γιγνώσκω|get to know,know,realise,understand||**Diagnosis**: getting to know what is wrong.
διδάσκω|teach;tell||**Didactic**: meant to teach you something.
εἰμί|am,be|ἔσομαι - -|**Ontology**: the study of being, from the participle ὤν, ὄντος.
γίγνομαι|become;happen,occur||**Genesis**: how something came to be.
πάσχω|suffer,experience||**Sympathy** and **pathetic**, from ἔπαθον: feeling and suffering.
ἀποθνῄσκω|die;am killed,be killed||From the same family as θάνατος, death.
ἀποκτείνω|kill||It has no passive of its own: Greek uses ἀποθνῄσκω for “be killed”.
`.replace('works. | ','works.').replace(/\|\|\*\*Analysis/,'|λύσω ἔλυσα ἐλύθην|**Analysis').replace('**Dialect** and **lecture**’s cousins: words about speaking.','**Dialect**: the way people of one place speak.'));
SET('verbs3','Verbs 3','18 verbs in -έω and -άω','v',`
ποιέω|do,make|ποιήσω ἐποίησα ἐποιήθην|**Poet**: a maker of verses.
φιλέω|love,like;am accustomed,be accustomed,am used to|φιλήσω ἐφίλησα ἐφιλήθην|**Philosophy**: love of wisdom.
μισέω|hate|μισήσω ἐμίσησα ἐμισήθην|**Misanthrope**: someone who hates people.
ζητέω|look for,seek,search for|ζητήσω ἐζήτησα ἐζητήθην|No common English word comes from it.
οἰκέω|live,live in,inhabit,dwell|οἰκήσω ᾤκησα ᾠκήθην|From the same family as οἰκία, house. **Ecumenical**: of the whole inhabited world.
αἰτέω|ask for,beg,ask|αἰτήσω ᾔτησα ᾐτήθην|Asking **for** a thing. ἐρωτάω is asking a question.
ἐρωτάω|ask,ask a question,question||Asking a **question**. Don’t mix up its forms with ἐρῶ, I will say.
καλέω|call,invite||**Ecclesiastical**: from ἐκκλησία, people “called out” to a meeting.
βοηθέω|help,come to help,run to help|βοηθήσω ἐβοήθησα -|Takes the dative. Don’t mix it up with βοάω, I shout.
βοάω|shout,cry out|βοήσομαι ἐβόησα -|The same family as βοή, a shout.
νικάω|win,conquer,defeat|νικήσω ἐνίκησα ἐνικήθην|**Nike**: the goddess of victory. **Nicholas**: “victory of the people”.
τιμάω|honour,respect|τιμήσω ἐτίμησα ἐτιμήθην|**Timothy**: “honouring God”.
γελάω|laugh||No common English word comes from it.
ἀδικέω|do wrong,wrong;injure,harm|ἀδικήσω ἠδίκησα ἠδικήθην|ἀ- (not) + δίκη (justice).
ἀναχωρέω|retreat,withdraw,go back|ἀναχωρήσω ἀνεχώρησα -|**Anchorite**: a religious person who withdraws from the world.
αἱρέω|take,capture,seize||**Heresy**: at first, a “taking” or choice of belief.
φοβέομαι|am afraid,fear,be afraid,am afraid of||**Phobia**: a strong fear.
πειράομαι|try,attempt||**Pirate**: someone who makes attempts on ships. **Empirical**: found by trying.
`);
SET('verbs4','Verbs 4','18 verbs in -ομαι','v',`
βούλομαι|want,wish||The same family as βουλή, a plan.
δέχομαι|receive,welcome,accept||**Synecdoche**, a figure of speech, has it at the end.
μάχομαι|fight||The same family as μάχη, battle.
πείθομαι|obey|πείσομαι ἐπιθόμην -|Takes the dative. The active, πείθω, is “persuade”.
πορεύομαι|march,travel,go||**Emporium**: a trading place, from πόρος, a way through.
ἕπομαι|follow||Takes the dative. Its imperfect is εἱπόμην.
ἀφικνέομαι|arrive,reach||Look for ἀφικ- in the aorist ἀφικόμην.
ἀποκρίνομαι|answer,reply||The same family as **critic**, from κρίνω, judge.
πυνθάνομαι|find out,learn;ask,inquire||The aorist ἐπυθόμην is easy to mix up with ἔπαθον, I suffered.
αἰσθάνομαι|notice,perceive||**Anaesthetic**: something that stops you feeling.
ὑπισχνέομαι|promise||Its aorist, ὑπεσχόμην, is easy to miss in a passage.
κτάομαι|obtain,get,acquire||No common English word comes from it.
χράομαι|use;treat||Takes the dative. The same family as χρήσιμος, useful.
ὀργίζομαι|grow angry with,get angry with,am angry with,get angry,become angry||Takes the dative. From ὀργή, anger.
φαίνομαι|seem,appear||**Phenomenon**: something that appears. **Phantom** is from the same family.
παύομαι|stop,cease from,cease|παύσομαι ἐπαυσάμην -|To stop **yourself**. The active, παύω, is to stop someone else.
ἄρχομαι|begin,start|ἄρξομαι ἠρξάμην -|Takes the genitive. The active, ἄρχω, is “rule”.
κρύπτομαι|hide,hide myself|κρύψομαι ἐκρυψάμην -|Hiding **yourself**. The active hides something else.
`);
SET('verbs5','Verbs 5','19 verbs about doing things to people','v',`
πείθω|persuade|πείσω ἔπεισα ἐπείσθην|Peitho was the goddess of persuasion.
πιστεύω|trust,believe,believe in|πιστεύσω ἐπίστευσα ἐπιστεύθην|Takes the dative. The same family as πιστός, faithful.
ἀγγέλλω|announce,report||**Evangelist**: someone who announces good news.
ἀναγκάζω|force,compel||From ἀνάγκη, necessity.
κωλύω|prevent,stop,hinder|κωλύσω ἐκώλυσα ἐκωλύθην|Followed by an infinitive: stop someone doing something.
παύω|stop|παύσω ἔπαυσα ἐπαύθην|**Pause**.
βλάπτω|harm,damage,hurt|βλάψω ἔβλαψα ἐβλάβην/ἐβλάφθην|**Blasphemy** may come from it: harmful speech.
κολάζω|punish|κολάσω ἐκόλασα ἐκολάσθην|No common English word comes from it.
φονεύω|murder,kill|φονεύσω ἐφόνευσα ἐφονεύθην|Don’t mix it up with φωνή, voice.
σῴζω|save,rescue,keep||**Creosote**: a “flesh saver”, once used to preserve meat.
κλέπτω|steal||**Kleptomaniac**: someone who can’t stop stealing.
ἄρχω|rule,rule over|ἄρξω ἦρξα ἤρχθην|Takes the genitive. **Monarch**: one person who rules alone.
διαφθείρω|destroy;corrupt||Socrates was accused of **corrupting** the young.
προσβάλλω|attack|προσβαλῶ προσέβαλον -|πρός (against) + βάλλω (throw). Takes the dative.
εἰσβάλλω|throw into;invade|εἰσβαλῶ εἰσέβαλον -|εἰς (into) + βάλλω (throw).
δίδωμι|give||**Antidote**: something given against a poison.
παρέχω|provide,supply;cause|παρέξω παρέσχον -|παρά + ἔχω.
θάπτω|bury||**Epitaph**, from the related τάφος: words on a tomb.
καίω|burn||**Caustic**: something that burns.
`);
SET('verbs6','Verbs 6','20 more verbs','v',`
πράσσω|do,manage;fare,get on||**Practice** and **practical**: to do with doing.
πλέω|sail||From the same family as πλοῖον, boat.
καθεύδω|sleep,am asleep|καθευδήσω - -|Don’t mix it up with καθίζω, I sit.
καθίζω|sit down,sit;make to sit||Don’t mix it up with καθεύδω, I sleep.
κόπτω|cut,cut down||**Comma**: a piece “cut off”.
νομίζω|think,believe,consider||The same family as νόμος, custom.
ἐθέλω|am willing,wish,be willing,want||No common English word comes from it.
μέλλω|intend,am about to,am going to;hesitate,delay||Followed by a future infinitive.
ἐλπίζω|hope;expect||From ἐλπίς, hope.
δακρύω|cry,weep|δακρύσω ἐδάκρυσα -|From δάκρυον, a tear.
θύω|sacrifice|θύσω ἔθυσα ἐτύθην|Don’t mix it up with θύρα, door.
συλλέγω|collect,gather||**Syllogism** is from the same family. συλ- is “together”.
παρασκευάζω|prepare|παρασκευάσω παρεσκεύασα παρεσκευάσθην|The Greek for Friday, παρασκευή, is the day of “preparation”.
ἐκφεύγω|escape|ἐκφεύξομαι ἐξέφυγον -|ἐκ (out) + φεύγω: run away **and get out**.
οἶδα|know|- - -|It means “know” in the present, though its endings look past.
φημί|say||**Prophet**: someone who speaks out for a god.
εἶμι|shall go,will go|- - -|The circumflex tells it from εἰμί, I am.
δεῖ|it is necessary,must,i must,one must||Someone (accusative) must do something (infinitive).
χρή|it is necessary,must,i must,one must|- - -|Works just like δεῖ.
δοκεῖ|it seems good to me,i decide,decide,it seems good||**Dogma**: what seems right to an authority.
`);
SET('verbs7','Small verb forms','7 forms OCR lists by themselves','v',`
ἔξεστι(ν) μοι|i am allowed,it is possible for me,it is possible,am allowed|- - -|The person is dative: “it is allowed **to me**”.
οἷός τ’ εἰμί|am able,can,be able|- - -|An infinitive follows. Watch for οἷοί τ’ ἦσαν, “they were able”.
ἔφη|he said,she said,said|- - -|From φημί. It often sits in the middle of the words spoken.
δοῦναι|to give,give|- - -|The aorist infinitive of δίδωμι.
εἰδέναι|to know,know|- - -|The infinitive of οἶδα.
ἰέναι|to go,go|- - -|The infinitive of εἶμι.
ἰών|going|- - -|The participle of εἶμι.
εἰδώς|knowing|- - -|The participle of οἶδα.
`.replace("7 forms","8 forms"));
SETS.at(-1).why='8 forms OCR lists by themselves';
SET('nouns2','Nouns 2','20 words for people','n',`
ἄνθρωπος|man,human being,human,person||**Anthropology**: the study of human beings.
ἀνήρ|man;husband||**Androgynous**: both male and female, ἀνήρ + γυνή.
γυνή|woman;wife||**Gynaecologist**: a doctor for women.
παῖς|child,boy,girl;son,daughter||**Paediatrician**: a children’s doctor.
πατήρ|father||**Patriarch**: a father who rules.
μήτηρ|mother||**Metropolis**: a “mother city”.
υἱός|son||No common English word comes from it.
θυγάτηρ|daughter||No common English word comes from it, but **daughter** itself is a distant cousin.
νεανίας|young man||From νέος, young.
γέρων|old man||**Gerontology**: the study of old age. Give a meaning about **old** people.
δεσπότης|master||**Despot**: a ruler with total power.
φίλος|friend||**Bibliophile**: a friend of books.
φίλη|friend,friend (female)||The feminine of φίλος.
ἐχθρός, ἐχθροῦ, ὁ|enemy,personal enemy||A **personal** enemy. πολέμιοι are the enemy in a war.
βασιλεύς|king||**Basil**: the “royal” herb. **Basilica**: a royal hall.
ἰατρός|doctor||**Psychiatrist**: a doctor for the mind.
ἔνοικος|inhabitant||ἐν + οἰκέω: someone who lives in a place.
Ζεύς|zeus||The genitive is Διός.
θεά|goddess||The feminine of θεός.
Ἕλλην|a greek,greek||**Hellenic**: Greek.
`);
SET('nouns3','Nouns 3','20 words for war and the city','n',`
πολέμιοι|the enemy,enemy,enemies||The same family as πόλεμος, war.
σύμμαχοι|allies||σύν (with) + μάχομαι (fight): people who fight beside you.
αἰχμάλωτος|prisoner of war,prisoner,captive||Taken by the spear, αἰχμή.
φύλαξ|guard||The same family as φυλάσσω. **Phylactery**: a small box that “guards” holy writing.
ἱππεύς|cavalryman,horseman||From ἵππος, horse.
ναύτης|sailor||**Astronaut**: a sailor among the stars.
ἡγεμών|leader;guide||**Hegemony**: being the leading power.
στρατιά|army||The same family as στρατηγός.
ναυτικόν|fleet,navy||**Nautical**: to do with ships.
μάχη|battle,fight||The same family as μάχομαι.
νίκη|victory||**Nike**: the goddess of victory.
ὅπλα|weapons,armour,arms||**Hoplite**: a soldier with heavy armour.
ἀσπίς|shield||No common English word comes from it.
ξίφος|sword||**Xiphoid**: sword-shaped, the name of a small bone in the chest.
τεῖχος|wall,city wall||No common English word comes from it.
πόλις|city,city-state,state||**Police**, **politics**, **metropolis**.
δῆμος|people,community||**Democracy**: power of the people.
ἐκκλησία|assembly,meeting||**Ecclesiastical**: to do with the church.
βουλή|plan;council||The council of Athens.
ἄρχων|ruler;magistrate||**Monarch** and **anarchy** are from ἄρχω, rule.
`);
SET('nouns4','Nouns 4','20 words for the world around us','n',`
γῆ|land,earth||**Geography**: writing about the earth.
χώρα|country,land||Don’t mix it up with χείρ, hand.
οὐρανός|sky,heaven||**Uranus**: the planet named after the sky god.
ὄρος|mountain,hill||**Orogeny**: how mountains are made.
ποταμός|river||**Hippopotamus**: a river horse. **Mesopotamia**: “between the rivers”.
ὕδωρ|water||**Hydrant**, **hydroelectric**.
πῦρ|fire||**Pyromaniac**, **pyre**.
δένδρον|tree||**Rhododendron**: “rose tree”.
ἄνεμος|wind||**Anemometer**: measures the wind.
χειμών|storm;winter||No common English word comes from it.
ἀγρός|field;countryside||**Agronomy**: the science of farming.
λιμήν|harbour||No common English word comes from it.
ὁδός|road,way;journey||**Exodus**: the way out. **Method** is from it too.
πλοῖον|boat,ship||The same family as πλέω, I sail.
ναῦς|ship||**Nausea**: at first, seasickness.
τόπος|place||**Topic** and **topography**.
ἡμέρα|day||**Ephemeral**: lasting only a day.
νύξ|night||**Nyctophobia**: fear of the night.
ἑσπέρα|evening||**Hesperus**: the evening star.
ἔτος|year||**Etesian**: yearly winds in the Aegean.
`);
SET('nouns5','Nouns 5','20 words for home, body and life','n',`
σῶμα|body||**Psychosomatic**: to do with mind and body.
κεφαλή|head||**Encephalitis**: an illness in the head.
χείρ|hand||**Chiropractor**: someone who treats you by hand.
πούς|foot||**Podium**, **octopus**, **tripod**.
γλῶσσα|tongue;language||**Glossary**, **polyglot**.
ὄνομα|name||**Anonymous**: with no name. **Synonym**.
βίος|life||**Biology**, **biography**.
θάνατος|death||**Euthanasia**: a good or easy death.
ὕπνος|sleep||**Hypnosis**.
νόσος|illness,disease||**Nosophobia**: fear of disease.
νεκρός|corpse,dead body||**Necropolis**: a city of the dead.
θύρα|door||**Thyroid**: a gland named after a door-shaped shield.
δεῖπνον|dinner,meal||No common English word comes from it.
σῖτος|food,corn,grain,bread||**Parasite**: someone who eats beside you, at your cost.
οἶνος|wine||**Oenology**: the study of wine.
δῶρον|gift,present||**Dorothy** and **Theodore**: “gift of God”.
χρήματα|money,goods,property||From the same family as χράομαι, use.
ἆθλον|prize,reward||**Athlete**: someone who competes for a prize.
βίβλος|book||**Bible**, **bibliography**.
μῦθος|story||**Myth**, **mythology**.
`);
SET('nouns6','Nouns 6','23 words for ideas, places and events','n',`
ἔργον|work,deed,task||**Energy**: work inside. **Ergonomic**.
ἀρχή|beginning;rule,power,empire||**Archaeology**: the study of beginnings, of ancient things.
νόμος|law;custom||**Astronomy**: the laws of the stars.
τιμή|honour||The same family as τιμάω.
τύχη|chance,luck,fortune||Tyche was the goddess of luck.
βία|force,violence,strength||Don’t mix it up with βίος, life.
κίνδυνος|danger||No common English word comes from it.
φόβος|fear||**Phobia**, **claustrophobia**.
συμφορά|misfortune,disaster;event||From συμφέρω: things that “come together” badly.
εἰρήνη|peace||**Irene**: a name meaning peace.
σιγή|silence||No common English word comes from it.
βοή|shout||The same family as βοάω.
ἀγών|contest,competition;trial||**Agony**: at first, a hard struggle.
χρόνος|time||**Chronological**: in time order.
ἀγορά|marketplace,market place,market||**Agoraphobia**: fear of open places.
ἀσπίς|shield||No common English word comes from it.
Ἀθῆναι|athens||Plural in Greek, like Thebes.
Ἀθηναῖοι|the athenians,athenians||People of Athens.
Λακεδαιμόνιοι|the spartans,spartans||**Laconic**: using few words, as Spartans did.
Ἑλλάς|greece||**Hellenic**.
βάρβαροι|foreigners,non-greeks,barbarians,non greeks||**Barbarian**: at first, anyone who didn’t speak Greek.
`.replace('ἀσπίς|shield||No common English word comes from it.\n',''));
SETS.at(-1).why='20 words for ideas, places and events';
SET('adj1','Adjectives 1','22 words that describe people','a',`
ἀγαθός|good||**Agatha**: a name meaning good.
κακός|bad,wicked,evil;cowardly||**Cacophony**: a horrible noise.
καλός|beautiful,fine,handsome||**Calligraphy**: beautiful writing.
αἰσχρός|shameful,disgraceful;ugly||The opposite of καλός, in both meanings.
σοφός|wise,clever||**Philosopher**: a lover of wisdom.
μῶρος|foolish,stupid||**Moron**.
ἀνδρεῖος|brave,manly||**Andrew**: a name meaning manly.
δίκαιος|just,fair,upright||From δίκη, justice.
ἄδικος|unjust,wrong,unfair||ἀ- (not) + δίκη (justice).
πιστός|faithful,reliable,loyal,trustworthy||The same family as πιστεύω, trust.
ἐχθρός|hostile||The noun, ὁ ἐχθρός, is a personal enemy.
ἐλεύθερος|free||No common English word comes from it.
πλούσιος|rich,wealthy||**Plutocracy**: rule by the rich.
ἰσχυρός|strong||Seen in the 2025 sentences into Greek, where many forgot it.
ἀσθενής|weak||**Asthenic**: weak. ἀ- (without) + σθένος (strength).
εὐτυχής|lucky,fortunate||εὖ (well) + τύχη (luck).
δυστυχής|unlucky,unfortunate||δυσ- (badly) + τύχη (luck).
νέος|young;new||**Neolithic**: of the **new** stone age.
ξένος|stranger,foreigner;guest,host||In set Nouns 1.
Ἀθηναῖος|athenian||From Ἀθῆναι.
αἴτιος|responsible for,guilty of,responsible,guilty||Takes the genitive. **Aetiology**: the study of causes.
ἄξιος|worthy of,worthy,deserving||Takes the genitive. **Axiom**: something worth accepting.
`.replace('ξένος|stranger,foreigner;guest,host||In set Nouns 1.\n',''));
SETS.at(-1).why='21 words that describe people';
SET('adj2','Adjectives 2','19 words that describe things','a',`
μέγας|big,great,large||**Megaphone**, **megalith**.
μικρός|small,little||**Microscope**.
δεινός|terrible;strange;clever||**Dinosaur**: a terrible lizard.
χαλεπός|difficult,hard;dangerous;harsh||The opposite of ῥᾴδιος, easy.
ῥᾴδιος|easy||The iota underneath is easy to miss.
ἀληθής|true||From ἀ- (not) + λήθη (forgetting).
ἀσφαλής|safe||**Asphalt** may come from it: a surface that doesn’t slip.
χρήσιμος|useful||The same family as χράομαι, use.
ὑψηλός|high,tall||**Hypsometer**: measures heights.
ταχύς|quick,fast,swift||**Tachometer**: measures speed.
βραδύς|slow||**Bradycardia**: a slow heartbeat.
ἡδύς|sweet,pleasant||**Hedonist**: someone who lives for pleasure, from the related ἡδονή.
εὐρύς|wide,broad||**Aneurysm**: a widening of an artery.
ἑτοῖμος|ready||No common English word comes from it.
ἱερός|sacred,holy||**Hierarchy**: at first, rule by priests.
ἄλλος|other,another||**Allergy**: an “other” reaction. **Parallel**: beside each other.
μόνος|alone;only||**Monologue**, **monopoly**.
ἕκαστος|each,every||Usually singular.
πᾶς|all,every||**Pandemic**, **panorama**.
`);
SET('adj3','Adjectives 3','22 words for how many and whose','a',`
πολύς|much||**Polygon**, **polyglot**.
πολλοί|many||οἱ πολλοί means most people. **Hoi polloi**.
ὀλίγος|little,a small amount of,a little||**Oligarchy**: rule by a few.
ὀλίγοι|few,a few||Don’t write “small”: it means **few**.
τοσοῦτος|so great,so big,so much||A sign that ὥστε, “that”, is coming.
τοσοῦτοι|so many||The plural of τοσοῦτος.
τοιοῦτος|such,of such a kind,of such a sort,such a||Another sign that ὥστε is coming.
πόσος|how big,how much||Question words nearly all begin with π.
πόσοι|how many||The plural of πόσος.
ποῖος|what sort of,what kind of||πόσος is how much, ποῖος is what sort.
εἷς|one||**Hendecagon**: a shape with 1 + 10 sides.
τρεῖς|three||**Tripod**, **triangle**.
τέσσαρες|four||**Tetrahedron**: a solid with four faces.
πρῶτος|first||**Prototype**: the first model.
δεύτερος|second||**Deuteronomy**: the “second law”.
τρίτος|third||**Tritium**: the third form of hydrogen.
τέταρτος|fourth||From the same family as τέσσαρες.
πέμπτος|fifth||From the same family as πέντε.
ἐμός|my,mine||σός is “your”.
σός|your,yours||For **one** person.
ἡμέτερος|our,ours||ἡμ- is “we”.
ὑμέτερος|your,yours||For **several** people.
`);
SET('small1','Numbers, questions and links','25 small words','o',`
καί|and;also,even|
δέ|but,and|
ἀλλά|but||Stronger than δέ, and it comes first.
γάρ|for,because||Always second in its sentence.
οὖν|therefore,and so,so||Always second. It was often left out in 2025.
διότι|because||
μέντοι|however||
ἤ|or;than||After a comparative it is “than”.
ἆρα|is it,introduces a question,shows a question,question|
διὰ τί;|why||
πότε|when||All these questions begin with π.
ποῦ|where||
ποῖ|where to||
πόθεν|where from||
πῶς|how||
δύο|two||
πέντε|five||**Pentagon**.
ἕξ|six||**Hexagon**.
ἑπτά|seven||**Heptathlon**: seven events.
ὀκτώ|eight||**Octopus**.
ἐννέα|nine||No common English word comes from it.
δέκα|ten||**Decade**, **decathlon**.
ὦ|o||
`);
SETS.at(-1).why='23 small words';
SET('small2','Time, place and manner','25 small words','o',`
νῦν|now||
τότε|then,at that time||
ἤδη|already,by now||Don’t mix it up with δή, indeed.
ἔτι|still,yet||οὐκέτι is “no longer”.
ἀεί|always||
πολλάκις|often||
οὐδέποτε|never||
μηδέποτε|never||Used wherever μή would be used.
πάλαι|long ago||**Palaeolithic**: of the **old** stone age.
πρότερον|before,previously||
πρῶτον|at first,first||
ἔπειτα|then,afterwards,next||Don’t mix it up with ἐπεί, when.
ὕστερον|later||
τέλος|at last,in the end,finally||
εὐθύς|immediately,at once||
δι’ ὀλίγου|soon||
αὖθις|again,in turn||
ἐκεῖ|there||
ἐνθάδε|here;there||
κατὰ γῆν|by land||
κατὰ θάλασσαν|by sea||
λάθρᾳ|secretly||It isn’t “silently”.
εὖ|well||**Euphemism**: a nicer way of saying something.
μάλιστα|especially,very much||
μᾶλλον|more,rather||
`);
SET('small3','Words that shape sentences','25 small words','o',`
οὐ|not||
μή|not||In commands and purposes.
ὅτι|that||
ὥστε|that,so that,with the result that||After “so”, it is “that”.
ἵνα + subjunctive or optative|in order that,in order to,to,so that||
εἰ|if||
ἐάν|if||With a subjunctive.
ἄν|would,could||
ἐπεί|when;since||
ὡς|when,as;because||
ὡς τάχιστα|as quickly as possible||
ἕως|while;until||
καίπερ + participle|although||
οὕτω|so,in this way,thus||
εἰς τοσοῦτον|to such an extent||
μέν … δέ|on the one hand on the other,on the one hand,on the one hand on the other hand||Often just “and” or “but” in English.
… τε … καί|both and||
ἤ … ἤ|either or||
οὔτε … οὔτε|neither nor||
μήτε … μήτε|neither nor||
μόνον|only||
γε|at least,at any rate,even||
δή|indeed||
`);
SETS.at(-1).why='23 small words';
SET('prepositions','Prepositions','22, each with its case','r',`
εἰς|into,to||
ἐν|in,among,on||
ἐκ|out of,from||**Exodus**: a way out.
ἀπό|from,away from||**Apostle**: someone sent away.
πρός|to,towards;against||
ἄνευ|without||
πλήν|except||
πρό|before,in front of||**Prologue**: the words before.
ὑπέρ|on behalf of||**Hyperactive**: over-active.
ὑπό|by||**Hypodermic**: under the skin.
ἀνά|up||
ἐπί|against;onto,on,at,to||**Epidemic**: upon the people.
διά + acc|because of,on account of||
διά + gen|through||**Diameter**: the measure through.
μετά + acc|after||
μετά + gen|with||
κατά + acc|down,along;by;according to||
κατά + gen|down from||**Catastrophe**: a down-turn.
παρά + acc|along;contrary to;to||**Paradox**: contrary to what you’d expect.
παρά + gen|from||
περί + acc|around||**Perimeter**, **periscope**.
περί + gen|about,concerning||
`);
SET('pronouns','Pronouns','17 words like him, this and who','p',`
ἐγώ|i,me||**Egocentric**.
σύ|you||
ἡμεῖς|we,us||
ὑμεῖς|you||For several people.
αὐτός|self,himself||**Automatic**: working by itself.
ὁ αὐτός, ἡ αὐτή, τὸ αὐτό|the same,same||**Tautology**: saying the same thing twice.
αὐτόν|him,her,it,them||
ἑαυτόν|himself,herself,itself,themselves||
οὗτος|this,these||
ὅδε|this,these||
ἐκεῖνος|that,those||
ὅς|who,which||
τίς; τί;|who,which,what||With an accent.
τις|a certain;someone,something||No accent.
οὐδείς|no one,nothing,nobody;no||
μηδείς|no one,nothing,nobody;no||Used wherever μή would be used.
ὁ, ἡ, τό|the||
`);
