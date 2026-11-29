// =========================================================================
// SPANISCHMEISTER (DE ➔ ES): Spanisch für Deutschsprachige
// Fundierte kontrastive Philologie: Das Lernen des Spanischen aus deutscher Denkwelt
// =========================================================================

// 1. DIE 4 STRUKTURELLEN SÄULEN DES SPANISCHEN FÜR DEUTSCHE
export const deEsPillars = [
  {
    id: 'ser_estar_hay',
    title: 'Ontologie: Ser • Estar • Hay',
    subtitle: 'Das Sein-Dilemma: Essenz vs. Zustand vs. Existenz',
    desc: 'Im Deutschen gibt es nur "sein" und "es gibt". Im Spanischen trennt man strikt zwischen Identität (ser), physischem Zustand / Befinden (estar) und Existenz (hay).',
    action: 'Erforschen',
    tab: 'articles',
    badge: 'Säule 1',
    color: 'amber',
  },
  {
    id: 'indefinido_imperfecto',
    title: 'Vergangenheitsaspekte',
    subtitle: 'Indefinido vs. Imperfecto',
    desc: 'Das deutsche Perfekt erfasst alles Vergangene. Im Spanischen entscheidet der Aspekt: Abgeschlossener Punkt (Indefinido: Ayer llovió) vs. offene Kulisse / Gewohnheit (Imperfecto: Cuando era niño, llovía).',
    action: 'Verstehen',
    tab: 'grammar',
    badge: 'Säule 2',
    color: 'blue',
  },
  {
    id: 'subjuntivo_system',
    title: 'Der Modus: Subjuntivo',
    subtitle: 'Wunsch, Zweifel, Emotion & Irrealität',
    desc: 'Der spanische Subjuntivo ist kein Relikt, sondern hochaktiv. Nach Wünschen (quiero que...), Zweifel (no creo que...) und temporalen Zukunftsbezügen (cuando llegues...) obligatorisch.',
    action: 'Meistern',
    tab: 'yoda',
    badge: 'Säule 3',
    color: 'purple',
  },
  {
    id: 'diskurs_marker',
    title: 'Pragmatik & Diskursmarker',
    subtitle: 'Deutsche Modalpartikeln auf Spanisch',
    desc: 'Für "doch, mal, ja, halt, eben" gibt es keine 1:1 Wörter. Spanier nutzen Diskursmarker am Satzanfang (pues, es que, bueno, igual, qué va, hombre) und Melodie.',
    action: 'Trainieren',
    tab: 'dating',
    badge: 'Säule 4',
    color: 'emerald',
  },
];

// 2. GRAMMATIKTHEMEN (KONTRASTIV DE ➔ ES)
export const deEsGrammarTopics = [
  {
    id: 'ser_estar_hay',
    title: 'Ser, Estar & Hay: Die ontologische Dreiteilung',
    subtitle: 'Warum das deutsche "sein" im Spanischen dreigeteilt werden muss',
    level: 'A2–B1 Fundamente',
    icon: 'Layers',
    originExplanation: {
      whyItExists: 'Im Deutschen deckt "sein" sowohl Identität ("Ich bin Arzt"), Eigenschaften ("Der Tisch ist aus Holz"), Befinden ("Ich bin müde") als auch Orte ("Das Buch ist auf dem Tisch") ab. Das Spanische unterscheidet streng zwischen Wesenseigenschaften (SER), temporären Zuständen / Ortsangaben von Dingen (ESTAR) und unbestimmter Existenz (HAY).',
      theThreeRoles: [
        {
          name: '1. SER (Essenz, Identität & Ereignisort)',
          question: '¿Quién es? / ¿De qué es? / ¿Dónde tiene lugar el evento?',
          role: 'Charakterisiert die Natur, Herkunft, Beruf, Material, Uhrzeit und den Ort von Veranstaltungen (La fiesta ES aquí).',
          example: 'Soy médico. / La mesa es de madera. / La reunión es a las cinco en la sala B.',
          color: 'stone',
          secret: '👉 Regel für Ereignisse: Wenn ein Event stattfindet ("wo ist das Konzert?"), nimmt man SER (El concierto es en el estadio), nicht estar!'
        },
        {
          name: '2. ESTAR (Zustand, Resultat & Physische Lage)',
          question: '¿Cómo está? / ¿Dónde se ubica?',
          role: 'Zustände, die aus einer Veränderung hervorgehen (müde, krank, geschlossen) und physischer Ort von Objekten und Personen.',
          example: 'Estoy cansado. / La puerta está abierta. / Madrid está en el centro de España.',
          color: 'blue',
          secret: '⭐ Physische Lage: Feste Gebäude und Städte stehen mit ESTAR (La farmacia está en la esquina), weil sie physisch lokalisiert werden.'
        },
        {
          name: '3. HAY (Unbestimmte Existenz)',
          question: '¿Qué hay? (Gibt es...?)',
          role: 'Führt unbestimmte oder zählbare Dinge neu in den Raum ein ("es gibt"). Steht nie mit bestimmtem Artikel (el/la)!',
          example: 'Hay una farmacia cerca. / Hay tres cartas sobre la mesa.',
          color: 'purple',
          secret: '🔑 Goldene Regel: HAY + unbestimmter Artikel / Nullartikel / Zahlen. ESTAR + bestimmter Artikel / Eigennamen (¿Dónde está la farmacia?).'
        }
      ],
      quickTrick: '🧠 Faustregel:\n* SER = Was oder wer ist es? (Essenz, Definition)\n* ESTAR = Wie oder wo befindet es sich jetzt? (Zustand, Position)\n* HAY = Gibt es dort etwas? (Existenz)',
    },
    theoreticalDossier: [
      {
        title: 'Die Semantischen Chamäleons: Bedeutungswechsel bei Adjektiven',
        content: 'Einige Adjektive ändern mit SER und ESTAR ihre Bedeutung komplett:\n\n• listo:\n  - ser listo = schlau / intelligent sein (Carlos es muy listo).\n  - estar listo = fertig / abmarschbereit sein (¿Estás listo?).\n\n• aburrido:\n  - ser aburrido = langweilig sein (La película es aburrida).\n  - estar aburrido = sich langweilen (Estoy aburrido en casa).\n\n• rico:\n  - ser rico = reich / wohlhabend sein.\n  - estar rico = köstlich schmecken (¡Esta comida está riquísima!).\n\n• verde:\n  - ser verde = grün von Farbe / ökologisch sein.\n  - estar verde = unreif sein (Obst) oder unerfahren sein.'
      }
    ],
    rules: [
      {
        subtitle: 'Konjugation Präsens Ser vs. Estar',
        explanation: 'Ser (soy, eres, es, somos, sois, son) vs. Estar (estoy, estás, está, estamos, estáis, están).',
        examples: [
          { de: 'Ella es profesora y hoy está de vacaciones.', es: 'Sie ist Lehrerin und heute ist sie im Urlaub.', highlight: 'es / está' },
          { de: '¿Dónde está el baño? — Al fondo a la derecha.', es: 'Wo ist die Toilette? — Hinten rechts.', highlight: 'está' },
          { de: 'El concierto es en el parque central.', es: 'Das Konzert ist (findet statt) im Zentralpark.', highlight: 'es' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cuál es correcta? "La reunión ___ en la segunda planta a las diez."',
        options: ['es', 'está', 'hay', 'tiene'],
        correct: 0,
        explanation: 'Da "la reunión" ein Ereignis ist (Event, das stattfindet), wird SER verwendet!'
      },
      {
        question: '¿Cuál es correcta? "El café ___ frío, ¿me lo puedes calentar?"',
        options: ['es', 'está', 'hay', 'sea'],
        correct: 1,
        explanation: 'Der Kaffee ist vorübergehend erkaltet (Zustand/Resultat) ➔ ESTAR frío.'
      }
    ]
  },
  {
    id: 'indefinido_imperfecto',
    title: 'Indefinido vs. Imperfecto: Das Aspekt-System der Vergangenheit',
    subtitle: 'Wann ein abgeschlossener Moment und wann eine Handlungskulisse gemeint ist',
    level: 'A2–B1 Fundamente',
    icon: 'Compass',
    originExplanation: {
      whyItExists: 'Deutsche Sprecher sind an ein einheitliches Vergangenheitstempus gewöhnt ("Gestern habe ich gearbeitet, als es anfing zu regnen"). Im Spanischen unterscheidet man zwischen dem punktuellen Eintreffen eines Ereignisses (Indefinido: empezó a llover) und der begleitenden Kulisse (Imperfecto: yo trabajaba).',
      theThreeRoles: [
        {
          name: '1. Pretérito Indefinido (Aktion, Punkt, Abgeschlossenheit)',
          question: '¿Qué pasó? (Was geschah?)',
          role: 'Fotografiert die Handlung als abgeschlossenes Ganzes. Typische Signalwörter: ayer, anoche, el año pasado, de repente.',
          example: 'Ayer hablé con Clara. / Llegamos a las ocho.',
          color: 'stone',
          secret: '👉 Bildhafte Metapher: Der Blitz oder der Schritt nach vorn auf der Zeitachse.'
        },
        {
          name: '2. Pretérito Imperfecto (Kulisse, Gewohnheit, Zustand)',
          question: '¿Cómo era? / ¿Qué pasaba? (Wie war es? Was lief gerade?)',
          role: 'Beschreibt den Zustand, Hintergrund, Wiederholungen oder das Alter in der Vergangenheit ("era niño", "hacía frío", "siempre íbamos").',
          example: 'Hacía mucho frío y la calle estaba vacía. / De niña jugaba en el jardín.',
          color: 'blue',
          secret: '⭐ Bildhafte Metapher: Das gemalte Bild oder die Theaterbühne, auf der das Stück spielt.'
        },
        {
          name: '3. Pretérito Perfecto Compuesto (Heutiger Zeitrahmen)',
          question: '¿Qué ha pasado hoy? (Was ist heute geschehen?)',
          role: 'Handlungen in einem noch nicht abgeschlossenen Zeitraum (hoy, esta semana, este mes, nunca, ya).',
          example: 'Hoy he tomado dos cafés. / Esta semana hemos trabajado mucho.',
          color: 'purple',
          secret: '🔑 Kontrast zu Deutschland: Im Spanischen (Standard-Spanien) nie "Ayer he comido" sagen! Sobald "ayer" fällt, zwingend Indefinido (Ayer comí).'
        }
      ],
      quickTrick: '🧠 Kulisse (Imperfecto) vs. Aktion (Indefinido):\n"Cuando yo dormía (Kulisse), sonó el teléfono (plötzliche Aktion)".'
    },
    theoreticalDossier: [
      {
        title: 'Signalwörter als Orientierungshelfer',
        content: '• Für Indefinido: ayer (gestern), anoche (gestern Abend), el lunes pasado (letzten Montag), en 2020, de repente (plötzlich), hace dos días (vor zwei Tagen).\n\n• Für Imperfecto: antes (früher), siempre (immer), todos los días (jeden Tag), mientras (während), cuando era pequeño (als ich klein war), habitualmente (gewöhnlich).'
      }
    ],
    rules: [
      {
        subtitle: 'Zusammenspiel von Indefinido und Imperfecto',
        explanation: 'Im selben Satz liefert das Imperfecto den Hintergrund und das Indefinido das unterbrechende Ereignis.',
        examples: [
          { de: 'Caminábamos por el parque cuando empezó a llover.', es: 'Wir spazierten durch den Park, als es anfing zu regnen.', highlight: 'Caminábamos / empezó' },
          { de: 'Ayer tuve mucho trabajo y no pude llamarte.', es: 'Gestern hatte ich viel Arbeit und konnte dich nicht anrufen.', highlight: 'tuve / pude' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cuál es correcta? "Ayer a las siete de la tarde ___ a casa."',
        options: ['llegué', 'llegaba', 'he llegado', 'llegado'],
        correct: 0,
        explanation: '"Ayer a las siete" markiert einen präzisen, abgeschlossenen Zeitpunkt ➔ Indefinido (llegué).'
      }
    ]
  },
  {
    id: 'subjuntivo_system',
    title: 'Das System des Subjuntivo: Wunsch, Zweifel und Bewertung',
    subtitle: 'Der Modus der Subjektivität im spanischen Nebensatz',
    level: 'A2–B1 Progression',
    icon: 'Sparkles',
    originExplanation: {
      whyItExists: 'Im Deutschen gibt es den Konjunktiv I und II, doch der spanische Subjuntivo deckt eine ganz eigene Domäne ab: Er markiert keine Tatsache (Indikativ), sondern eine subjektive Haltung des Sprechers (Wunsch, Zweifel, Notwendigkeit, Bewertung, Hypothese).',
      theThreeRoles: [
        {
          name: '1. Willensäußerung & Wunsch (Wollen, Bitten, Verbieten)',
          question: '¿Qué quiero / deseo?',
          role: 'Subjektwechsel zwischen Haupt- und Nebensatz erfordert Subjuntivo (Quiero QUE vengas).',
          example: 'Quiero que estudies. / Te pido que me ayudes.',
          color: 'stone',
          secret: '👉 Gleiches Subjekt = Infinitiv (Quiero ir). Verschiedene Subjekte = que + Subjuntivo (Quiero que vayas).'
        },
        {
          name: '2. Verneinter Glaube & Zweifel (No creo que...)',
          question: '¿Hay duda?',
          role: 'Bejahung steht im Indikativ (Creo que viene). Verneinung erzeugt Zweifel und erzwingt Subjuntivo (No creo que venga).',
          example: 'Creo que es verdad (Indikativ) vs. No creo que sea verdad (Subjuntivo).',
          color: 'blue',
          secret: '⭐ Kontrast: Dudo que... / No es seguro que... / No pienso que...'
        },
        {
          name: '3. Bewertung & Unpersönliche Ausdrücke (Es bueno que...)',
          question: '¿Qué opinión merece?',
          role: 'Wertende Konstruktionen mit "es + Adjektiv + que" rufen den Subjuntivo hervor.',
          example: 'Es importante que descanses. / Es una lástima que no puedas venir.',
          color: 'purple',
          secret: '🔑 Ausnahme: Ausdrücke der Gewissheit (Es verdad que..., Es obvio que...) stehen im Indikativ!'
        }
      ],
      quickTrick: '🧠 Konjugations-Umkehrtrick im Präsens Subjuntivo:\n* Verben auf -AR nehmen Endungen mit -E (hable, hables, hable...)\n* Verben auf -ER/-IR nehmen Endungen mit -A (coma, vivas, tenga...).'
    },
    theoreticalDossier: [
      {
        title: 'Die Auslöser-Formel W.E.I.R.D.O.',
        content: 'W = Wishes (quiero que, ojalá)\nE = Emotions (me alegro de que, tengo miedo de que)\nI = Impersonal expressions (es necesario que, es mejor que)\nR = Recommendations / Requests (te recomiendo que, te pido que)\nD = Doubt / Denial (dudo que, no creo que)\nO = Ojalá (Hoffentlich)'
      }
    ],
    rules: [
      {
        subtitle: 'Unregelmäßige Formen im Subjuntivo Präsens',
        explanation: 'Basiert meist auf der 1. Person Singular des Indikativs (tengo ➔ tenga; digo ➔ diga; hago ➔ haga).',
        examples: [
          { de: 'Espero que tengas un buen viaje.', es: 'Ich hoffe, dass du eine gute Reise hast.', highlight: 'tengas' },
          { de: 'No creo que ellos puedan venir hoy.', es: 'Ich glaube nicht, dass sie heute kommen können.', highlight: 'puedan' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cuál es correcta? "Es importante que nosotros ___ a tiempo."',
        options: ['lleguemos', 'llegamos', 'llegar', 'llegaron'],
        correct: 0,
        explanation: 'Wertung "Es importante que" verlangt Subjuntivo (lleguemos).'
      }
    ]
  },
  {
    id: 'por_vs_para',
    title: 'Por vs. Para: Kausalität vs. Finalität',
    subtitle: 'Der Rückblick auf die Ursache vs. der Blick nach vorn auf das Ziel',
    level: 'A2 Fundamente',
    icon: 'ArrowRight',
    originExplanation: {
      whyItExists: 'Für Deutsche wird beides oft mit "für" übersetzt ("Ich tue es für dich", "Es ist für morgen"). Doch im Spanischen drücken sie zwei gegensätzliche Vektoren aus: POR blickt zurück (Ursache, Motiv, Durchgang), PARA blickt nach vorn (Ziel, Empfänger, Frist).',
      theThreeRoles: [
        {
          name: '1. POR (Ursache, Beweggrund, Tausch, Weg)',
          question: '¿Por qué causa? / ¿A través de dónde? / ¿A cambio de qué?',
          role: 'Drückt den Grund aus (por la lluvia), den Vermittler (por teléfono), den Weg (por la calle) und den Preis (por 20 euros).',
          example: 'Llegué tarde por el tráfico. / Caminamos por la playa. / Gracias por tu ayuda.',
          color: 'stone',
          secret: '👉 Vektor nach hinten: Die Ursache, die die Handlung auslöst.'
        },
        {
          name: '2. PARA (Ziel, Zweck, Empfänger, Deadline)',
          question: '¿Para qué fin? / ¿Para quién? / ¿Para cuándo?',
          role: 'Drückt das Ziel aus (para aprender), den Empfänger (un regalo para ti) und den Stichtag (para el lunes).',
          example: 'Estudio español para viajar. / Este paquete es para María. / El informe es para mañana.',
          color: 'blue',
          secret: '⭐ Vektor nach vorn: Die Zielscheibe oder der Empfänger.'
        },
        {
          name: '3. Feste Redewendungen mit POR',
          question: '¿Cuáles son las expresiones fijas?',
          role: 'por ejemplo (zum Beispiel), por favor (bitte), por fin (endlich), por lo menos (mindestens), por si acaso (für alle Fälle).',
          example: 'Por fin he terminado el proyecto.',
          color: 'purple',
          secret: '🔑 Faustformel: Bei Dank immer POR (Gracias por todo)!'
        }
      ],
      quickTrick: '🧠 Richtungspfeil:\n* POR ⬅️ (Warum? Wegen was?)\n* PARA ➡️ (Wozu? Für wen? Bis wann?)'
    },
    theoreticalDossier: [
      {
        title: 'Vergleichstabelle Por vs. Para',
        content: '• Grund: Lo hice por ti (Ich tat es deinetwegen / aus Liebe zu dir).\n• Empfänger: Lo compré para ti (Ich kaufte es für dich / als Geschenk für dich).\n\n• Zeitdauer: Me quedo por tres días (Ich bleibe für 3 Tage).\n• Frist: La tarea es para el viernes (Die Aufgabe ist bis Freitag fertigzustellen).'
      }
    ],
    rules: [
      {
        subtitle: 'Häufige Wendungen im Alltag',
        explanation: 'Vermeide wörtliche Übersetzungen aus dem Deutschen.',
        examples: [
          { de: 'Estudiamos para aprobar el examen.', es: 'Wir lernen, um die Prüfung zu bestehen (Zweck).', highlight: 'para' },
          { de: 'No fuimos de excursión por el mal tiempo.', es: 'Wir machten wegen des schlechten Wetters keinen Ausflug.', highlight: 'por' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cuál es correcta? "Este regalo es ___ mi hermana, es su cumpleaños."',
        options: ['para', 'por', 'de', 'con'],
        correct: 0,
        explanation: 'Die Schwester ist die Empfängerin (Zielrichtung) ➔ PARA.'
      }
    ]
  },
  {
    id: 'pronomina_cliticos',
    title: 'Objektpronomen & Verben wie "gustar"',
    subtitle: 'Klitische Pronomenanhäufung (me lo, se lo) und subjektlose Gefühlsverben',
    level: 'A2–B1 Fundamente',
    icon: 'Bookmark',
    originExplanation: {
      whyItExists: 'Im Deutschen sagt man "Ich gebe es ihm" oder "Das Buch gefällt mir". Im Spanischen verschmelzen Objektpronomen zu festen Ketten vor dem Verb (Se lo doy) oder hängen sich an den Infinitiv/Gerundium an (Dármelo). Bei "gustar" ist das Gefallende das grammatische Subjekt!',
      theThreeRoles: [
        {
          name: '1. Reihenfolge der Pronomen (Dativ vor Akkusativ)',
          question: '¿A quién y qué cosa?',
          role: 'Die Regel lautet immer: Indirektes Pronomen (Dativ) VOR Direktem Pronomen (Akkusativ) ➔ ME LO / TE LO / NOS LO.',
          example: 'Me lo dijo ayer. / ¿Te lo compro?',
          color: 'stone',
          secret: '👉 Regel des Wohlklangs: Treffen LE/LES auf LO/LA/LOS/LAS, wird das LE zu SE ("se lo di", nie "le lo di")!'
        },
        {
          name: '2. Verben des Typs "GUSTAR" (encantar, molestar, importar)',
          question: '¿A quién le gusta?',
          role: 'Das deutsche Subjekt ("Ich mag Äpfel") wird zum Dativobjekt ("A mí me gustan las manzanas"). Das Verb richtet sich nach den Äpfeln!',
          example: 'Me gusta este libro (Singular) vs. Me gustan estos libros (Plural).',
          color: 'blue',
          secret: '⭐ Verben nach diesem Muster: encantar (sehr gefallen), doler (wehtun), parecer (scheinen), costar (schwerfallen).'
        },
        {
          name: '3. Enklise: Pronomen am Wortende',
          question: '¿Dónde se pegan?',
          role: 'An Infinitiv, Gerundium und bejahten Imperativ werden Pronomen hinten angehängt.',
          example: 'Quiero decírtelo. / Estoy explicándoselo. / ¡Dímelo!',
          color: 'purple',
          secret: '🔑 Beim Anhängen zweier Pronomen erhält das Wort meist einen Akzent, um die Betonung zu wahren (decírtelo).'
        }
      ],
      quickTrick: '🧠 Die SE-LO-Regel:\nStatt "Le doy el libro a Juan" ➔ "Se lo doy" (Zwei L-Laute hintereinander werden vermieden).'
    },
    theoreticalDossier: [
      {
        title: 'Vergleich Deutsch vs. Spanisch bei GUSTAR',
        content: '• Deutsch: "Ich (Subjekt) mag Musik (Akkusativobjekt)."\n• Spanisch: "A mí me gusta la música (Subjekt)."\n\nWenn dir etwas im Plural gefällt, muss das Verb im Plural stehen:\n• "Me gusta el café." (Singular)\n• "Me gustan las ciudades grandes." (Plural)'
      }
    ],
    rules: [
      {
        subtitle: 'Pronomen-Stellungsregeln',
        explanation: 'Vor konjugierten Verben getrennt, an Infinitiv/Gerundium angehängt.',
        examples: [
          { de: '¿Tienes la llave? — Sí, te la doy ahora.', es: 'Hast du den Schlüssel? — Ja, ich gebe ihn dir jetzt.', highlight: 'te la' },
          { de: 'A nosotros nos encanta viajar en tren.', es: 'Wir lieben es (uns begeistert es), mit dem Zug zu reisen.', highlight: 'nos encanta' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo sustituyes "Doy el libro a Carlos"?',
        options: ['Se lo doy', 'Le lo doy', 'Lo le doy', 'Me lo doy'],
        correct: 0,
        explanation: '"Le" wird vor "lo" zu "se" ➔ "Se lo doy".'
      }
    ]
  },
  {
    id: 'perifrasis_marcadores',
    title: 'Verbalperiphrasen & Diskursmarker',
    subtitle: 'Natürlichkeit im Gespräch: llevar + Gerundium & pues / es que',
    level: 'A2–B1 Fortgeschritten',
    icon: 'MessageSquare',
    originExplanation: {
      whyItExists: 'Deutsche Sprecher drücken Zeitverläufe mit Adverbien aus ("Ich lerne seit drei Jahren Spanisch"). Spanier nutzen Periphrasen (Llevo tres años estudiando). Zudem fehlt Deutschen die Entsprechung für "ja, doch, halt", die im Spanischen durch Diskursmarker wie "es que" oder "pues" gelöst wird.',
      theThreeRoles: [
        {
          name: '1. Zeitdauer mit LLEVAR + Gerundium',
          question: '¿Cuánto tiempo hace que...?',
          role: 'Ersetzt das deutsche "schon seit... tun". Llevo dos meses viviendo aquí.',
          example: 'Llevo cinco años trabajando en esta empresa. / ¿Cuánto tiempo llevas aprendiendo español?',
          color: 'stone',
          secret: '👉 Verneint mit Infinitiv: "Llevo dos días sin dormir" (Ich habe seit zwei Tagen nicht geschlafen).'
        },
        {
          name: '2. Unmittelbarkeit: ACABAR DE + Infinitiv',
          question: '¿Qué acaba de ocurrir?',
          role: 'Entspricht dem deutschen "gerade eben getan haben".',
          example: 'Acabo de llegar a casa. / El tren acaba de salir.',
          color: 'blue',
          secret: '⭐ Steht im Präsens, meint aber die soeben vollendete Handlung.'
        },
        {
          name: '3. Diskursmarker der Begründung & Nuance',
          question: '¿Cómo sonar natural?',
          role: '• "es que..." = Das Ding ist / es ist nämlich so, dass... (Erklärung / Entschuldigung)\n• "pues..." = Also / nun ja...\n• "a lo mejor / igual..." = Vielleicht / kann sein...',
          example: '¿Vienes al cine? — Es que tengo que estudiar. / Igual voy más tarde.',
          color: 'purple',
          secret: '🔑 "Es que" ist die universelle spanische Brücke, um eine Begründung höflich einzuleiten!'
        }
      ],
      quickTrick: '🧠 Typisch Spanisch:\n* "Llevo + Zeit + Gerundium" = Dauert bis jetzt an.\n* "Acabo de + Infinitiv" = Gerade eben passiert.'
    },
    theoreticalDossier: [
      {
        title: 'Die wichtigsten Verbalperiphrasen auf einen Blick',
        content: '• volver a + Infinitiv = wieder tun (Vuelvo a intentarlo = Ich versuche es wieder).\n• dejar de + Infinitiv = aufhören zu (He dejado de fumar = Ich habe aufgehört zu rauchen).\n• seguir + Gerundium = weiterhin tun (Sigo estudiando = Ich lerne weiter).\n• ponerse a + Infinitiv = anfangen zu (Se puso a llover = Es fing an zu regnen).'
      }
    ],
    rules: [
      {
        subtitle: 'Praktische Gesprächsbeispiele',
        explanation: 'Wie Einheimische flüssig antworten.',
        examples: [
          { de: '¿Por qué no viniste ayer? — Es que no me sentía bien.', es: 'Warum bist du gestern nicht gekommen? — Das Ding ist, ich fühlte mich nicht gut.', highlight: 'Es que' },
          { de: 'Llevamos media hora esperando el autobús.', es: 'Wir warten schon seit einer halben Stunde auf den Bus.', highlight: 'Llevamos esperando' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo dices "Ich lerne seit zwei Jahren Spanisch"?',
        options: ['Llevo dos años estudiando español', 'Aprendo español desde dos años', 'Hago dos años de estudiar español', 'Tengo dos años estudiando español'],
        correct: 0,
        explanation: 'Die natürliche idiomatische Struktur ist "llevar + Zeitangabe + Gerundium".'
      }
    ]
  }
];

// 3. REFLEX-TRAINER FÜR DAS SEIN-DILEMMA (SER • ESTAR • HAY)
export const deEsSerEstarGameList = [
  {
    id: 'se1',
    article: 'ser',
    word: 'La fiesta ___ en casa de Pablo a las nueve.',
    fullSentence: 'La fiesta es en casa de Pablo a las nueve.',
    plural: 'es (ser)',
    translation: 'Die Party findet um neun Uhr bei Pablo statt.',
    tips: 'Veranstaltungen und Ereignisse (Event-Lokalisation) werden immer mit SER ausgedrückt, nicht mit estar!'
  },
  {
    id: 'se2',
    article: 'estar',
    word: 'La casa de Pablo ___ cerca de la estación central.',
    fullSentence: 'La casa de Pablo está cerca de la estación central.',
    plural: 'está (estar)',
    translation: 'Pablos Haus befindet sich in der Nähe des Hauptbahnhofs.',
    tips: 'Physische Gebäude und feste Orte von Objekten stehen immer mit ESTAR.'
  },
  {
    id: 'se3',
    article: 'hay',
    word: '¿___ una farmacia de guardia por aquí?',
    fullSentence: '¿Hay una farmacia de guardia por aquí?',
    plural: 'hay (haber)',
    translation: 'Gibt es hier in der Nähe eine Notfallapotheke?',
    tips: 'Unbestimmte Existenz ("es gibt eine...") erfordert HAY mit unbestimmtem Artikel.'
  },
  {
    id: 'se4',
    article: 'estar',
    word: '¿Dónde ___ la farmacia más cercana?',
    fullSentence: '¿Dónde está la farmacia más cercana?',
    plural: 'está (estar)',
    translation: 'Wo befindet sich die nächstgelegene Apotheke?',
    tips: 'Nach dem bestimmten Objekt ("la farmacia...") fragt man mit ESTAR nach dem Standort.'
  },
  {
    id: 'se5',
    article: 'ser',
    word: 'Marta ___ muy lista, siempre saca las mejores notas.',
    fullSentence: 'Marta es muy lista, siempre saca las mejores notas.',
    plural: 'es (ser)',
    translation: 'Marta ist sehr schlau, sie schreibt immer die besten Noten.',
    tips: '"Ser listo/a" bedeutet schlau oder intelligent sein (Wesen).'
  },
  {
    id: 'se6',
    article: 'estar',
    word: '¿Ya ___ lista para salir a cenar?',
    fullSentence: '¿Ya estás lista para salir a cenar?',
    plural: 'estás (estar)',
    translation: 'Bist du schon fertig / bereit, um zum Abendessen auszugehen?',
    tips: '"Estar listo/a" bedeutet fertig oder vorbereitet sein (Zustand).'
  },
  {
    id: 'se7',
    article: 'estar',
    word: 'Hoy el café ___ muy frío, ¿puedes calentarlo?',
    fullSentence: 'Hoy el café está muy frío, ¿puedes calentarlo?',
    plural: 'está (estar)',
    translation: 'Heute ist der Kaffee sehr kalt, kannst du ihn aufwärmen?',
    tips: 'Der Kaffee ist vorübergehend erkaltet (Zustand) ➔ ESTAR frío.'
  },
  {
    id: 'se8',
    article: 'ser',
    word: 'El hielo ___ frío por naturaleza.',
    fullSentence: 'El hielo es frío por naturaleza.',
    plural: 'es (ser)',
    translation: 'Eis ist von Natur aus kalt.',
    tips: 'Inhärente Eigenschaft (Essenz) ➔ SER frío.'
  },
  {
    id: 'se9',
    article: 'ser',
    word: 'Carlos ___ de Valencia, pero ahora vive en Berlín.',
    fullSentence: 'Carlos es de Valencia, pero ahora vive en Berlín.',
    plural: 'es (ser)',
    translation: 'Carlos stammt aus Valencia, aber jetzt lebt er in Berlin.',
    tips: 'Herkunft und Nationalität werden ausnahmslos mit SER ausgedrückt.'
  },
  {
    id: 'se10',
    article: 'estar',
    word: 'Ahora mismo Carlos ___ en Berlín por trabajo.',
    fullSentence: 'Ahora mismo Carlos está en Berlín por trabajo.',
    plural: 'está (estar)',
    translation: 'Gerade befindet sich Carlos beruflich in Berlin.',
    tips: 'Aktueller Aufenthaltsort einer Person ➔ ESTAR.'
  },
  {
    id: 'se11',
    article: 'hay',
    word: 'En esta calle ___ muchos árboles y tiendas bonitas.',
    fullSentence: 'En esta calle hay muchos árboles y tiendas bonitas.',
    plural: 'hay (haber)',
    translation: 'In dieser Straße gibt es viele Bäume und hübsche Läden.',
    tips: 'Mengenangaben und unbestimmte Pluralobjekte ➔ HAY.'
  },
  {
    id: 'se12',
    article: 'ser',
    word: 'Esta mesa ___ de madera de roble macizo.',
    fullSentence: 'Esta mesa es de madera de roble macizo.',
    plural: 'es (ser)',
    translation: 'Dieser Tisch ist aus massivem Eichenholz.',
    tips: 'Material und Beschaffenheit ➔ SER de...'
  },
  {
    id: 'se13',
    article: 'estar',
    word: 'La mesa ___ rota de una pata, hay que arreglarla.',
    fullSentence: 'La mesa está rota de una pata, hay que arreglarla.',
    plural: 'está (estar)',
    translation: 'Der Tisch ist an einem Bein kaputt, man muss ihn reparieren.',
    tips: 'Ergebnis einer Beschädigung (Zustand) ➔ ESTAR roto/a.'
  },
  {
    id: 'se14',
    article: 'estar',
    word: '¡Qué rica ___ esta tortilla de patatas!',
    fullSentence: '¡Qué rica está esta tortilla de patatas!',
    plural: 'está (estar)',
    translation: 'Wie köstlich diese Kartoffeltortilla schmeckt!',
    tips: '"Estar rico/a" bezieht sich auf den Geschmack des Gerichts im Moment des Essens.'
  },
  {
    id: 'se15',
    article: 'ser',
    word: 'Amancio Ortega ___ una persona inmensamente rica.',
    fullSentence: 'Amancio Ortega es una persona inmensamente rica.',
    plural: 'es (ser)',
    translation: 'Amancio Ortega ist eine unermesslich wohlhabende Person.',
    tips: '"Ser rico/a" bedeutet reich oder vermögend sein.'
  },
  {
    id: 'se16',
    article: 'ser',
    word: 'La conferencia sobre literatura ___ a las once.',
    fullSentence: 'La conferencia sobre literatura es a las once.',
    plural: 'es (ser)',
    translation: 'Der Vortrag über Literatur findet um elf Uhr statt.',
    tips: 'Uhrzeiten und Termine von Veranstaltungen ➔ SER.'
  },
  {
    id: 'se17',
    article: 'estar',
    word: 'El conferenciante ya ___ en el auditorio esperando.',
    fullSentence: 'El conferenciante ya está en el auditorio esperando.',
    plural: 'está (estar)',
    translation: 'Der Dozent ist bereits im Hörsaal und wartet.',
    tips: 'Physische Anwesenheit einer Person ➔ ESTAR.'
  },
  {
    id: 'se18',
    article: 'hay',
    word: 'En el auditorio no ___ nadie todavía.',
    fullSentence: 'En el auditorio no hay nadie todavía.',
    plural: 'hay (haber)',
    translation: 'Im Hörsaal ist noch niemand.',
    tips: 'Existenzverneinung ("no hay nadie" = es gibt niemanden) ➔ HAY.'
  },
  {
    id: 'se19',
    article: 'estar',
    word: 'Mis padres ___ muy orgullosos de mi nuevo trabajo.',
    fullSentence: 'Mis padres están muy orgullosos de mi nuevo trabajo.',
    plural: 'están (estar)',
    translation: 'Meine Eltern sind sehr stolz auf meine neue Arbeit.',
    tips: '"Estar orgulloso de" drückt das Gefühl des Stolzes auf jemanden aus.'
  },
  {
    id: 'se20',
    article: 'ser',
    word: 'Ese hombre ___ muy orgulloso, nunca pide disculpas.',
    fullSentence: 'Ese hombre es muy orgulloso, nunca pide disculpas.',
    plural: 'es (ser)',
    translation: 'Dieser Mann ist sehr hochmütig/arrogant, er entschuldigt sich nie.',
    tips: '"Ser orgulloso" charakterisiert eine überhebliche Persönlichkeit.'
  },
  {
    id: 'se21',
    article: 'ser',
    word: 'El concierto benéfico ___ en el Teatro Real.',
    fullSentence: 'El concierto benéfico es en el Teatro Real.',
    plural: 'es (ser)',
    translation: 'Das Benefizkonzert findet im Teatro Real statt.',
    tips: 'Veranstaltungsort ➔ SER.'
  },
  {
    id: 'se22',
    article: 'estar',
    word: 'El Teatro Real ___ frente al Palacio de Oriente.',
    fullSentence: 'El Teatro Real está frente al Palacio de Oriente.',
    plural: 'está (estar)',
    translation: 'Das Teatro Real befindet sich gegenüber dem Königspalast.',
    tips: 'Standort des Gebäudes ➔ ESTAR.'
  },
  {
    id: 'se23',
    article: 'hay',
    word: 'En Madrid ___ muchos museos de arte contemporáneo.',
    fullSentence: 'En Madrid hay muchos museos de arte contemporáneo.',
    plural: 'hay (haber)',
    translation: 'In Madrid gibt es viele Museen für zeitgenössische Kunst.',
    tips: '"In Madrid gibt es..." ➔ HAY.'
  },
  {
    id: 'se24',
    article: 'estar',
    word: 'Hoy todos los museos ___ cerrados por ser festivo.',
    fullSentence: 'Hoy todos los museos están cerrados por ser festivo.',
    plural: 'están (estar)',
    translation: 'Heute sind alle Museen geschlossen, weil Feiertag ist.',
    tips: 'Zustand von "geschlossen / geöffnet" ➔ ESTAR cerrado/abierto.'
  }
];

// 4. WORTSCHATZ-KATEGORIEN & WÖRTERLISTE (DE ➔ ES)
export const deEsVocabularyCategories = [
  { id: 'all', name: 'Gesamter Wortschatz', icon: 'Layers' },
  { id: 'arbeit', name: '💼 Beruf & Behörden', icon: 'Briefcase' },
  { id: 'gesundheit', name: '🩺 Gesundheit & Körper', icon: 'HeartPulse' },
  { id: 'wohnen', name: '🏠 Wohnen & Stadtleben', icon: 'Home' },
  { id: 'einkaufen', name: '🛒 Gastronomie & Alltag', icon: 'ShoppingBag' },
  { id: 'reisen', name: '✈️ Reisen & Mobilität', icon: 'Plane' },
  { id: 'alltag', name: '🗣️ Spanische Kultur & Ausdrücke', icon: 'MessageCircle' },
];

export const deEsVocabularyList = [
  {
    id: 'es_v1',
    article: 'la',
    word: 'sobremesa',
    plural: 'las sobremesas',
    translation: 'das Verweilen und Plaudern am Tisch nach dem Essen',
    category: 'alltag',
    exampleDe: 'Nos quedamos dos horas de sobremesa hablando de todo.',
    exampleEs: 'Wir blieben zwei Stunden nach dem Essen sitzen und plauderten über alles.',
    tips: 'Unübersetzbares spanisches Kulturwort: das gemütliche Beisammensitzen am Esstisch nach dem Kaffee.'
  },
  {
    id: 'es_v2',
    article: 'la',
    word: 'madrugada',
    plural: 'las madrugadas',
    translation: 'die frühen Morgenstunden / Zeit zwischen Mitternacht und Sonnenaufgang',
    category: 'alltag',
    exampleDe: 'El tren sale a las cuatro de la madrugada.',
    exampleEs: 'Der Zug fährt um vier Uhr früh (in der Nacht) ab.',
    tips: 'Im Spanischen hat die Zeit zwischen Mitternacht und 6 Uhr morgens ein eigenes Wort: "de madrugada".'
  },
  {
    id: 'es_v3',
    article: 'la',
    word: 'cita previa',
    plural: 'las citas previas',
    translation: 'der vereinbarte Behörden- oder Arzttermin',
    category: 'arbeit',
    exampleDe: 'Para renovar el DNI necesitas pedir cita previa por internet.',
    exampleEs: 'Um den Personalausweis zu erneuern, musst du online einen Termin buchen.',
    tips: 'In Spanien verlangen Behörden und Ärzte fast immer eine "cita previa".'
  },
  {
    id: 'es_v4',
    article: 'la',
    word: 'baja médica',
    plural: 'las bajas médicas',
    translation: 'die Krankschreibung / Arbeitsunfähigkeitsbescheinigung',
    category: 'gesundheit',
    exampleDe: 'El doctor me dio la baja médica por tres días por gripe.',
    exampleEs: 'Der Arzt hat mich wegen Grippe für drei Tage krankgeschrieben.',
    tips: '"Darse de baja" = sich krankmelden; "estar de baja" = krankgeschrieben sein.'
  },
  {
    id: 'es_v5',
    article: 'la',
    word: 'fianza',
    plural: 'las fianzas',
    translation: 'die Mietkaution / Sicherheitsleistung',
    category: 'wohnen',
    exampleDe: 'El casero pide dos meses de fianza por el piso.',
    exampleEs: 'Der Vermieter verlangt zwei Monatsmieten Kaution für die Wohnung.',
    tips: 'Vorsicht vor falschem Freund: Kaution heißt "fianza" (nicht precaución).'
  },
  {
    id: 'es_v6',
    article: 'el',
    word: 'empadronamiento',
    plural: 'los empadronamientos',
    translation: 'die behördliche Wohnsitzanmeldung im Rathaus',
    category: 'arbeit',
    exampleDe: 'El certificado de empadronamiento es obligatorio para el médico.',
    exampleEs: 'Die Meldebescheinigung ist für die Zuweisung des Hausarztes obligatorisch.',
    tips: 'Zentraler bürokratischer Schritt bei jedem Umzug in Spanien (el Padrón Municipal).'
  },
  {
    id: 'es_v7',
    article: 'el',
    word: 'puente',
    plural: 'los puentes',
    translation: 'der Brückentag / das verlängerte Wochenende',
    category: 'alltag',
    exampleDe: 'Aprovechamos el puente de mayo para viajar a Granada.',
    exampleEs: 'Wir nutzen das verlängerte Maiwochenende, um nach Granada zu reisen.',
    tips: '"Hacer puente" = einen Brückentag nehmen.'
  },
  {
    id: 'es_v8',
    article: 'la',
    word: 'caña',
    plural: 'las cañas',
    translation: 'das frisch gezapfte kleine Bier vom Fass (ca. 200 ml)',
    category: 'einkaufen',
    exampleDe: '¿Nos tomamos una caña en la terraza después del trabajo?',
    exampleEs: 'Trinken wir nach der Arbeit ein kleines Bierchen auf der Terrasse?',
    tips: 'Die Standardbestellung in spanischen Bars: frisch gezapft, kühl und mit Schaumkrone.'
  },
  {
    id: 'es_v9',
    article: 'la',
    word: 'cuenta',
    plural: 'las cuentas',
    translation: 'die Rechnung (Restaurant / Café)',
    category: 'einkaufen',
    exampleDe: 'Camarero, ¿nos trae la cuenta, por favor?',
    exampleEs: 'Herr Ober, bringen Sie uns bitte die Rechnung?',
    tips: 'In Spanien bittet man mit "La cuenta, por favor" um die Gesamtrechnung.'
  },
  {
    id: 'es_v10',
    article: 'la',
    word: 'propina',
    plural: 'las propinas',
    translation: 'das Trinkgeld',
    category: 'einkaufen',
    exampleDe: 'En España se suele dejar propina redondeando el importe.',
    exampleEs: 'In Spanien gibt man Trinkgeld meist durch Aufrunden des Betrags.',
    tips: 'Trinkgeld ist freiwillig und wird in Münzen auf dem Tellerchen hinterlassen.'
  },
  {
    id: 'es_v11',
    article: 'el',
    word: 'andén',
    plural: 'los andenes',
    translation: 'der Bahnsteig / Gleissteig',
    category: 'reisen',
    exampleDe: 'El tren AVE con destino a Barcelona saldrá por el andén número cuatro.',
    exampleEs: 'Der AVE-Zug nach Barcelona fährt von Bahnsteig vier ab.',
    tips: 'Achte auf den Akzent auf dem "e" (el andén).'
  },
  {
    id: 'es_v12',
    article: 'el',
    word: 'billete de ida y vuelta',
    plural: 'los billetes de ida y vuelta',
    translation: 'die Hin- und Rückfahrkarte',
    category: 'reisen',
    exampleDe: 'Compré un billete de ida y vuelta para el fin de semana.',
    exampleEs: 'Ich habe eine Hin- und Rückfahrkarte für das Wochenende gekauft.',
    tips: 'Ida = Hinfahrt, Vuelta = Rückfahrt.'
  },
  {
    id: 'es_v13',
    article: 'el',
    word: 'alquiler',
    plural: 'los alquileres',
    translation: 'die Miete / das Mieten',
    category: 'wohnen',
    exampleDe: 'El precio del alquiler incluye los gastos de comunidad.',
    exampleEs: 'Der Mietpreis beinhaltet die Nebenkosten der Eigentümergemeinschaft.',
    tips: '"Alquilar" = mieten oder vermieten.'
  },
  {
    id: 'es_v14',
    article: 'la',
    word: 'mudanza',
    plural: 'las mudanzas',
    translation: 'der Wohnungsumzug',
    category: 'wohnen',
    exampleDe: 'El sábado hacemos la mudanza al piso nuevo.',
    exampleEs: 'Am Samstag machen wir den Umzug in die neue Wohnung.',
    tips: '"Mudarse" = umziehen.'
  },
  {
    id: 'es_v15',
    article: 'la',
    word: 'receta',
    plural: 'las recetas',
    translation: 'das ärztliche Rezept / Kochrezept',
    category: 'gesundheit',
    exampleDe: 'Necesito una receta médica para comprar estos antibióticos en la farmacia.',
    exampleEs: 'Ich brauche ein ärztliches Rezept, um diese Antibiotika in der Apotheke zu kaufen.',
    tips: 'Bedeutet sowohl Kochrezept als auch Medikamentenrezept.'
  },
  {
    id: 'es_v16',
    article: 'el',
    word: 'horario',
    plural: 'los horarios',
    translation: 'die Öffnungszeiten / der Fahrplan / Tagesablauf',
    category: 'arbeit',
    exampleDe: 'El horario de atención al público es de nueve a dos.',
    exampleEs: 'Die Sprechzeiten für das Publikum sind von neun bis zwei.',
    tips: 'Spanische Geschäftszeiten haben oft eine Nachmittagspause (jornada partida).'
  },
  {
    id: 'es_v17',
    article: 'el',
    word: 'presupuesto',
    plural: 'los presupuestos',
    translation: 'der Kostenvoranschlag / das Budget',
    category: 'arbeit',
    exampleDe: 'Pedimos un presupuesto antes de contratar las obras.',
    exampleEs: 'Wir haben einen Kostenvoranschlag eingeholt, bevor wir die Handwerker beauftragt haben.',
    tips: 'Sehr wichtig bei Handwerkern und Projekten: "Pedir un presupuesto".'
  },
  {
    id: 'es_v18',
    article: 'el',
    word: 'problema',
    plural: 'los problemas',
    translation: 'das Problem (maskulin auf Spanisch!)',
    category: 'alltag',
    exampleDe: 'No hay ningún problema, lo solucionamos enseguida.',
    exampleEs: 'Es gibt überhaupt kein Problem, wir lösen das sofort.',
    tips: 'Achtung Genusfalle: Wörter griechischen Ursprungs auf -ma sind maskulin: el problema, el tema, el sistema!'
  }
];

// 5. TÄGLICHE 7-WÖRTER-SPRINTS (DE ➔ ES)
export const deEsDailySprints = [
  {
    id: 'sprint_de_es_1',
    dayNumber: 1,
    title: '☕ Tag 1: Das Café & die Tapas-Bar',
    description: 'Die 7 Schlüsselbegriffe für entspannte Gastronomie in Spanien.',
    words: [
      { id: 'sw1', article: 'la', word: 'cuenta', plural: 'las cuentas', translation: 'die Rechnung', exampleDe: 'La cuenta, por favor.', exampleEs: 'Die Rechnung, bitte.' },
      { id: 'sw2', article: 'la', word: 'caña', plural: 'las cañas', translation: 'das kleine Bier vom Fass', exampleDe: 'Ponme una caña bien fría.', exampleEs: 'Gib mir ein schön kaltes Bier vom Fass.' },
      { id: 'sw3', article: 'la', word: 'tapa', plural: 'las tapas', translation: 'die kleine Beilage zum Getränk', exampleDe: 'Con cada bebida te ponen una tapa gratis.', exampleEs: 'Zu jedem Getränk bekommt man eine kostenlose Tapa.' },
      { id: 'sw4', article: 'la', word: 'ración', plural: 'las raciones', translation: 'die Portion zum Teilen', exampleDe: 'Pedimos una ración de patatas bravas para compartir.', exampleEs: 'Wir bestellen eine Portion Patatas Bravas zum Teilen.' },
      { id: 'sw5', article: 'el', word: 'café con leche', plural: 'los cafés con leche', translation: 'der Milchkaffee', exampleDe: 'Un café con leche templado, por favor.', exampleEs: 'Einen lauwarmen Milchkaffee, bitte.' },
      { id: 'sw6', article: 'la', word: 'propina', plural: 'las propinas', translation: 'das Trinkgeld', exampleDe: 'Dejamos propina en la mesa.', exampleEs: 'Wir lassen Trinkgeld auf dem Tisch.' },
      { id: 'sw7', article: 'la', word: 'sobremesa', plural: 'las sobremesas', translation: 'das Verweilen nach dem Essen', exampleDe: 'Disfrutamos de una larga sobremesa.', exampleEs: 'Wir genossen ein langes Plaudern nach dem Essen.' }
    ]
  },
  {
    id: 'sprint_de_es_2',
    dayNumber: 2,
    title: '🏠 Tag 2: Wohnung & Nachbarschaft',
    description: 'Die 7 Begriffe für Mietverträge und Wohnalltag in Spanien.',
    words: [
      { id: 'sw8', article: 'el', word: 'alquiler', plural: 'los alquileres', translation: 'die Miete', exampleDe: 'El alquiler se paga a principios de mes.', exampleEs: 'Die Miete wird Anfang des Monats bezahlt.' },
      { id: 'sw9', article: 'la', word: 'fianza', plural: 'las fianzas', translation: 'die Kaution', exampleDe: 'Pagamos un mes de fianza.', exampleEs: 'Wir bezahlten einen Monat Kaution.' },
      { id: 'sw10', article: 'el', word: 'casero', plural: 'los caseros', translation: 'der Vermieter', exampleDe: 'El casero reparó la calefacción.', exampleEs: 'Der Vermieter reparierte die Heizung.' },
      { id: 'sw11', article: 'la', word: 'comunidad', plural: 'las comunidades', translation: 'die Hausgemeinschaft / Nebenkosten', exampleDe: 'Los gastos de comunidad están incluidos.', exampleEs: 'Die Nebenkosten der Hausgemeinschaft sind inklusive.' },
      { id: 'sw12', article: 'el', word: 'piso compartido', plural: 'los pisos compartidos', translation: 'die WG (Wohngemeinschaft)', exampleDe: 'Vive en un piso compartido en Gràcia.', exampleEs: 'Sie lebt in einer WG in Gràcia.' },
      { id: 'sw13', article: 'el', word: 'empadronamiento', plural: 'los empadronamientos', translation: 'die Wohnsitzanmeldung', exampleDe: 'Hicimos el empadronamiento ayer.', exampleEs: 'Wir haben gestern die Wohnsitzanmeldung gemacht.' },
      { id: 'sw14', article: 'la', word: 'mudanza', plural: 'las mudanzas', translation: 'der Umzug', exampleDe: 'La mudanza fue agotadora pero rápida.', exampleEs: 'Der Umzug war anstrengend, aber schnell.' }
    ]
  }
];

// 6. SATZBAU-PUZZLES (SATZSTELLUNG & KLITISCHE PRONOMEN)
export const deEsSentencePuzzles = [
  {
    id: 'sp_es1',
    category: 'Doppelte Objektpronomen (Se lo)',
    translation: 'Ich gebe es ihm heute Nachmittag.',
    tokens: ['Se', 'lo', 'doy', 'esta', 'tarde.'],
    hint: 'Regel: Indirektes Pronomen (se statt le) VOR direktem Pronomen (lo) VOR das Verb.',
    grammarFocus: 'Klitische Pronomenanhäufung: le + lo ➔ se lo.'
  },
  {
    id: 'sp_es2',
    category: 'Verben wie GUSTAR',
    translation: 'Uns gefällt es sehr, neue Städte kennenzulernen.',
    tokens: ['A', 'nosotros', 'nos', 'gusta', 'mucho', 'conocer', 'ciudades', 'nuevas.'],
    hint: 'Betontes "A nosotros" + Dativpronomen "nos" + Verb "gusta" + Infinitiv.',
    grammarFocus: 'Subjektlose Konstruktion von gustar mit Dativobjekt.'
  },
  {
    id: 'sp_es3',
    category: 'Subjuntivo nach Wunschverb',
    translation: 'Ich hoffe, dass du morgen zur Feier kommst.',
    tokens: ['Espero', 'que', 'vengas', 'mañana', 'a', 'la', 'fiesta.'],
    hint: 'Espero que erfordert den Subjuntivo von venir (vengas).',
    grammarFocus: 'Modus Subjuntivo bei Wunsch und Subjektwechsel.'
  },
  {
    id: 'sp_es4',
    category: 'Verbalperiphrase mit LLEVAR',
    translation: 'Ich lerne seit zwei Jahren Spanisch.',
    tokens: ['Llevo', 'dos', 'años', 'estudiando', 'español.'],
    hint: 'Llevar + Zeitraum + Gerundium (estudiando).',
    grammarFocus: 'Idiomatische Zeitdauer-Periphrase statt wörtlicher Übersetzung.'
  }
];

// 7. SUBJUNTIVO & KLITISCHES MEISTERWERK (FÜR YODA-TRAINER IN DE➔ES)
export const deEsSubjuntivoStory = {
  title: 'Das spanische Subjuntivo-Labor: Wenn der deutsche Verstand rebelliert',
  subtitle: 'Warum man im Spanischen die Realität verlassen muss, um Gefühle und Wünsche auszudrücken',
  year: 'Klassiker der hispanischen Sprache',
  protagonists: 'Gabriel García Márquez, Pedro Almodóvar und die Meister des spanischen Sprachgefühls',
  article: 'Für einen deutschsprachigen Lerner ist der spanische Subjuntivo oft die größte Hürde: Im Deutschen nutzt man den Konjunktiv vor allem für höfliche Bitten ("Könntest du...") oder irreale Konditionalsätze ("Wenn ich reich wäre...").\n\nIm Spanischen hingegen pulsiert der Subjuntivo mitten im Alltag! Jedes Mal, wenn du willst, dass jemand anderes etwas tut ("Quiero que vengas"), wenn du eine Vermutung mit Verneinung äußerst ("No creo que sea verdad") oder wenn du über ein zukünftiges Ereignis sprichst ("Cuando llegues, llámame"), schaltet das Spanische zwingend vom Realitätsmodus (Indikativ) in den Vorstellungsmodus (Subjuntivo).\n\nGepaart mit der Regel, dass zwei Pronomen vor das Verb wandern und "le lo" zu "se lo" wird, entsteht das typische spanische Sprachgefühl: melodisch, präzise und voller emotionaler Nuancen.'
};

export const deEsSubjuntivoQuotesList = [
  {
    id: 'sub-1',
    yodaGerman: 'Quiero que tú vienes mañana a la reunión.',
    standardGerman: 'Quiero que vengas mañana a la reunión.',
    alternativeStandard: 'Quisiera que vinieras mañana a la reunión.',
    spanishMeaning: 'Ich will, dass du morgen zum Treffen kommst.',
    context: 'Wunsch mit Subjektwechsel (Yo quiero ➔ Tú)',
    badge: 'Subjuntivo Präsens',
    brokenRule: 'Falscher Indikativ statt Subjuntivo nach querer que',
    syntaxDiagnosis: 'Deutsche Sprecher setzen instinktiv das normale Gegenwartsverb ("vienes"). Nach "querer que" ist aber der Subjuntivo "vengas" obligatorisch.',
    wrongOptions: [
      { text: 'Quiero que tú vas a venir mañana.', explanation: 'Falsch: Umgeht den Subjuntivo und klingt unidiomatisch.' },
      { text: 'Quiero que vienes mañana.', explanation: 'Falsch: "Vienes" steht im Indikativ.' }
    ]
  },
  {
    id: 'sub-2',
    yodaGerman: 'Le lo doy el libro a Carlos.',
    standardGerman: 'Se lo doy a Carlos.',
    alternativeStandard: 'A Carlos se lo doy.',
    spanishMeaning: 'Ich gebe Carlos das Buch.',
    context: 'Objektpronomen-Akkumulation vor dem Verb',
    badge: 'Pronomen-Wohlklang (Se lo)',
    brokenRule: 'Vermeidung von Doppellauten: le ➔ se vor lo/la',
    syntaxDiagnosis: 'Das indirekte Pronomen "le" (ihm) darf im Spanischen niemals direkt vor "lo" (es) stehen. Es wandelt sich zwingend zu "se".',
    wrongOptions: [
      { text: 'Le doy lo a Carlos.', explanation: 'Falsch: Im Spanischen steht das direkte Pronomen vor dem Verb, nicht dahinter.' },
      { text: 'Doy se lo a Carlos.', explanation: 'Falsch: Die Pronomen dürfen bei finiten Verben nicht angehängt werden.' }
    ]
  }
];

// 8. ALLTAGSSITUATIONEN & DIALOGE (DE ➔ ES)
export const deEsDialogues = [
  {
    id: 'tapas_madrid',
    title: 'En la Taberna de Madrid (Tapas bestellen)',
    description: 'Lerne, wie Einheimische in Madrid Tapas bestellen, nach Empfehlungen fragen und die Rechnung verlangen.',
    badge: 'Gastronomie',
    cultureTip: 'In spanischen Tapasbars bestellt man oft zunächst ein Getränk, zu dem eine kleine Tapa gereicht wird. Größere Portionen zum Teilen heißen "raciones".',
    lines: [
      { speaker: 'Camarero', german: '¡Hola, buenas! ¿Qué os pongo de beber?', spanish: 'Hallo, schönen guten Tag! Was darf ich euch zu trinken bringen?' },
      { speaker: 'Tú', german: 'Hola. Para mí una caña bien fría, y para mi amiga un vino tinto de la casa, por favor.', spanish: 'Hallo. Für mich ein schön kaltes Bier vom Fass und für meine Freundin einen Haus-Rotwein, bitte.' },
      { speaker: 'Camarero', german: 'Marchando. Aquí tenéis, y de tapa os dejo un poco de queso manchego.', spanish: 'Kommt sofort. Hier habt ihr es, und als Tapa gebe ich euch etwas Manchego-Käse dazu.' },
      { speaker: 'Tú', german: '¡Muchas gracias! ¿Qué raciones nos recomiendas para compartir?', spanish: 'Vielen Dank! Welche Portionen zum Teilen empfiehlst du uns?' },
      { speaker: 'Camarero', german: 'Las croquetas de jamón están espectaculares, y los pimientos de Padrón también.', spanish: 'Die Schinkenkroketten sind spektakulär, und die Padrón-Bratpaprika auch.' },
      { speaker: 'Tú', german: 'Perfecto, pues ponnos una de croquetas y otra de pimientos.', spanish: 'Perfekt, dann bring uns bitte eine Portion Kroketten und eine Paprika.' }
    ]
  },
  {
    id: 'piso_barcelona',
    title: 'Buscando piso en Barcelona (Wohnungssuche)',
    description: 'Kläre Kaution, Nebenkosten und Besichtigungstermine mit dem Vermieter.',
    badge: 'Wohnen',
    cultureTip: 'In spanischen Großstädten wird bei der Wohnungsmiete oft zwischen Kaltmiete und "gastos de comunidad" (Hausgemeinschaftsumlage) unterschieden.',
    lines: [
      { speaker: 'Casero', german: 'Hola, ¿vienes a ver el piso de la calle Mallorca?', spanish: 'Hallo, kommst du, um die Wohnung in der Carrer de Mallorca anzuschauen?' },
      { speaker: 'Tú', german: 'Sí, buenas tardes. Me encanta la luz que entra por el balcón.', spanish: 'Ja, guten Tag. Ich liebe das Licht, das durch den Balkon hereinkommt.' },
      { speaker: 'Casero', german: 'Es totalmente exterior. El alquiler son novecientos euros al mes con la comunidad incluida.', spanish: 'Sie geht komplett nach außen. Die Miete beträgt 900 Euro im Monat inklusive Nebenkosten.' },
      { speaker: 'Tú', german: '¿Y cuántos meses de fianza pides para entrar?', spanish: 'Und wie viele Monate Kaution verlangst du für den Einzug?' },
      { speaker: 'Casero', german: 'Dos meses de fianza y el mes corriente. ¿Tienes contrato de trabajo?', spanish: 'Zwei Monate Kaution und den laufenden Monat. Hast du einen Arbeitsvertrag?' },
      { speaker: 'Tú', german: 'Sí, trabajo como desarrollador de software. Te puedo enviar la nómina esta tarde.', spanish: 'Ja, ich arbeite als Softwareentwickler. Ich kann dir die Gehaltsabrechnung heute Nachmittag schicken.' }
    ]
  }
];

// 9. FALSCHE FREUNDE & KOGNATEN (DE ➔ ES)
export const deEsCognates = {
  falseFriends: [
    {
      id: 'ff_embarazada',
      german: 'embarazada',
      looksLikeEn: 'embarrassed (peinlich berührt / verlegen)',
      looksLikeEs: 'Klassiker: klingt wie verlegen',
      actualMeaning: 'SCHWANGER',
      ghostAlert: '⚠️ ROTE ALARMGLOCKE! Wenn dir etwas peinlich ist, sage niemals "Estoy embarazada"! Das bedeutet: "Ich bin schwanger". Für peinlich berührt sagt man "Tengo vergüenza" oder "Me da vergüenza".',
      exampleDe: 'Mi hermana está embarazada de cinco meses.',
      exampleEs: 'Meine Schwester ist im fünften Monat schwanger.',
      trick: '👻 Embarazada = Schwanger. Vergüenza = Verlegenheit/Scham.'
    },
    {
      id: 'ff_constipado',
      german: 'constipado / estar constipado',
      looksLikeEn: 'constipated (verstopft im Magen-Darm-Trakt)',
      looksLikeEs: 'Verdauungsproblem',
      actualMeaning: 'ERKÄLTET (Schnupfen, Halsschmerzen)',
      ghostAlert: 'In der spanischen Apotheke bedeutet "Estoy constipado" ganz harmlos: "Ich habe Schnupfen / bin erkältet". Darmverstopfung heißt hingegen "estreñimiento"!',
      exampleDe: 'Tengo que quedarme en casa porque estoy muy constipado.',
      exampleEs: 'Ich muss zu Hause bleiben, weil ich stark erkältet bin.',
      trick: '👻 Constipado = Erkältet. Estreñido = Verstopft.'
    },
    {
      id: 'ff_sensible',
      german: 'sensible',
      looksLikeEn: 'sensible (im Englischen: vernünftig / besonnen)',
      looksLikeEs: 'vernünftig',
      actualMeaning: 'EINFÜHLSAM / EMPFINDLICH',
      ghostAlert: 'Spanisch "sensible" bedeutet wie im Deutschen "sensibel / feinfühlig". Wer auf Spanisch "vernünftig" sagen will, sagt "sensato"!',
      exampleDe: 'Es una persona muy sensible a la música.',
      exampleEs: 'Sie ist eine Person, die sehr feinfühlig auf Musik reagiert.',
      trick: '👻 Sensible = Feinfühlig/Empfindlich. Sensato = Vernünftig.'
    },
    {
      id: 'ff_exito',
      german: 'el éxito',
      looksLikeEn: 'exit (Ausgang)',
      looksLikeEs: 'Ausgang',
      actualMeaning: 'DER ERFOLG',
      ghostAlert: '"El éxito" ist der Triumph oder Erfolg! Der Notausgang heißt auf Spanisch "la salida de emergencia".',
      exampleDe: 'La obra de teatro tuvo un éxito enorme.',
      exampleEs: 'Das Theaterstück hatte einen enormen Erfolg.',
      trick: '👻 Éxito = Erfolg. Salida = Ausgang.'
    }
  ],
  germanicBridges: [
    {
      id: 'br_cion',
      title: 'Deutsche Endung -tion ➔ Spanisch -ción (stets feminin!)',
      rule: 'Wörter lateinischen Ursprungs auf -tion entsprechen direkt spanischen Substantiven auf -ción mit Akzent auf dem O.',
      examples: [
        { de: 'la información', en: 'die Information' },
        { de: 'la nación', en: 'die Nation' },
        { de: 'la situación', en: 'die Situation' },
        { de: 'la comunicación', en: 'die Kommunikation' }
      ]
    },
    {
      id: 'br_dad',
      title: 'Deutsche Endung -tät ➔ Spanisch -dad (stets feminin!)',
      rule: 'Abstrakte Substantive auf -tät im Deutschen enden im Spanischen auf -dad.',
      examples: [
        { de: 'la universidad', en: 'die Universität' },
        { de: 'la calidad', en: 'die Qualität' },
        { de: 'la ciudad', en: 'die Stadt (civitas ➔ civitatem)' },
        { de: 'la realidad', en: 'die Realität' }
      ]
    }
  ],
  trueCognates: [
    { id: 'tc1', word: 'el problema', meaning: 'das Problem (maskulin!)' },
    { id: 'tc2', word: 'el restaurante', meaning: 'das Restaurant' },
    { id: 'tc3', word: 'la música', meaning: 'die Musik' },
    { id: 'tc4', word: 'el hotel', meaning: 'das Hotel' }
  ],
  quizQuestions: [
    {
      question: 'Was bedeutet der spanische Satz "Estoy muy constipado"?',
      options: ['Ich habe eine schwere Erkältung.', 'Ich habe eine Magenverstopfung.', 'Ich bin verwirrt.', 'Ich habe mich verlaufen.'],
      correct: 0,
      explanation: 'Constipado bedeutet im Spanischen harmlos "erkältet".'
    }
  ]
};

// 10. SOCIAL- & TANDEM-SZENARIEN (CAFÉ & TANDEM DE ➔ ES)
export const deEsDatingScenarios = [
  {
    id: 'tandem_madrid_laura',
    name: 'Laura',
    age: 24,
    archetype: 'Literatur & Kultur',
    city: 'Madrid (Malasaña)',
    role: 'Kulturjournalistin & Tandem-Partnerin',
    image: 'characters/clara_tandem.jpg',
    location: 'Café de la Luz (Calle Puebla, Malasaña)',
    ambience: 'Gemütliches Café mit Vintage-Sofas, sanfter Jazzmusik und Bücherregalen an den Wänden.',
    item: {
      name: 'El libro de poesía',
      article: 'el',
      meaning: 'der Gedichtband von Federico García Lorca',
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
        situation: 'Du kommst zum Sprachtandem-Treffen und Laura sitzt an einem Holztisch mit einem Notizbuch und einem Schild: "Deutsch / Spanisch".',
        herLine: '¡Hola! ¿Eres tú con quien había quedado para el intercambio de alemán y español?',
        herTranslation: 'Hallo! Bist du derjenige, mit dem ich für das Deutsch-Spanisch-Tandem verabredet war?',
        options: [
          {
            german: '¡Hola, Laura! Sí, exactamente. Encantado de conocerte, soy Daniel.',
            translation: 'Hallo Laura! Ja, genau. Freut mich sehr, dich kennenzulernen, ich bin Daniel.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: 'Höflicher, freundlicher und natürlicher Gesprächseinstieg auf Spanisch!',
            herReply: '¡Qué bien! Siéntate, por favor. ¿Qué te apetece tomar?',
            herReplyEs: 'Wie schön! Setz dich bitte. Was möchtest du trinken?'
          },
          {
            german: 'Sí, pero mi español es horrible y no sé hablar.',
            translation: 'Ja, aber mein Spanisch ist schrecklich und ich kann nicht sprechen.',
            charmDelta: -30,
            heartDelta: -1,
            feedback: 'Zu pessimistisch für ein Tandemtreffen.',
            herReply: 'No te preocupes, ¡aquí estamos para aprender sin miedo!',
            herReplyEs: 'Keine Sorge, wir sind hier, um ohne Angst zu lernen!'
          }
        ]
      },
      {
        step: 2,
        situation: 'Laura erzählt dir, dass sie deutsche Adjektivendungen sehr verwirrend findet.',
        herLine: 'Las declinaciones alemanas me vuelven un poco loca. ¿Cómo hacéis para recordar las terminaciones?',
        herTranslation: 'Die deutschen Deklinationen machen mich ganz verrückt. Wie macht ihr das, um euch die Endungen zu merken?',
        options: [
          {
            german: 'Te entiendo perfectamente: a mí me pasa lo mismo con ser y estar. ¡Hacemos un trato y nos ayudamos mutuamente!',
            translation: 'Ich verstehe dich vollkommen: Mir geht es genauso mit ser und estar. Machen wir einen Deal und helfen uns gegenseitig!',
            charmDelta: +35,
            heartDelta: 0,
            feedback: 'Großartige Empathie und ein lebendiger Vergleich der sprachlichen Eigenheiten!',
            herReply: '¡Trato hecho! Así da gusto aprender.',
            herReplyEs: 'Abgemacht! So macht Lernen richtig Freude.'
          }
        ]
      },
      {
        step: 3,
        situation: 'Nach einer Stunde intensivem Austausch schließt das Café bald seine Nachmittagsschicht.',
        herLine: 'Se me ha pasado la hora volando. ¿Quieres que demos un paseo por la plaza del Dos de Mayo?',
        herTranslation: 'Die Stunde verging für mich wie im Flug. Wollen wir einen Spaziergang über den Plaza del Dos de Mayo machen?',
        options: [
          {
            german: '¡Me encantaría! El barrio de Malasaña tiene mucho encanto al atardecer.',
            translation: 'Sehr gerne! Das Malasaña-Viertel hat bei Sonnenuntergang viel Charme.',
            charmDelta: +40,
            heartDelta: 0,
            feedback: 'Wunderbare Antwort mit natürlicher Verwendung von "me encantaría"!',
            herReply: '¡Genial! Recojo las cosas y vamos.',
            herReplyEs: 'Super! Ich packe zusammen und wir gehen.'
          }
        ]
      }
    ]
  }
];

// 11. SPANISCHE INDIE-SONGS MIT PHILOLOGISCHER ANALYSE
export const deEsIndieSongs = [
  {
    id: 'vetusta_morla_copenhague',
    title: 'Copenhague',
    artist: 'Vetusta Morla',
    album: 'Un día en el mundo',
    year: '2008',
    genre: 'Indie Rock / Alternative',
    coverColor: 'from-blue-900 to-stone-900',
    spotifyQuery: 'Vetusta Morla Copenhague',
    youtubeQuery: 'Vetusta Morla Copenhague oficial',
    description: 'Die Hymne des modernen spanischen Indie-Rocks. Eine Reflexion über das Loslassen, das Reisen und die Entscheidung, sich ins Unbekannte zu stürzen: "Dejarse llevar suena demasiado bien".',
    grammaticalFocus: 'Zusammenspiel von Indefinido und Imperfecto, Pronominalverben (dejarse llevar) und Metaphern der Bewegung.',
    vocabNotes: [
      { de: 'dejarse llevar', es: 'sich treiben lassen / loslassen' },
      { de: 'el rumbo', es: 'die Richtung / der Kurs' },
      { de: 'despedirse', es: 'sich verabschieden (+ de)' }
    ],
    sections: [
      {
        name: 'Estrofa 1',
        lines: [
          {
            de: 'Llueve en el canal, la corriente enseña el camino hacia el mar',
            es: 'Es regnet im Kanal, die Strömung zeigt den Weg zum Meer',
            notes: 'Präsens für bildliche Landschaftsbeschreibung.'
          },
          {
            de: 'Sabiendo que el valor es cosa que temblaba en tus mejillas',
            es: 'Wissend, dass der Mut etwas war, das auf deinen Wangen zitterte',
            notes: 'Verwendung des Imperfecto (temblaba) für kontinuierlichen Seelenzustand.'
          }
        ]
      },
      {
        name: 'Estribillo',
        lines: [
          {
            de: 'Dejarse llevar suena demasiado bien',
            es: 'Sich treiben zu lassen klingt allzu gut',
            notes: 'Reflexivkonstruktion als Subjekt ("dejarse llevar").'
          }
        ]
      }
    ]
  }
];

// 12. DIAGNOSETEST FÜR SPANISCH
export const deEsDiagnosticTest = {
  id: 'test_es_diagnostico',
  title: 'Einstufungs- und Diagnosetest Spanisch A2/B1',
  description: '10 gezielte Aufgaben zur Überprüfung von Ser/Estar, Vergangenheitsaspekten und Pronomina.',
  passingScore: 70,
  questions: [
    {
      id: 'q1',
      domain: 'Ser vs. Estar',
      prompt: 'El concierto ___ en el estadio municipal.',
      context: 'Ein Ereignis / Event findet an einem Ort statt.',
      options: ['es', 'está', 'hay', 'queda'],
      correct: 0,
      explanation: 'Veranstaltungen stehen im Spanischen mit SER (Event-Ort)!'
    },
    {
      id: 'q2',
      domain: 'Indefinido vs. Imperfecto',
      prompt: 'Ayer, mientras yo estudiaba, mi hermano ___ a casa.',
      context: 'Hintergrundhandlung (estudiaba) wird von einem Ereignis unterbrochen.',
      options: ['llegó', 'llegaba', 'ha llegado', 'llega'],
      correct: 0,
      explanation: 'Das plötzliche, punktuelle Eintreffen erfordert Indefinido (llegó).'
    }
  ]
};

// 13. LERNPFAD (ROADMAP DE ➔ ES)
export const deEsRoadmap = [
  {
    day: 1,
    phase: 'A2.1 Fundamente',
    title: 'Tag 1: Das Café & das Sein-Dilemma (Ser vs. Estar)',
    badge: 'Ontologie',
    objective: 'Verstehe, warum die Party "es aquí", der Kaffee aber "está frío" ist.',
    steps: [
      { id: 'step_vocab', title: 'Lerne die 7 Wörter der Gastronomie', tab: 'sprint', xp: 15 },
      { id: 'step_grammar', title: 'Studiere das Kapitel Ser vs. Estar', tab: 'grammar', xp: 20 },
      { id: 'step_date', title: 'Meistere das Tandem mit Laura in Madrid', tab: 'dating', xp: 25 },
    ],
    cefrSkill: 'A2.1: Elementare Beschreibungen und Bestellungen im Café'
  }
];

export const deEsCefrMilestones = [
  {
    level: 'A1',
    name: 'Basis-Kommunikation',
    desc: 'Vorstellen, Begrüßungen, Zahlen und einfache Fragen.',
    status: 'Gemeistert',
    progress: 100,
    color: 'emerald'
  },
  {
    level: 'A2',
    name: 'Alltag & Vergangenheiten (Aktuelles Niveau)',
    desc: 'Ser/Estar/Hay, Indefinido vs. Imperfecto, Alltagssituationen und Tandem.',
    status: 'In Bearbeitung',
    progress: 65,
    color: 'amber'
  },
  {
    level: 'B1',
    name: 'Selbstständigkeit & Subjuntivo',
    desc: 'Subjuntivo in Wunsch- und Zweifelsätzen, differenzierte Argumentation.',
    status: 'Wird freigeschaltet',
    progress: 20,
    color: 'stone'
  }
];

// 14. METHODIK-ARTIKEL FÜR DEUTSCHE SPANISCHLERNENDE
export const deEsPedagogyArticles = [
  {
    id: 'krashen_es',
    title: '1. Comprehensible Input beim Spanischlernen',
    subtitle: 'Warum man von Anfang an mit authentischen Chunks lernen sollte',
    icon: 'Brain',
    readingTime: '4 min',
    summary: 'Der menschliche Verstand erlernt eine romanische Sprache am schnellsten durch das Verknüpfen sinnvoller Sinneinheiten im Kontext.',
    keyConcepts: [
      { term: 'Input i + 1', desc: 'Texte und Audio müssen zu 85% verständlich sein, um neue Strukturen natürlich aufzunehmen.' },
      { term: 'Sprachmelodie', desc: 'Spanisch ist silbenzählend (syllable-timed), Deutsch akzentzählend (stress-timed).' }
    ],
    actionPlan: 'Höre kurze spanische Dialoge und Lieder mehrmals mit synchronisiertem Text an.'
  }
];
