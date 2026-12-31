// Greek to GCSE 1, chapters 3 and 4: the cases, adjectives, prepositions, commands and the future. The past tenses have their own files.
TOPIC({id:'cases',name:'What each case does',lead:'Four cases, four jobs.',crumb:'Nouns · Greek to GCSE 1, chapter 3',
learn:`
## idea | The four jobs
# One noun, four jobs
| Case | Main job | In English |
| Nominative | subject | **the slave** runs |
| Accusative | object | I see **the slave** |
| Genitive | belonging | **of the slave**, **the slave’s** |
| Dative | receiving | **to** or **for the slave** |

## gen | Genitive
# “Of”
The genitive usually sits **between** “the” and the noun it goes with.
- ἡ **τοῦ στρατηγοῦ** οἰκία
- the general’s house (the “of the general” house)

## dat | Dative
# “To” and “for”
- τῷ δούλῳ λέγω.
- I speak **to** the slave.
Without a preposition it can also mean “**with**” or “**by**” a thing: λίθῳ, with a stone.

## voc | Speaking to someone
# ὦ
ὦ in front of a name or noun means someone is being spoken to. This is the **vocative** case. Often you can leave ὦ out in English.
- ὦ φίλε, ὦ δέσποτα, ὦ πολῖται
- my friend! master! citizens!

## exam | In the exam
# Saying why
!!! “What case is it, and why?” (2 marks)
M. Name the case
M. Give the job: “it is the object”, “it shows possession”, or “it follows ἀπό”
!!!
`,
recap:`
# In four lines
- Subject: [[nominative]]
- Object: [[accusative]]
- “Of”: [[genitive]]
- “To”, “for”, or “with” a thing: [[dative]]
`,
pick:PICK(`
τὴν τοῦ ξένου φωνὴν ἀκούω.|I hear the stranger’s voice.|The stranger hears the voice.|I hear the voice for the stranger.|τοῦ ξένου is genitive, “of the stranger”.
τῷ στρατηγῷ λέγει ὁ ἄγγελος.|The messenger speaks to the general.|The general speaks to the messenger.|The messenger of the general speaks.|τῷ στρατηγῷ is dative, “to the general”.
Which case shows who something belongs to?|genitive|dative|accusative|The genitive means “of”.
τὸν δοῦλον λίθῳ βάλλει.|He hits the slave with a stone.|He throws the slave at a stone.|He throws a stone for the slave.|λίθῳ is dative with no preposition: “with a stone”.
ὦ πολῖται, ἀκούετε.|Listen, citizens!|The citizens are listening.|He listens to the citizens.|ὦ shows that the citizens are being spoken to.
ὁ τοῦ δεσπότου δοῦλος|the master’s slave|the slave’s master|a slave for the master|τοῦ δεσπότου is the genitive, so the master owns the slave.
`),
sentences:[
 ['ὁ τοῦ στρατηγοῦ δοῦλος φεύγει.','The general’s slave is running away.','τοῦ στρατηγοῦ is sandwiched between ὁ and δοῦλος.'],
 ['τῷ ξένῳ δῶρα πέμπομεν.','We are sending gifts to the stranger.','τῷ ξένῳ is dative, δῶρα is the object.'],
 ['ὦ φίλε, διὰ τί δακρύεις;','Why are you crying, my friend?','ὦ φίλε speaks to one friend.'],
 ['οἱ τῆς νήσου ἔνοικοι ἵππους ἔχουσιν.','The inhabitants of the island have horses.','τῆς νήσου is genitive: νῆσος is feminine, so the article is τῆς.']]});
TOPIC({id:'article',name:'All of “the”',lead:'ὁ, ἡ, τό in every case. The most useful table in Greek.',crumb:'Nouns · Greek to GCSE 1, chapter 3',
learn:`
## why | Why learn it first
# It tells you the case
When you don’t know a noun, the word for “the” still tells you its case, number and gender. Most other endings copy it too, so this table saves you work later.

## all | The whole table
# ὁ, ἡ, τό
The masculine and neuter are the same in the genitive and dative.
@learn article 0|masculine; article 1|feminine; article 2|neuter

## clues | Quick clues
# What to look for
- An **iota underneath** (τῷ, τῇ): dative singular
- **-ων**: genitive plural, for every gender
- **-ις** (τοῖς, ταῖς): dative plural

## exam | In the exam
# “A” or “the”?
!!! No article usually means “a”
δοῦλος is “a slave” and ὁ δοῦλος is “the slave”. Greek has no word for “a”.
!!!
`,
recap:`
# In four lines
- An iota underneath means [[dative singular]]
- τῶν is [[genitive plural]] for [[every gender]]
- τοῖς and ταῖς are [[dative plural]]
- No article usually means [[“a”]]
`,
table:'article',forms:['article']});
TOPIC({id:'nouns2',name:'Nouns like ἵππος and ἔργον',lead:'The second declension, in every case.',crumb:'Nouns · Greek to GCSE 1, chapter 3',
learn:`
## idea | Two patterns, one family
# -ος and -ον
Nouns in -ος are nearly all masculine, and nouns in -ον are neuter. Together they are called the **second declension**. Most of their endings are the same.

## all | The whole table
# ἵππος, horse, and ἔργον, work
@learn hippos|ἵππος (masculine); ergon|ἔργον (neuter)

## neuter | Neuter nouns
# Two rules for every neuter noun
- Subject and object **look the same**: τὸ ἔργον, τὰ ἔργα. The rest of the sentence tells you which it is.
- A neuter **plural** subject takes a **singular** verb: τὰ δένδρα καλά **ἐστιν**, the trees **are** beautiful.

## fem | The odd ones
# Feminine nouns in -ος
A few are feminine. The endings are the same as ἵππος, but the article is ἡ.
@parts island=ἡ νῆσος=feminine; road=ἡ ὁδός=feminine; illness=ἡ νόσος=feminine; book=ἡ βίβλος=feminine

## exam | In the exam
# -ου and -ους
!!! One letter, a different case
τοῦ ἵππ**ου** is “of the horse”. τοὺς ἵππ**ους** is “the horses”, as the object. The article makes it clear.
!!!
`,
recap:`
# In four lines
- -ου is [[genitive singular]], “of”
- -ους is [[accusative plural]]
- -ῳ is [[dative singular]], -οις is [[dative plural]]
- Neuter subject and object are [[the same]], plural [[-α]]
- A neuter plural subject takes a [[singular verb]]
`,
table:['hippos','ergon'],forms:['hippos','ergon'],
sentences:[
 ['ὁ ἄγγελος τοὺς τοῦ στρατηγοῦ λόγους ἀκούει.','The messenger hears the general’s words.','τοὺς λόγους goes together, with the genitive inside.'],
 ['τοῖς ξένοις σῖτον πέμπει.','He is sending food to the strangers.','τοῖς ξένοις is dative plural. “She” is right too.'],
 ['ὁ θεὸς ἐν τῇ νήσῳ ἱερὸν ἔχει.','The god has a temple on the island.','νῆσος is feminine, so it has τῇ, but its ending is still -ῳ.'],
 ['οἱ τῶν θεῶν λόγοι δεινοί εἰσιν.','The words of the gods are strange.','τῶν θεῶν is genitive plural. “Terrible” is right too.']],
into:[
 ['ὁ τοῦ ξένου ἵππος φεύγει.','The stranger’s horse is running away.','Put the genitive between ὁ and ἵππος.'],
 ['ὁ στρατηγὸς τοῖς δούλοις λέγει.','The general speaks to the slaves.','“To the slaves” is dative plural.'],
 ['τὰ τοῦ θεοῦ δῶρα ἔχομεν.','We have the gifts of the god.','τὰ δῶρα is the object, τοῦ θεοῦ is “of the god”.']]});
TOPIC({id:'nouns1',name:'Nouns like φωνή and χώρα',lead:'The feminine nouns of the first declension.',crumb:'Nouns · Greek to GCSE 1, chapter 3',
learn:`
## idea | One plural, three singulars
# The plural is always the same
These nouns are all feminine. Only their **singular** endings differ, so there is less to learn than it looks.

## all | The whole table
# φωνή, voice; χώρα, country; θάλασσα, sea
- After **ε, ι or ρ** you get α all the way: χώρα.
- θάλασσα is a mixture: α, α, then η, η.
@learn phone|φωνή; chora|χώρα; thalassa|θάλασσα

## exam | In the exam
# One form that does two jobs
!!! χώρας and οἰκίας
These can be “of the house” or “the houses”. Look at the article: **τῆς** οἰκίας or **τὰς** οἰκίας.
!!!
`,
recap:`
# In four lines
- The plural endings are [[-αι, -ας, -ων, -αις]]
- After ε, ι or ρ, the singular has [[α]], not η
- θάλασσα has α, α, then [[η, η]]
- οἰκίας can be [[genitive singular]] or [[accusative plural]]
`,
table:['phone','chora','thalassa'],forms:['phone','chora','thalassa'],
sentences:[
 ['τὴν τῆς θεᾶς φωνὴν ἀκούομεν.','We hear the voice of the goddess.','τῆς θεᾶς is genitive. ε at the end of the stem means α, not η.'],
 ['αἱ τῆς νήσου οἰκίαι μικραί εἰσιν.','The houses of the island are small.','αἱ goes with οἰκίαι. τῆς νήσου sits in between.'],
 ['ἐν ταῖς οἰκίαις μένουσιν.','They are staying in the houses.','ταῖς οἰκίαις is dative plural, after ἐν.'],
 ['ἡ στρατιὰ τὴν τῆς χώρας νίκην θαυμάζει.','The army admires the country’s victory.','τῆς makes χώρας genitive.']],
into:[
 ['ἡ θεὰ τὴν ἐπιστολὴν γράφει.','The goddess is writing the letter.','ἡ θεὰ is the subject.'],
 ['ὁ δοῦλος τὰς πύλας φυλάσσει.','The slave guards the gates.','τὰς πύλας is accusative plural.'],
 ['τὴν τῆς θεᾶς οἰκίαν ἔχομεν.','We have the house of the goddess.','θεᾶς keeps its α, because the stem ends in ε.']]});
TOPIC({id:'nouns1m',name:'Nouns like πολίτης',lead:'Masculine nouns that look feminine.',crumb:'Nouns · Greek to GCSE 1, chapter 3',
learn:`
## idea | Men’s jobs, mostly
# ὁ πολίτης, not ἡ
These nouns are **masculine**. Most are what a person is or does: citizen, soldier, sailor, master, young man.

## all | The whole table
# πολίτης, citizen, and νεανίας, young man
νεανίας has α instead of η, because of the ι.
@learn polites|πολίτης; neanias|νεανίας

## exam | In the exam
# The adjective still matches
!!! ὁ σοφὸς πολίτης
The adjective is masculine because the noun is, even though the endings look different.
!!!
`,
recap:`
# In four lines
- Nouns in -της and -ας (with ὁ) are [[masculine]]
- The genitive singular is [[-ου]], like ἵππος
- The plural is the same as [[φωνή]]
- “The soldiers” (subject) is [[οἱ στρατιῶται]]
`,
table:['polites','neanias'],forms:['polites','neanias'],
sentences:[
 ['ὁ τοῦ ναύτου φίλος ἐν τῷ πλοίῳ ἐστίν.','The sailor’s friend is in the boat.','ναύτου is genitive, with -ου.'],
 ['τοῖς στρατιώταις λέγει ὁ νεανίας.','The young man is speaking to the soldiers.','τοῖς στρατιώταις is dative plural.'],
 ['οἱ πολῖται τὸν δεσπότην οὐ θαυμάζουσιν.','The citizens don’t admire the master.','οἱ πολῖται is the subject, τὸν δεσπότην the object.'],
 ['τοὺς τῶν ναυτῶν λόγους ἀκούω.','I hear the words of the sailors.','τῶν ναυτῶν is genitive plural.']],
into:[
 ['οἱ στρατιῶται τὴν πύλην φυλάσσουσιν.','The soldiers guard the gate.','Plural subject, plural verb.'],
 ['ὁ νεανίας τὸν τοῦ πολίτου ἵππον ἔχει.','The young man has the citizen’s horse.','πολίτου, with -ου for “of”.'],
 ['ὁ δοῦλος τῷ δεσπότῃ λέγει.','The slave speaks to the master.','τῷ δεσπότῃ is dative.']]});
TOPIC({id:'prepositions',name:'Prepositions',lead:'In, into, out of: little words that choose a case.',crumb:'Sentences · Greek to GCSE 1, chapters 2 to 4',
learn:`
## idea | Movement chooses the case
# Going, staying or leaving?
- Going **to**: accusative. εἰς τὴν οἰκίαν, **into** the house
- **Staying** there: dative. ἐν τῇ οἰκίᾳ, **in** the house
- Coming **from**: genitive. ἐκ τῆς οἰκίας, **out of** the house
This helps with most of them, though not all.

## one | With one case
# Learn them with their case
@parts into, to=εἰς=+ accusative; in, among=ἐν=+ dative; out of=ἐκ=or ἐξ, + genitive; away from=ἀπό=+ genitive; towards, against=πρός=+ accusative; without=ἄνευ=+ genitive

## two | With two cases
# The case changes the meaning
| | + accusative | + genitive |
| διά | because of | through |
| μετά | after | with |
| κατά | down, along; according to | down from |
| παρά | along; contrary to; to | from (a person) |
| περί | around | about |

## more | Four more
# With the genitive or accusative
@parts on behalf of=ὑπέρ=+ genitive; before, in front of=πρό=+ genitive; except=πλήν=+ genitive; against, onto=ἐπί=+ accusative

## exam | In the exam
# Name the preposition
!!! “Why is it accusative?”
Say “because it follows **εἰς**”. “After a preposition” was not enough in 2025.
!!!
@src r25
`,
recap:`
# In four lines
- Going to a place: [[accusative]]. In it: [[dative]]. Out of it: [[genitive]]
- μετά + genitive is [[with]], + accusative is [[after]]
- διά + genitive is [[through]], + accusative is [[because of]]
- περί + genitive is [[about]], + accusative is [[around]]
`,
pick:PICK(`
μετὰ τῶν φίλων|with the friends|after the friends|without the friends|μετά + genitive is “with”.
μετὰ τὴν μάχην|after the battle|with the battle|before the battle|μετά + accusative is “after”.
διὰ τὸν πόλεμον|because of the war|through the war|after the war|διά + accusative is “because of”.
διὰ τῆς χώρας|through the country|because of the country|around the country|διά + genitive is “through”.
περὶ τοῦ πολέμου|about the war|around the war|because of the war|περί + genitive is “about”.
ἐκ τῆς οἰκίας|out of the house|into the house|in the house|ἐκ is “out of”, always with the genitive.
πρὸς τὴν θάλασσαν|towards the sea|away from the sea|in the sea|πρός + accusative is “towards”.
ὑπὲρ τῶν πολιτῶν|on behalf of the citizens|against the citizens|with the citizens|ὑπέρ + genitive is “on behalf of”.
`),
sentences:[
 ['οἱ ναῦται ἐκ τοῦ πλοίου εἰς τὴν νῆσον τρέχουσιν.','The sailors run out of the boat onto the island.','ἐκ + genitive, εἰς + accusative.'],
 ['ὁ στρατηγὸς μετὰ τῶν στρατιωτῶν ἐν τῷ ἀγρῷ μένει.','The general is staying in the field with the soldiers.','μετά + genitive is “with”.'],
 ['διὰ τὸν ἄνεμον πρὸς τὸν ποταμὸν φεύγομεν.','Because of the wind we are fleeing towards the river.','διά + accusative is “because of”.'],
 ['ὁ ἄγγελος περὶ τῆς μάχης λέγει.','The messenger is speaking about the battle.','περί + genitive is “about”.']],
into:[
 ['ὁ δοῦλος εἰς τὴν οἰκίαν φεύγει.','The slave runs away into the house.','εἰς + accusative.'],
 ['οἱ στρατιῶται ἐν τῇ νήσῳ εἰσίν.','The soldiers are on the island.','ἐν + dative. νῆσος is feminine.'],
 ['ὁ ξένος ἐκ τῆς οἰκίας τὸν ἵππον διώκει.','The stranger chases the horse out of the house.','ἐκ + genitive.']]});
TOPIC({id:'adjectives',name:'Adjectives and adverbs',lead:'“Good” and “well”: words that describe.',crumb:'Adjectives · Greek to GCSE 1, chapters 3 and 4',
learn:`
## idea | They match the noun
# Same gender, number and case
An adjective matches its noun. The endings may not look the same, but they do the same job.
- ὁ σοφ**ὸς** πολίτ**ης**, the wise citizen
- τὴν μικρ**ὰν** νῆσ**ον**, the small island

## all | The whole table
# σοφός, wise
Nothing new: ἵππος, φωνή and ἔργον side by side.
@learn sophos 0|masculine; sophos 1|feminine; sophos 2|neuter

## alpha | -α in the feminine
# After ε, ι or ρ
The feminine has α, just as χώρα does: μικρ**ά**, δικαί**α**, ἀνδρεί**α**.

## place | Where it goes
# In the middle, or outside
| Greek | Meaning |
| ὁ **σοφὸς** δοῦλος | the wise slave |
| ὁ δοῦλος ὁ **σοφός** | the wise slave |
| **σοφὸς** ὁ δοῦλος | the slave **is** wise |

## adverbs | Adverbs
# -ων becomes -ως
Take the genitive plural, change ν to ς, and you have an adverb. It never changes.
- σοφῶν, σοφ**ῶς**: wisely
- ἀνδρείων, ἀνδρεί**ως**: bravely
One is irregular: **εὖ**, well.

## alone | No noun at all
# “The wise”
With an article and no noun, add “people” or “things”.
- οἱ ἀγαθοί, good people
- τὰ κακά, bad things, troubles

## exam | In the exam
# -ως is an adverb
!!! ἀνδρείως is “bravely”, not “brave”
Examiners noticed adverbs being read as adjectives in 2025.
!!!
@src r25
`,
recap:`
# In four lines
- An adjective matches its noun in [[gender, number and case]]
- After ε, ι or ρ the feminine has [[α]]
- An adverb ends in [[-ως]]
- οἱ σοφοί with no noun is [[wise people]]
`,
table:'sophos',forms:['sophos','andreios'],
pick:PICK(`
ὁ σοφὸς δοῦλος|the wise slave|the slave is wise|the slave of the wise man|The adjective is inside the article, so it describes the noun.
σοφὸς ὁ δοῦλος.|The slave is wise.|the wise slave|a wise slave|The adjective is outside the article, so add “is”.
ἀνδρείως|bravely|brave|bravery|-ως makes an adverb.
οἱ κακοί|bad people|bad things|the bad man|οἱ is masculine plural, so it means people.
τὰ καλά|beautiful things|beautiful women|the beautiful man|τά is neuter plural, so it means things.
Which goes with τὴν ὁδόν, the road?|μικράν|μικρόν|μικρά|ὁδός is feminine, so the adjective is feminine accusative: μικράν, small.
`),
sentences:[
 ['ἡ μικρὰ στρατιὰ ἀνδρείως φυλάσσει τὰς πύλας.','The small army bravely guards the gates.','ἀνδρείως is an adverb.'],
 ['οἱ ἀγαθοὶ τοῖς θεοῖς δῶρα πέμπουσιν.','Good people send gifts to the gods.','οἱ ἀγαθοί has no noun, so add “people”.'],
 ['χαλεπὴ ἡ ὁδὸς ἡ πρὸς τὴν θάλασσαν.','The road to the sea is difficult.','χαλεπὴ is outside the article, so add “is”.'],
 ['ὁ δίκαιος στρατηγὸς πιστοὺς φίλους ἔχει.','The just general has loyal friends.','πιστοὺς matches φίλους.']],
into:[
 ['ὁ σοφὸς στρατηγὸς τὴν ἐπιστολὴν γράφει.','The wise general is writing the letter.','The adjective goes between ὁ and the noun.'],
 ['οἱ ἀνδρεῖοι στρατιῶται οὐ φεύγουσιν.','The brave soldiers do not run away.','Masculine plural nominative.'],
 ['ἡ οἰκία μικρά ἐστιν.','The house is small.','Feminine with α, because of the ρ.']]});
