// =========================================================================
// DEUTSCHMEISTER (EN ➔ DE): German for English Speakers
// Contrastive Germanic Philology: Learning German from a Sister Language Mindset
// =========================================================================

// 1. THE 4 STRUCTURAL PILLARS OF GERMAN FOR ENGLISH SPEAKERS
export const enDePillars = [
  {
    id: 'modal_particles',
    title: 'Modal Particles',
    subtitle: 'doch • mal • denn • ja • eben/halt',
    desc: 'Where English uses tone of voice and tag questions ("isn\'t it?", "just", "after all"), German inserts untranslatable particles inside the verb bracket.',
    action: 'Explore',
    tab: 'grammar',
    badge: 'Pillar 1',
    color: 'amber',
  },
  {
    id: 'four_cases',
    title: 'The 4 Cases & SVO Flexibility',
    subtitle: 'Nominative • Accusative • Dative • Genitive',
    desc: 'English relies on rigid SVO word order ("The dog bites the man"). German marks grammatical roles directly on articles (der/den/dem), freeing word order for emphasis.',
    action: 'Understand',
    tab: 'grammar',
    badge: 'Pillar 2',
    color: 'blue',
  },
  {
    id: 'grammatical_gender',
    title: 'Der • Die • Das',
    subtitle: 'Suffix Morphology & The Myth of Random Gender',
    desc: 'Unlike English where objects are "it", German nouns have 3 grammatical genders. Suffixes (-ung, -heit, -keit, -chen, -or, -ling) predict gender with over 85% accuracy.',
    action: 'Master',
    tab: 'articles',
    badge: 'Pillar 3',
    color: 'emerald',
  },
  {
    id: 'satzklammer_v2',
    title: 'Satzklammer & V2 Rule',
    subtitle: 'Verb-Second Inversion & Phrasal Verbs',
    desc: 'Connecting English phrasal verbs (give up ➔ aufgeben) to German separable verbs, mastering V2 inversion ("Yesterday went I..."), and verb-final subordinate clauses.',
    action: 'Train',
    tab: 'sentences',
    badge: 'Pillar 4',
    color: 'purple',
  },
];

// 2. GRAMMAR TOPICS (CONTRASTIVE EN ➔ DE)
export const enDeGrammarTopics = [
  {
    id: 'cases_for_english',
    title: 'The 4 German Cases: Why "The" Splits into Six Forms',
    subtitle: 'Moving away from English word-order dependence to morphological case marking',
    level: 'A2 Core Foundations',
    icon: 'Layers',
    originExplanation: {
      whyItExists: 'Old English had full case declensions just like German today (compare "he / him / his" and "who / whom / whose"). While Modern English lost noun cases and froze word order into Subject-Verb-Object, German kept the case endings on articles and pronouns. This allows German to place objects first for emphasis without altering who does what!',
      theThreeRoles: [
        {
          name: '1. Nominative (The Subject / Doer)',
          question: 'Who or what is performing the action? (Wer? / Was?)',
          role: 'The baseline subject form: der (masc), die (fem), das (neut), die (plural).',
          example: 'Der Mann sieht den Hund. / The man sees the dog.',
          color: 'stone',
          secret: '👉 Subject always dictates verb conjugation. In "Den Mann sieht der Hund", the dog is still the subject because it carries "der"!'
        },
        {
          name: '2. Accusative (Direct Object & Direction)',
          question: 'Who or what receives the action directly? (Wen? / Was?)',
          role: 'Only the masculine changes: der ➔ den, ein ➔ einen, mein ➔ meinen. Feminine, neuter, and plural look identical to nominative.',
          example: 'Ich sehe den Mann. / I see the man. (Feminine: Ich sehe die Frau.)',
          color: 'blue',
          secret: '⭐ The Golden Accusative Secret: Only masculine changes form (der ➔ den). Everything else stays unchanged!'
        },
        {
          name: '3. Dative (Indirect Object, Beneficiary & Static Location)',
          question: 'To or for whom? (Wem? / Wo?)',
          role: 'Marks the recipient or static location. Masculine & Neuter take -m (dem, einem), Feminine takes -r (der, einer), Plural takes -n (den Kindern).',
          example: 'Ich gebe dem Mann das Buch. / I give (to) the man the book.',
          color: 'purple',
          secret: '🔑 Dative prepositions: aus, bei, mit, nach, seit, von, zu ALWAYS trigger Dative!'
        }
      ],
      quickTrick: '🧠 Memory Anchor for English Speakers:\n* Nominative = Subject ("He")\n* Accusative = Direct Object ("Him")\n* Dative = Indirect Object / Beneficiary ("To him")'
    },
    theoreticalDossier: [
      {
        title: 'Contrastive Analysis: Word Order Freedom',
        content: 'In English, you cannot say "The dog sees the man" if you mean the man sees the dog — the order alone determines meaning.\n\nIn German, all three mean "The man sees the dog":\n1. "Der Mann sieht den Hund." (Neutral SVO)\n2. "Den Hund sieht der Mann." (Topicalized object: "The dog, the man sees")\nBecause "den Hund" carries the accusative marker -n and "der Mann" carries the nominative -r, native Germans parse who did what effortlessly!'
      }
    ],
    rules: [
      {
        subtitle: 'Articles across Cases Summary',
        explanation: 'Notice how masculine is the only gender that morphs in the accusative.',
        examples: [
          { de: 'Der Lehrer hilft dem Schüler.', es: 'The teacher helps the student.', highlight: 'Der / dem' },
          { de: 'Ich kaufe einen neuen Laptop.', es: 'I am buying a new laptop.', highlight: 'einen' }
        ]
      }
    ],
    exercises: [
      {
        question: 'Which article fits? "Ich gebe ___ Mann den Schlüssel."',
        options: ['dem', 'den', 'der', 'das'],
        correct: 0,
        explanation: 'Recipient of the action (Indirect Object) ➔ Dative masculine "dem".'
      },
      {
        question: 'Which article fits? "Ich sehe ___ Hund im Park."',
        options: ['den', 'dem', 'der', 'des'],
        correct: 0,
        explanation: 'Direct object of "sehen" ➔ Accusative masculine "den".'
      }
    ]
  },
  {
    id: 'wechselpraepositionen',
    title: 'The 9 Two-Way Prepositions (Wechselpräpositionen)',
    subtitle: 'Location (Where? Dative) vs. Destination (Where to? Accusative)',
    level: 'A2 Core Foundations',
    icon: 'Compass',
    originExplanation: {
      whyItExists: 'In English, we say "I put the cup ON the table" and "The cup is ON the table". German uses the exact same preposition (auf), but switches the case of the following article to signal whether movement across a boundary is happening or whether an object is already stationary.',
      theThreeRoles: [
        {
          name: '1. Dynamic Movement / Destination (Wohin? ➔ Accusative)',
          question: 'Where to? (Across a boundary or changing position)',
          role: 'Movement towards a goal or target. Coupled with action verbs like stellen (to place upright), legen (to lay flat), setzen (to seat).',
          example: 'Ich stelle das Glas auf den Tisch. / I place the glass onto the table.',
          color: 'blue',
          secret: '👉 Action pair: stellen (Akk) / legen (Akk) / setzen (Akk).'
        },
        {
          name: '2. Static Location / Rest (Wo? ➔ Dative)',
          question: 'Where at? (Stationary position)',
          role: 'State of rest or action contained within a single place. Coupled with posture verbs like stehen (to stand), liegen (to lie), sitzen (to sit).',
          example: 'Das Glas steht auf dem Tisch. / The glass is standing on the table.',
          color: 'purple',
          secret: '⭐ State pair: stehen (Dat) / liegen (Dat) / sitzen (Dat).'
        },
        {
          name: '3. The 9 Two-Way Prepositions List',
          question: 'Which 9 prepositions follow this rule?',
          role: 'an, auf, hinter, in, neben, über, unter, vor, zwischen.',
          example: 'im Park (in dem = location) vs. in den Park (into the = destination).',
          color: 'stone',
          secret: '🔑 Contractions: in + dem = im; an + dem = am; in + das = ins; an + das = ans.'
        }
      ],
      quickTrick: '🧠 The Kinship Formula:\n* Action / Destination (Wohin?) = Accusative (den / das / die)\n* State / Location (Wo?) = Dative (dem / der / den + n)'
    },
    theoreticalDossier: [
      {
        title: 'Posture Verb Pairs in English vs. German',
        content: 'English often uses generic verbs like "put" or "is". German insists on physical posture:\n\n• Vertical: stellen (to put upright, Akk) ➔ stehen (to stand, Dat)\n• Horizontal: legen (to lay flat, Akk) ➔ liegen (to lie, Dat)\n• Seated: setzen (to seat, Akk) ➔ sitzen (to sit, Dat)\n• Hanging: hängen (to hang up, Akk) ➔ hängen (to hang, Dat)'
      }
    ],
    rules: [
      {
        subtitle: 'Everyday Two-Way Preposition Scenarios',
        explanation: 'Notice how the article shifts depending on whether motion or state is described.',
        examples: [
          { de: 'Er geht in die Küche. (Wohin? ➔ Akk)', es: 'He walks into the kitchen.', highlight: 'in die' },
          { de: 'Er kocht in der Küche. (Wo? ➔ Dat)', es: 'He is cooking in the kitchen.', highlight: 'in der' }
        ]
      }
    ],
    exercises: [
      {
        question: 'Choose the correct form: "Wir setzen uns auf ___ Sofa."',
        options: ['das', 'dem', 'den', 'der'],
        correct: 0,
        explanation: 'Action of sitting down (Wohin?) takes Accusative: das Sofa.'
      }
    ]
  },
  {
    id: 'perfekt_vs_present_perfect',
    title: 'Das Perfekt vs. English Present Perfect',
    subtitle: 'Why "Ich habe gestern gesehen" is completely normal in spoken German',
    level: 'A2 Core Foundations',
    icon: 'Clock',
    originExplanation: {
      whyItExists: 'In English, you can NEVER use the Present Perfect with a specific past time word (*"I have seen him yesterday" is ungrammatical; you must say "I saw him yesterday"). In spoken German, the opposite is true: Das Perfekt (Ich habe ihn gestern gesehen) is the universal conversational past tense for yesterday, last year, or five minutes ago!',
      theThreeRoles: [
        {
          name: '1. Universal Spoken Past Tense',
          question: 'When is Perfekt used?',
          role: 'Covers virtually all spoken past events, regardless of whether a past time marker like "gestern" is present.',
          example: 'Gestern habe ich gearbeitet. / Yesterday I worked.',
          color: 'stone',
          secret: '👉 Do not translate English Simple Past into German Präteritum in speech. "Ich machte" sounds like a 19th-century novel!'
        },
        {
          name: '2. The Auxiliary Split: Haben vs. Sein',
          question: 'Haben or Sein?',
          role: 'Most verbs use haben. Verbs of physical locomotion from point A to B (gehen, fahren, fliegen, kommen) and change of state (aufwachen, sterben) use sein!',
          example: 'Ich habe gegessen (haben) vs. Ich bin gefahren (sein).',
          color: 'blue',
          secret: '⭐ Exception verbs that always use sein: sein (ich bin gewesen) and bleiben (ich bin geblieben).'
        },
        {
          name: '3. Sentence Bracket (Satzklammer)',
          question: 'Where does the participle go?',
          role: 'The auxiliary verb takes position 2; the past participle (ge-kauft, ge-fahren) is catapulted to the absolute end of the clause.',
          example: 'Wir haben gestern Abend einen sehr spannenden Film gesehen.',
          color: 'purple',
          secret: '🔑 The German sentence bracket holds the entire thought open until the final participle drops!'
        }
      ],
      quickTrick: '🧠 The Motion Test:\n* Did you change location or state? Use SEIN (bin gelaufen, bin aufgewacht).\n* Otherwise, use HABEN (habe gemacht, habe gelesen).'
    },
    theoreticalDossier: [
      {
        title: 'Verbs that use Präteritum in Spoken German',
        content: 'While 90% of verbs use Perfekt in speech, a handful of high-frequency verbs prefer Präteritum even when talking:\n• sein: ich war (instead of "ich bin gewesen")\n• haben: ich hatte (instead of "ich habe gehabt")\n• Modal verbs: ich musste, konnte, wollte, durfte (instead of double infinitives in A2)'
      }
    ],
    rules: [
      {
        subtitle: 'Participle Placement at Sentence End',
        explanation: 'Everything in the clause sits between the auxiliary and the participle.',
        examples: [
          { de: 'Sie ist heute Morgen pünktlich am Bahnhof angekommen.', es: 'She arrived on time at the train station this morning.', highlight: 'ist ... angekommen' },
          { de: 'Wir haben gestern Pizza bestellt.', es: 'We ordered pizza yesterday.', highlight: 'haben ... bestellt' }
        ]
      }
    ],
    exercises: [
      {
        question: 'Which auxiliary is correct? "Letztes Wochenende ___ wir nach Wien gefahren."',
        options: ['sind', 'haben', 'wurden', 'waren'],
        correct: 0,
        explanation: 'Fahren is a verb of locomotion from A to B ➔ requires auxiliary "sein" (sind gefahren).'
      }
    ]
  },
  {
    id: 'v2_and_subordinate',
    title: 'V2 Word Order & Verb-Final Subordinate Clauses',
    subtitle: 'The golden rule of the German verb and why conjunctions change everything',
    level: 'A2 Core Foundations',
    icon: 'Sparkles',
    originExplanation: {
      whyItExists: 'In English, adverbs do not invert word order: "Yesterday I went to the store" keeps Subject (I) before Verb (went). German follows strict Verb-Second (V2) syntax in main clauses: if an adverb comes first, the verb stays in position 2, forcing the subject to position 3 ("Gestern ging ich"). Subordinate clauses (weil, dass) catapult the verb to the very end.',
      theThreeRoles: [
        {
          name: '1. Main Clause V2 Inversion',
          question: 'What occupies position 1?',
          role: 'The conjugated verb MUST occupy position 2. If you start with time or place, subject flips behind the verb.',
          example: 'Heute lerne ich Deutsch. (NEVER: "Heute ich lerne").',
          color: 'stone',
          secret: '👉 Position 1 = Element / Position 2 = Verb / Position 3 = Subject.'
        },
        {
          name: '2. Coordinating Conjunctions: ADUSO (Position 0)',
          question: 'Which conjunctions do NOT invert?',
          role: 'Aber, Denn, Und, Sondern, Oder. They occupy position 0, leaving regular SVO order intact.',
          example: 'Ich lerne Deutsch, denn ich möchte in Berlin arbeiten.',
          color: 'blue',
          secret: '⭐ ADUSO words do not change word order: conjunction (0) + subject (1) + verb (2).'
        },
        {
          name: '3. Subordinating Conjunctions (Verb at the End)',
          question: 'Which conjunctions send the verb to the end?',
          role: 'Weil (because), dass (that), wenn (if/when), obwohl (although), als (when in the past).',
          example: 'Ich kann nicht kommen, weil ich krank bin.',
          color: 'purple',
          secret: '🔑 The subordinating conjunction acts like a magnet pulling the conjugated verb to the final spot!'
        }
      ],
      quickTrick: '🧠 The Subordinate Magnet:\n* "weil" + subject + [...] + VERB AT THE VERY END.'
    },
    theoreticalDossier: [
      {
        title: 'Contrastive English vs. German Word Order',
        content: '• English: "I stay home because I am sick."\n• German: "Ich bleibe zu Hause, weil ich krank bin."\n\nNotice how "am" (bin) moves from middle position in English to final position in German.'
      }
    ],
    rules: [
      {
        subtitle: 'Double Clauses: Subordinate First',
        explanation: 'If a subordinate clause comes first, the main clause starts immediately with its verb!',
        examples: [
          { de: 'Weil es regnet, bleibe ich zu Hause.', es: 'Because it is raining, I am staying home.', highlight: 'Weil es regnet, bleibe ich' }
        ]
      }
    ],
    exercises: [
      {
        question: 'Which sentence is grammatically correct?',
        options: [
          'Ich lerne Deutsch, weil ich in München studieren will.',
          'Ich lerne Deutsch, weil ich will in München studieren.',
          'Ich lerne Deutsch, weil in München studieren ich will.',
          'Ich lerne Deutsch, weil will ich in München studieren.'
        ],
        correct: 0,
        explanation: '"weil" triggers verb-final word order: the conjugated auxiliary "will" must go to the absolute end.'
      }
    ]
  }
];

// 3. VOCABULARY CATEGORIES & LIST (EN ➔ DE)
export const enDeVocabularyCategories = [
  { id: 'all', name: 'All Vocabulary', icon: 'Layers' },
  { id: 'arbeit', name: '💼 Work & Office', icon: 'Briefcase' },
  { id: 'gesundheit', name: '🩺 Health & Doctor', icon: 'HeartPulse' },
  { id: 'wohnen', name: '🏠 Living & Housing', icon: 'Home' },
  { id: 'einkaufen', name: '🛒 Shopping & Dining', icon: 'ShoppingBag' },
  { id: 'reisen', name: '✈️ Travel & Transit', icon: 'Plane' },
  { id: 'alltag', name: '🗣️ Daily Life & Idioms', icon: 'MessageCircle' },
];

export const enDeVocabularyList = [
  {
    id: 'en_v1',
    article: 'der',
    word: 'Termin',
    plural: 'die Termine',
    translation: 'appointment / scheduled meeting',
    category: 'arbeit',
    exampleDe: 'Ich muss meinen Termin beim Arzt leider verschieben.',
    exampleEs: 'Unfortunately, I have to reschedule my doctor appointment.',
    tips: 'Crucial word in Germany: doctors, authorities, and hairdressers all require a "Termin".'
  },
  {
    id: 'en_v2',
    article: 'die',
    word: 'Bewerbung',
    plural: 'die Bewerbungen',
    translation: 'job application',
    category: 'arbeit',
    exampleDe: 'Ich habe meine Bewerbung als Softwareentwickler abgeschickt.',
    exampleEs: 'I sent off my application as a software developer.',
    tips: 'Morphology rule: nouns ending in -ung are 100% feminine (die).'
  },
  {
    id: 'en_v3',
    article: 'das',
    word: 'Vorstellungsgespräch',
    plural: 'die Vorstellungsgespräche',
    translation: 'job interview',
    category: 'arbeit',
    exampleDe: 'Morgen habe ich ein wichtiges Vorstellungsgespräch in Berlin.',
    exampleEs: 'Tomorrow I have an important job interview in Berlin.',
    tips: 'Compound noun: vorstellen (to introduce) + Gespräch (conversation).'
  },
  {
    id: 'en_v4',
    article: 'die',
    word: 'Krankschreibung',
    plural: 'die Krankschreibungen',
    translation: 'sick note / medical leave certificate',
    category: 'gesundheit',
    exampleDe: 'Ich brauche eine Krankschreibung für meinen Arbeitgeber.',
    exampleEs: 'I need a sick note for my employer.',
    tips: 'Officially called "Arbeitsunfähigkeitsbescheinigung" (AU).'
  },
  {
    id: 'en_v5',
    article: 'die',
    word: 'Kaution',
    plural: 'die Kautionen',
    translation: 'security deposit (rental)',
    category: 'wohnen',
    exampleDe: 'Die Kaution beträgt drei Monatskaltmieten.',
    exampleEs: 'The security deposit is three months base rent.',
    tips: 'False friend: "Kaution" means rental deposit, not caution (which is Vorsicht)!'
  },
  {
    id: 'en_v6',
    article: 'die',
    word: 'Warmmiete',
    plural: 'die Warmmieten',
    translation: 'total rent including heating and utilities',
    category: 'wohnen',
    exampleDe: 'Wie hoch ist die Warmmiete für diese Zweizimmerwohnung?',
    exampleEs: 'How much is the total warm rent for this two-room apartment?',
    tips: 'Contrasted with "Kaltmiete" (base rent before heating and shared building fees).'
  },
  {
    id: 'en_v7',
    article: 'die',
    word: 'Anmeldung',
    plural: 'die Anmeldungen',
    translation: 'official residence registration at the Bürgeramt',
    category: 'wohnen',
    exampleDe: 'Ohne Anmeldung kann man in Deutschland kein Bankkonto eröffnen.',
    exampleEs: 'Without official residence registration, you cannot open a bank account in Germany.',
    tips: 'Mandatory registration step within 14 days of moving into an apartment in Germany.'
  },
  {
    id: 'en_v8',
    article: 'der',
    word: 'Feierabend',
    plural: 'die Feierabende',
    translation: 'end of the workday / evening leisure time',
    category: 'alltag',
    exampleDe: 'Schönen Feierabend! Bis morgen im Büro!',
    exampleEs: 'Have a great evening! See you tomorrow at the office!',
    tips: 'Cultural concept: "Feierabend machen" = to clock out and relax after work.'
  },
  {
    id: 'en_v9',
    article: 'die',
    word: 'Rechnung',
    plural: 'die Rechnungen',
    translation: 'bill / invoice / check',
    category: 'einkaufen',
    exampleDe: 'Zahlen bitte! Können wir die Rechnung bekommen?',
    exampleEs: 'Check please! Could we get the bill?',
    tips: 'In German restaurants, asking for the bill is "Die Rechnung, bitte".'
  },
  {
    id: 'en_v10',
    article: 'das',
    word: 'Trinkgeld',
    plural: 'die Trinkgelder',
    translation: 'tip / gratuity',
    category: 'einkaufen',
    exampleDe: 'In Deutschland rundet man beim Trinkgeld üblicherweise auf.',
    exampleEs: 'In Germany, people typically tip by rounding up the total.',
    tips: 'Say "Stimmt so" when rounding up if you don\'t need change returned.'
  },
  {
    id: 'en_v11',
    article: 'der',
    word: 'Bahnsteig',
    plural: 'die Bahnsteige',
    translation: 'train platform',
    category: 'reisen',
    exampleDe: 'Der ICE nach Hamburg fährt heute von Bahnsteig sieben ab.',
    exampleEs: 'The ICE train to Hamburg departs today from platform seven.',
    tips: 'German train stations use "Gleis" (track) and "Bahnsteig" (platform).'
  },
  {
    id: 'en_v12',
    article: 'die',
    word: 'Verspätung',
    plural: 'die Verspätungen',
    translation: 'delay',
    category: 'reisen',
    exampleDe: 'Wegen einer Weichenstörung hat der Zug 20 Minuten Verspätung.',
    exampleEs: 'Due to a switch malfunction, the train has a 20-minute delay.',
    tips: 'Frequent announcement phrase: "Der Zug hat voraussichtlich... Minuten Verspätung".'
  }
];

// 4. DAILY SPRINTS (EN ➔ DE)
export const enDeDailySprints = [
  {
    id: 'sprint_en_de_1',
    dayNumber: 1,
    title: '☕ Day 1: Café & Ordering Courteously',
    description: '7 essential words for navigating German cafés and restaurants.',
    words: [
      { id: 'en_s1', article: 'der', word: 'Kaffee', plural: 'die Kaffees', translation: 'coffee', exampleDe: 'Einen Kaffee mit Hafermilch, bitte.', exampleEs: 'A coffee with oat milk, please.' },
      { id: 'en_s2', article: 'das', word: 'Wasser', plural: 'die Wasser', translation: 'water (Grimm\'s Law: t ➔ ss)', exampleDe: 'Ein stilles Wasser, bitte.', exampleEs: 'A still water, please.' },
      { id: 'en_s3', article: 'die', word: 'Rechnung', plural: 'die Rechnungen', translation: 'bill / check', exampleDe: 'Die Rechnung, bitte.', exampleEs: 'The bill, please.' },
      { id: 'en_s4', article: 'das', word: 'Trinkgeld', plural: 'die Trinkgelder', translation: 'tip', exampleDe: 'Das Trinkgeld ist inklusive.', exampleEs: 'The tip is included.' },
      { id: 'en_s5', article: 'der', word: 'Kuchen', plural: 'die Kuchen', translation: 'cake', exampleDe: 'Der Apfelkuchen schmeckt hervorragend.', exampleEs: 'The apple cake tastes superb.' },
      { id: 'en_s6', article: 'die', word: 'Karte', plural: 'die Karten', translation: 'menu / card', exampleDe: 'Könnten wir bitte die Speisekarte haben?', exampleEs: 'Could we please have the menu?' },
      { id: 'en_s7', article: 'der', word: 'Feierabend', plural: 'die Feierabende', translation: 'end of work', exampleDe: 'Endlich Feierabend!', exampleEs: 'Off work at last!' }
    ]
  }
];

// 5. SENTENCE PUZZLES (EN ➔ DE)
export const enDeSentencePuzzles = [
  {
    id: 'sp_en1',
    category: 'Subordinate Clause with "weil" (Verb-Final)',
    translation: 'I am not going to work today because I have a fever.',
    tokens: ['Ich', 'gehe', 'heute', 'nicht', 'arbeiten,', 'weil', 'ich', 'Fieber', 'habe.'],
    hint: 'Subordinating conjunction "weil" pulls conjugated verb "habe" to the very end.',
    grammarFocus: 'Verb-final placement in subordinate clauses.'
  },
  {
    id: 'sp_en2',
    category: 'V2 Inversion with Time First',
    translation: 'Yesterday I traveled to Berlin by train.',
    tokens: ['Gestern', 'bin', 'ich', 'mit', 'dem', 'Zug', 'nach', 'Berlin', 'gefahren.'],
    hint: 'Position 1 is "Gestern" ➔ position 2 MUST be the verb "bin", followed by subject "ich".',
    grammarFocus: 'V2 rule: never "Yesterday I have...", always "Gestern bin ich...".'
  },
  {
    id: 'sp_en3',
    category: 'Separable Verb Bracket',
    translation: 'The train to Munich departs promptly at nine o\'clock.',
    tokens: ['Der', 'Zug', 'nach', 'München', 'fährt', 'pünktlich', 'um', 'neun', 'Uhr', 'ab.'],
    hint: 'Separable prefix "ab-" sits at the absolute end of the main clause.',
    grammarFocus: 'Germanic separable verb bracket (abfahren ➔ fährt ... ab).'
  }
];

// 6. YODA-SYNTAX IN ENGLISH PERSPECTIVE
export const enDeYodaStory = {
  title: 'The Making of "Yodaisch": Translating Yoda into German',
  subtitle: 'How Berlin dubbing directors crafted Yoda\'s galactic syntax while preserving German case endings',
  year: '1980 (The Empire Strikes Back)',
  protagonists: 'Lutz Riedel (Dubbing Director) & Heinz Freitag (Translator)',
  article: 'In English, Yoda\'s syntax stands out by using OSV (Object-Subject-Verb: "Much to learn you still have"). In English, this immediately sounds archaic and alien because Modern English word order is rigid SVO.\n\nWhen the movie arrived in Berlin for dubbing in 1980, the team hit a linguistic wall: German case markers already allow moving objects to the front of a sentence legally ("Den Apfel esse ich"). Simply placing the object first wouldn\'t sound alien to Germans at all!\n\nTo recreate Yoda\'s signature speech, the translators broke the sacred German V2 rule: they catapulted the conjugated verb to the very end of main clauses ("Viel zu lernen du noch hast"), as if Yoda lived in a perpetual subordinate clause without a conjunction, while keeping all German case endings intact.'
};

export const enDeYodaQuotesList = [
  {
    id: 'yoda_en1',
    yodaGerman: 'Viel zu lernen du noch hast.',
    standardGerman: 'Du hast noch viel zu lernen.',
    alternativeStandard: 'Viel zu lernen hast du noch.',
    spanishMeaning: 'Much to learn you still have.',
    context: 'Episode II: Attack of the Clones',
    badge: 'V2 Inversion & Auxiliary',
    brokenRule: 'Violation of the V2 (Verb-Second) Rule in Main Clauses',
    syntaxDiagnosis: 'Yoda moved the conjugated auxiliary "hast" to the absolute end of the main clause, instead of placing it in the mandatory 2nd syntactic position.',
    wrongOptions: [
      { text: 'Du viel zu lernen hast noch.', explanation: 'Incorrect: "hast" remains misplaced at the end.' },
      { text: 'Viel zu lernen du hast noch.', explanation: 'Incorrect: If "Viel zu lernen" occupies position 1, verb "hast" must immediately follow.' }
    ]
  }
];

// 7. DIALOGUES (EN ➔ DE)
export const enDeDialogues = [
  {
    id: 'arzt_en',
    title: 'Beim Arzt (At the Doctor)',
    description: 'Learn how to describe symptoms, request an appointment, and ask for a sick note in Germany.',
    badge: 'Health',
    cultureTip: 'In Germany, employers require an official medical leave certificate (Arbeitsunfähigkeitsbescheinigung) if you miss more than three consecutive days of work.',
    lines: [
      { speaker: 'Receptionist', german: 'Guten Tag! Praxis Dr. Weber. Wie kann ich Ihnen helfen?', spanish: 'Good day! Dr. Weber\'s clinic. How may I help you?' },
      { speaker: 'You', german: 'Guten Tag. Ich fühle mich seit gestern gar nicht gut. Ich habe Fieber und Halsschmerzen.', spanish: 'Good day. I haven\'t felt well since yesterday. I have a fever and sore throat.' },
      { speaker: 'Receptionist', german: 'Sie können heute um 11:30 Uhr vorbeikommen. Bitte bringen Sie Ihre Versichertenkarte mit.', spanish: 'You can come in today at 11:30 AM. Please bring your health insurance card with you.' },
      { speaker: 'Doctor', german: 'Hallo! Was fehlt Ihnen denn? Machen Sie bitte den Mund weit auf.', spanish: 'Hello! What seems to be the problem? Please open your mouth wide.' },
      { speaker: 'You', german: 'Mein Hals tut sehr weh. Außerdem brauche ich eine Krankschreibung für meinen Arbeitgeber.', spanish: 'My throat hurts a lot. Also, I need a sick note for my employer.' },
      { speaker: 'Doctor', german: 'Ich schreibe Sie für drei Tage krank und gebe Ihnen ein Rezept für die Apotheke. Gute Besserung!', spanish: 'I will write you off sick for three days and give you a prescription for the pharmacy. Get well soon!' }
    ]
  }
];

// 8. COGNATES & GRIMM'S LAW (EN ➔ DE)
export const enDeCognates = {
  falseFriends: [
    {
      id: 'ff_gift_en',
      german: 'das Gift',
      looksLikeEn: 'gift (present / blessing)',
      looksLikeEs: 'looks like English "gift"',
      actualMeaning: 'POISON / TOXIN',
      ghostAlert: '⚠️ DEADLY FALSE FRIEND! "Das Gift" means POISON in German. If you want to give a present to a loved one, give them "das Geschenk", never "das Gift"!',
      exampleDe: 'Vorsicht! Diese Pflanze enthält starkes Gift.',
      exampleEs: 'Caution! This plant contains strong poison.',
      trick: '👻 Gift = Poison. Geschenk = Present / Gift.'
    },
    {
      id: 'ff_bekommen_en',
      german: 'bekommen',
      looksLikeEn: 'to become (to turn into)',
      looksLikeEs: 'looks like "become"',
      actualMeaning: 'TO RECEIVE / TO GET',
      ghostAlert: 'If you say in a German restaurant "I become a steak", Germans will chuckle thinking you are transforming into meat. In German, "Ich bekomme ein Steak" means "I receive / I\'ll have a steak". "To become" is WERDEN.',
      exampleDe: 'Ich habe heute einen wichtigen Brief bekommen.',
      exampleEs: 'I received an important letter today.',
      trick: '👻 Bekommen = To receive. Werden = To become.'
    },
    {
      id: 'ff_chef_en',
      german: 'der Chef',
      looksLikeEn: 'chef (professional kitchen cook)',
      looksLikeEs: 'looks like restaurant chef',
      actualMeaning: 'THE BOSS / MANAGER',
      ghostAlert: 'Your "Chef" in Germany is your workplace supervisor or boss. A restaurant cook is "der Koch" or "der Küchenchef".',
      exampleDe: 'Mein Chef hat meinen Urlaubsantrag genehmigt.',
      exampleEs: 'My boss approved my vacation request.',
      trick: '👻 Chef = Boss. Koch = Cook / Chef.'
    },
    {
      id: 'ff_bald_en',
      german: 'bald',
      looksLikeEn: 'bald (hairless)',
      looksLikeEs: 'looks like "bald"',
      actualMeaning: 'SOON',
      ghostAlert: '"Bis bald!" does not mean "until you lose your hair" — it means "See you soon!" Hairless is "kahl" or "glatzköpfig".',
      exampleDe: 'Wir sehen uns bald wieder!',
      exampleEs: 'We will see each other again soon!',
      trick: '👻 Bald = Soon. Glatze = Bald head.'
    }
  ],
  germanicBridges: [
    {
      id: 'grimm_p_pf',
      title: 'Grimm\'s Law: English P ➔ German PF / FF',
      rule: 'High German consonant shift turned Germanic /p/ into affricate /pf/ or fricative /ff/.',
      examples: [
        { de: 'der Apfel', en: 'apple' },
        { de: 'die Pfeife', en: 'pipe' },
        { de: 'das Schiff', en: 'ship' },
        { de: 'schlafen', en: 'to sleep' }
      ]
    },
    {
      id: 'grimm_t_z',
      title: 'Grimm\'s Law: English T ➔ German Z / SS',
      rule: 'English /t/ systematically corresponds to German /z/ (ts sound) or /ss/.',
      examples: [
        { de: 'zwei', en: 'two' },
        { de: 'zehn', en: 'ten' },
        { de: 'das Wasser', en: 'water' },
        { de: 'essen', en: 'to eat' }
      ]
    },
    {
      id: 'grimm_d_t',
      title: 'Grimm\'s Law: English D ➔ German T',
      rule: 'English /d/ shifts to German /t/.',
      examples: [
        { de: 'der Tag', en: 'day' },
        { de: 'die Tür', en: 'door' },
        { de: 'trinken', en: 'to drink' },
        { de: 'traum', en: 'dream' }
      ]
    }
  ],
  trueCognates: [
    { id: 'en_tc1', word: 'das Haus', meaning: 'house' },
    { id: 'en_tc2', word: 'der Finger', meaning: 'finger' },
    { id: 'en_tc3', word: 'der Name', meaning: 'name' },
    { id: 'en_tc4', word: 'grün', meaning: 'green' }
  ],
  quizQuestions: [
    {
      question: 'What does "Ich habe ein Geschenk bekommen" mean?',
      options: ['I received a gift.', 'I became a gift.', 'I poisoned a gift.', 'I bought a gift.'],
      correct: 0,
      explanation: 'Bekommen = to receive, and ein Geschenk = a gift/present.'
    }
  ]
};

// 9. TANDEM SCENARIOS (EN ➔ DE)
export const enDeDatingScenarios = [
  {
    id: 'tandem_berlin_clara',
    name: 'Clara',
    age: 23,
    archetype: 'Indie & Languages',
    city: 'Berlin (Kreuzberg)',
    role: 'Language Student & Indie Musician',
    image: 'characters/clara_tandem.jpg',
    location: 'Café Morgenstern (Language Tandem Meetup)',
    ambience: 'Wooden table by the sunlit window. Clara has a vintage denim jacket and her vocabulary notebook open.',
    item: {
      name: 'Das Notizbuch',
      article: 'das',
      meaning: 'the vocabulary study notebook',
      palette: ['transparent', '#1c1917', '#e11d48', '#ffffff', '#cbd5e1'],
      grid: [
        [0, 1, 1, 1, 1, 1, 1, 0],
        [2, 3, 3, 3, 3, 3, 3, 1],
        [2, 3, 4, 4, 4, 4, 3, 1],
        [2, 3, 4, 4, 4, 4, 3, 1],
        [2, 3, 4, 4, 4, 4, 3, 1],
        [2, 3, 3, 3, 3, 3, 3, 1],
        [2, 3, 3, 3, 3, 3, 3, 1],
        [0, 1, 1, 1, 1, 1, 1, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'You arrive at the language exchange meetup. Clara is seated with a small table sign saying "German / English".',
        herLine: 'Hallo! Suchst du auch jemanden zum Deutsch und Englisch üben?',
        herTranslation: 'Hello! Are you also looking for someone to practice German and English with?',
        options: [
          {
            german: 'Hallo Clara! Ja, genau. Ich bin Muttersprachler in Englisch und lerne Deutsch auf Niveau A2. Darf ich mich zu dir setzen?',
            translation: 'Hello Clara! Yes, exactly. I am a native English speaker learning German at A2 level. May I sit with you?',
            charmDelta: +35,
            heartDelta: 0,
            feedback: 'Polite, clear, and welcoming introduction in German!',
            herReply: 'Wie schön! Dein Deutsch klingt schon super flüssig. Setz dich unbedingt!',
            herReplyEs: 'How nice! Your German already sounds super fluent. Please take a seat!'
          },
          {
            german: 'Mein Deutsch ist schlecht und ich habe keine Lust zu sprechen.',
            translation: 'My German is bad and I don\'t feel like talking.',
            charmDelta: -30,
            heartDelta: -1,
            feedback: 'Too defeatist for a language tandem.',
            herReply: 'Oh... aber hier sind wir doch zum Üben da...',
            herReplyEs: 'Oh... but that\'s what we\'re here for: to practice!'
          }
        ]
      },
      {
        step: 2,
        situation: 'Clara mentions she struggles with English phrasal verbs like "give up", "look forward to", and "run out of".',
        herLine: 'Englische Phrasal Verbs machen mich verrückt! Wie behält man die ganzen Präpositionen?',
        herTranslation: 'English phrasal verbs drive me crazy! How do you remember all the prepositions?',
        options: [
          {
            german: 'Sie funktionieren fast genau wie die deutschen trennbaren Verben: give up ist aufgeben! Wir können uns gegenseitig die Logik erklären.',
            translation: 'They work almost exactly like German separable verbs: give up is aufgeben! We can explain the logic to each other.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: 'Brilliant philological connection between Germanic sister languages!',
            herReply: 'Stimmt, das ergibt total Sinn! Ein perfekter Deal.',
            herReplyEs: 'True, that makes total sense! A perfect deal.'
          }
        ]
      },
      {
        step: 3,
        situation: 'The café is closing its afternoon shift and the tandem session winds down.',
        herLine: 'Die Zeit verging wie im Flug! Gehst du jetzt schon nach Hause?',
        herTranslation: 'Time flew by! Are you heading home already?',
        options: [
          {
            german: 'Noch nicht! Wollen wir noch ein Stück am Landwehrkanal spazieren gehen und weiterplaudern?',
            translation: 'Not yet! Would you like to stroll along the Landwehrkanal and keep chatting?',
            charmDelta: +40,
            heartDelta: 0,
            feedback: 'Friendly and natural continuation of your language exchange!',
            herReply: 'Sehr gerne! Der Kanal ist gleich um die Ecke. Lass uns gehen!',
            herReplyEs: 'I\'d love to! The canal is right around the corner. Let\'s go!'
          }
        ]
      }
    ]
  }
];

// 10. INDIE SONGS WITH ENGLISH COMMENTARY
export const enDeIndieSongs = [
  {
    id: 'annenmaykantereit_en',
    title: 'Oft gefragt',
    artist: 'AnnenMayKantereit',
    album: 'Alles nix Konkretes',
    year: '2015',
    genre: 'Indie Rock / Soul-Folk',
    coverColor: 'from-amber-700 to-stone-900',
    spotifyQuery: 'AnnenMayKantereit Oft gefragt',
    youtubeQuery: 'AnnenMayKantereit Oft gefragt official video',
    description: 'Henning May\'s heartfelt anthem dedicated to his father: an honest reflection on growing up, teenage rebellion, and deep gratitude: "Zu Hause bist immer nur du".',
    grammaticalFocus: 'Perfekt tense with haben and sein, separable prefix verbs (angezogen, umgezogen, angelogen), and subordinate clauses with "dass" and "ob".',
    vocabNotes: [
      { de: 'großziehen', es: 'to raise a child to adulthood' },
      { de: 'umziehen', es: 'to move house (uses auxiliary sein: sind umgezogen)' },
      { de: 'die Heimat', es: 'home / sense of deep cultural belonging' }
    ],
    sections: [
      {
        name: 'Strophe 1 (Verse 1)',
        lines: [
          {
            de: 'Du hast mich angezogen, ausgezogen, großgezogen',
            es: 'You dressed me, undressed me, raised me up',
            notes: 'Morphological play with the root verb "ziehen": anziehen (dress) ➔ ausziehen (undress) ➔ großziehen (raise).'
          },
          {
            de: 'Und wir sind umgezogen, ich hab dich angelogen!',
            es: 'And we moved houses, and I lied to you!',
            notes: 'Contrast of auxiliaries: umziehen takes sein; anlügen takes direct accusative.'
          }
        ]
      },
      {
        name: 'Refrain (Chorus)',
        lines: [
          {
            de: 'Du hast dich oft gefragt, was mich zerreißt',
            es: 'You often wondered what was tearing me apart inside',
            notes: 'Reflexive verb in Perfekt: sich fragen (du hast dich gefragt).'
          },
          {
            de: 'Ich wollte nicht, dass du es weißt',
            es: 'I didn\'t want you to know',
            notes: 'Modal verb in Präteritum (wollte) + subordinate clause with "dass" (verb weißt at the end).'
          }
        ]
      }
    ]
  }
];

// 11. DIAGNOSTIC TEST (EN ➔ DE)
export const enDeDiagnosticTest = {
  id: 'test_en_de',
  title: 'Comprehensive German A2/B1 Diagnostic Test',
  description: '10 calibrated questions assessing cases, two-way prepositions, verb-second inversion, and false friends.',
  passingScore: 70,
  questions: [
    {
      id: 'q1',
      domain: 'Wechselpräpositionen',
      prompt: 'Er stellt das Glas auf ___ Tisch.',
      context: 'Action of placing upright (stellen) onto the table (der Tisch).',
      options: ['den', 'dem', 'der', 'das'],
      correct: 0,
      explanation: '"stellen" indicates motion/destination (Wohin?) and governs Accusative masculine: der Tisch ➔ den Tisch.'
    },
    {
      id: 'q2',
      domain: 'Subordinate Clause Syntax',
      prompt: 'Ich bleibe zu Hause, weil ich krank ___ .',
      context: 'Causal subordinate clause with "weil".',
      options: ['bin', 'habe', 'war', 'werde'],
      correct: 0,
      explanation: 'With "weil", the conjugated verb ("bin") must be placed at the absolute end of the clause.'
    }
  ]
};

// 12. CURRICULUM ROADMAP (EN ➔ DE)
export const enDeRoadmap = [
  {
    day: 1,
    phase: 'A2.1 Foundations',
    title: 'Day 1: The Café & Courteous Accusative',
    badge: 'Cases & Social',
    objective: 'Order coffee courteously and master masculine accusative shift (den Cappuccino).',
    steps: [
      { id: 'step_vocab', title: 'Learn the 7 Café & Dining words', tab: 'sprint', xp: 15 },
      { id: 'step_grammar', title: 'Study the 4 Cases chapter', tab: 'grammar', xp: 20 },
      { id: 'step_date', title: 'Complete the Tandem session with Clara', tab: 'dating', xp: 25 },
    ],
    cefrSkill: 'A2.1: Social interactions in cafés and polite requests'
  }
];

export const enDeCefrMilestones = [
  {
    level: 'A1',
    name: 'Initial Survival',
    desc: 'Greetings, ordering, numbers, and basic personal info.',
    status: 'Mastered',
    progress: 100,
    color: 'emerald'
  },
  {
    level: 'A2',
    name: 'Daily Routine & Cases (Your Current Level)',
    desc: 'Accusative/Dative cases, two-way prepositions, Perfekt tense, and V2 inversion.',
    status: 'In Active Progress',
    progress: 68,
    color: 'amber'
  },
  {
    level: 'B1',
    name: 'Independence & Complex Arguments',
    desc: 'Subordinate clauses with obwohl/falls, Konjunktiv II for hypothetical advice, passive voice.',
    status: 'Unlocking',
    progress: 18,
    color: 'stone'
  }
];

// 13. SLA PEDAGOGY ARTICLES (EN ➔ DE)
export const enDePedagogyArticles = [
  {
    id: 'krashen_en',
    title: '1. Comprehensible Input (Stephen Krashen\'s i + 1 Hypothesis)',
    subtitle: 'Why acquisition through meaningful context beats abstract grammar drills',
    icon: 'Brain',
    readingTime: '4 min',
    summary: 'The brain acquires a second language best when receiving messages it understands at 85-90% with a slight challenge.',
    keyConcepts: [
      { term: 'i + 1 Level', desc: 'Current level (i) plus contextual challenge (+1).' },
      { term: 'Low Affective Filter', desc: 'Low stress and anxiety allow input to reach the language acquisition device.' }
    ],
    actionPlan: 'Listen to synced German dialogues and songs without over-analyzing every single grammar rule.'
  }
];
