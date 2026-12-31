// OCR's defined vocabulary for J292/01, version 1.5 (exams up to summer 2027), with meanings in our own words.
// A ; in the meaning separates meanings that are really different: each one is numbered, and each one is tested. Commas only separate near-synonyms.
// One word a line: Greek with its forms | meaning | kind (n noun, v verb, a adjective, p pronoun, r preposition, o other)
const WORDS=`
ἀγαθός, ἀγαθή, ἀγαθόν|good|a
ἀγγέλλω, ἀγγελῶ, ἤγγειλα, ἠγγέλθην|I announce, report|v
ἄγγελος, ἀγγέλου, ὁ|messenger|n
ἀγορά, ἀγορᾶς, ἡ|market-place|n
ἀγρός, ἀγροῦ, ὁ|field; countryside|n
ἄγω, ἄξω, ἤγαγον, ἤχθην|I lead, bring|v
ἀγών, ἀγῶνος, ὁ|contest; trial|n
ἀδικέω|I do wrong; injure|v
ἄδικος, ἄδικον|unjust, wrong|a
ἀεί|always|o
Ἀθῆναι, Ἀθηνῶν, αἱ|Athens|n
Ἀθηναῖοι, Ἀθηναίων, οἱ|the Athenians|n
Ἀθηναῖος, Ἀθηναία, Ἀθηναῖον|Athenian|a
ἆθλον, ἄθλου, τό|prize, reward|n
αἱρέω, αἱρήσω, εἷλον, ᾑρέθην|I take, capture|v
αἰσθάνομαι, αἰσθήσομαι, ᾐσθόμην|I notice, perceive|v
αἰσχρός, αἰσχρά, αἰσχρόν|shameful, disgraceful; ugly|a
αἰτέω|I ask for, beg|v
αἴτιος, αἰτία, αἴτιον + gen|responsible for, guilty of|a
αἰχμάλωτος, αἰχμαλώτου, ὁ|prisoner of war|n
ἀκούω, ἀκούσομαι, ἤκουσα, ἠκούσθην|I hear, listen to|v
ἀληθής, ἀληθές|true|a
ἀλλά|but|o
ἄλλος, ἄλλη, ἄλλο|other, another|a
ἄν|would, could (used in “if” sentences)|o
ἀνά + acc|up|r
ἀναγκάζω, ἀναγκάσω, ἠνάγκασα, ἠναγκάσθην|I force, compel|v
ἀναχωρέω|I retreat, withdraw|v
ἀνδρεῖος, ἀνδρεία, ἀνδρεῖον|brave, manly|a
ἄνεμος, ἀνέμου, ὁ|wind|n
ἄνευ + gen|without|r
ἀνήρ, ἀνδρός, ὁ|man; husband|n
ἄνθρωπος, ἀνθρώπου, ὁ|man, person, human being|n
ἄξιος, ἀξία, ἄξιον + gen|worthy of, deserving|a
ἀπό + gen|from, away from|r
ἀποθνῄσκω, ἀποθανοῦμαι, ἀπέθανον|I die; am killed|v
ἀποκρίνομαι, ἀποκρινοῦμαι, ἀπεκρινάμην|I answer, reply|v
ἀποκτείνω, ἀποκτενῶ, ἀπέκτεινα|I kill|v
ἆρα|introduces a yes or no question|o
ἀρχή, ἀρχῆς, ἡ|beginning; rule, power, empire|n
ἄρχω + gen|I rule|v
ἄρχομαι + gen|I begin|v
ἄρχων, ἄρχοντος, ὁ|ruler; magistrate|n
ἀσθενής, ἀσθενές|weak|a
ἀσπίς, ἀσπίδος, ἡ|shield|n
ἀσφαλής, ἀσφαλές|safe|a
αὖθις|again, in turn|o
αὐτός, αὐτή, αὐτό|self, himself, herself, itself (for emphasis)|p
ὁ αὐτός, ἡ αὐτή, τὸ αὐτό|the same|p
αὐτόν, αὐτήν, αὐτό|him, her, it (plural them)|p
ἀφικνέομαι, ἀφίξομαι, ἀφικόμην|I arrive|v
βαίνω, βήσομαι, ἔβην|I go|v
βάλλω, βαλῶ, ἔβαλον, ἐβλήθην|I throw, fire at; hit, pelt|v
βάρβαροι, βαρβάρων, οἱ|foreigners, barbarians, non-Greeks, non-Greek|n
βασιλεύς, βασιλέως, ὁ|king|n
βία, βίας, ἡ|force, violence, strength|n
βίβλος, βίβλου, ἡ|book|n
βίος, βίου, ὁ|life|n
βλάπτω|I harm, damage|v
βοάω|I shout|v
βοή, βοῆς, ἡ|shout|n
βοηθέω + dat|I help, come to help|v
βουλή, βουλῆς, ἡ|plan; council|n
βούλομαι, βουλήσομαι, ἐβουλήθην|I want, wish|v
βραδύς, βραδεῖα, βραδύ|slow|a
γάρ|for, because|o
γε|at least, at any rate, even|o
γελάω, γελάσομαι, ἐγέλασα|I laugh|v
γέρων, γέροντος, ὁ|old man|n
γῆ, γῆς, ἡ|land, earth|n
γίγνομαι, γενήσομαι, ἐγενόμην|I become; happen, occur|v
γιγνώσκω, γνώσομαι, ἔγνων, ἐγνώσθην|I get to know, realise, understand|v
γλῶσσα, γλώσσης, ἡ|tongue; language|n
γράφω|I write; draw|v
γυνή, γυναικός, ἡ|woman; wife|n
δακρύω|I cry, weep|v
δέ|but, and|o
δεῖ, δεήσει, ἐδέησε + acc + infin|it is necessary, (I) must|v
δεινός, δεινή, δεινόν|terrible; strange; clever|a
δεῖπνον, δείπνου, τό|dinner, meal|n
δέκα|ten|o
δένδρον, δένδρου, τό|tree|n
δεσπότης, δεσπότου, ὁ|master|n
δεύτερος, δευτέρα, δεύτερον|second|a
δέχομαι, δέξομαι, ἐδεξάμην|I receive, welcome|v
δή|indeed|o
δῆμος, δήμου, ὁ|people, community|n
διά + acc|because of, on account of|r
διὰ τί;|why?|o
διά + gen|through|r
δι’ ὀλίγου|soon|o
διαφθείρω, διαφθερῶ, διέφθειρα, διεφθάρην|I destroy; corrupt|v
δίδωμι, δώσω, ἔδωκα|I give|v
δίκαιος, δικαία, δίκαιον|just, fair, upright|a
διδάσκω, διδάξω, ἐδίδαξα, ἐδιδάχθην|I teach; tell|v
διότι|because|o
διώκω|I chase, pursue; prosecute|v
δοκεῖ μοι, δόξει, ἔδοξε|it seems good to me, I decide|v
δοῦλος, δούλου, ὁ|slave|n
δοῦναι (from δίδωμι)|to give, to have given (aorist infinitive)|v
δύο|two|o
δυστυχής, δυστυχές|unlucky|a
δῶρον, δώρου, τό|gift, present|n
ἐάν|if|o
ἑαυτόν, ἑαυτήν, ἑαυτό|himself, herself, itself (plural themselves)|p
ἐγώ, ἐμοῦ|I, me|p
ἐθέλω, ἐθελήσω, ἠθέλησα|I am willing, wish|v
εἰ|if|o
εἰδέναι (from οἶδα)|to know|v
εἰδώς, εἰδυῖα, εἰδός (from οἶδα)|knowing|v
εἰμί, ἔσομαι, ἦν (imperfect)|I am|v
εἶμι|I shall go|v
εἰρήνη, εἰρήνης, ἡ|peace|n
εἰς + acc|into, to|r
εἰς τοσοῦτον|to such an extent|o
εἷς, μία, ἕν|one|a
εἰσβάλλω|I throw into; invade|v
ἐκ, ἐξ + gen|out of, from|r
ἕκαστος, ἑκάστη, ἕκαστον|each|a
ἐκεῖ|there|o
ἐκεῖνος, ἐκείνη, ἐκεῖνο|that (plural those)|p
ἐκκλησία, ἐκκλησίας, ἡ|assembly, meeting|n
ἐκφεύγω|I escape|v
ἐλεύθερος, ἐλευθέρα, ἐλεύθερον|free|a
Ἑλλάς, Ἑλλάδος, ἡ|Greece|n
Ἕλλην, Ἕλληνος, ὁ|a Greek, Greek man|n
ἐλπίζω, ἐλπιῶ, ἤλπισα|I hope; expect|v
ἐμός, ἐμή, ἐμόν|my|a
ἐν + dat|in, among|r
ἐνθάδε|here; there|o
ἐννέα|nine|o
ἔνοικος, ἐνοίκου, ὁ|inhabitant|n
ἕξ|six|o
ἔξεστι(ν) μοι|I am allowed, I can, it is permitted, it is possible (for me)|v
ἐπεί|when; since|o
ἔπειτα|then, afterwards|o
ἐπί + acc|against; on, onto, at|r
ἐπιστολή, ἐπιστολῆς, ἡ|letter|n
ἕπομαι, ἕψομαι, ἑσπόμην + dat|I follow|v
ἑπτά|seven|o
ἔργον, ἔργου, τό|work, task, deed, action|n
ἔρχομαι, εἶμι, ἦλθον|I come; go|v
ἐρωτάω, ἐρωτήσω, ἠρόμην (or ἠρώτησα)|I ask (a question)|v
ἐσθίω, ἔδομαι, ἔφαγον|I eat|v
ἑσπέρα, ἑσπέρας, ἡ|evening|n
ἔτι|still, yet|o
ἑτοῖμος, ἑτοίμη, ἑτοῖμον|ready|a
ἔτος, ἔτους, τό|year|n
εὖ|well|o
εὐθύς|immediately, at once|o
εὑρίσκω, εὑρήσω, ηὗρον, ηὑρέθην|I find|v
εὐρύς, εὐρεῖα, εὐρύ|wide, broad|a
εὐτυχής, εὐτυχές|lucky, fortunate|a
ἔφη (from φημί)|he said, she said|v
ἐχθρός, ἐχθρά, ἐχθρόν|hostile|a
ἐχθρός, ἐχθροῦ, ὁ|(personal) enemy|n
ἔχω, ἕξω, ἔσχον (imperfect εἶχον)|I have|v
ἕως|while; until|o
Ζεύς, Διός, ὁ|Zeus|n
ζητέω|I look for, seek|v
ἤ|or; than|o
ἤ … ἤ|either … or|o
ἡγεμών, ἡγεμόνος, ὁ|leader; guide|n
ἤδη|already, by now|o
ἡδύς, ἡδεῖα, ἡδύ|sweet, pleasant|a
ἡμεῖς, ἡμῶν|we, us|p
ἡμέρα, ἡμέρας, ἡ|day|n
ἡμέτερος, ἡμετέρα, ἡμέτερον|our|a
θάλασσα, θαλάσσης, ἡ|sea|n
θάνατος, θανάτου, ὁ|death|n
θάπτω, θάψω, ἔθαψα|I bury|v
θαυμάζω|I am amazed at; admire|v
θεά, θεᾶς, ἡ|goddess|n
θεός, θεοῦ, ὁ|god|n
θυγάτηρ, θυγατρός, ἡ|daughter|n
θύρα, θύρας, ἡ|door|n
θύω|I sacrifice|v
ἰατρός, ἰατροῦ, ὁ|doctor|n
ἰέναι (from εἶμι)|to go|v
ἱερόν, ἱεροῦ, τό|temple|n
ἱερός, ἱερά, ἱερόν|sacred, holy|a
ἵνα + subjunctive or optative|in order that, in order to|o
ἱππεύς, ἱππέως, ὁ|cavalryman, cavalry (in the plural)|n
ἵππος, ἵππου, ὁ|horse|n
ἰσχυρός, ἰσχυρά, ἰσχυρόν|strong|a
ἰών, ἰοῦσα, ἰόν (from εἶμι)|going|v
καθεύδω|I sleep|v
καθίζω, καθιῶ, ἐκάθισα|I sit down; make to sit, make to sit down|v
καί|and; also, even, too|o
καίπερ + participle|although|o
καίω, καύσω, ἔκαυσα, ἐκαύθην|I burn, set on fire|v
κακός, κακή, κακόν|bad, wicked; cowardly|a
καλέω, καλῶ, ἐκάλεσα, ἐκλήθην|I call, summon|v
καλός, καλή, καλόν|beautiful, handsome, fine|a
κατά + acc|down, along; by; according to|r
κατὰ γῆν|by land|o
κατὰ θάλασσαν|by sea|o
κατά + gen|down from, down|r
κελεύω|I order|v
κεφαλή, κεφαλῆς, ἡ|head|n
κίνδυνος, κινδύνου, ὁ|danger|n
κλέπτω, κλέψω, ἔκλεψα, ἐκλάπην|I steal|v
κολάζω|I punish|v
κόπτω, κόψω, ἔκοψα|I cut, cut down|v
κρύπτω|I hide (something)|v
κρύπτομαι|I hide (myself)|v
κτάομαι, κτήσομαι, ἐκτησάμην|I obtain, get|v
κωλύω + infin|I prevent, hinder, stop (someone doing)|v
λάθρᾳ|secretly, in secret|o
Λακεδαιμόνιοι, Λακεδαιμονίων, οἱ|the Spartans|n
λαμβάνω, λήψομαι, ἔλαβον, ἐλήφθην|I take, capture|v
λέγω, ἐρῶ, εἶπον, ἐρρήθην|I say, speak, tell|v
λείπω, λείψω, ἔλιπον, ἐλείφθην|I leave, leave behind|v
λίθος, λίθου, ὁ|stone|n
λιμήν, λιμένος, ὁ|harbour|n
λόγος, λόγου, ὁ|word, speech; story, account; reason, argument|n
λύω|I set free, untie, loose|v
μάλιστα|most, very much, especially|o
μᾶλλον|more, rather|o
μανθάνω, μαθήσομαι, ἔμαθον|I learn; understand|v
μάχη, μάχης, ἡ|battle, fight|n
μάχομαι, μαχοῦμαι, ἐμαχεσάμην|I fight|v
μέγας, μεγάλη, μέγα|big, great|a
μέλλω, μελλήσω, ἐμέλλησα + fut infin|I intend, am going to, am about to; hesitate|v
μέν … δέ|on the one hand … on the other|o
μέντοι|however|o
μένω, μενῶ, ἔμεινα|I stay, remain; wait, wait for|v
μετά + acc|after|r
μετά + gen|with|r
μή|not|o
μηδείς, μηδεμία, μηδέν|no one, nothing; no (with a noun)|p
μηδέποτε|never|o
μήτε … μήτε|neither … nor|o
μήτηρ, μητρός, ἡ|mother|n
μικρός, μικρά, μικρόν|small, little|a
μισέω|I hate|v
μόνος, μόνη, μόνον|alone; only|a
μόνον|only|o
μῦθος, μύθου, ὁ|story|n
μῶρος, μώρα, μῶρον|foolish, stupid|a
ναῦς, νεώς, ἡ|ship, warship|n
ναύτης, ναύτου, ὁ|sailor|n
ναυτικόν, ναυτικοῦ, τό|fleet|n
νεανίας, νεανίου, ὁ|young man|n
νεκρός, νεκροῦ, ὁ|corpse|n
νέος, νέα, νέον|young; new, recent|a
νῆσος, νήσου, ἡ|island|n
νικάω|I win, conquer|v
νίκη, νίκης, ἡ|victory|n
νομίζω, νομιῶ, ἐνόμισα|I think, consider, believe|v
νόμος, νόμου, ὁ|law; custom|n
νόσος, νόσου, ἡ|illness, disease|n
νῦν|now|o
νύξ, νυκτός, ἡ|night|n
ξένος, ξένου, ὁ|stranger, foreigner; guest, host, friend|n
ξίφος, ξίφους, τό|sword|n
ὁ, ἡ, τό|the|p
ὅδε, ἥδε, τόδε|this (plural these)|p
ὁδός, ὁδοῦ, ἡ|road, path, way; journey|n
οἶδα|I know|v
οἰκέω|I live (in), inhabit, dwell|v
οἰκία, οἰκίας, ἡ|house, home|n
οἶνος, οἴνου, ὁ|wine|n
οἷός τ’ εἰμί|I am able, I can|v
ὀκτώ|eight|o
ὀλίγος, ὀλίγη, ὀλίγον|little, a small amount of|a
ὀλίγοι, ὀλίγαι, ὀλίγα|few|a
ὄνομα, ὀνόματος, τό|name|n
ὅπλα, ὅπλων, τά|weapons, arms, armour|n
ὁράω, ὄψομαι, εἶδον, ὤφθην|I see|v
ὀργίζομαι, ὀργιοῦμαι, ὠργίσθην + dat|I get angry, grow angry (with)|v
ὄρος, ὄρους, τό|mountain, hill|n
ὅς, ἥ, ὅ|who, which|p
ὅτι|that|o
οὐ, οὐκ, οὐχ|not|o
οὐδείς, οὐδεμία, οὐδέν|no one, nothing; no (with a noun)|p
οὐδέποτε|never|o
οὔτε … οὔτε|neither … nor|o
οὖν|therefore, and so|o
οὐρανός, οὐρανοῦ, ὁ|sky, heaven|n
οὗτος, αὕτη, τοῦτο|this (plural these)|p
οὕτω, οὕτως|so, in this way|o
παῖς, παιδός, ὁ/ἡ|child, boy, girl; son, daughter|n
πάλαι|long ago, in the past, formerly|o
παρά + acc|along; contrary to; to|r
παρά + gen|from (a person)|r
παρασκευάζω|I prepare|v
παρέχω|I provide, produce; cause|v
πᾶς, πᾶσα, πᾶν|all, every|a
πάσχω, πείσομαι, ἔπαθον|I suffer, experience|v
πατήρ, πατρός, ὁ|father|n
παύω|I stop (something)|v
παύομαι|I stop, cease from|v
πείθω|I persuade|v
πείθομαι, πείσομαι, ἐπιθόμην + dat|I obey|v
πειράομαι, πειράσομαι, ἐπειρασάμην|I try|v
πέμπτος, πέμπτη, πέμπτον|fifth|a
πέμπω|I send, escort|v
πέντε|five|o
περί + acc|around, round|r
περί + gen|about, concerning|r
πίνω, πιοῦμαι, ἔπιον|I drink|v
πίπτω, πεσοῦμαι, ἔπεσον|I fall|v
πιστεύω + dat|I trust, believe|v
πιστός, πιστή, πιστόν|faithful, reliable|a
πλέω, πλεύσομαι, ἔπλευσα|I sail|v
πλήν + gen|except|r
πλοῖον, πλοίου, τό|boat, cargo ship|n
πλούσιος, πλουσία, πλούσιον|rich|a
ποιέω|I do, make|v
ποῖος, ποία, ποῖον|what sort of?|a
πόλεμος, πολέμου, ὁ|war|n
πολέμιοι, πολεμίων, οἱ|the enemy|n
πόλις, πόλεως, ἡ|city, city-state|n
πολίτης, πολίτου, ὁ|citizen|n
πολλάκις|often|o
πολύς, πολλή, πολύ|much|a
πολλοί, πολλαί, πολλά|many|a
πορεύομαι, πορεύσομαι, ἐπορεύθην|I march, travel|v
πόσος, πόση, πόσον|how big? how much?|a
πόσοι, πόσαι, πόσα|how many?|a
ποταμός, ποταμοῦ, ὁ|river|n
πότε|when?|o
ποῦ|where?|o
ποῖ|where to?, to where?|o
πόθεν|where from?, from where?|o
πούς, ποδός, ὁ|foot|n
πράσσω, πράξω, ἔπραξα, ἐπράχθην|I do, manage; fare|v
πρό + gen|before, in front of|r
πρός + acc|to, towards; against|r
προσβάλλω + dat|I attack|v
πρότερον|before, formerly, previously|o
πρῶτος, πρώτη, πρῶτον|first|a
πρῶτον|at first|o
πύλη, πύλης, ἡ|gate|n
πυνθάνομαι, πεύσομαι, ἐπυθόμην|I find out, learn, ascertain; ask|v
πῦρ, πυρός, τό|fire|n
πῶς|how?|o
ῥᾴδιος, ῥᾳδία, ῥᾴδιον|easy|a
σιγή, σιγῆς, ἡ|silence|n
σῖτος, σίτου, ὁ|food, corn, bread|n
σοφός, σοφή, σοφόν|wise, clever|a
στρατηγός, στρατηγοῦ, ὁ|general, commander|n
στρατιά, στρατιᾶς, ἡ|army|n
στρατιώτης, στρατιώτου, ὁ|soldier|n
σύ, σοῦ|you (singular)|p
σός, σή, σόν|your (of one person)|a
συλλέγω, συλλέξω, συνέλεξα|I collect, gather, assemble|v
σύμμαχοι, συμμάχων, οἱ|allies|n
συμφορά, συμφορᾶς, ἡ|misfortune, disaster; event|n
σῴζω, σώσω, ἔσωσα, ἐσώθην|I save, keep; get away safely (in the passive)|v
σῶμα, σώματος, τό|body|n
ταχύς, ταχεῖα, ταχύ|quick, fast|a
… τε … καί|both … and|o
τεῖχος, τείχους, τό|(city) wall|n
τέλος|at last, finally, in the end; end|o
τέσσαρες, τέσσαρα|four|a
τέταρτος, τετάρτη, τέταρτον|fourth|a
τιμάω|I honour, respect|v
τιμή, τιμῆς, ἡ|honour|n
τις, τι|a certain; someone, something|p
τίς; τί;|who? which? what?|p
τοιοῦτος, τοιαύτη, τοιοῦτο|such, of such a kind|a
τόπος, τόπου, ὁ|place|n
τοσοῦτοι, τοσαῦται, τοσαῦτα|so many|a
τοσοῦτος, τοσαύτη, τοσοῦτο|so great|a
τότε|then, at that time|o
τρεῖς, τρία|three|a
τρέχω, δραμοῦμαι, ἔδραμον|I run|v
τρίτος, τρίτη, τρίτον|third|a
τύχη, τύχης, ἡ|chance, luck, fortune|n
ὕδωρ, ὕδατος, τό|water|n
υἱός, υἱοῦ, ὁ|son|n
ὕλη, ὕλης, ἡ|wood, forest|n
ὑμεῖς, ὑμῶν|you (plural)|p
ὑμέτερος, ὑμετέρα, ὑμέτερον|your (of more than one person)|a
ὑπέρ + gen|on behalf of|r
ὑπισχνέομαι, ὑποσχήσομαι, ὑπεσχόμην|I promise|v
ὕπνος, ὕπνου, ὁ|sleep|n
ὑπό + gen|by (a person)|r
ὕστερον|later|o
ὑψηλός, ὑψηλή, ὑψηλόν|high|a
φαίνομαι, φανοῦμαι, ἐφάνην|I seem, appear|v
φέρω, οἴσω, ἤνεγκα, ἠνέχθην|I carry; bear, endure|v
φεύγω, φεύξομαι, ἔφυγον|I flee, run away; am accused; am banished|v
φημί, φήσω, ἔφην|I say|v
φιλέω|I love, like; am accustomed|v
φίλη, φίλης, ἡ|friend, female friend|n
φίλος, φίλου, ὁ|friend, male friend|n
φοβέομαι, φοβήσομαι, ἐφοβήθην|I am afraid, fear|v
φόβος, φόβου, ὁ|fear|n
φονεύω|I murder, kill|v
φύλαξ, φύλακος, ὁ|guard|n
φυλάσσω|I guard|v
φωνή, φωνῆς, ἡ|voice|n
χαλεπός, χαλεπή, χαλεπόν|difficult; dangerous; harsh|a
χειμών, χειμῶνος, ὁ|storm; winter|n
χείρ, χειρός, ἡ|hand|n
χράομαι, χρήσομαι, ἐχρησάμην + dat|I use; treat|v
χρή + acc + infin|it is necessary, (I) must|v
χρήματα, χρημάτων, τά|money, goods, property|n
χρήσιμος, χρησίμη, χρήσιμον|useful|a
χρόνος, χρόνου, ὁ|time|n
χρυσός, χρυσοῦ, ὁ|gold|n
χώρα, χώρας, ἡ|country, land|n
ὦ|O … (speaking to someone)|o
ὡς|when, as; because|o
ὡς τάχιστα|as quickly as possible|o
ὥστε|that, so that, with the result that|o
`.trim().split('\n').map(l=>{const [g,m,k]=l.split('|');return {g,m,k,h:g.split(/[ ,(]/)[0]};});
// Vocabulary sets. Item: [Greek as in the list above, accepted answers for the meaning, how to remember it, extra forms].
// Extra forms are for verbs: future, aorist, aorist passive ("" if it has none to learn, "/" between two that are both right). Nouns take theirs from the list.
// Every "comes from" here is a real derivation, because question 9 asks for them.
const SETS=[
 {id:'verbs1',name:'Verbs 1',why:'14 common verbs',kind:'v',items:[
  ['διώκω','chase,pursue;prosecute','In a law court it means “prosecute”: chasing someone through the courts.','διώξω/διώξομαι ἐδίωξα ἐδιώχθην'],
  ['φυλάσσω','guard','**Prophylactic**: a medicine that guards you against a disease.','φυλάξω ἐφύλαξα ἐφυλάχθην'],
  ['γράφω','write;draw','**Autograph**, **biography**, **graph**: all things written or drawn.','γράψω ἔγραψα ἐγράφην'],
  ['πέμπω','send,escort','**Pomp**: from πομπή, a procession, where people are sent along together.','πέμψω ἔπεμψα ἐπέμφθην'],
  ['κελεύω','order,command','No common English word comes from it.','κελεύσω ἐκέλευσα ἐκελεύσθην'],
  ['κρύπτω','hide,conceal','**Cryptic**: with a hidden meaning. **Encrypt**: to hide a message in code.','κρύψω ἔκρυψα ἐκρύφθην'],
  ['θαυμάζω','am amazed at,be amazed at,wonder at,am amazed;admire','**Thaumaturge**: a rare word for someone who works wonders.','θαυμάσομαι/θαυμάσω ἐθαύμασα ἐθαυμάσθην'],
  ['ἀκούω','hear,listen,listen to','**Acoustic**: to do with hearing and sound.','ἀκούσομαι ἤκουσα ἠκούσθην'],
  ['λαμβάνω','take,capture,catch','**Syllable**: letters that are “taken together”.','λήψομαι ἔλαβον ἐλήφθην'],
  ['βάλλω','throw,throw at;hit,pelt','**Ballistic**: to do with things thrown or fired.','βαλῶ ἔβαλον ἐβλήθην'],
  ['λείπω','leave,leave behind','**Eclipse**: the sun “leaves” its place in the sky.','λείψω ἔλιπον ἐλείφθην'],
  ['φεύγω','run away,flee,escape;am accused,be accused,am prosecuted;am banished,be banished,am exiled','Think of a **fugitive**. That word is Latin, a cousin of the Greek, so don’t use it as a derivation in the exam.','φεύξομαι ἔφυγον -'],
  ['μανθάνω','learn;understand','**Maths**: at first it just meant “things learnt”.','μαθήσομαι ἔμαθον -'],
  ['εὑρίσκω','find,discover','**Eureka!** “I have found it!”, as Archimedes is said to have shouted in his bath.','εὑρήσω ηὗρον ηὑρέθην']
 ]},
 {id:'nouns1',name:'Nouns 1',why:'20 common nouns',kind:'n',items:[
  ['δοῦλος','slave','No common English word comes from it.'],
  ['στρατιώτης','soldier','Starts like στρατηγός, general, and στρατιά, army. στρατ- is always about the army.'],
  ['στρατηγός','general,commander','**Strategy**: a general’s plan.'],
  ['πολίτης','citizen','**Politics**: the business of a city and its citizens.'],
  ['ξένος','stranger,foreigner;guest,host,friend','**Xenophobia**: fear or hatred of foreigners.'],
  ['ἄγγελος','messenger','**Angel**: a messenger from God.'],
  ['θεός','god','**Theology**: the study of God. **Atheist**: someone without a god.'],
  ['ἵππος','horse','**Hippopotamus**: a river horse, from ἵππος and ποταμός.'],
  ['φωνή','voice','**Telephone**: a voice from far away.'],
  ['λόγος','word,speech;story,account;reason,argument','**Dialogue**: words between people.'],
  ['ἐπιστολή','letter','**Epistle**: a formal word for a letter.'],
  ['πόλεμος','war','**Polemic**: a fierce attack in words.'],
  ['οἰκία','house','**Economy**: at first, running a household. It comes from οἶκος, a close relative of this word.'],
  ['ἱερόν','temple','**Hieroglyphs**: sacred carvings, from the adjective ἱερός.'],
  ['πύλη','gate','**Thermopylae**: the “hot gates”, a pass with hot springs.'],
  ['θάλασσα','sea','**Thalassic**: a rare word for things to do with the sea.'],
  ['νῆσος','island','**Polynesia**: “many islands”.'],
  ['ὕλη','wood,forest','No common English word comes from it.'],
  ['λίθος','stone','**Monolith**: a single huge stone.'],
  ['χρυσός','gold','**Chrysanthemum**: “gold flower”.']
 ]}
];
// The forms a word can be asked for. "mean" is the meaning in English.
const PARTS={v:[['mean','Meaning'],['fut','Future'],['aor','Aorist'],['pas','Aorist passive']],n:[['mean','Meaning'],['gen','Genitive'],['art','Article']],a:[['mean','Meaning'],['fem','Feminine'],['neu','Neuter']],r:[['mean','Meaning'],['case','Case after it']],p:[['mean','Meaning']],o:[['mean','Meaning']]};
const senses=w=>w.m.split(/; */);
const meanHtml=w=>{const L=senses(w);return L.length<2?w.m:L.map((x,i)=>`<b class="sn">${i+1}</b><span>${x}</span>`).join(' ');};
// How a word is shown: a preposition without its case if there is only one, because the case may be the question.
const shown=x=>entry(x).k==='r'&&!x[0].includes('+')?entry(x).h:x[0];
const plus=x=>{const w=entry(x),m=w.g.match(/ \+ (gen|dat|acc|fut infin|infin|acc \+ infin)\b.*/);return m&&(w.k==='v'||w.k==='a')?` <small>${m[0].trim()}</small>`:'';};
const entry=x=>WORDS.find(w=>w.h===x[0]&&!/[ ,(]/.test(x[0]))||WORDS.find(w=>w.g===x[0]);
const kindOf=x=>entry(x).k;
// The forms of a word come from OCR's list where it gives them; an item can add its own (future aorist passive).
function part(x,p){ const w=entry(x), k=w.k; if(p==='mean') return w.m; const f=w.g.replace(/ \+.*| \(.*/,'').split(', ');
 if(k==='v'){const q=x[3]?x[3].split(' '):f.slice(1), y=q[{fut:0,aor:1,pas:2}[p]]; return !y||y==='-'?'':y.split('/')[0];}
 if(p==='case'&&WORDS.filter(o=>o.h===w.h).length>1) return '';
 if(p==='case') return {gen:'genitive',acc:'accusative',dat:'dative'}[(w.g.match(/\+ (\w+)/)||[])[1]]||'';
 return p==='gen'||p==='fem'?(p==='fem'&&f.length<3?'':f[1]||''):p==='neu'&&f.length<3?f[1]||'':f[2]||''; }
