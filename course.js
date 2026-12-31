// The order follows the grammar chapters of the class textbook, except that each tense is one lesson. Topic: [id, symbol, name, section]
const SECTIONS={1:'Verbs',3:'Nouns',6:'Adjectives and pronouns',4:'Sentences'};
const COURSE=[
 ['Greek to GCSE 1: chapters 1 and 2','The basics everything else is built on.',[
  ['present','-ω','Present tense',1],['first-nouns','ὁ τόν','Subject and object',3],['be','εἰμί','I am',1]]],
 ['Greek to GCSE 1: chapters 3 and 4','All the cases, and the main tenses.',[
  ['cases','τοῦ','What each case does',3],['article','τό','All of “the”',3],['nouns2','-ος','Nouns like ἵππος and ἔργον',3],['nouns1','-η','Nouns like φωνή and χώρα',3],['nouns1m','-ης','Nouns like πολίτης',3],['prepositions','ἐν','Prepositions',4],['adjectives','-ός','Adjectives and adverbs',6],['imperfect','-ον','Imperfect tense',1],['infinitive','-ειν','Infinitives',1],['future','-σω','Future tense',1],['aorist','-σα','Aorist tense',1],['past','ἐ-','Which past tense?',1],['commands','-ε','Commands',1]]],
 ['Greek to GCSE 1: chapters 5 and 6','Third declension nouns, pronouns and participles.',[
  ['third','-ξ','Third declension nouns',3],['who','τίς','Who? and someone',6],['you-me','ἐγώ','I, we and you',6],['participles','-ων','Present participle',4],['aorist-parts','-σας','Aorist participle',4],['article-uses','ὁ δέ','More uses of “the”',4],['autos','αὐτός','The uses of αὐτός',6],['all-none','πᾶς','All, no one and numbers',6],['time','νυκτός','Time',4]]],
 ['Greek to GCSE 2: chapter 7','The passive, and joining sentences together.',[
  ['passive','ὑπό','The passive, and “by”',4],['this-that','οὗτος','This and that',6],['comparing','-τερος','Comparing',6],['relative','ὅς','Who and which',4],['family','ἀνήρ','Man, woman, father, ship',3],['result','ὥστε','So … that',4]]],
 ['Greek to GCSE 2: chapter 8','Middle verbs, and more with participles.',[
  ['middle','-ομαι','Verbs in -ομαι',1],['gen-abs','-ντος','Genitive absolute',4],['self','ἑαυτόν','Himself, and whose?',6],['negatives','οὔτε','Never, neither, no one',4],['irregular','οἶδα','Go, know, say and give',1]]],
 ['Greek to GCSE 2: chapter 9','New adjectives, contracted verbs, and what people tell you to do.',[
  ['adjectives3','ταχύς','Quick, big, many, true',6],['epsilon','-έω','Verbs in -έω',1],['city','πόλις','City, king, wall',3],['tell','κελεύω','Telling someone to',4],['must','δεῖ','Must and may',4]]],
 ['Greek to GCSE 2: chapter 10','Reporting what people say, and ask.',[
  ['indirect','ὅτι','Indirect statements',4],['alpha','-άω','Verbs in -άω',1],['compounds','εἰσ-','Compound verbs',1],['questions','πῶς','Questions, direct and indirect',4]]],
 ['Greek to GCSE 2: chapter 11','The last two moods, and what they are for.',[
  ['subjunctive','-ῃς','Subjunctive',1],['purpose','ἵνα','In order to',4],['conditions','ἐάν','If',4],['optative','-οι-','Optative',1]]],
 ['Greek to GCSE 2: chapter 12','Whole passages, as in the exam.',[
  ['passage1','1','The boy and the wolf',4],['passage2','2','The clever prisoner',4],['passage3','3','The king’s dream',4]]]
];
