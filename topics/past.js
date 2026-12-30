TOPIC({id:'past',name:'Which past tense?',lead:'Telling the imperfect and the aorists apart. Do this after learning each one by itself.',
crumb:'Verbs · Greek to GCSE 1, chapters 3 and 4',
learn:`
## checks | Three checks
# Which past tense is it?
Come here once you know each tense by itself. Take the checks in order and stop when one fits.

1. **Is there a σ, ξ or ψ that isn’t in the present?** Weak aorist.
2. **Is the middle different from the present?** Strong aorist.
3. **Is the middle the same as the present?** Imperfect.

## lyo | Side by side: λύω
# The σ makes the difference
@compare λύω

## lambano | Side by side: λαμβάνω
# The stem makes the difference
The endings are the same here, so only the middle can tell you.
@compare λαμβάνω

## pairs | Easy to mix up
# One letter apart
| was …ing | did it | What changed |
| ἔβαλλον | ἔβαλον | two λs or one |
| ἔλειπον | ἔλιπον | ει or ι |
| ἔφευγον | ἔφυγον | ευ or υ |

## exam | In the exam
# How it is asked
!!! “State the tense and person of ἔμειναν” (2 marks)
M. **Aorist**
M. **Third person**
Give only what is asked for. An extra that is wrong can lose you the mark.
!!!
!!! In the translation
A wrong tense counts as one of the more serious errors, so check the front, middle and end of each verb before you write.
!!!
@src r25 m25 r24
`,
recap:`
# Take them in order
- New σ, ξ or ψ: [[weak aorist]]
- Different middle: [[strong aorist]]
- Same middle: [[imperfect]]
# What they mean
- Imperfect: [[was …ing, used to]]
- Aorist: [[did it, finished]]
`,
mixed:true, drill:VERBS.map(v=>v.g).filter(g=>g!=='λύω'),
sentences:[
 ['ὁ δοῦλος τὸν ἵππον ἐδίωκεν.','The slave was chasing the horse.','ἐδίωκεν has the augment and the plain present stem διωκ-, so it is imperfect: “was chasing”.'],
 ['ὁ δοῦλος τὸν ἵππον ἐδίωξεν.','The slave chased the horse.','κ + σ has become ξ, so this one is aorist: “chased”.'],
 ['οἱ στρατιῶται τὴν πύλην ἐφύλασσον.','The soldiers were guarding the gate.','σσ is part of φυλάσσω, so this is imperfect. The plural subject οἱ στρατιῶται makes -ον “they”.'],
 ['τὴν τοῦ ξένου φωνὴν ἤκουσα.','I heard the stranger’s voice.','ἤκουσα is the aorist of ἀκούω: ἀ- has become ἠ-. The genitive τοῦ ξένου sits between τὴν and φωνὴν, and tells you whose voice.'],
 ['οἱ πολῖται λίθους ἔβαλλον.','The citizens were throwing stones.','Two λs, so it is the present stem and the tense is imperfect. ἔβαλον would be “they threw”. λίθους is plural: stones.'],
 ['ὁ στρατηγὸς ἐπιστολὴν ἔγραψε καὶ τὸν ἄγγελον εὐθὺς ἔπεμψεν.','The general wrote a letter and immediately sent the messenger.','Two aorists, both with ψ. There is no word for “the” with ἐπιστολὴν, so it is “a letter”.']
],
story:{title:'The slave and the gold',intro:'The soldiers of a rich man chase a slave who has found some gold.',lines:[
 ['δοῦλός τις χρυσὸν ἐν τῇ οἰκίᾳ ηὗρεν.','A certain slave found gold in the house.','ηὗρεν is the strong aorist of εὑρίσκω. τις after a noun means “a certain”.'],
 ['τὸν χρυσὸν ἔλαβε καὶ ἐν τῇ ὕλῃ ἔκρυψεν.','He took the gold and hid it in the wood.','Two aorists, one strong (λαβ-) and one weak (ψ). Greek leaves out “it”.'],
 ['ὁ δὲ δεσπότης τοὺς στρατιώτας ἐκέλευσε τὸν δοῦλον διώκειν.','But the master ordered the soldiers to chase the slave.','ἐκέλευσε is aorist. διώκειν is an infinitive, “to chase”. τοὺς στρατιώτας is the object, so the master gives the order.'],
 ['οἱ μὲν στρατιῶται ἐδίωκον, ὁ δὲ δοῦλος ἔφευγεν.','The soldiers were chasing, and the slave was running away.','Two imperfects: both actions are going on. μὲν … δὲ sets the soldiers against the slave.'],
 ['τέλος δὲ ὁ δοῦλος τὸν χρυσὸν ἔλιπε καὶ εἰς τὴν νῆσον ἔφυγεν.','In the end the slave left the gold behind and fled to the island.','Now the action is finished, so both verbs are aorist: ἔλιπε, not ἔλειπε, and ἔφυγεν, not ἔφευγεν.'],
 ['νῦν οὖν οἱ στρατιῶται τὸν χρυσὸν φυλάσσουσιν.','And so now the soldiers are guarding the gold.','No augment, so this is present. νῦν, “now”, is the clue.']]},
exam:`
# Grammar questions on “The slave and the gold”
These copy the style of question 10, which is worth 10 marks. The line numbers are the sentence numbers in the story.
(q) State the **tense and person** of ἔλαβε (line 2).
(a) It is aorist, and third person.
- Aorist
- Third person
> “Past” gets nothing, and adding “plural” would be a wrong extra.
(q) What is the **tense** of ἐδίωκον (line 4)?
(a) It is imperfect.
- Imperfect
> The stem is still διωκ-, exactly as in the present, and there is no ξ.
(q) What is the **case** of τῇ οἰκίᾳ (line 1), and why is this case used?
(a) It is dative, because it follows ἐν.
- Dative
- After ἐν
> Name the preposition. In 2025 “after a preposition” was not enough.
(q) What is the **case** of τὴν νῆσον (line 5), and why is this case used?
(a) It is accusative, because it follows εἰς.
- Accusative
- After εἰς
> Don’t say “because it is the object”. The verb is not doing anything to the island.
(q) Pick out an **infinitive** in line 3.
(a) διώκειν
- διώκειν
(q) Pick out an **adverb** in line 6.
(a) νῦν
- νῦν
> Give one word only.
(q) What is the **person** of φυλάσσουσιν (line 6)?
(a) It is third person.
- Third person
# English into Greek
Question 11 is the alternative to question 10: three short sentences for 10 marks. You get about one mark for each word or phrase, and word order is flexible.
(q) The slave was chasing the horse.
(a) ὁ δοῦλος τὸν ἵππον ἐδίωκεν.
- ὁ δοῦλος (article and noun both right)
- τὸν ἵππον (article and noun both right)
- ἐδίωκε(ν)
> “Was chasing” needs the imperfect. ἐδίωξε would be “chased”.
(q) Did you (plural) hear the voice?
(a) ἆρα τὴν φωνὴν ἠκούσατε;
- ἆρα, or a Greek question mark (;) at the end
- τὴν φωνὴν
- ἠκούσατε
> The Greek question mark looks like our semicolon.
(q) The citizens fled into the house.
(a) οἱ πολῖται εἰς τὴν οἰκίαν ἔφυγον.
- οἱ πολῖται
- εἰς
- τὴν οἰκίαν
- ἔφυγον
> “Fled” is one finished event, so it needs the strong aorist. ἔφευγον would be “were fleeing”.
# Derivations
Question 9 gives you a Greek word and asks for an English word that comes from it, and what that English word means. The second mark is for a meaning that shows the link.
(q) ἔγραψε (I write)
(a) Autograph: a signature, which is something you write yourself. Biography, the written story of a life, also works.
- An English word from γράφω
- A meaning that includes writing
(q) ἔκρυψεν (I hide)
(a) Cryptic: with a hidden meaning. Crypt, an underground room, also works if you explain that it is hidden below a church.
- An English word from κρύπτω
- A meaning that includes hiding
`});
