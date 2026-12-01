// =========================================================================
// ITALIANOMAESTRO (ES ➔ IT): Italiano Contrastivo Acelerado para Hispanohablantes
// Filología romance aplicada: supera el "itañol" atacando las asimetrías reales
// =========================================================================

// 1. LOS 4 PILARES ESTRUCTURALES DEL ITALIANO PARA HISPANOHABLANTES
export const esItPillars = [
  {
    id: 'essere_avere',
    title: 'Passato Prossimo: Essere vs. Avere',
    subtitle: 'El fin del auxiliar único "haber" y la concordancia del participio',
    desc: 'En español todo verbo compone con "haber" (he comido, he ido, me he levantado). En italiano los verbos de movimiento, cambio de estado y reflexivos exigen ESSERE y concuerdan en género y número (sono andato/a).',
    action: 'Dominar',
    tab: 'grammar',
    badge: 'Pilar 1',
    color: 'amber',
  },
  {
    id: 'particelle_ci_ne',
    title: 'Las Partículas CI y NE',
    subtitle: 'Los dos pronombres invisibles que separan el itañol del italiano real',
    desc: 'Inexistentes en español moderno: CI sustituye lugares ("ci vado") o complementos con "a" ("ci penso"), y forma "ce l\'ho" (lo tengo). NE sustituye cantidades o "di + algo" ("ne voglio due", "ne parliamo").',
    action: 'Laboratorio',
    tab: 'yoda',
    badge: 'Pilar 2',
    color: 'blue',
  },
  {
    id: 'articoli_preposizioni',
    title: 'Fonotáctica: Il • Lo • La & Articuladas',
    subtitle: 'Por qué existe "lo zaino / gli amici" y fusiones obligatorias (nel, sullo, dallo)',
    desc: 'El artículo masculino cambia según el sonido inicial (il libro vs. lo specchio, lo studente, lo zio) y todas las preposiciones se funden con el artículo (in + il = nel, su + lo = sullo, da + la = dalla).',
    action: 'Entrenar Reflejo',
    tab: 'articles',
    badge: 'Pilar 3',
    color: 'emerald',
  },
  {
    id: 'falsi_amici_congiuntivo',
    title: 'Trampas Léxicas & Congiuntivo',
    subtitle: 'Burro = mantequilla, salire = subir, y "penso che sia"',
    desc: 'La cercanía del 82% léxico esconde falsos amigos letales (caldo, officina, camera, imbarazzato) y una diferencia modal clave: en italiano "creo que es" exige subjuntivo ("credo che sia").',
    action: 'Cazar Trampas',
    tab: 'cognates',
    badge: 'Pilar 4',
    color: 'purple',
  },
];

// 2. TEMAS DE GRAMÁTICA CONTRASTIVA (ES ➔ IT)
export const esItGrammarTopics = [
  {
    id: 'essere_vs_avere',
    title: 'Passato Prossimo: La Bifurcación Essere vs. Avere',
    subtitle: 'Cuándo usar cada auxiliar y cuándo cambia la terminación del participio (-o/-a/-i/-e)',
    level: 'A1–A2 Nuclear',
    icon: 'Layers',
    originExplanation: {
      whyItExists: 'El español antiguo decía "soy llegado", pero generalizó "haber" para todos los verbos. El italiano conservó la distinción latina: los verbos transitivos (con objeto directo) usan AVERE con participio invariable (-o), mientras que los verbos intransitivos de movimiento direccional, permanencia, cambio de estado, "piacere" y TODOS los reflexivos usan ESSERE y ajustan el participio al sujeto.',
      theThreeRoles: [
        {
          name: '1. AVERE (Acciones transitivas y actividades físicas)',
          question: '¿Qué cosa? (Che cosa?) + caminar/viajar/dormir',
          role: 'Todos los verbos que admiten objeto directo (mangiare, vedere, comprare, capire) más verbos de actividad sin meta como camminare, viaggiare, lavorare, dormire, parlare.',
          example: 'Maria ha mangiato la pizza. / Abbiamo viaggiato molto.',
          color: 'stone',
          secret: '👉 Con AVERE el participio NO cambia con el sujeto (*Maria ha mangiata ❌ ➔ Maria ha mangiato ✅), SALVO si precede un pronombre directo lo/la/li/le/ne (L\'ho vista!).'
        },
        {
          name: '2. ESSERE (La "Casa di Essere": Movimiento, Estado y Cambio)',
          question: '¿Adónde / De dónde fue? ¿En qué se convirtió?',
          role: 'Andare, venire, arrivare, partire, tornare, entrare, uscire, salire, scendere, rimanere, restare, stare, essere, nascere, morire, diventare, succedere, piacere.',
          example: 'Giulia è andata a Roma. / I ragazzi sono arrivati ieri.',
          color: 'blue',
          secret: '⭐ Con ESSERE el participio funciona como un adjetivo: -o (masc. sg.), -a (fem. sg.), -i (masc. pl.), -e (fem. pl.).'
        },
        {
          name: '3. Verbos Camaleón (Salire, Scendere, Cambiare, Cominciare)',
          question: '¿Subiste tú o subiste las maletas?',
          role: 'Si tienen objeto directo usan AVERE; si expresan movimiento o cambio del propio sujeto usan ESSERE.',
          example: 'Sono salito a piedi (subí) vs. Ho salito le scale / le valigie (subí las maletas).',
          color: 'purple',
          secret: '🔑 Y recuerda: TODOS los verbos reflexivos van siempre con ESSERE: "Mi sono svegliata alle sette" (nunca *Mi ho svegliato*).'
        }
      ],
      quickTrick: '🧠 Regla de Oro:\n• ¿Tiene objeto directo? ➔ AVERE (participio en -o).\n• ¿Es reflexivo (mi/ti/si) o de la ruta ir↔venir / nacer↔morir / quedarse? ➔ ESSERE (participio -o/-a/-i/-e).'
    },
    theoreticalDossier: [
      {
        title: 'Participios Irregulares Imprescindibles en Italiano',
        content: 'Muchos participios italianos difieren del español y son de altísima frecuencia:\n\n• fare (hacer) ➔ fatto (ho fatto)\n• dire (decir) ➔ detto (hai detto)\n• leggere (leer) ➔ letto (abbiamo letto)\n• scrivere (escribir) ➔ scritto (ho scritto)\n• prendere (tomar/coger) ➔ preso (ho preso un caffè)\n• chiedere (pedir/preguntar) ➔ chiesto (ho chiesto)\n• rispondere (responder) ➔ risposto (ha risposto)\n• vedere (ver) ➔ visto (l\'ho vista)\n• mettere (poner) ➔ messo (ho messo)\n• chiudere (cerrar) ➔ chiuso (hanno chiuso)\n• rimanere (quedarse) ➔ rimasto/a (sono rimasto a casa)\n• venire (venir) ➔ venuto/a (è venuta)\n• essere / stare ➔ stato/a (¡ambos comparten el participio STATO!: sono stato a Milano).'
      }
    ],
    customTable: {
      title: 'Cuadro Contrastivo de Auxiliares y Concordancia',
      subtitle: 'Comparación directa entre el pretérito perfecto español y el Passato Prossimo italiano.',
      headers: ['Tipo de Verbo', 'Auxiliar IT', 'Sujeto Masc. (Marco)', 'Sujeto Fem. Pl. (Le ragazze)', 'Contraste ES'],
      rows: [
        ['Transitivo (comprare)', 'AVERE', 'ha comprato', 'hanno comprato', 'Invariable (salvo clítico previo)'],
        ['Actividad (dormire / viaggiare)', 'AVERE', 'ha dormito', 'hanno viaggiato', '¡Intransitivos pero con AVERE!'],
        ['Movimiento con meta (andare)', 'ESSERE', 'è andato', 'sono andate', 'Concuerda -o/-a/-i/-e'],
        ['Permanencia (rimanere / stare)', 'ESSERE', 'è rimasto', 'sono rimaste', '¡Essere y stare hacen "stato"!'],
        ['Reflexivo (svegliarsi)', 'ESSERE', 'si è svegliato', 'si sono svegliate', 'Prohibido usar *avere*'],
        ['Tipo "gustar" (piacere)', 'ESSERE', 'Il film mi è piaciuto', 'Le canzoni mi sono piaciute', 'Concuerda con la cosa que gusta']
      ]
    },
    sentenceRayX: [
      {
        de: 'Stamattina Giulia si è svegliata presto ed è andata in ufficio.',
        es: 'Esta mañana Giulia se despertó temprano y fue a la oficina.',
        breakdown: [
          { segment: 'Stamattina', role: 'Contracción: questa + mattina' },
          { segment: 'si è svegliata', role: 'Reflexivo con ESSERE + fem. -a' },
          { segment: 'ed è andata', role: 'Movimiento con ESSERE + fem. -a' },
          { segment: 'in ufficio', role: 'Locativo sin artículo (en la oficina)' }
        ]
      },
      {
        de: 'Hai visto le chiavi? — Sì, le ho messe sul tavolo.',
        es: '¿Viste las llaves? — Sí, las puse sobre la mesa.',
        breakdown: [
          { segment: 'Hai visto', role: 'AVERE + participio invariable' },
          { segment: 'le chiavi', role: 'Fem. plural (la chiave ➔ le chiavi)' },
          { segment: 'le ho messe', role: 'Clítico "le" obliga a concordar messe!' },
          { segment: 'sul tavolo', role: 'Preposición articulada: su + il' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo traduces "María se despertó a las ocho y fue al trabajo"?',
        translation: 'María se despertó a las ocho y fue al trabajo.',
        options: [
          'Maria si è svegliata alle otto ed è andata al lavoro.',
          'Maria si ha svegliato alle otto e ha andato al lavoro.',
          'Maria è svegliata alle otto e ha andata al lavoro.',
          'Maria si è svegliato alle otto ed è andato al lavoro.'
        ],
        correct: 0,
        explanation: 'Tanto los verbos reflexivos (svegliarsi) como los de dirección (andare) exigen ESSERE y concordancia femenina singular en -a (svegliata, andata).'
      },
      {
        question: 'Completa: "Ieri sera ___ (noi - rimanere) a casa perché pioveva."',
        translation: 'Anoche nos quedamos en casa porque llovía.',
        options: ['siamo rimasti', 'abbiamo rimasto', 'ci abbiamo quedato', 'siamo restato'],
        correct: 0,
        explanation: 'Rimanere (quedarse) pertenece al grupo de estado/permanencia: usa ESSERE + participio irregular "rimasto" en plural masculino (rimasti).'
      },
      {
        question: 'Atención a "piacere": "¿Te gustaron las películas italianas?"',
        translation: '¿Te gustaron las películas italianas?',
        options: [
          'Ti sono piaciuti i film italiani?',
          'Ti hanno piaciuto i film italiani?',
          'Ti sono piaciute le film italiane?',
          'Hai piaciuto i film italiani?'
        ],
        correct: 0,
        explanation: 'Piacere usa ESSERE en pasado ("sono piaciuti") y además "il film" en italiano es masculino invariable en plural ("i film italiani")!'
      }
    ]
  },
  {
    id: 'particelle_ci_ne',
    title: 'Las Partículas CI y NE + "Ce l\'ho"',
    subtitle: 'El superpoder pronominal del italiano hablado',
    level: 'A2–B1 Esencial',
    icon: 'Sparkles',
    originExplanation: {
      whyItExists: 'Del latín HIC/IBI surgió CI ("allí / en eso") y de INDE surgió NE ("de ello / de allí"). Mientras el español perdió ambos pronombres ("¿Vas a Roma? Sí, voy" / "¿Cuántos quieres? Quiero dos"), en italiano omitirlos suena incompleto o agramatical ("Sì, CI vado" / "NE voglio due").',
      theThreeRoles: [
        {
          name: '1. CI Locativo e Instrumental ("allí / a eso / con eso")',
          question: '¿Vas allí? ¿Piensas en ello? ¿Crees en eso?',
          role: 'Sustituye un lugar ya mencionado (andare a Roma ➔ andarci) o complementos introducidos por "a / in / su / con" (pensare a qualcosa ➔ pensarci; contare su qualcuno ➔ contarci).',
          example: 'Vai spesso al cinema? — Sì, ci vado ogni venerdì. / Non ci credo!',
          color: 'blue',
          secret: '👉 También forma "esserci" = haber existencial: C\'è un problema (singular) / Ci sono molti bar (plural).'
        },
        {
          name: '2. CI Idiomático: "CE L\'HO" (Tener algo encima/consigo)',
          question: 'Hai l\'ombrello? Hai tempo?',
          role: 'Ante lo/la/li/le/ne, "ci" cambia a "CE". En italiano coloquial nadie responde "Sì, lo ho"; todo nativo dice "Sì, ce l\'ho!" (Sí, lo tengo).',
          example: 'Hai le chiavi di casa? — Sì, ce le ho in tasca! / Non ce la faccio più (no puedo más).',
          color: 'amber',
          secret: '⭐ Chunks vitales: "Ce l\'ho" (lo tengo), "Ce la fai?" (¿puedes con ello / lo logras?), "Volerci" = hacer falta tiempo (Ci vogliono 10 minuti).'
        },
        {
          name: '3. NE Partitivo y De-Complemento ("de ellos / de eso")',
          question: '¿Cuántos quieres? ¿Qué opinas de eso?',
          role: 'Obligatorio cuando mencionas una cantidad sin repetir el sustantivo (uno, due, molti, un po\', niente) o con verbos que rigen "di" (parlare di ➔ parlarne; avere bisogno di ➔ averne bisogno).',
          example: 'Quanti fratelli hai? — Ne ho due. / Che ne pensi? / Me ne vado (me marcho de aquí).',
          color: 'emerald',
          secret: '🔑 En español dices "Tengo dos". En italiano decir *"Ho due"* es un error grave: SIEMPRE "Ne ho due"!'
        }
      ],
      quickTrick: '🧠 Detector instantáneo:\n• Lugar o "a + cosa" ➔ CI ("Ci vado", "Ci penso io = yo me encargo").\n• Número/cantidad sin sustantivo o "di + cosa" ➔ NE ("Ne prendo tre", "Che ne dici?").\n• "¿Lo tienes?" ➔ "Ce l\'hai? — Sì, ce l\'ho!"'
    },
    theoreticalDossier: [
      {
        title: 'Verbos Pronominales Italianos que Cambian de Significado',
        content: 'El italiano combina pronombres para crear verbos idiomáticos cotidianos:\n\n• volerci (ci vuole / ci vogliono): necesitarse tiempo o ingredientes ("Ci vuole pazienza", "Ci vogliono due ore").\n• metterci (ci metto...): tardar una persona ("Ci metto venti minuti a piedi").\n• farcela (ce la faccio): lograrlo / poder con algo ("Dai che ce la fai!").\n• andarsene (me ne vado): irse / marcharse ("È tardi, me ne vado").\n• fregarsene (non me ne frega niente): no importar en absoluto (coloquial).'
      }
    ],
    customTable: {
      title: 'Mapa Funcional de CI vs. NE',
      subtitle: 'Cuándo activar cada partícula frente al español.',
      headers: ['Función', 'Pregunta de Contexto', 'Español (sin partícula)', 'Italiano Auténtico', 'Regla Fonética'],
      rows: [
        ['Lugar', 'Sei mai stato a Napoli?', 'No, nunca he estado (allí).', 'No, non CI sono mai stato.', 'ci antes del verbo'],
        ['Posesión concreta', 'Hai il passaporto?', 'Sí, lo tengo.', 'Sì, CE l\'ho.', 'ci + lo ➔ ce l\''],
        ['Cantidad partitiva', 'Quanti caffè prendete?', 'Tomamos dos.', 'NE prendiamo due.', 'ne obligatorio con cantidad'],
        ['Verbo + DI', 'Parlate del progetto?', 'Sí, hablamos de ello.', 'Sì, NE parliamo adesso.', 'di + esto ➔ ne'],
        ['Tiempo objetivo', 'Quanto tempo serve?', 'Hacen falta 3 horas.', 'CI vogliono tre ore.', 'volerci (sg. ci vuole / pl. ci vogliono)']
      ]
    },
    sentenceRayX: [
      {
        de: 'Quante fette di pizza vuoi? — Ne prendo due, grazie!',
        es: '¿Cuántas porciones de pizza quieres? — Tomo dos, ¡gracias!',
        breakdown: [
          { segment: 'Quante fette', role: 'Interrogativo fem. pl.' },
          { segment: 'Ne', role: 'Partícula partitiva (= di fette)' },
          { segment: 'prendo', role: 'Verbo prendere (tomar/pedir)' },
          { segment: 'due', role: 'Cantidad que exige NE' }
        ]
      },
      {
        de: 'Non ti preoccupare per il biglietto, ci penso io!',
        es: 'No te preocupes por el billete, ¡yo me encargo!',
        breakdown: [
          { segment: 'Non ti preoccupare', role: 'Imperativo negativo = non + infinitivo!' },
          { segment: 'ci', role: 'Sustituye "al biglietto" (pensare a)' },
          { segment: 'penso io', role: 'Expresión idiomática: yo me ocupo' }
        ]
      }
    ],
    exercises: [
      {
        question: 'Te preguntan: "Quanti fratelli hai?" ¿Cuál es la única respuesta natural en italiano?',
        translation: '¿Cuántos hermanos tienes? — Tengo dos.',
        options: ['Ne ho due.', 'Ho due.', 'Ci ho due.', 'Li ho due.'],
        correct: 0,
        explanation: 'Cuando indicas una cantidad omitiendo el sustantivo ("dos [hermanos]"), el italiano exige obligatoriamente la partícula partitiva NE: "Ne ho due".'
      },
      {
        question: 'Te preguntan: "Hai un caricabatterie?" ¿Cómo respondes "Sí, lo tengo"?',
        translation: '¿Tienes un cargador? — Sí, lo tengo.',
        options: ['Sì, ce l\'ho!', 'Sì, lo ho!', 'Sì, ne ho!', 'Sì, ci ho!'],
        correct: 0,
        explanation: 'Con el verbo avere + pronombre directo, el italiano hablado utiliza siempre "ci" (convertido en "ce" ante lo/la): "Sì, ce l\'ho!".'
      },
      {
        question: '¿Cómo dices "Tardamos veinte minutos en llegar al centro"? (volerci vs metterci)',
        translation: 'Hacen falta veinte minutos para llegar al centro.',
        options: [
          'Ci vogliono venti minuti per arrivare in centro.',
          'Vogliono venti minuti per arrivare al centro.',
          'Ci vuole venti minuti per arrivare in centro.',
          'Ne vogliono venti minuti per arrivare.'
        ],
        correct: 0,
        explanation: '"Volerci" concuerda con el tiempo necesario: singular "ci vuole un\'ora", plural "ci vogliono venti minuti".'
      }
    ]
  },
  {
    id: 'articoli_preposizioni_it',
    title: 'Artículos (Il • Lo • L\') y Preposiciones Articuladas',
    subtitle: 'La eufonía italiana y la fusión obligatoria de in, su, da, a, di',
    level: 'A1–A2 Estructural',
    icon: 'Compass',
    originExplanation: {
      whyItExists: 'Al italiano no le gustan los choques consonánticos bruscos (*il specchio* o *il zaino* serían difíciles de pronunciar fluidamente). Por eso conserva dos formas del artículo masculino singular: IL (general) y LO (ante sonidos complejos), además de contraer 5 preposiciones con todos los artículos.',
      theThreeRoles: [
        {
          name: '1. IL ➔ plural I (Masculino consonántico normal)',
          question: '¿Empieza por consonante simple?',
          role: 'Se usa ante la mayoría de consonantes: il caffè ➔ i caffè, il libro ➔ i libri, il ragazzo ➔ i ragazzi, il fiore ➔ i fiori.',
          example: 'Il treno parte tra cinque minuti. / I libri sono sul tavolo.',
          color: 'blue',
          secret: '👉 Los sustantivos extranjeros invariables también: il film ➔ i film, il bar ➔ i bar.'
        },
        {
          name: '2. LO ➔ plural GLI (S+consonante, Z, GN, PS, X, Y) & L\' ➔ GLI',
          question: '¿Empieza por s+impura, z, gn, ps o vocal?',
          role: 'Ante s+consonante (lo studente, lo specchio, lo sciopero), z (lo zaino, lo zio), gn (lo gnocco), ps (lo psicologo), y (lo yogurt). Ante vocal se elide en L\' pero su plural sigue siendo GLI (l\'amico ➔ gli amici).',
          example: 'Lo zaino è pesante. / Gli studenti aspettano l\'autobus.',
          color: 'emerald',
          secret: '⭐ El indefinido también cambia: un libro, pero UNO zaino, UNO studente, UNO specchio. En femenino ante vocal lleva apóstrofo: UN\'amica (¡en masculino nunca lleva apóstrofo: un amico!).'
        },
        {
          name: '3. Preposiciones Articuladas & DA vs. IN vs. A',
          question: '¿Cómo se fusionan di, a, da, in, su + artículo?',
          role: 'En español solo existen "al" y "del". En italiano se contraen las cinco: IN (nel, nello, nella, nei, negli, nelle), SU (sul, sullo, sulla...), DA (dal, dallo, dalla...), A (al, allo, alla...), DI (del, dello, della...).',
          example: 'Vado dal medico (a la consulta del médico). / Vivo in Italia, a Milano.',
          color: 'purple',
          secret: '🔑 Regla espacial vital: países/regiones van con IN (in Italia, in Toscana), ciudades SIEMPRE con A (vado A Roma, nunca *vado a Italia* ni *in Roma*), y personas/profesionales con DA (vado da Marco / dal dentista).'
        }
      ],
      quickTrick: '🧠 Geografía italiana impecable:\n• Ciudades ➔ A (A Milano, A Firenze)\n• Países y regiones ➔ IN (In Italia, In Sicilia)\n• Casa/consulta de una persona ➔ DA (Vado da Giulia / dal dottore)'
    },
    theoreticalDossier: [
      {
        title: 'Posesivos con la Familia: La Regla sin Artículo',
        content: 'A diferencia del español ("mi libro" sin artículo), el italiano SIEMPRE pone artículo ante el posesivo: IL mio libro, LA tua macchina, I nostri amici.\n\n⚠️ ÚNICA GRAN EXCEPCIÓN: Nombres de parentesco en SINGULAR no llevan artículo:\n• mia madre, mio padre, mio fratello, tua sorella, nostro zio.\n\nPero recuperan el artículo si:\n1. Están en plural: i miei fratelli, le tue sorelle (y "i miei" = mis padres).\n2. Llevan adjetivo o diminutivo afectivo: la mia sorellina, il mio caro nonno.\n3. El pronombre es "loro" (siempre lleva artículo): il loro fratello.'
      }
    ],
    customTable: {
      title: 'Matriz Maestra de Preposiciones Articuladas',
      subtitle: 'Las 5 preposiciones que siempre se fusionan con el artículo definido.',
      headers: ['Prep.', '+ il', '+ lo', '+ l\'', '+ la', '+ i', '+ gli', '+ le'],
      rows: [
        ['DI (de)', 'del', 'dello', 'dell\'', 'della', 'dei', 'degli', 'delle'],
        ['A (a)', 'al', 'allo', 'all\'', 'alla', 'ai', 'agli', 'alle'],
        ['DA (desde/en casa de)', 'dal', 'dallo', 'dall\'', 'dalla', 'dai', 'dagli', 'dalle'],
        ['IN (en)', 'nel', 'nello', 'nell\'', 'nella', 'nei', 'negli', 'nelle'],
        ['SU (sobre)', 'sul', 'sullo', 'sull\'', 'sulla', 'sui', 'sugli', 'sulle']
      ]
    },
    sentenceRayX: [
      {
        de: 'Domani vado dal dentista a Bologna e poi torno da mia sorella.',
        es: 'Mañana voy al dentista en Bolonia y luego vuelvo a casa de mi hermana.',
        breakdown: [
          { segment: 'dal dentista', role: 'da + il (ir a consulta profesional)' },
          { segment: 'a Bologna', role: 'A + ciudad (regla geográfica)' },
          { segment: 'da mia sorella', role: 'da + persona, y parentesco sg. SIN artículo' }
        ]
      }
    ],
    exercises: [
      {
        question: 'Elige la combinación correcta: "Las llaves están en la mochila del estudiante."',
        translation: 'Las llaves están en la mochila del estudiante.',
        options: [
          'Le chiavi sono nello zaino dello studente.',
          'Le chiavi stanno nel zaino del studente.',
          'I chiavi sono in lo zaino dello studente.',
          'Le chiavi sono nella zaino dil studente.'
        ],
        correct: 0,
        explanation: 'Tanto "zaino" (z-) como "studente" (s+consonante) toman el artículo "lo". Por tanto: in + lo = nello, y di + lo = dello.'
      },
      {
        question: '¿Cuál es correcta sobre los posesivos italianos?',
        translation: 'Mi hermana vive en Italia, en Florencia, con mi coche.',
        options: [
          'Mia sorella abita in Italia, a Firenze, con la mia macchina.',
          'La mia sorella abita a Italia, in Firenze, con mia macchina.',
          'Mia sorella abita in Italia, a Firenze, con mia macchina.',
          'La mia sorella abita in Italia, a Firenze, con la mia macchina.'
        ],
        correct: 0,
        explanation: 'Parentesco singular SIN artículo (mia sorella), país con IN (in Italia), ciudad con A (a Firenze), y objeto común CON artículo ante posesivo (la mia macchina).'
      }
    ]
  },
  {
    id: 'congiuntivo_opinione',
    title: 'El Congiuntivo Italiano vs. el Subjuntivo Español',
    subtitle: 'Por qué en italiano "Creo que es verdad" es un error ("Credo che sia vero")',
    level: 'B1–B2 Contrastivo',
    icon: 'BookOpen',
    originExplanation: {
      whyItExists: 'Aquí está la mayor sorpresa sintáctica para un hispanohablante culto: en español, los verbos de opinión AFIRMATIVOS van en indicativo ("Creo que tienes razón", "Pienso que viene"). En italiano estándar, CUALQUIER verbo que exprese opinión subjetiva, creencia o suposición (pensare, credere, ritenere, sembrare, sperare) exige CONGIUNTIVO tanto en afirmativa como en negativa!',
      theThreeRoles: [
        {
          name: '1. Opinión y Creencia Afirmativa (Pensare / Credere che...)',
          question: '¿Es un hecho objetivo o tu opinión personal?',
          role: 'Si dices "So che..." (sé que = certeza) usas indicativo. Pero con "Penso che...", "Credo che...", "Mi sembra che...", "Immagino che..." usas CONGIUNTIVO.',
          example: 'Penso che Marco abbia ragione. / Credo che oggi piova.',
          color: 'purple',
          secret: '👉 Contraste directo: ES "Creo que es tarde" (Indicativo) ⚡ IT "Credo che sia tardi" (Congiuntivo).'
        },
        {
          name: '2. Morfología del Congiuntivo Presente (Las 3 personas iguales)',
          question: '¿Por qué lleva pronombre sujeto yo/tú/él?',
          role: 'En el congiuntivo presente italiano, io/tu/lui tienen la MISMA forma (-i para -are; -a para -ere/-ire, ej. che io sia, che tu sia, che lui sia). Por eso se suele explicitar el pronombre sujeto!',
          example: 'Spero che tu stia bene! / Voglio che lui parli chiaro.',
          color: 'blue',
          secret: '⭐ Ojo con la 1.ª plural (-iamo es idéntica para todo: che noi siamo / abbiamo / parliamo).'
        },
        {
          name: '3. Conectores que disparan Congiuntivo vs. Futuro tras "Quando"',
          question: '¿Qué pasa con benché, prima che y quando?',
          role: 'Benché / nonostante / sebbene (aunque) siempre van con congiuntivo ("benché piova"). ¡PERO cuidado con QUANDO hacia el futuro!: en español dices "Cuando llegues, llámame" (subjuntivo); en italiano se usa FUTURO SIMPLE ("Quando arriverai, chiamami")!',
          example: 'Quando avrai tempo, scrivimi! (Cuando tengas tiempo, escríbeme).',
          color: 'amber',
          secret: '🔑 Doble inversión brutal ES↔IT:\n• "Creo que es" ➔ IT usa Subjuntivo (Credo che sia).\n• "Cuando vengas" ➔ IT usa Futuro Indicativo (Quando verrai)!'
        }
      ],
      quickTrick: '🧠 El cruce maestro ES ↔ IT:\n1. Penso / Credo / Mi sembra che + CONGIUNTIVO (sia, abbia, possa, stia).\n2. Quando / Se (futuro real) + FUTURO o PRESENTE, ¡nunca congiuntivo! ("Quando arriverò ti chiamo").'
    },
    theoreticalDossier: [
      {
        title: 'Período Hipotético Clásico: Se avessi... farei...',
        content: 'En las condicionales irreales del presente ("Si tuviera tiempo, viajaría más"), el italiano empareja siempre:\n• Prótesis: SE + Congiuntivo Imperfetto (-ssi: se avessi, se fossi, se potessi)\n• Apódosis: Condizionale Semplice (-rei / -rebbe: viaggerei, farei, andrei)\n\n⚠️ Prohibido mezclar "se + condizionale" (*Se avrei tempo ❌ ➔ Se avessi tempo ✅). Recuerda el refrán italiano: "Se mia nonna avesse le ruote, sarebbe una carriola".'
      }
    ],
    customTable: {
      title: 'Duelo Modal Español vs. Italiano',
      subtitle: 'Dónde coinciden y dónde se invierten los modos verbales.',
      headers: ['Contexto Sintáctico', 'Español', 'Italiano', 'Diagnóstico Contrastivo'],
      rows: [
        ['Opinión afirmativa', 'Creo que es buena idea (Ind.)', 'Credo che SIA una buona idea (Cong.)', '⚡ Inversión: IT exige congiuntivo'],
        ['Parecer subjetivo', 'Me parece que tiene hambre (Ind.)', 'Mi sembra che ABBIA fame (Cong.)', '⚡ Inversión: IT exige congiuntivo'],
        ['Futuro temporal con "cuando"', 'Cuando llegues, avísame (Subj.)', 'Quando ARRIVERAI, avvisami (Fut.)', '⚡ Inversión: IT prohíbe congiuntivo tras quando'],
        ['Concesiva con "aunque"', 'Aunque llueve / llueva', 'Benché / Sebbene PIOVA (Cong.)', 'Benché/nonostante exigen siempre congiuntivo'],
        ['Hipótesis irreal', 'Si fuera tú, iría', 'Se FOSSI in te, ANDREI', 'Idéntica estructura (-ssi + -rei)']
      ]
    },
    sentenceRayX: [
      {
        de: 'Credo che questo ristorante sia ottimo, benché sia un po\' caro.',
        es: 'Creo que este restaurante es excelente, aunque es un poco caro.',
        breakdown: [
          { segment: 'Credo che', role: 'Verbo de opinión ➔ dispara congiuntivo' },
          { segment: 'sia ottimo', role: 'Congiuntivo presente de essere' },
          { segment: 'benché sia', role: 'Concesivo benché + congiuntivo obligatorio' },
          { segment: 'un po\' caro', role: 'Apócope de poco (con apóstrofo!)' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo traduces al italiano estándar "Pienso que Giulia tiene razón"?',
        translation: 'Pienso que Giulia tiene razón.',
        options: [
          'Penso che Giulia abbia ragione.',
          'Penso che Giulia ha ragione.',
          'Penso di Giulia avere ragione.',
          'Credo che Giulia avesse ragione.'
        ],
        correct: 0,
        explanation: 'En italiano estándar, "pensare che" y "credere che" rigen congiuntivo incluso en afirmativa: "che lei abbia".'
      },
      {
        question: '¡Trampa temporal! ¿Cómo dices "Cuando llegues a Roma, llámame"?',
        translation: 'Cuando llegues a Roma, llámame.',
        options: [
          'Quando arriverai a Roma, chiamami!',
          'Quando arrivi (congiuntivo: tu arrivi/arrivassi) che tu sia a Roma, chiamami!',
          'Quando sia arrivato a Roma, chiamami!',
          'Quando giunga a Roma, chiamami!'
        ],
        correct: 0,
        explanation: 'A diferencia del español ("cuando llegues"), en italiano tras "quando" con valor futuro NUNCA va subjuntivo: se emplea el futuro simple (Quando arriverai) o presente coloquial.'
      }
    ]
  },
  {
    id: 'pragmatica_connettori_it',
    title: 'Pragmática, Imperativo Negativo & Marcadores Orales',
    subtitle: 'Allora, cioè, magari, dai, mica, proprio: cómo suena un italiano real',
    level: 'A2–B2 Fluidez',
    icon: 'MessageSquare',
    originExplanation: {
      whyItExists: 'Hablar italiano fluido no es italianizar palabras españolas: requiere dominar la sintaxis del imperativo negativo con infinitivo ("Non parlare!"), la cortesía formal con "Lei" (femenino gramatical incluso para hombres) y los marcadores conversacionales que articulan cada frase en Italia.',
      theThreeRoles: [
        {
          name: '1. Imperativo Negativo de "Tu": NON + Infinitivo',
          question: '¿Cómo dices "¡No hables!" o "¡No te preocupes!"?',
          role: 'En español cambias al subjuntivo ("no hables, no vayas"). ¡En italiano es mucho más fácil!: para "tu" basta con NON + INFINITIVO.',
          example: 'Non parlare così forte! / Non andare via! / Non preoccuparti (o Non ti preoccupare)!',
          color: 'emerald',
          secret: '👉 Con pronombres tienes libertad doble: "Non farlo!" o "Non lo fare!".'
        },
        {
          name: '2. Los 5 Marcadores Reina (Magari, Mica, Proprio, Dai, Allora)',
          question: '¿Qué significan estas muletillas omnipresentes?',
          role: '• MAGARI = ¡ojalá! / quizá ("Vieni a Capri?" — "Magari!").\n• MICA = refuerzo negativo "para nada / acaso" ("Non è mica facile!").\n• PROPRIO = realmente / justo ("È proprio bello!").\n• DAI = ¡vamos / dale / anda! ("Dai, andiamo!").',
          example: 'Non avrai mica freddo? — No, sto proprio bene!',
          color: 'amber',
          secret: '⭐ "Allora..." abre casi cualquier respuesta o transición en Italia ("Bueno / entonces / a ver...").'
        },
        {
          name: '3. Perífrasis Aspectuales: Stare + Gerundio & Stare per + Infinitivo',
          question: '¿Qué estás haciendo o a punto de hacer?',
          role: '• STARE + gerundio = estar haciendo ahora mismo ("Sto arrivando!", nunca en pasado compuesto).\n• STARE PER + infinitivo = estar a punto de ("Il treno sta per partire").\n• APPENA + passato prossimo = acabar de ("Sono appena arrivato" = acabo de llegar).',
          example: 'Aspetta un attimo, sto per uscire di casa!',
          color: 'blue',
          secret: '🔑 Para "llevar X tiempo haciendo algo" el italiano usa PRESENTE + DA: "Studio l\'italiano da tre mesi" (Llevo tres meses estudiando italiano).'
        }
      ],
      quickTrick: '🧠 3 Estructuras Nativas Instantáneas:\n• "Acabo de llegar" ➔ Sono APPENA arrivato/a.\n• "Llevo 2 años viviendo aquí" ➔ Vivo qui DA due anni.\n• "¡No digas eso!" ➔ NON DIRE questo!'
    },
    theoreticalDossier: [
      {
        title: 'Cortesía Formal en Italia: "Dare del Lei"',
        content: 'Mientras el español usa "usted" (3.ª persona masculina o neutra), el italiano formal utiliza "Lei" (literalmente "Ella", con mayúscula tradicional), acompañado de verbos en 3.ª persona singular:\n\n• "Scusi, Signore, Lei è italiano?" (Disculpe, señor, ¿usted es italiano?).\n• En pasado con essere, para hombres suele concordar por sentido ("Lei è arrivato ieri, dottore?") o en femenino formal.\n• Para pasar al tuteo: "Possiamo darci del tu?" (¿Podemos tutearnos?).'
      }
    ],
    customTable: {
      title: 'Equivalencias Idiomáticas Español ➔ Italiano',
      subtitle: 'Estructuras cotidianas donde la traducción literal falla.',
      headers: ['Intención Comunicativa', 'Español', 'Italiano Nativo', 'Nota Clave'],
      rows: [
        ['Prohibición a "tú"', '¡No abras la ventana!', 'Non aprire la finestra!', 'NON + infinitivo'],
        ['Pasado inmediato', 'Acabo de comer', 'Ho appena mangiato', 'Auxiliar + appena + participio'],
        ['Duración continua', 'Llevo 2 horas esperando', 'Aspetto da due ore', 'Presente + DA'],
        ['Deseo / Ojalá', '¡Ojalá pudiera ir!', 'Magari potessi venire!', 'Magari + congiuntivo imperfetto'],
        ['Inminencia', 'Está a punto de llover', 'Sta per piovere', 'Stare per + infinitivo']
      ]
    },
    sentenceRayX: [
      {
        de: 'Sono appena uscito dall\'ufficio, tra dieci minuti sono da te!',
        es: 'Acabo de salir de la oficina, ¡en diez minutos estoy en tu casa!',
        breakdown: [
          { segment: 'Sono appena uscito', role: 'Acabar de salir (essere + appena)' },
          { segment: 'dall\'ufficio', role: 'da + l\' (salir de un lugar)' },
          { segment: 'tra dieci minuti', role: 'tra / fra = dentro de (tiempo futuro)' },
          { segment: 'da te', role: 'en tu casa / donde estás tú' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo le dices a un amigo "¡No te vayas todavía, acabo de preparar el café!"?',
        translation: '¡No te vayas todavía, acabo de preparar el café!',
        options: [
          'Non andare via ancora, ho appena fatto il caffè!',
          'Non vada via ancora, acabo di fare il caffè!',
          'Non vai via ancora, sono appena fatto il caffè!',
          'Non andate via, porto facendo il caffè!'
        ],
        correct: 0,
        explanation: 'Imperativo negativo de "tu" = non + infinitivo (Non andare via), y "acabar de hacer" = avere + appena + fatto.'
      },
      {
        question: '¿Cómo traduces "Llevo seis meses estudiando italiano"?',
        translation: 'Llevo seis meses estudiando italiano.',
        options: [
          'Studio l\'italiano da sei mesi.',
          'Porto sei mesi studiando italiano.',
          'Sto sei mesi a studiare l\'italiano.',
          'Ho sei mesi che studio italiano.'
        ],
        correct: 0,
        explanation: 'En italiano la acción que empezó en el pasado y continúa hoy se expresa con Presente + DA + duración.'
      }
    ]
  }
];

// 3. ENTRENADOR DE REFLEJOS DE 3 BOTONES: IL • LO • LA (FONOTÁCTICA & HETEROGENÉRICOS)
export const esItArticleGameList = [
  {
    id: 'it_ag1',
    article: 'lo',
    word: 'zaino',
    fullSentence: 'Lo zaino è pieno di libri.',
    plural: 'gli zaini',
    translation: 'la mochila (masc. en italiano + empieza por Z)',
    tips: 'Doble reto: en italiano "mochila" es MASCULINO y empieza por Z-, por lo que exige LO (plural GLI zaini).'
  },
  {
    id: 'it_ag2',
    article: 'il',
    word: 'fiore',
    fullSentence: 'Il fiore profuma di primavera.',
    plural: 'i fiori',
    translation: 'la flor (¡MASCULINO en italiano!)',
    tips: 'Heterogenérico clásico: en español es "la flor" (fem.), pero en italiano es MASCULINO: il fiore (plural: i fiori).'
  },
  {
    id: 'it_ag3',
    article: 'lo',
    word: 'specchio',
    fullSentence: 'Lo specchio del bagno è appannato.',
    plural: 'gli specchi',
    translation: 'el espejo (empieza por S + consonante)',
    tips: 'S + consonante ("s impura": sp-, st-, sc-, sf-, sv-) exige siempre LO en singular y GLI en plural.'
  },
  {
    id: 'it_ag4',
    article: 'il',
    word: 'latte',
    fullSentence: 'Prendo il latte caldo ogni mattina.',
    plural: 'i latti',
    translation: 'la leche (¡MASCULINO en italiano!)',
    tips: 'Heterogenérico vital: "la leche" en italiano es MASCULINO (il latte macchiato, il latte intero).'
  },
  {
    id: 'it_ag5',
    article: 'la',
    word: 'domenica',
    fullSentence: 'La domenica pranziamo tutti insieme.',
    plural: 'le domeniche',
    translation: 'el domingo (¡FEMENINO en italiano!)',
    tips: 'Todos los días de la semana son masculinos en italiano EXCEPTO el domingo: LA domenica!'
  },
  {
    id: 'it_ag6',
    article: 'lo',
    word: 'studente',
    fullSentence: 'Lo studente studia in biblioteca.',
    plural: 'gli studenti',
    translation: 'el estudiante (S + consonante ST-)',
    tips: 'Empieza por ST- ("s impura") ➔ LO studente / UNO studente / GLI studenti.'
  },
  {
    id: 'it_ag7',
    article: 'il',
    word: 'miele',
    fullSentence: 'Il miele di castagno è delizioso.',
    plural: 'i mieli',
    translation: 'la miel (¡MASCULINO en italiano!)',
    tips: 'Igual que il latte e il sale: en español es femenino (la miel), pero en italiano es MASCULINO (il miele).'
  },
  {
    id: 'it_ag8',
    article: 'il',
    word: 'sangue',
    fullSentence: 'Il sangue scorre nelle vene.',
    plural: 'i sangui',
    translation: 'la sangre (¡MASCULINO en italiano!)',
    tips: 'En español es "la sangre" (fem.), pero tanto en italiano (il sangue) como en portugués (o sangue) es MASCULINO.'
  },
  {
    id: 'it_ag9',
    article: 'lo',
    word: 'psicologo',
    fullSentence: 'Lo psicologo ascolta con attenzione.',
    plural: 'gli psicologi',
    translation: 'el psicólogo (grupo inicial PS-)',
    tips: 'Los grupos griegos PS- y PN- (lo pneumatico) exigen siempre el artículo LO (plural GLI).'
  },
  {
    id: 'it_ag10',
    article: 'la',
    word: 'tigre',
    fullSentence: 'La tigre corre nella giungla.',
    plural: 'le tigri',
    translation: 'el tigre (¡FEMENINO en italiano!)',
    tips: 'Sorpresa de género: "el tigre" en italiano es siempre gramaticalmente FEMENINO: la tigre (también la scimmia = el mono).'
  },
  {
    id: 'it_ag11',
    article: 'la',
    word: 'macchina',
    fullSentence: 'Ho parcheggiato la macchina qui vicino.',
    plural: 'le macchine',
    translation: 'el coche / el auto (femenino en italiano)',
    tips: 'En Italia para decir "el coche" se usa "la macchina" o "l\'auto" (de l\'automobile), ¡ambas FEMENINAS!'
  },
  {
    id: 'it_ag12',
    article: 'lo',
    word: 'zio',
    fullSentence: 'Lo zio di Giulia vive a Torino.',
    plural: 'gli zii',
    translation: 'el tío (empieza por Z-)',
    tips: 'Toda palabra masculina que empieza por Z lleva LO (lo zio, lo zucchero = el azúcar, lo zero).'
  },
  {
    id: 'it_ag13',
    article: 'il',
    word: 'sale',
    fullSentence: 'Mi passi il sale, per favore?',
    plural: 'i sali',
    translation: 'la sal (¡MASCULINO en italiano!)',
    tips: 'Cuidado en la mesa: nunca digas *la sale* (eso suena a "las salas"). La sal es MASCULINO: il sale!'
  },
  {
    id: 'it_ag14',
    article: 'lo',
    word: 'sciopero',
    fullSentence: 'Venerdì c\'è lo sciopero dei treni.',
    plural: 'gli scioperi',
    translation: 'la huelga (¡MASCULINO y empieza por SCI-!)',
    tips: 'Palabra esencial en Italia: "huelga" es masculino y empieza por sonido /ʃ/ (sc+i/e), que también exige LO!'
  },
  {
    id: 'it_ag15',
    article: 'la',
    word: 'mappa',
    fullSentence: 'Controlliamo la mappa della metropolitana.',
    plural: 'le mappe',
    translation: 'el mapa (¡FEMENINO en italiano!)',
    tips: 'En español "el mapa" es una excepción masculina en -a; en italiano es regularmente FEMENINO: la mappa.'
  },
  {
    id: 'it_ag16',
    article: 'il',
    word: 'problema',
    fullSentence: 'Qual è il problema principale?',
    plural: 'i problemi',
    translation: 'el problema (masculino griego en -ma, plural en -i)',
    tips: 'Palabras griegas en -ma (il problema, il sistema, il programma, il clima) son masculinas con consonante simple ➔ IL, y hacen plural en -I (i problemi).'
  },
  {
    id: 'it_ag17',
    article: 'lo',
    word: 'gnocco',
    fullSentence: 'Lo gnocco fritto è tipico dell\'Emilia.',
    plural: 'gli gnocchi',
    translation: 'el ñoqui (empieza por GN-)',
    tips: 'El dígrafo GN- (/ɲ/) exige siempre LO en singular y GLI en plural (gli gnocchi, nunca *i gnocchi*!).'
  },
  {
    id: 'it_ag18',
    article: 'la',
    word: 'chiave',
    fullSentence: 'Hai preso la chiave della porta?',
    plural: 'le chiavi',
    translation: 'la llave (sustantivo en -e femenino)',
    tips: 'Del latín clavis (CL- ➔ CHI-): la chiave (femenino), plural le chiavi.'
  },
  {
    id: 'it_ag19',
    article: 'lo',
    word: 'yogurt',
    fullSentence: 'A colazione mangio lo yogurt greco.',
    plural: 'gli yogurt',
    translation: 'el yogur (empieza por semiconsonante Y-)',
    tips: 'Las palabras masculinas que comienzan con Y o X exigen LO y plural GLI (lo yogurt ➔ gli yogurt).'
  },
  {
    id: 'it_ag20',
    article: 'la',
    word: 'stazione',
    fullSentence: 'La stazione centrale è qui vicino.',
    plural: 'le stazioni',
    translation: 'la estación (en femenino NO cambia por ST-!)',
    tips: '¡Trampa clásica! La regla de "s + consonante" SOLO afecta al masculino (lo studente). En femenino SIEMPRE es LA (la stazione, la strada, la scuola).'
  },
  {
    id: 'it_ag21',
    article: 'il',
    word: 'tavolo',
    fullSentence: 'Abbiamo prenotato il tavolo per quattro.',
    plural: 'i tavoli',
    translation: 'la mesa (mueble, masculino en italiano)',
    tips: 'El mueble físico es "il tavolo" (masc.), mientras que la mesa puesta para comer es "la tavola" (A tavola!).'
  },
  {
    id: 'it_ag22',
    article: 'la',
    word: 'mano',
    fullSentence: 'Dammi la mano per attraversare.',
    plural: 'le mani',
    translation: 'la mano (femenino terminado en -o)',
    tips: 'Igual que en español, termina en -o pero es femenino singular (la mano) y pluraliza en -i (le mani).'
  },
  {
    id: 'it_ag23',
    article: 'lo',
    word: 'zucchero',
    fullSentence: 'Prendo il caffè amaro, senza lo zucchero.',
    plural: 'gli zuccheri',
    translation: 'el azúcar (empieza por Z-)',
    tips: 'Comienza por Z- ➔ LO zucchero (un cucchiaino di zucchero).'
  },
  {
    id: 'it_ag24',
    article: 'la',
    word: 'scimmia',
    fullSentence: 'La scimmia salta tra i rami.',
    plural: 'le scimmie',
    translation: 'el mono / simio (¡FEMENINO en italiano!)',
    tips: 'En italiano "mono" es femenino (la scimmia), y en jerga juvenil "avere la scimmia" significa estar obsesionado o con antojo enorme de algo.'
  }
];

// 4. CATEGORÍAS Y LÉXICO SRS CONTRASTIVO (ES ➔ IT)
export const esItVocabularyCategories = [
  { id: 'all', name: 'Todo el Léxico', icon: 'Layers' },
  { id: 'bar_cibo', name: '☕ Bar, Trattoria & Comida', icon: 'Coffee' },
  { id: 'viaggi', name: '🚆 Trenitalia & Movilidad', icon: 'Plane' },
  { id: 'casa', name: '🏠 Casa, Alquiler & Ciudad', icon: 'Home' },
  { id: 'lavoro', name: '💼 Trabajo & Trámites', icon: 'Briefcase' },
  { id: 'salute', name: '🩺 Salud & Cuerpo', icon: 'HeartPulse' },
  { id: 'vita_vera', name: '🗣️ Italiano Vivo & Expresiones', icon: 'MessageCircle' },
];

export const esItVocabularyList = [
  {
    id: 'it_v1',
    article: 'lo',
    word: 'scontrino',
    plural: 'gli scontrini',
    translation: 'el ticket / recibo de caja (para pagar en el bar)',
    category: 'bar_cibo',
    exampleDe: 'In molti bar italiani devi fare prima lo scontrino alla cassa.',
    exampleEs: 'En muchos bares italianos debes pagar primero el ticket en la caja.',
    tips: 'Ritual de bar en Italia: primero pagas en "la cassa", llevas "lo scontrino" a la barra y pides tu espresso.'
  },
  {
    id: 'it_v2',
    article: 'il',
    word: 'conto',
    plural: 'i conti',
    translation: 'la cuenta (en restaurante, masculino en IT)',
    category: 'bar_cibo',
    exampleDe: 'Scusi, ci porta il conto, per favore?',
    exampleEs: 'Disculpe, ¿nos trae la cuenta, por favor?',
    tips: 'En el restaurante es masculino: "il conto" (y "il coperto" es el cargo fijo por pan y servicio de mesa).'
  },
  {
    id: 'it_v3',
    article: 'la',
    word: 'prenotazione',
    plural: 'le prenotazioni',
    translation: 'la reserva (hotel, restaurante, tren)',
    category: 'viaggi',
    exampleDe: 'Ho una prenotazione a nome di Daniel per le venti.',
    exampleEs: 'Tengo una reserva a nombre de Daniel para las ocho.',
    tips: 'No digas *riserva* para un restaurante u hotel: el verbo estándar es "prenotare" ➔ la prenotazione.'
  },
  {
    id: 'it_v4',
    article: 'il',
    word: 'binario',
    plural: 'i binari',
    translation: 'el andén / la vía del tren',
    category: 'viaggi',
    exampleDe: 'Il treno Frecciarossa per Firenze parte dal binario sette.',
    exampleEs: 'El tren Frecciarossa hacia Florencia sale del andén siete.',
    tips: 'Frase célebre de las estaciones italianas: "Allontanarsi dalla linea gialla!" (Alejarse de la línea amarilla).'
  },
  {
    id: 'it_v5',
    article: 'la',
    word: 'coincidenza',
    plural: 'le coincidenze',
    translation: 'el transbordo / conexión de tren o vuelo',
    category: 'viaggi',
    exampleDe: 'Ho perso la coincidenza a Bologna per cinque minuti.',
    exampleEs: 'Perdí la conexión en Bolonia por cinco minutos.',
    tips: 'Además de casualidad, en transporte significa conexión o enlace.'
  },
  {
    id: 'it_v6',
    article: 'l\'',
    word: 'affitto',
    plural: 'gli affitti',
    translation: 'el alquiler (de piso o habitación)',
    category: 'casa',
    exampleDe: 'Quanto paghi d\'affitto al mese spese incluse?',
    exampleEs: '¿Cuánto pagas de alquiler al mes con gastos incluidos?',
    tips: 'Para vivienda se usa "affittare / prendere in affitto"; para coches o bicis se usa "noleggiare" (il noleggio).'
  },
  {
    id: 'it_v7',
    article: 'la',
    word: 'caparra',
    plural: 'le caparre',
    translation: 'la fianza / señal de depósito',
    category: 'casa',
    exampleDe: 'Il proprietario chiede due mensilità di caparra.',
    exampleEs: 'El propietario pide dos mensualidades de fianza.',
    tips: 'También llamada "deposito cauzionale" en contratos de arrendamiento.'
  },
  {
    id: 'it_v8',
    article: 'il',
    word: 'coinquilino',
    plural: 'i coinquilini',
    translation: 'el compañero de piso',
    category: 'casa',
    exampleDe: 'Vado molto d\'accordo con i miei coinquilini.',
    exampleEs: 'Me llevo muy bien con mis compañeros de piso.',
    tips: 'Expresión clave asociada: "andare d\'accordo con qualcuno" = llevarse bien con alguien.'
  },
  {
    id: 'it_v9',
    article: 'la',
    word: 'chiacchierata',
    plural: 'le chiacchierate',
    translation: 'la charla amena / conversación distendida',
    category: 'vita_vera',
    exampleDe: 'Facciamo quattro chiacchiere davanti a uno spritz!',
    exampleEs: '¡Echemos una buena charla frente a un spritz!',
    tips: 'CHIA- se pronuncia /kja/ (en italiano CH + I/E siempre suena /k/, nunca como la CH española).'
  },
  {
    id: 'it_v10',
    article: 'la',
    word: 'passeggiata',
    plural: 'le passeggiate',
    translation: 'el paseo / la caminata vespertina',
    category: 'vita_vera',
    exampleDe: 'Dopo cena facciamo una passeggiata in centro.',
    exampleEs: 'Después de cenar damos un paseo por el centro.',
    tips: 'Institución cultural italiana al atardecer: "fare una passeggiata" o "fare due passi".'
  },
  {
    id: 'it_v11',
    article: 'il',
    word: 'codice fiscale',
    plural: 'i codici fiscali',
    translation: 'el número de identificación fiscal (imprescindible en Italia)',
    category: 'lavoro',
    exampleDe: 'Senza il codice fiscale non puoi firmare un contratto in Italia.',
    exampleEs: 'Sin el codice fiscale no puedes firmar un contrato en Italia.',
    tips: 'El equivalente italiano al NIE/RUT/DNI fiscal: alfanumérico de 16 caracteres.'
  },
  {
    id: 'it_v12',
    article: 'lo',
    word: 'stipendio',
    plural: 'gli stipendi',
    translation: 'el sueldo / salario mensual',
    category: 'lavoro',
    exampleDe: 'Lo stipendio viene accreditato il ventisette del mese.',
    exampleEs: 'El sueldo se abona el día veintisiete del mes.',
    tips: 'Empieza por ST- ➔ LO stipendio (no confundir con estipendio arcaico en español).'
  },
  {
    id: 'it_v13',
    article: 'la',
    word: 'riunione',
    plural: 'le riunioni',
    translation: 'la reunión de trabajo',
    category: 'lavoro',
    exampleDe: 'Ho una riunione alle dieci, ti richiamo appena finisco.',
    exampleEs: 'Tengo una reunión a las diez, te devuelvo la llamada apenas termine.',
    tips: 'Verbo muy útil: "richiamare" = devolver la llamada.'
  },
  {
    id: 'it_v14',
    article: 'il',
    word: 'raffreddore',
    plural: 'i raffreddori',
    translation: 'el resfriado / constipado',
    category: 'salute',
    exampleDe: 'Ho preso un brutto raffreddore ieri sera.',
    exampleEs: 'Ayer por la noche pillé un fuerte resfriado.',
    tips: '¡Jamás digas "sono costipato" en Italia! "Costipato" significa estreñido; resfriado es "raffreddato / avere il raffreddore".'
  },
  {
    id: 'it_v15',
    article: 'il',
    word: 'mal di testa',
    plural: 'i mal di testa',
    translation: 'el dolor de cabeza',
    category: 'salute',
    exampleDe: 'Ho un forte mal di testa, hai una pastiglia?',
    exampleEs: 'Tengo un fuerte dolor de cabeza, ¿tienes una pastilla?',
    tips: 'Estructura fija para dolores corporales: mal di testa, mal di gola (garganta), mal di pancia, mal di schiena (espalda).'
  },
  {
    id: 'it_v16',
    article: 'la',
    word: 'ricetta',
    plural: 'le ricette',
    translation: 'la receta (médica o de cocina)',
    category: 'salute',
    exampleDe: 'Per questo farmaco ci vuole la ricetta medica.',
    exampleEs: 'Para este medicamento hace falta receta médica.',
    tips: 'Observa el uso natural de "ci vuole" (hace falta / se necesita).'
  },
  {
    id: 'it_v17',
    article: 'la',
    word: 'forchetta',
    plural: 'le forchette',
    translation: 'el tenedor (femenino en italiano)',
    category: 'bar_cibo',
    exampleDe: 'Gli spaghetti si arrotolano solo con la forchetta, senza cucchiaio!',
    exampleEs: 'Los espaguetis se enrollan solo con el tenedor, ¡sin cuchara!',
    tips: 'Cubiertos esenciales: la forchetta (tenedor), il coltello (cuchillo), il cucchiaio (cuchara), il tovagliolo (servilleta).'
  },
  {
    id: 'it_v18',
    article: 'il',
    word: 'bicchiere',
    plural: 'i bicchieri',
    translation: 'el vaso / la copa',
    category: 'bar_cibo',
    exampleDe: 'Posso avere un bicchiere d\'acqua naturale, per favore?',
    exampleEs: '¿Me puede dar un vaso de agua sin gas, por favor?',
    tips: 'En Italia siempre te preguntarán: "Naturale o frizzante?" (¿sin gas o con gas?). "Il vaso" es un jarrón de flores!'
  },
  {
    id: 'it_v19',
    article: 'la',
    word: 'voglia',
    plural: 'le voglie',
    translation: 'las ganas / el deseo (avere voglia di...)',
    category: 'vita_vera',
    exampleDe: 'Stasera non ho voglia di cucinare, ordiniamo una pizza?',
    exampleEs: 'Esta noche no tengo ganas de cocinar, ¿pedimos una pizza?',
    tips: 'GLI se pronuncia como la LL palatal suave /ʎ/: "avere voglia di + infinitivo" = tener ganas de.'
  },
  {
    id: 'it_v20',
    article: 'il',
    word: 'ritardo',
    plural: 'i ritardi',
    translation: 'el retraso (essere in ritardo = llegar tarde)',
    category: 'viaggi',
    exampleDe: 'Scusa, sono in ritardo di dieci minuti per il traffico!',
    exampleEs: '¡Perdona, llego diez minutos tarde por el tráfico!',
    tips: 'En italiano no "llegas tarde", sino que "estás en retraso" (essere in ritardo) o "en adelanto" (essere in anticipo).'
  },
  {
    id: 'it_v21',
    article: 'il',
    word: 'quartiere',
    plural: 'i quartieri',
    translation: 'el barrio',
    category: 'casa',
    exampleDe: 'Trastevere è il mio quartiere preferito di Roma.',
    exampleEs: 'Trastevere es mi barrio favorito de Roma.',
    tips: 'No confundas con *il barro* (lodo es "il fango"): barrio en italiano es "il quartiere" o "il rione".'
  },
  {
    id: 'it_v22',
    article: 'la',
    word: 'spesa',
    plural: 'le spese',
    translation: 'la compra del supermercado (fare la spesa)',
    category: 'casa',
    exampleDe: 'Vado al supermercato a fare la spesa per la settimana.',
    exampleEs: 'Voy al supermercado a hacer la compra para la semana.',
    tips: 'Distinción clave: "fare la spesa" = compra de alimentos/supermercado; "fare shopping / fare acquisti" = comprar ropa o caprichos.'
  },
  {
    id: 'it_v23',
    article: 'la',
    word: 'bella figura',
    plural: 'le belle figure',
    translation: 'quedar muy bien / causar excelente impresión social',
    category: 'vita_vera',
    exampleDe: 'Se porti una bottiglia di vino a cena, fai sempre bella figura.',
    exampleEs: 'Si llevas una botella de vino a la cena, siempre quedas genial.',
    tips: 'Concepto sociológico central en Italia: "fare bella figura" vs. su opuesto temido "fare una figuraccia" (hacer el ridículo).'
  },
  {
    id: 'it_v24',
    article: 'il',
    word: 'preventivo',
    plural: 'i preventivi',
    translation: 'el presupuesto / cotización previa',
    category: 'lavoro',
    exampleDe: 'Ti invio il preventivo aggiornato entro stasera.',
    exampleEs: 'Te envío el presupuesto actualizado antes de esta noche.',
    tips: 'Observa la preposición "entro" = antes de / a más tardar ("entro venerdì").'
  }
];

// 5. SPRINTS DIARIOS DE 7 PALABRAS (ES ➔ IT)
export const esItDailySprints = [
  {
    id: 'sprint_it_1',
    dayNumber: 1,
    title: '☕ Día 1: El Ritual del Bar Italiano',
    description: 'Las 7 palabras clave para pedir café, cornetto y agua como un romano o milanés.',
    words: [
      { id: 'sit1', article: 'il', word: 'cornetto', plural: 'i cornetti', translation: 'el cruasán italiano (en el norte: la brioche)', exampleDe: 'Un cappuccino e un cornetto alla crema, per favore.', exampleEs: 'Un capuchino y un cruasán de crema, por favor.' },
      { id: 'sit2', article: 'lo', word: 'scontrino', plural: 'gli scontrini', translation: 'el ticket de caja', exampleDe: 'Si paga prima alla cassa per lo scontrino.', exampleEs: 'Se paga primero en la caja por el ticket.' },
      { id: 'sit3', article: 'il', word: 'bancone', plural: 'i banconi', translation: 'la barra del bar (más barato que en mesa)', exampleDe: 'Prendiamo un caffè veloce al bancone.', exampleEs: 'Tomamos un café rápido en la barra.' },
      { id: 'sit4', article: 'il', word: 'bicchiere', plural: 'i bicchieri', translation: 'el vaso', exampleDe: 'Un bicchiere d\'acqua frizzante, grazie.', exampleEs: 'Un vaso de agua con gas, gracias.' },
      { id: 'sit5', article: 'lo', word: 'zucchero', plural: 'gli zuccheri', translation: 'el azúcar', exampleDe: 'Il vero espresso lo bevo senza zucchero.', exampleEs: 'El verdadero espresso lo bebo sin azúcar.' },
      { id: 'sit6', article: 'il', word: 'conto', plural: 'i conti', translation: 'la cuenta', exampleDe: 'Possiamo avere il conto?', exampleEs: '¿Nos puede traer la cuenta?' },
      { id: 'sit7', article: 'il', word: 'coperto', plural: 'i coperti', translation: 'el cubierto / servicio de pan y mesa', exampleDe: 'Il coperto costa due euro a persona.', exampleEs: 'El servicio de mesa cuesta dos euros por persona.' }
    ]
  },
  {
    id: 'sprint_it_2',
    dayNumber: 2,
    title: '🚆 Día 2: Trenitalia & Estaciones',
    description: 'Domina los trenes regionales y de alta velocidad sin multas ni confusiones.',
    words: [
      { id: 'sit8', article: 'il', word: 'binario', plural: 'i binari', translation: 'el andén / la vía', exampleDe: 'Da quale binario parte il treno per Venezia?', exampleEs: '¿De qué andén sale el tren hacia Venecia?' },
      { id: 'sit9', article: 'il', word: 'biglietto', plural: 'i biglietti', translation: 'el billete / pasaje', exampleDe: 'Ricordati di convalidare il biglietto regionale!', exampleEs: '¡Acuérdate de validar el billete regional!' },
      { id: 'sit10', article: 'la', word: 'coincidenza', plural: 'le coincidenze', translation: 'el transbordo / conexión', exampleDe: 'Abbiamo dieci minuti per la coincidenza.', exampleEs: 'Tenemos diez minutos para el transbordo.' },
      { id: 'sit11', article: 'il', word: 'ritardo', plural: 'i ritardi', translation: 'el retraso', exampleDe: 'Il treno porta quindici minuti di ritardo.', exampleEs: 'El tren lleva quince minutos de retraso.' },
      { id: 'sit12', article: 'lo', word: 'sciopero', plural: 'gli scioperi', translation: 'la huelga', exampleDe: 'Domani c\'è sciopero dei mezzi pubblici.', exampleEs: 'Mañana hay huelga del transporte público.' },
      { id: 'sit13', article: 'la', word: 'valigia', plural: 'le valigie', translation: 'la maleta', exampleDe: 'Dove posso lasciare la valigia?', exampleEs: '¿Dónde puedo dejar la maleta?' },
      { id: 'sit14', article: 'l\'', word: 'uscita', plural: 'le uscite', translation: 'la salida (¡de uscire, no salire!)', exampleDe: 'L\'uscita verso piazza Garibaldi è a destra.', exampleEs: 'La salida hacia plaza Garibaldi está a la derecha.' }
    ]
  },
  {
    id: 'sprint_it_3',
    dayNumber: 3,
    title: '👻 Día 3: Los 7 Falsos Amigos Críticos',
    description: 'Siete palabras idénticas al español que significan algo completamente distinto.',
    words: [
      { id: 'sit15', article: 'il', word: 'burro', plural: 'i burri', translation: 'la mantequilla (burro animal = l\'asino)', exampleDe: 'Pasta in bianco con burro e parmigiano.', exampleEs: 'Pasta blanca con mantequilla y parmesano.' },
      { id: 'sit16', article: 'il', word: 'caldo', plural: 'i caldi', translation: 'el calor (caldo de sopa = il brodo)', exampleDe: 'Oggi fa davvero molto caldo!', exampleEs: '¡Hoy hace de verdad mucho calor!' },
      { id: 'sit17', article: 'la', word: 'camera', plural: 'le camere', translation: 'la habitación / dormitorio (cámara = fotocamera)', exampleDe: 'La mia camera è molto luminosa.', exampleEs: 'Mi habitación es muy luminosa.' },
      { id: 'sit18', article: 'l\'', word: 'officina', plural: 'le officine', translation: 'el taller mecánico (oficina = l\'ufficio)', exampleDe: 'Ho portato la macchina in officina.', exampleEs: 'Llevé el coche al taller mecánico.' },
      { id: 'sit19', article: 'la', word: 'fattoria', plural: 'le fattorie', translation: 'la granja rural (fábrica = la fabbrica)', exampleDe: 'Compriamo il formaggio in una fattoria toscana.', exampleEs: 'Compramos el queso en una granja toscana.' },
      { id: 'sit20', article: 'l\'', word: 'aceto', plural: 'gli aceti', translation: 'el vinagre (aceite = l\'olio!)', exampleDe: 'Insalata con olio extravergine e aceto balsamico.', exampleEs: 'Ensalada con aceite virgen extra y vinagre balsámico.' },
      { id: 'sit21', article: 'la', word: 'borsa', plural: 'le borse', translation: 'el bolso / beca (la borsa di studio)', exampleDe: 'Ho lasciato il telefono nella borsa.', exampleEs: 'Dejé el teléfono en el bolso.' }
    ]
  },
  {
    id: 'sprint_it_4',
    dayNumber: 4,
    title: '🏠 Día 4: Casa, Piso & Convivencia',
    description: 'Vocabulario esencial para alquilar en Bolonia, Milán o Roma.',
    words: [
      { id: 'sit22', article: 'l\'', word: 'appartamento', plural: 'gli appartamenti', translation: 'el piso / departamento', exampleDe: 'Cerco un appartamento vicino al metrò.', exampleEs: 'Busco un piso cerca del metro.' },
      { id: 'sit23', article: 'la', word: 'stanza singola', plural: 'le stanze singole', translation: 'la habitación individual', exampleDe: 'Affitto una stanza singola a studenti o lavoratori.', exampleEs: 'Alquilo habitación individual a estudiantes o trabajadores.' },
      { id: 'sit24', article: 'il', word: 'coinquilino', plural: 'i coinquilini', translation: 'el compañero de piso', exampleDe: 'I miei coinquilini cucinano benissimo.', exampleEs: 'Mis compañeros de piso cocinan genial.' },
      { id: 'sit25', article: 'le', word: 'bollette', plural: 'le bollette', translation: 'las facturas de luz, agua y gas', exampleDe: 'Le bollette di luce e gas sono escluse.', exampleEs: 'Las facturas de luz y gas están excluidas.' },
      { id: 'sit26', article: 'il', word: 'piano', plural: 'i piani', translation: 'el piso / la planta de un edificio', exampleDe: 'Abito al terzo piano senza ascensore.', exampleEs: 'Vivo en el tercer piso sin ascensor.' },
      { id: 'sit27', article: 'la', word: 'spesa', plural: 'le spese', translation: 'la compra del súper', exampleDe: 'Chi fa la spesa oggi pomeriggio?', exampleEs: '¿Quién hace la compra hoy por la tarde?' },
      { id: 'sit28', article: 'la', word: 'chiave', plural: 'le chiavi', translation: 'la llave', exampleDe: 'Hai chiuso la porta a chiave?', exampleEs: '¿Cerraste la puerta con llave?' }
    ]
  },
  {
    id: 'sprint_it_5',
    dayNumber: 5,
    title: '🥂 Día 5: Aperitivo, Vida Social & Amigos',
    description: 'Expresiones genuinas para socializar a las 19:00 en Italia.',
    words: [
      { id: 'sit29', article: 'l\'', word: 'aperitivo', plural: 'gli aperitivi', translation: 'el aperitivo vespertino antes de cenar', exampleDe: 'Ci vediamo per un aperitivo alle sette?', exampleEs: '¿Nos vemos para un aperitivo a las siete?' },
      { id: 'sit30', article: 'il', word: 'tagliere', plural: 'i taglieri', translation: 'la tabla de quesos y embutidos', exampleDe: 'Prendiamo un tagliere misto da dividere.', exampleEs: 'Pedimos una tabla mixta para compartir.' },
      { id: 'sit31', article: 'il', word: 'brindisi', plural: 'i brindisi', translation: 'el brindis (Cin cin! / Alla nostra!)', exampleDe: 'Facciamo un brindisi alla nostra amicizia!', exampleEs: '¡Hagamos un brindis por nuestra amistad!' },
      { id: 'sit32', article: 'la', word: 'serata', plural: 'le serate', translation: 'la velada / la noche de salida', exampleDe: 'Grazie per la bellissima serata!', exampleEs: '¡Gracias por la bellísima velada!' },
      { id: 'sit33', article: 'la', word: 'passeggiata', plural: 'le passeggiate', translation: 'el paseo', exampleDe: 'Andiamo a fare una passeggiata lungo il fiume.', exampleEs: 'Vamos a dar un paseo junto al río.' },
      { id: 'sit34', article: 'la', word: 'voglia', plural: 'le voglie', translation: 'las ganas', exampleDe: 'Ho tanta voglia di rivederti presto.', exampleEs: 'Tengo muchas ganas de volver a verte pronto.' },
      { id: 'sit35', article: 'la', word: 'figuraccia', plural: 'le figuracce', translation: 'el papelón / quedar mal', exampleDe: 'Ho dimenticato il suo nome, che figuraccia!', exampleEs: 'Olvidé su nombre, ¡qué papelón!' }
    ]
  }
];

// 6. PUZZLES DE SINTAXIS ORACIONAL (ES ➔ IT)
export const esItSentencePuzzles = [
  {
    id: 'sp_it1',
    category: 'Passato Prossimo con ESSERE',
    translation: 'Ayer Giulia fue a Florencia en tren.',
    tokens: ['Ieri', 'Giulia', 'è', 'andata', 'a', 'Firenze', 'in', 'treno.'],
    hint: 'Andare exige el auxiliar "è" + participio femenino "andata" + ciudad con "a".',
    grammarFocus: 'Auxiliar essere y concordancia de género femenino (-a).'
  },
  {
    id: 'sp_it2',
    category: 'Partícula Partitiva NE',
    translation: '¿Cuántos cafés tomáis? — Tomamos dos, gracias.',
    tokens: ['Ne', 'prendiamo', 'due,', 'grazie.'],
    hint: 'La partícula NE va justo antes del verbo conjugado para sustituir "di caffè".',
    grammarFocus: 'Obligatoriedad de NE ante cantidades sin sustantivo.'
  },
  {
    id: 'sp_it3',
    category: 'Posesión Idiomática (Ce l\'ho)',
    translation: '¿Tienes las llaves? — Sí, las tengo en la mochila.',
    tokens: ['Sì,', 'ce', 'le', 'ho', 'nello', 'zaino.'],
    hint: 'ci ➔ ce ante "le" + ho + nello (in + lo) zaino.',
    grammarFocus: 'Combinación pronominal ce le ho + preposición articulada nello.'
  },
  {
    id: 'sp_it4',
    category: 'Congiuntivo de Opinión',
    translation: 'Creo que esta película es verdaderamente bella.',
    tokens: ['Credo', 'che', 'questo', 'film', 'sia', 'proprio', 'bello.'],
    hint: 'Credere che exige congiuntivo (sia), y "film" es masculino en italiano (questo film bello).',
    grammarFocus: 'Congiuntivo tras verbo de creencia + género masculino de film.'
  },
  {
    id: 'sp_it5',
    category: 'Parentesco vs. Objeto con Posesivo',
    translation: 'Mi hermano ha aparcado mi coche cerca.',
    tokens: ['Mio', 'fratello', 'ha', 'parcheggiato', 'la', 'mia', 'macchina', 'qui', 'vicino.'],
    hint: 'Parentesco singular SIN artículo (Mio fratello), objeto común CON artículo (la mia macchina).',
    grammarFocus: 'Contraste de artículo ante posesivos italianos.'
  },
  {
    id: 'sp_it6',
    category: 'Duración Continua (Presente + DA)',
    translation: 'Llevo tres años viviendo y trabajando en Milán.',
    tokens: ['Vivo', 'e', 'lavoro', 'a', 'Milano', 'da', 'tre', 'anni.'],
    hint: 'Presente indicativo + ciudad con "a" + "da" para duración abierta.',
    grammarFocus: 'Sustitución de "llevar + gerundio" por Presente + da.'
  },
  {
    id: 'sp_it7',
    category: 'Imperativo Negativo & Inmediatez',
    translation: '¡No te preocupes, acabo de resolver el problema!',
    tokens: ['Non', 'ti', 'preoccupare,', 'ho', 'appena', 'risolto', 'il', 'problema!'],
    hint: 'Non + ti + infinitivo (preoccupare), y ho + appena + participio irregular risolto.',
    grammarFocus: 'Imperativo negativo con infinitivo + passato immediato con appena.'
  },
  {
    id: 'sp_it8',
    category: 'Futuro Temporal con QUANDO',
    translation: 'Cuando llegues a casa esta noche, escríbeme.',
    tokens: ['Quando', 'arriverai', 'a', 'casa', 'stasera,', 'scrivimi!'],
    hint: 'Tras "quando" futuro, el italiano usa futuro simple (arriverai), no congiuntivo.',
    grammarFocus: 'Futuro indicativo en subordinadas temporales futuras.'
  }
];

// 7. LABORATORIO ANTI-ITAÑOL (PARA YODA-SYNTAX TRAINER EN ES ➔ IT)
export const esItSyntaxStory = {
  title: 'El Espejismo del "Itañol": Por qué parecerse un 82% es un arma de doble filo',
  subtitle: 'Cómo transformar la intuición hispana en italiano cristalino y elegante',
  year: 'Filología Contrastiva Románica',
  protagonists: 'Dante Alighieri, Italo Calvino y el viajero hispanohablante en Italia',
  article: 'Ningún idioma del planeta ofrece al hispanohablante una recompensa auditiva tan inmediata como el italiano: desde el primer día comprendes carteles, menús y conversaciones enteras.\n\nPero esa transparencia crea la trampa del "itañol": el cerebro asume que basta cambiar "-ción" por "-zione", usar "haber" para todos los pasados (*ho andato*), omitir las partículas "ci" y "ne" (*ho due fratelli*), poner indicativo tras "creo que" (*credo che è vero*) o usar subjuntivo tras "cuando" futuro (*quando arrivi domani*).\n\nEn este laboratorio verás frases reales de "itañol" que los hispanohablantes producen a diario y aprenderás a diagnosticar la regla exacta violada para reconstruir el italiano auténtico.'
};

export const esItSyntaxQuotesList = [
  {
    id: 'it-lab-1',
    yodaGerman: 'Ieri ho andato al centro e mi ho svegliato tardi.',
    standardGerman: 'Ieri sono andato in centro e mi sono svegliato tardi.',
    alternativeStandard: 'Ieri mi sono svegliato tardi e sono andato in centro.',
    spanishMeaning: 'Ayer fui al centro y me desperté tarde.',
    context: 'Doble calco del auxiliar español "he ido / me he despertado"',
    badge: 'Essere Obligatorio',
    brokenRule: 'Uso hispanizante de AVERE en verbos de movimiento y reflexivos',
    syntaxDiagnosis: 'En italiano tanto "andare" (movimiento direccional) como todos los reflexivos ("svegliarsi") exigen ESSERE y concordancia del participio. Además, "ir al centro" se dice idiomáticamente "andare IN centro".',
    explanation: '¡Exacto! Sono andato + in centro + mi sono svegliato: cero rastro de itañol.',
    wrongOptions: [
      { text: 'Ieri ho andato in centro e mi sono svegliato tardi.', explanation: 'Incorrecto: "andare" jamás lleva el auxiliar avere.' },
      { text: 'Ieri sono andato al centro e mi ho svegliato tardi.', explanation: 'Incorrecto: los reflexivos siempre exigen essere ("mi sono"), nunca avere.' }
    ]
  },
  {
    id: 'it-lab-2',
    yodaGerman: 'Quanti fratelli hai? — Ho due, e vivono in Roma.',
    standardGerman: 'Quanti fratelli hai? — Ne ho due, e vivono a Roma.',
    alternativeStandard: 'Ne ho due, e abitano a Roma.',
    spanishMeaning: '¿Cuántos hermanos tienes? — Tengo dos, y viven en Roma.',
    context: 'Omisión de la partícula partitiva NE + preposición de ciudad errónea',
    badge: 'Partícula NE & Geografía',
    brokenRule: 'Falta de NE ante numeral sin sustantivo + "in" en vez de "a" con ciudad',
    syntaxDiagnosis: 'Decir *"Ho due"* suena mutilado en italiano: es obligatorio insertar "NE" (= de ellos). Además, las ciudades italianas llevan siempre la preposición A (a Roma), reservando IN para países y regiones (in Italia, nel Lazio).',
    explanation: '¡Brillante! "Ne ho due" + "a Roma" es italiano 100% nativo.',
    wrongOptions: [
      { text: 'Li ho due, e vivono a Roma.', explanation: 'Incorrecto: para una parte o cantidad indefinida se usa NE, no el pronombre directo "li".' },
      { text: 'Ne ho due, e vivono in Roma.', explanation: 'Incorrecto: las ciudades van siempre con la preposición A ("a Roma"), no con "in".' }
    ]
  },
  {
    id: 'it-lab-3',
    yodaGerman: 'Credo che Marco ha ragione, quando venga glielo dico.',
    standardGerman: 'Credo che Marco abbia ragione; quando verrà glielo dirò.',
    alternativeStandard: 'Penso che Marco abbia ragione; quando arriverà glielo dirò.',
    spanishMeaning: 'Creo que Marco tiene razón; cuando venga se lo digo.',
    context: 'El gran cruce modal entre español e italiano',
    badge: 'Cruce Congiuntivo / Futuro',
    brokenRule: 'Indicativo tras "credo che" y subjuntivo hispánico tras "quando"',
    syntaxDiagnosis: '¡Los modos están exactamente al revés del español! "Credo che" exige congiuntivo ("abbia"), mientras que "quando" con sentido futuro prohíbe el subjuntivo y pide futuro ("quando verrà"). Y observa "gli + lo ➔ glielo" en una sola palabra!',
    explanation: '¡Maestría total! Dominaste el doble cruce modal más difícil entre español e italiano.',
    wrongOptions: [
      { text: 'Credo che Marco ha ragione; quando verrà glielo dirò.', explanation: 'Incorrecto: "Credo che" exige el congiuntivo "abbia" en italiano estándar.' },
      { text: 'Credo che Marco abbia ragione; quando venga se lo dirò.', explanation: 'Incorrecto: tras "quando" no se usa subjuntivo y "se lo" en italiano es "glielo"!' }
    ]
  },
  {
    id: 'it-lab-4',
    yodaGerman: 'La mia sorella ha salito del treno molto imbarazzata per la febbre.',
    standardGerman: 'Mia sorella è scesa dal treno con un brutto raffreddore.',
    alternativeStandard: 'Mia sorella è uscita dalla stazione molto stanca per la febbre.',
    spanishMeaning: 'Mi hermana bajó/salió del tren muy constipada/resfriada.',
    context: 'Acumulación de trampas: posesivo familiar + salire + imbarazzata',
    badge: 'Falsos Amigos & Familia',
    brokenRule: 'Artículo ante "sorella" singular + "salire" significa SUBIR (no salir)',
    syntaxDiagnosis: '1) Parentesco singular nunca lleva artículo ("Mia sorella", no *La mia sorella*). 2) "Salire" significa SUBIR; salir es "uscire" y bajar del tren es "scendere dal treno" (con essere!). 3) "Imbarazzata" es avergonzada (no embarazada ni constipada).',
    explanation: '¡Perfecto! Mia sorella (sin artículo) + è scesa dal treno (con essere y preposición articulada dal).',
    wrongOptions: [
      { text: 'La mia sorella è uscita del treno raffreddata.', explanation: 'Incorrecto: "sorella" en singular no lleva artículo con posesivo, y "del" debería ser "dal" (origen).' },
      { text: 'Mia sorella ha uscito dal treno.', explanation: 'Incorrecto: uscire y scendere exigen el auxiliar essere ("è uscita / è scesa").' }
    ]
  },
  {
    id: 'it-lab-5',
    yodaGerman: 'Porto due ore aspettando nel bar, non parli con nessuno!',
    standardGerman: 'Aspetto al bar da due ore, non parlare con nessuno!',
    alternativeStandard: 'Sono qui al bar da due ore, non dire niente a nessuno!',
    spanishMeaning: 'Llevo dos horas esperando en el bar, ¡no hables con nadie!',
    context: 'Calco de "llevar + gerundio" e imperativo negativo hispánico',
    badge: 'Duración & Imperativo',
    brokenRule: '"Portare" no expresa duración temporal; imperativo negativo de "tu" usa infinitivo',
    syntaxDiagnosis: '"Portare" solo significa llevar físicamente un objeto o prenda. Para duración continua hasta el presente se usa Presente + DA ("Aspetto da due ore"). Y el imperativo negativo para "tu" se construye con NON + INFINITIVO ("Non parlare!").',
    explanation: '¡Impecable! Presente + da para duración continua y non + infinitivo para el imperativo negativo.',
    wrongOptions: [
      { text: 'Sto due ore aspettando nel bar, non parlare!', explanation: 'Incorrecto: no se usa stare + duración + gerundio para "llevar X tiempo haciendo algo".' },
      { text: 'Aspetto da due ore al bar, non parli con nessuno!', explanation: 'Incorrecto: "non parli" es el imperativo formal para "Lei" (usted); para "tu" es "non parlare!".' }
    ]
  }
];

// 8. DIÁLOGOS DE SITUACIONES REALES (ES ➔ IT)
export const esItDialogues = [
  {
    id: 'bar_trastevere',
    title: 'Colazione al Bar a Roma (Desayuno en la barra)',
    description: 'Pide café, cornetto y agua dominando la diferencia entre barra (al bancone) y mesa (al tavolo).',
    badge: 'Gastronomía',
    cultureTip: 'En Italia pedir "un latte" te traerá un vaso de leche blanca. Si quieres café con leche pide "un cappuccino" (por la mañana) o "un caffè macchiato" / "latte macchiato".',
    lines: [
      { speaker: 'Cassiere', german: 'Buongiorno! Dica pure.', spanish: '¡Buenos días! Dígame usted.' },
      { speaker: 'Tu', german: 'Buongiorno! Vorrei pagare un cappuccino e un cornetto al pistacchio, al bancone.', spanish: '¡Buenos días! Quisiera pagar un capuchino y un cruasán de pistacho, en la barra.' },
      { speaker: 'Cassiere', german: 'Ecco a Lei lo scontrino: sono tre euro e venti.', spanish: 'Aquí tiene el recibo: son tres euros con veinte.' },
      { speaker: 'Barista', german: 'Ciao! Che ti preparo? Il cappuccino lo vuoi ben caldo o tiepido?', spanish: '¡Hola! ¿Qué te preparo? ¿El capuchino lo quieres bien caliente o tibio?' },
      { speaker: 'Tu', german: 'Tiepido senza schiuma eccessiva, grazie! E posso avere anche un bicchiere d\'acqua frizzante?', spanish: 'Tibio sin demasiada espuma, ¡gracias! ¿Y me pones también un vaso de agua con gas?' },
      { speaker: 'Barista', german: 'Subito! Ecco il cornetto appena sfornato. Buona giornata!', spanish: '¡Enseguida! Aquí está el cruasán recién horneado. ¡Que tengas buen día!' }
    ]
  },
  {
    id: 'stanza_bologna',
    title: 'Visitando un appartamento a Bologna',
    description: 'Pregunta por el alquiler, los gastos comunes (spese condominiali), la fianza y el contrato.',
    badge: 'Vivienda',
    cultureTip: 'En ciudades universitarias como Bolonia o Milán, distingue entre "spese condominiali" (comunidad) y "utenze / bollette" (luz, gas, internet).',
    lines: [
      { speaker: 'Lorenzo', german: 'Ciao! Piacere, sono Lorenzo. Hai trovato facilmente il palazzo?', spanish: '¡Hola! Mucho gusto, soy Lorenzo. ¿Encontraste fácilmente el edificio?' },
      { speaker: 'Tu', german: 'Piacere mio! Sì, ci ho messo solo dieci minuti a piedi dalla stazione.', spanish: '¡El gusto es mío! Sí, tardé solo diez minutos a pie desde la estación.' },
      { speaker: 'Lorenzo', german: 'Ottimo. Questa è la camera singola: si affaccia sul cortile interno, quindi è silenziosissima.', spanish: 'Excelente. Esta es la habitación individual: da al patio interior, así que es silenciosísima.' },
      { speaker: 'Tu', german: 'È proprio luminosa! Quanto viene l\'affitto al mese e cosa è incluso?', spanish: '¡Es realmente luminosa! ¿Cuánto sale el alquiler al mes y qué está incluido?' },
      { speaker: 'Lorenzo', german: 'Sono cinquecento euro compreso il condominio, mentre le bollette le dividiamo tra noi tre coinquilini.', spanish: 'Son quinientos euros incluyendo la comunidad, mientras que las facturas las dividimos entre los tres compañeros.' },
      { speaker: 'Tu', german: 'Perfetto, mi interessa molto! Quante mensilità di caparra chiede il proprietario?', spanish: '¡Perfecto, me interesa mucho! ¿Cuántas mensualidades de fianza pide el propietario?' }
    ]
  },
  {
    id: 'aperitivo_milano',
    title: 'Aperitivo sui Navigli a Milano',
    description: 'Conversación social natural usando "ci", "ne", "magari" y proponiendo planes.',
    badge: 'Vida Social',
    cultureTip: 'El aperitivo milanés entre las 18:30 y las 21:00 incluye un cóctel (Spritz, Negroni Sbagliato, analcolico) acompañado de "stuzzichini" o un "tagliere".',
    lines: [
      { speaker: 'Sofia', german: 'Eccoti finalmente! Pensavo che non riuscissi più a venire per la pioggia.', spanish: '¡Aquí estás por fin! Pensaba que ya no lograrías venir por la lluvia.' },
      { speaker: 'Tu', german: 'Scusa il ritardo! C\'era un traffico pazzesco, ma non volevo perdermi questo aperitivo.', spanish: '¡Perdona el retraso! Había un tráfico de locos, pero no quería perderme este aperitivo.' },
      { speaker: 'Sofia', german: 'Hai fatto benissimo! Io ho già ordinato uno spritz. Tu cosa prendi?', spanish: '¡Hiciste muy bien! Yo ya pedí un spritz. ¿Tú qué tomas?' },
      { speaker: 'Tu', german: 'Ne prendo uno anch\'io, e magari chiediamo un tagliere di formaggi da dividere. Che ne dici?', spanish: 'Me pido uno yo también, y quizá pedimos una tabla de quesos para compartir. ¿Qué dices?' },
      { speaker: 'Sofia', german: 'Ci sto! E sabato prossimo andiamo al concerto indie al Parco Sempione?', spanish: '¡Me apunto! ¿Y el sábado que viene vamos al concierto indie en el Parque Sempione?' },
      { speaker: 'Tu', german: 'Magari! I biglietti li compriamo stasera stessa prima che finiscano.', spanish: '¡Ojalá / Me encantaría! Las entradas las compramos esta misma noche antes de que se agoten.' }
    ]
  }
];

// 9. FALSOS AMIGOS, PUENTES MORFOLÓGICOS Y QUIZ CAZAFANTASMAS (ES ➔ IT)
export const esItCognates = {
  falseFriends: [
    {
      id: 'ff_it_burro',
      german: 'il burro',
      looksLikeEn: 'burro (animal de carga)',
      looksLikeEs: 'Suena idéntico a "el burro"',
      actualMeaning: 'LA MANTEQUILLA',
      ghostAlert: '⚠️ ¡Clásico gastronómico! En Italia "pane e burro" es pan con mantequilla. El animal "burro" se dice "l\'asino" o "il somaro".',
      exampleDe: 'Per fare il risotto ci vuole una noce di burro alla fine.',
      exampleEs: 'Para hacer el risotto hace falta una nuez de mantequilla al final.',
      trick: '👻 Il burro = mantequilla (como beurre en francés). L\'asino = el burro.'
    },
    {
      id: 'ff_it_salire',
      german: 'salire (vs. uscire)',
      looksLikeEn: 'salir a la calle',
      looksLikeEs: 'Idéntico a "salir"',
      actualMeaning: 'SUBIR (escaleras, al tren, a una montaña)',
      ghostAlert: '⚠️ ¡Trampa diaria en estaciones y ascensores! "Salire sul treno" es SUBIR al tren. Para decir "salir" de un lugar se usa siempre "USCIRE" (Stasera usciamo!).',
      exampleDe: 'Saliamo a piedi al quarto piano e poi usciamo a cena.',
      exampleEs: 'Subimos a pie al cuarto piso y luego salimos a cenar.',
      trick: '👻 Salire = Subir (salto hacia arriba). Uscire = Salir (piensa en Exit / Uscita).'
    },
    {
      id: 'ff_it_caldo',
      german: 'caldo',
      looksLikeEn: 'caldo de pollo / sopa',
      looksLikeEs: 'Idéntico a "caldo"',
      actualMeaning: 'CALIENTE / CALOR',
      ghostAlert: 'Si pides "un tè caldo" pides un té caliente, y "fa caldo" significa hace calor. El "caldo" de sopa en italiano se llama "il brodo" (tortellini in brodo)!',
      exampleDe: 'Attenzione al piatto, è molto caldo!',
      exampleEs: '¡Cuidado con el plato, está muy caliente!',
      trick: '👻 Caldo = Caliente/Calor. Il brodo = El caldo de sopa. Freddo = Frío.'
    },
    {
      id: 'ff_it_camera',
      german: 'la camera',
      looksLikeEn: 'cámara fotográfica',
      looksLikeEs: 'Suena a cámara de fotos',
      actualMeaning: 'LA HABITACIÓN / EL DORMITORIO',
      ghostAlert: 'En un hotel o piso, "camera matrimoniale" es habitación doble. La cámara de fotos se dice "la macchina fotografica" o "la fotocamera".',
      exampleDe: 'La mia camera ha un balcone vista mare.',
      exampleEs: 'Mi habitación tiene un balcón con vista al mar.',
      trick: '👻 La camera = Habitación. La fotocamera = Cámara de fotos.'
    },
    {
      id: 'ff_it_officina',
      german: 'l\'officina',
      looksLikeEn: 'oficina de trabajo',
      looksLikeEs: 'Casi idéntico a "oficina"',
      actualMeaning: 'EL TALLER MECÁNICO / INDUSTRIAL',
      ghostAlert: 'Si dices "Lavoro in un\'officina" entenderán que eres mecánico de coches o tornero. La oficina de escritorio es "L\'UFFICIO"!',
      exampleDe: 'Sono in ufficio fino alle sei; la mia auto invece è in officina.',
      exampleEs: 'Estoy en la oficina hasta las seis; mi coche en cambio está en el taller.',
      trick: '👻 L\'ufficio = La oficina. L\'officina = El taller mecánico.'
    },
    {
      id: 'ff_it_imbarazzato',
      german: 'imbarazzato / imbarazzata',
      looksLikeEn: 'embarazada',
      looksLikeEs: 'Suena a "embarazada"',
      actualMeaning: 'AVERGONZADO/A • INCÓMODO/A',
      ghostAlert: 'Igual que en inglés "embarrassed": "Sono imbarazzata" significa "estoy avergonzada". Estar embarazada en italiano se dice "ESSERE INCINTA"!',
      exampleDe: 'Era molto imbarazzato perché aveva dimenticato il portafoglio.',
      exampleEs: 'Estaba muy avergonzado porque había olvidado la cartera.',
      trick: '👻 Imbarazzata = Avergonzada. Incinta = Embarazada.'
    },
    {
      id: 'ff_it_aceto',
      german: 'l\'aceto (vs. l\'olio)',
      looksLikeEn: 'aceite de oliva',
      looksLikeEs: 'Suena muy parecido a "aceite"',
      actualMeaning: 'EL VINAGRE',
      ghostAlert: '¡Cuidado al aliñar la ensalada! "L\'aceto" viene de ácido acetico = VINAGRE. El aceite de oliva se dice "L\'OLIO (d\'oliva)"!',
      exampleDe: 'Condisco l\'insalata con olio d\'oliva e due gocce di aceto.',
      exampleEs: 'Aliño la ensalada con aceite de oliva y dos gotas de vinagre.',
      trick: '👻 L\'aceto = Vinagre (ácido acético). L\'olio = Aceite.'
    },
    {
      id: 'ff_it_sembrare',
      german: 'sembrare',
      looksLikeEn: 'sembrar semillas en el campo',
      looksLikeEs: 'Idéntico a "sembrar"',
      actualMeaning: 'PARECER ("Mi sembra che...")',
      ghostAlert: 'Uno de los verbos más usados de Italia: "Mi sembra giusto" = Me parece justo. Sembrar en la tierra se dice "seminare"!',
      exampleDe: 'Mi sembra che stia per piovere.',
      exampleEs: 'Me parece que está a punto de llover.',
      trick: '👻 Sembrare = Parecer (francés sembler). Seminare = Sembrar.'
    },
    {
      id: 'ff_it_pronto',
      german: 'pronto!',
      looksLikeEn: 'pronto / temprano',
      looksLikeEs: 'Idéntico a "pronto"',
      actualMeaning: 'LISTO / PREPARADO • "¡¿DÍGAME?!" (al teléfono)',
      ghostAlert: 'Al contestar el teléfono todo italiano dice "Pronto!" (= línea lista). "La cena è pronta" = La cena está lista. Para decir "pronto" temporal usa "PRESTO" (A presto! = ¡Hasta pronto!).',
      exampleDe: 'Pronto, chi parla? — Ciao, sei pronto per uscire?',
      exampleEs: '¿Dígame, quién habla? — Hola, ¿estás listo para salir?',
      trick: '👻 Pronto = Listo / ¿Aló?. Presto = Pronto temporal / Temprano.'
    },
    {
      id: 'ff_it_subito',
      german: 'subito (esdrújula: sùbito)',
      looksLikeEn: 'subido arriba',
      looksLikeEs: 'Suena a "subido"',
      actualMeaning: 'ENSEGUIDA / DE INMEDIATO',
      ghostAlert: 'Se pronuncia esdrújula (SÙ-bi-to) y los camareros lo dicen constantemente: "Arrivo subito!" = ¡Voy enseguida!',
      exampleDe: 'Ti mando subito la posizione su WhatsApp.',
      exampleEs: 'Te mando enseguida la ubicación por WhatsApp.',
      trick: '👻 Sùbito = Enseguida / Al instante.'
    }
  ],
  germanicBridges: [
    {
      id: 'it_br_pl_cl_fl',
      title: 'Ley Fonética Romana: PL / CL / FL (latín/ES) ➔ PI / CHI / FI (IT)',
      rule: 'Donde el español palatalizó en LL- (llave, llover, llama) o conservó PL-/FL- (plaza, más/plus, flor), el italiano transforma la L en una semiconsonante I (/pj/, /kj/, /fj/). ¡Multiplica tu vocabulario por cien al instante!',
      examples: [
        { de: 'la piazza / pieno / più', en: 'la plaza / lleno / más (plus)' },
        { de: 'la chiave / chiamare / chiaro', en: 'la llave / llamar / claro' },
        { de: 'il fiore / la fiamma / il fiume', en: 'la flor / la llama / el río (flumen)' },
        { de: 'piovere / il piano', en: 'llover / el llano o piso' }
      ]
    },
    {
      id: 'it_br_zione_ta',
      title: 'Sufijos Gemelos: -ción ➔ -zione (fem.) y -dad ➔ -tà (fem. invariable)',
      rule: 'Más de 2.500 sustantivos abstractos pasan directamente del español al italiano. Ojo: los terminados en -tà llevan acento grave y NO cambian en plural (la città ➔ le città)!',
      examples: [
        { de: 'la stazione / le stazioni', en: 'la estación / las estaciones' },
        { de: 'l\'informazione / la situazione', en: 'la información / la situación' },
        { de: 'la città / le città', en: 'la ciudad / las ciudades (invariable)' },
        { de: 'l\'università / la libertà', en: 'la universidad / la libertad' }
      ]
    },
    {
      id: 'it_br_aggio',
      title: 'Sufijo -aje (ES) ➔ -aggio (IT) — Siempre Masculino con Doble G',
      rule: 'Todas las palabras españolas en -aje equivalen a -aggio en italiano (pronunciado /addʒo/).',
      examples: [
        { de: 'il viaggio (fare un viaggio)', en: 'el viaje' },
        { de: 'il paesaggio / il passaggio', en: 'el paisaje / el pasaje' },
        { de: 'il formaggio / il coraggio', en: 'el queso (fromage) / el coraje' },
        { de: 'il messaggio / il bagaglio', en: 'el mensaje / el equipaje (excepción -glio)' }
      ]
    },
    {
      id: 'it_br_ct_tt',
      title: 'Asimilación Consonántica: -CT- / -PT- ➔ Doble -TT-',
      rule: 'Los grupos latinos -ct- (noche/noctem, leche/lactem, hecho/factum) se convirtieron en CH en español, pero en DOBLE TT geminada en italiano (hay que alargar ligeramente la T al pronunciar!).',
      examples: [
        { de: 'la notte / otto', en: 'la noche / ocho' },
        { de: 'il latte / il tetto', en: 'la leche / el techo' },
        { de: 'fatto / detto / scritto', en: 'hecho / dicho / escrito' },
        { de: 'perfetto / il contatto / sette', en: 'perfecto / el contacto / siete' }
      ]
    }
  ],
  trueCognates: [
    { de: 'la musica', en: 'la música', es: 'Sin tilde escrita, misma sílaba tónica (mùsica)', note: '100% transparente' },
    { de: 'il tempo', en: 'el tiempo (clima y reloj)', es: 'Unifica time y weather igual que en español', note: 'Sin diptongo ie ➔ e' },
    { de: 'l\'amico / gli amici', en: 'el amigo / los amigos', es: 'C cambia de /k/ a /tʃ/ en plural!', note: 'Alternancia fonética' },
    { de: 'la famiglia', en: 'la familia', es: 'GLI suena palatal /ʎ/', note: 'Ortografía gli' },
    { de: 'il mare', en: 'el mar', es: 'Siempre masculino en italiano', note: 'Plural: i mari' },
    { de: 'la vita', en: 'la vida', es: 'Conserva la -t- intervocálica sorda', note: 'La bella vita' },
    { de: 'il cuore', en: 'el corazón', es: 'Diptongo uo como en buono, nuovo, scuola', note: 'Raíz latina cor' },
    { de: 'la scuola', en: 'la escuela', es: 'Sin e- protética inicial (s+impura en masc.)', note: 'Femenino: la scuola' },
    { de: 'il ponte', en: 'el puente', es: 'Masculino igual que en español (en PT es femenino!)', note: 'Plural: i ponti' }
  ],
  quizQuestions: [
    { word: 'il burro', isFalseFriend: true, trueMeaning: 'La mantequilla (¡el animal burro se dice l\'asino!)', falseMeaning: 'El burro (animal)' },
    { word: 'salire', isFalseFriend: true, trueMeaning: 'SUBIR (p. ej. salire le scale, salire sul treno). Salir es USCIRE.', falseMeaning: 'Salir a la calle' },
    { word: 'la stazione', isFalseFriend: false, trueMeaning: 'La estación (regla directa -ción ➔ -zione)', falseMeaning: 'Un falso amigo' },
    { word: 'l\'officina', isFalseFriend: true, trueMeaning: 'El taller mecánico (¡la oficina de trabajo es L\'UFFICIO!)', falseMeaning: 'La oficina de escritorio' },
    { word: 'imbarazzato', isFalseFriend: true, trueMeaning: 'Avergonzado / incómodo (embarazada se dice INCINTA)', falseMeaning: 'Embarazado/a' },
    { word: 'il viaggio', isFalseFriend: false, trueMeaning: 'El viaje (regla directa -aje ➔ -aggio masculino)', falseMeaning: 'Un falso amigo' },
    { word: 'l\'aceto', isFalseFriend: true, trueMeaning: 'El vinagre (¡el aceite se dice L\'OLIO!)', falseMeaning: 'El aceite de oliva' },
    { word: 'sembrare', isFalseFriend: true, trueMeaning: 'Parecer ("Mi sembra bene" = me parece bien). Sembrar es seminare.', falseMeaning: 'Sembrar semillas' },
    { word: 'la città', isFalseFriend: false, trueMeaning: 'La ciudad (regla directa -dad ➔ -tà, invariable en plural le città)', falseMeaning: 'Una cita médica (eso es l\'appuntamento)' },
    { word: 'caldo', isFalseFriend: true, trueMeaning: 'Caliente o calor ("Fa caldo"). El caldo de sopa es IL BRODO!', falseMeaning: 'Caldo de sopa' },
    { word: 'la camera', isFalseFriend: true, trueMeaning: 'La habitación / dormitorio (cámara de fotos = la fotocamera)', falseMeaning: 'Cámara fotográfica' },
    { word: 'la chiave', isFalseFriend: false, trueMeaning: 'La llave (regla etimológica CL- / LL- ➔ CHI-)', falseMeaning: 'Un falso amigo' }
  ]
};

// 10. MATRIZ VISUAL 8×8 ADAPTADA A ITALIANO (IL • LO • LA)
export const esItPixelPuzzles = [
  {
    id: 'px_it_fiore',
    word: 'fiore',
    article: 'il',
    translation: 'la flor',
    genderTrap: '⭐ ¡Heterogenérico clave! En español es femenino (la flor), pero en italiano es MASCULINO: il fiore (plural: i fiori).',
    mnemonic: '🌸 Piensa en Florencia (Fiorenza) y recuerda: "un bel fiore" (masculino).',
    palette: ['transparent', '#15803d', '#ec4899', '#fbcfe8', '#facc15'],
    grid: [
      [0, 0, 2, 2, 2, 2, 0, 0],
      [0, 2, 3, 2, 2, 3, 2, 0],
      [0, 2, 2, 4, 4, 2, 2, 0],
      [0, 0, 2, 2, 2, 2, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0],
    ],
    distractors: ['foglia', 'albero', 'giardino']
  },
  {
    id: 'px_it_zaino',
    word: 'zaino',
    article: 'lo',
    translation: 'la mochila',
    genderTrap: '⭐ ¡Doble trampa! Es masculino en italiano y empieza por Z-, por lo que exige el artículo LO: lo zaino (gli zaini).',
    mnemonic: '🎒 Z inicial masculina ➔ siempre LO (lo zaino, lo zio, lo zucchero).',
    palette: ['transparent', '#1d4ed8', '#93c5fd', '#f59e0b', '#1e293b'],
    grid: [
      [0, 0, 4, 4, 4, 4, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [4, 1, 2, 2, 2, 2, 1, 4],
      [4, 1, 1, 3, 3, 1, 1, 4],
      [4, 1, 2, 2, 2, 2, 1, 4],
      [0, 1, 2, 2, 2, 2, 1, 0],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 4, 0, 0, 4, 0, 0],
    ],
    distractors: ['valigia', 'borsa', 'tasca']
  },
  {
    id: 'px_it_chiave',
    word: 'chiave',
    article: 'la',
    translation: 'la llave',
    genderTrap: 'Termina en -e (que puede ser masc. o fem.), pero mantiene el género femenino latino: LA chiave (plural: le chiavi).',
    mnemonic: '🔑 Recuerda que CH en italiano suena /k/ (/kjave/) y equivale a LL española (clavis ➔ llave / chiave).',
    palette: ['transparent', '#eab308', '#ca8a04', '#fef08a'],
    grid: [
      [0, 1, 1, 1, 0, 0, 0, 0],
      [1, 2, 0, 2, 1, 0, 0, 0],
      [1, 0, 0, 0, 1, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 0, 0, 1, 0, 1],
      [0, 0, 0, 0, 0, 1, 0, 1],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
    ],
    distractors: ['porta', 'lucchetto', 'casa']
  },
  {
    id: 'px_it_specchio',
    word: 'specchio',
    article: 'lo',
    translation: 'el espejo',
    genderTrap: 'Empieza por S + consonante ("s impura": SP-). Jamás se dice *il specchio*, sino LO specchio!',
    mnemonic: '🪞 S + consonante en masculino = siempre LO (lo specchio, lo studente, lo sport).',
    palette: ['transparent', '#92400e', '#38bdf8', '#bae6fd', '#e0f2fe'],
    grid: [
      [0, 1, 1, 1, 1, 1, 1, 0],
      [1, 2, 2, 3, 4, 2, 2, 1],
      [1, 2, 3, 4, 2, 2, 2, 1],
      [1, 3, 4, 2, 2, 2, 2, 1],
      [1, 2, 2, 2, 2, 3, 2, 1],
      [1, 2, 2, 2, 3, 4, 2, 1],
      [1, 2, 2, 2, 2, 2, 2, 1],
      [0, 1, 1, 1, 1, 1, 1, 0],
    ],
    distractors: ['vetro', 'quadro', 'bagno']
  },
  {
    id: 'px_it_latte',
    word: 'latte',
    article: 'il',
    translation: 'la leche',
    genderTrap: '⭐ ¡Heterogenérico diario! En español es femenino (la leche), pero en italiano es MASCULINO: il latte caldo.',
    mnemonic: '🥛 Latte, miele, sale y sangue son los 4 masculinos en -e que en español son femeninos.',
    palette: ['transparent', '#0284c7', '#f8fafc', '#e2e8f0', '#38bdf8'],
    grid: [
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 1, 4, 4, 4, 4, 1, 0],
      [0, 2, 2, 2, 2, 2, 2, 0],
      [0, 2, 1, 1, 1, 1, 2, 0],
      [0, 2, 2, 2, 2, 2, 2, 0],
      [0, 2, 3, 2, 2, 3, 2, 0],
      [0, 2, 2, 2, 2, 2, 2, 0],
      [0, 0, 3, 3, 3, 3, 0, 0],
    ],
    distractors: ['acqua', 'succo', 'vino']
  },
  {
    id: 'px_it_macchina',
    word: 'macchina',
    article: 'la',
    translation: 'el coche / el auto',
    genderTrap: 'En España dices "el coche" y en Latinoamérica "el auto", pero en Italia lo natural es "LA macchina" (femenino).',
    mnemonic: '🚗 "La mia macchina" (con artículo ante el posesivo).',
    palette: ['transparent', '#dc2626', '#38bdf8', '#1e293b', '#facc15'],
    grid: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 1, 2, 2, 2, 2, 1, 0],
      [1, 1, 1, 1, 1, 1, 1, 4],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [0, 3, 3, 0, 0, 3, 3, 0],
      [0, 3, 3, 0, 0, 3, 3, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
    ],
    distractors: ['treno', 'bici', 'moto']
  }
];

// 11. SIMULADOR CAFÉ & TANDEM EN ITALIA (ES ➔ IT)
export const esItDatingScenarios = [
  {
    id: 'tandem_roma_giulia',
    name: 'Giulia',
    age: 26,
    archetype: 'Cine, Arte & Espresso',
    city: 'Roma (Trastevere)',
    role: 'Restauradora de Arte & Tandem Partner',
    image: 'characters/lena_cafe.jpg',
    location: 'Caffè delle Arti (Piazza di Santa Maria in Trastevere)',
    ambience: 'Terraza soleada sobre adoquines romanos ("sampietrini"), aroma a espresso recién molido y campanas lejanas.',
    item: {
      name: 'La tazzina di caffè',
      article: 'la',
      meaning: 'la tacita de espresso romano',
      palette: ['transparent', '#78350f', '#f5f5f4', '#d6d3d1', '#b45309'],
      grid: [
        [0, 0, 3, 0, 3, 0, 0, 0],
        [0, 3, 0, 3, 0, 0, 0, 0],
        [0, 2, 1, 1, 1, 2, 0, 0],
        [0, 2, 2, 2, 2, 2, 2, 0],
        [0, 2, 2, 4, 2, 2, 0, 2],
        [0, 0, 2, 2, 2, 0, 2, 0],
        [0, 2, 2, 2, 2, 2, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Llegas a la terraza en Trastevere. Giulia te saluda con una sonrisa mientras sostiene un libro de Italo Calvino.',
        herLine: 'Ciao! Finalmente ci conosciamo dal vivo! Hai trovato facilmente la piazza o ti sei perso tra i vicoli?',
        herTranslation: '¡Hola! ¡Por fin nos conocemos en persona! ¿Encontraste fácilmente la plaza o te perdiste entre los callejones?',
        options: [
          {
            german: 'Ciao Giulia! Piacere mio! Ci ho messo dieci minuti, ma passeggiare per Trastevere è sempre bellissimo.',
            translation: '¡Hola Giulia! ¡El gusto es mío! Tardé diez minutos, pero pasear por Trastevere siempre es precioso.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Uso impecable de "Piacere mio" y del verbo pronominal "metterci" (ci ho messo)!',
            herReply: 'Parli già benissimo! Dai, accomodati pure, cosa prendiamo da bere?',
            herReplyEs: '¡Ya hablas súper bien! Vamos, siéntate con confianza, ¿qué tomamos?'
          },
          {
            german: 'Sì, ma ho salito tardi del metro perché sono molto imbarazzato.',
            translation: '(Itañol): *He subido tarde del metro porque estoy muy avergonzado*',
            charmDelta: -25,
            heartDelta: -1,
            feedback: '¡Triple trampa de itañol! "Salire" es subir (bajar es "sono sceso"), con essere, e "imbarazzato" es avergonzado.',
            herReply: 'Haha, aspetta! Intendevi dire che sei sceso tardi dalla metro? Non ti preoccupare!',
            herReplyEs: '¡Jaja, espera! ¿Querías decir que bajaste tarde del metro? ¡No te preocupes!'
          }
        ]
      },
      {
        step: 2,
        situation: 'El camarero se acerca y Giulia te pregunta por qué decidiste aprender italiano además de alemán.',
        herLine: 'Dimmi un po\', come mai hai deciso di imparare l\'italiano? Molti spagnoli pensano che basti improvvisare!',
        herTranslation: 'Cuéntame un poco, ¿cómo así decidiste aprender italiano? ¡Muchos españoles piensan que basta improvisar!',
        options: [
          {
            german: 'Proprio per questo! Penso che l\'italiano abbia una musicalità unica e voglio parlarlo davvero, non fare "itañol".',
            translation: '¡Justo por eso! Pienso que el italiano tiene una musicalidad única y quiero hablarlo de verdad, no hacer "itañol".',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Brillante! Usaste "Proprio per questo" y el congiuntivo "penso che abbia" como un nativo culto.',
            herReply: 'Che bella risposta! Allora ti insegnerò tutti i segreti dei romani.',
            herReplyEs: '¡Qué buena respuesta! Entonces te enseñaré todos los secretos de los romanos.'
          },
          {
            german: 'Non lo so, per me è uguale allo spagnolo.',
            translation: 'No lo sé, para mí es igual al español.',
            charmDelta: -20,
            heartDelta: -1,
            feedback: 'Demasiado seco y minimiza la riqueza propia del idioma.',
            herReply: 'Mmm, vedrai che quando entrano in gioco "ci" e "ne" non è mica così uguale!',
            herReplyEs: 'Mmm, ¡ya verás que cuando entran en juego "ci" y "ne" no es para nada tan igual!'
          }
        ]
      },
      {
        step: 3,
        situation: 'Cae la luz dorada de la tarde sobre el Tíber. Giulia cierra su cuaderno.',
        herLine: 'Si sta facendo sera! Ti va di fare due passi fino al Gianicolo per vedere il tramonto su Roma?',
        herTranslation: '¡Se está haciendo tarde! ¿Te apetece dar un paseo hasta el Gianicolo para ver el atardecer sobre Roma?',
        options: [
          {
            german: 'Magari! Mi farebbe molto piacere, lasciami solo offrire il caffè alla cassa.',
            translation: '¡Me encantaría! Me haría mucha ilusión, déjame solo invitar el café en la caja.',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡"Magari!" + "Mi farebbe piacere" + cortesía italiana impecable ("fare bella figura")!',
            herReply: 'Ma che gentile! Allora il gelato lungo la strada lo offro io. Andiamo!',
            herReplyEs: '¡Pero qué amable! Entonces el helado por el camino lo invito yo. ¡Vamos!'
          }
        ]
      }
    ]
  },
  {
    id: 'tandem_milano_sofia',
    name: 'Sofia',
    age: 27,
    archetype: 'Diseño, Indie & Aperitivo',
    city: 'Milano (Navigli)',
    role: 'Arquitecta & Amante del Indie Italiano',
    image: 'characters/berlin_date_chic.jpg',
    location: 'Mag Cafè (Ripa di Porta Ticinese, Milano)',
    ambience: 'Luces cálidas reflejadas en el canal del Naviglio Grande, vinilos sonando de fondo y copas de Spritz.',
    item: {
      name: 'Il vinile indie',
      article: 'il',
      meaning: 'el vinilo de cantautores italianos',
      palette: ['transparent', '#1c1917', '#ea580c', '#fafaf9', '#57534e'],
      grid: [
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 4, 1, 1, 1, 1, 0],
        [1, 4, 1, 2, 2, 1, 1, 1],
        [1, 1, 2, 3, 3, 2, 1, 1],
        [1, 1, 2, 3, 3, 2, 1, 1],
        [1, 1, 1, 2, 2, 1, 4, 1],
        [0, 1, 1, 1, 1, 4, 1, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Te encuentras con Sofia junto al canal de los Navigli tras salir del estudio.',
        herLine: 'Ehi, ciao! Scusa se ti ho fatto aspettare cinque minuti, sono appena uscita dallo studio!',
        herTranslation: '¡Ey, hola! Perdona si te hice esperar cinco minutos, ¡acabo de salir del estudio!',
        options: [
          {
            german: 'Ma figurati, nessun problema! Anch\'io sono appena arrivato, stavo guardando le barche sul canale.',
            translation: '¡Pero faltaría más, ningún problema! Yo también acabo de llegar, estaba mirando los barcos en el canal.',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡"Ma figurati!" es la respuesta más natural y elegante en Italia ante una disculpa!',
            herReply: 'Meno male! Allora entriamo, conosco il barista e ci trova subito un tavolino.',
            herReplyEs: '¡Menos mal! Entonces entremos, conozco al barman y nos encuentra enseguida una mesita.'
          },
          {
            german: 'Sì, porto molto tempo aspettando qui.',
            translation: '(Itañol): *Sí, llevo mucho tiempo esperando aquí.*',
            charmDelta: -30,
            heartDelta: -1,
            feedback: 'Doble fallo: suena reproche y "portare" no significa llevar tiempo (sería "aspetto da tanto").',
            herReply: 'Oh, mi dispiace... la metro gialla aveva un guasto.',
            herReplyEs: 'Oh, lo siento... la línea amarilla del metro tenía una avería.'
          }
        ]
      },
      {
        step: 2,
        situation: 'Sofia saca de su bolso un vinilo que acaba de comprar en una tienda de Porta Genova.',
        herLine: 'Guarda cosa ho trovato oggi in un negozio di vinili: Calcutta! Conosci la musica indie italiana?',
        herTranslation: 'Mira qué encontré hoy en una tienda de vinilos: ¡Calcutta! ¿Conoces la música indie italiana?',
        options: [
          {
            german: 'Certo, ne ascolto parecchia! Calcutta e Cesare Cremonini mi piacciono tantissimo per imparare espressioni vere.',
            translation: '¡Claro, escucho bastante! Calcutta y Cesare Cremonini me gustan muchísimo para aprender expresiones reales.',
            charmDelta: +40,
            heartDelta: 0,
            feedback: 'Uso magistral de "ne" partitivo ("ne ascolto parecchia") y plural "mi piacciono"!',
            herReply: 'Grande! Allora andremo sicuramente d\'accordo, ti preparo una playlist stasera!',
            herReplyEs: '¡Genial! Entonces seguro nos llevaremos genial, ¡te preparo una playlist esta noche!'
          }
        ]
      }
    ]
  }
];

// 12. INDIE LYRICS ITALIANO (CANZONIERE AUTÉNTICO CON ANÁLISIS)
export const esItIndieSongs = [
  {
    id: 'calcutta_paracetamolo',
    title: 'Paracetamolo',
    artist: 'Calcutta',
    album: 'Evergreen',
    year: '2018',
    genre: 'Itpop / Indie Italiano • Fácil A2',
    coverColor: 'from-emerald-900 to-stone-900',
    spotifyQuery: 'Calcutta Paracetamolo',
    youtubeQuery: 'Calcutta Paracetamolo ufficiale',
    description: 'El himno absoluto del nuevo indie italiano ("Itpop"). Calcutta mezcla imágenes cotidianas de provincia, ironía tierna y un estribillo inolvidable lleno de italiano coloquial vivo.',
    grammaticalFocus: 'Futuro simple coloquial, verbos reflexivos recíprocos, léxico cotidiano ("il Duomo", "prendere a schiaffi") y ritmo silábico italiano.',
    vocabNotes: [
      { de: 'la tachipirina', es: 'la marca clásica de paracetamol en Italia' },
      { de: 'in due', es: 'entre dos / para dos personas' },
      { de: 'venire a prenderti', es: 'pasar a buscarte / ir a recogerte' }
    ],
    sections: [
      {
        name: 'Verso Clave (Analisi Didattica)',
        lines: [
          {
            de: 'Lo sai che la Tachipirina cinquecento, se ne prendi due, diventa mille',
            es: 'Sabes que la Tachipirina de quinientos, si tomas dos (de ellas), se vuelve mil',
            notes: '¡Observa la partícula NE en acción real!: "se ne prendi due" (= si tomas dos [pastillas]) + "diventare" (volverse/convertirse).'
          },
          {
            de: 'Si vede che hai provato qualcosa di forte, mi prendi a schiaffi le mani',
            es: 'Se nota que sentiste algo fuerte, me das palmadas en las manos',
            notes: '"Si vede che..." = se nota que / está claro que; "provare" para emociones = sentir.'
          }
        ]
      },
      {
        name: 'Ritornello (Estribillo)',
        lines: [
          {
            de: 'Canto di gabbiani dentro la mia mano, se siamo in due sarà un duetto',
            es: 'Canto de gaviotas dentro de mi mano, si somos dos será un dueto',
            notes: '"Essere in due / in tre" = ser dos / estar dos personas juntas.'
          },
          {
            de: 'Domani vengo a prenderti sotto casa con la macchina',
            es: 'Mañana paso a buscarte debajo de tu casa con el coche',
            notes: 'Presente pro-futuro muy natural en Italia ("Domani vengo a prenderti") + "la macchina" (el coche).'
          }
        ]
      }
    ]
  },
  {
    id: 'maneskin_torna_a_casa',
    title: 'Torna a casa',
    artist: 'Måneskin',
    album: 'Il ballo della vita',
    year: '2018',
    genre: 'Rock Poético Italiano • A2–B1',
    coverColor: 'from-rose-950 to-stone-900',
    spotifyQuery: 'Maneskin Torna a casa',
    youtubeQuery: 'Maneskin Torna a casa video ufficiale',
    description: 'Balada poética romana que catapultó a Måneskin en Italia. Pronunciación cristalina de Damiano David, ideal para entrenar Passato Prossimo, Imperfetto y el imperativo con pronombre.',
    grammaticalFocus: 'Contraste Passato Prossimo vs. Imperfetto, imperativo "Torna a casa" y preposiciones articuladas.',
    vocabNotes: [
      { de: 'camminare per...', es: 'caminar por...' },
      { de: 'tornare a casa', es: 'volver / regresar a casa' },
      { de: 'fare a meno di', es: 'prescindir de / vivir sin algo' }
    ],
    sections: [
      {
        name: 'Strofa 1',
        lines: [
          {
            de: 'Cammino per la mia città ed il vento soffia forte',
            es: 'Camino por mi ciudad y el viento sopla fuerte',
            notes: '"ed" eufónica ante vocal i- ("ed il") + "la mia città" (con artículo ante posesivo).'
          },
          {
            de: 'Mi sono lasciato tutto indietro e il sole all\'orizzonte',
            es: 'Me dejé todo atrás y el sol en el horizonte',
            notes: 'Passato prossimo pronominal con essere: "mi sono lasciato" + "indietro" (atrás).'
          }
        ]
      },
      {
        name: 'Ritornello',
        lines: [
          {
            de: 'Quindi Marlena torna a casa, che il freddo qua si fa sentire',
            es: 'Así que Marlena vuelve a casa, que el frío aquí se hace sentir',
            notes: '"Quindi" (así que / por tanto) + imperativo de tornare ("torna") + "farsi sentire".'
          }
        ]
      }
    ]
  },
  {
    id: 'ptn_ringo_starr',
    title: 'Ringo Starr',
    artist: 'Pinguini Tattici Nucleari',
    album: 'Fuori dall\'hype',
    year: '2020',
    genre: 'Indie Pop • Sanremo • B1',
    coverColor: 'from-amber-900 to-stone-900',
    spotifyQuery: 'Pinguini Tattici Nucleari Ringo Starr',
    youtubeQuery: 'Pinguini Tattici Nucleari Ringo Starr',
    description: 'Divertida, rítmica y llena de cultura pop: celebra la belleza de vivir una vida normal y auténtica ("ser Ringo Starr en un mundo de John y Paul").',
    grammaticalFocus: 'Condicional simple (-rei), congiuntivo imperfetto y conectores coloquiales del norte de Italia.',
    vocabNotes: [
      { de: 'in un mondo di...', es: 'en un mundo de...' },
      { de: 'a volte', es: 'a veces' },
      { de: 'cambiare idea', es: 'cambiar de opinión' }
    ],
    sections: [
      {
        name: 'Estribillo Analizado',
        lines: [
          {
            de: 'In un mondo di John e di Paul io sono Ringo Starr',
            es: 'En un mundo de John y de Paul yo soy Ringo Starr',
            notes: 'Claridad vocálica italiana perfecta para practicar ritmo y entonación.'
          },
          {
            de: 'A volte penso che sia meglio così, restare veri fino in fondo',
            es: 'A veces pienso que es mejor así, seguir siendo auténticos hasta el final',
            notes: '¡Congiuntivo tras "penso che": "penso che SIA meglio così"!'
          }
        ]
      }
    ]
  }
];

// 13. TEST DIAGNÓSTICO CONTRASTIVO ITALIANO (A1➔B2)
export const esItDiagnosticTest = {
  id: 'test_it_contrastivo',
  title: 'Test Diagnóstico de Italiano Contrastivo (Anti-Itañol A1–B2)',
  description: '10 reactivos quirúrgicos sobre las trampas reales entre español e italiano: essere/avere, ci/ne, artículos, falsos amigos y congiuntivo.',
  passingScore: 70,
  questions: [
    {
      id: 'it_q1',
      domain: 'Passato Prossimo (Essere vs. Avere)',
      prompt: 'Ieri sera Chiara ___ presto perché era stanca.',
      context: 'Andare a letto / Tornare a casa (sujeto femenino singular).',
      options: ['è tornata a casa', 'ha tornato a casa', 'è tornato a casa', 'ha andata a casa'],
      correct: 0,
      explanation: 'Tornare (volver) es verbo de movimiento direccional: exige ESSERE ("è") y concordancia femenina singular ("tornata").'
    },
    {
      id: 'it_q2',
      domain: 'Partícula Partitiva NE',
      prompt: '— Vuoi ancora un po\' di pasta? — Sì, grazie, ___ ancora un piatto!',
      context: 'Sustitución de "di pasta" ante cantidad ("un piatto").',
      options: ['ne prendo', 'prendo', 'ci prendo', 'la prendo un piatto'],
      correct: 0,
      explanation: 'Siempre que expresas una cantidad ("un piatto, due, un po\'") de algo ya mencionado, NE es obligatorio.'
    },
    {
      id: 'it_q3',
      domain: 'Fonotáctica de Artículos y Preposiciones',
      prompt: 'Il passaporto è ___ zaino ___ studente.',
      context: 'in + lo zaino / di + lo studente.',
      options: ['nello / dello', 'nel / del', 'in lo / di lo', 'nella / della'],
      correct: 0,
      explanation: 'Ante z- y s+consonante el artículo es "lo", que al fusionarse da "nello" (in+lo) y "dello" (di+lo).'
    },
    {
      id: 'it_q4',
      domain: 'Posesivos y Familia',
      prompt: '___ abita a Torino e guida ___ macchina.',
      context: 'Contraste entre hermano singular y objeto común.',
      options: ['Mio fratello / la mia', 'Il mio fratello / la mia', 'Mio fratello / mia', 'Il mio fratello / mia'],
      correct: 0,
      explanation: 'Parentesco singular SIN artículo (Mio fratello), sustantivo común CON artículo ante el posesivo (la mia macchina).'
    },
    {
      id: 'it_q5',
      domain: 'Falsos Amigos Letales',
      prompt: 'Il treno sta arrivando: dobbiamo ___ subito sul vagone tre!',
      context: 'Queremos decir "subir al vagón", no "salir".',
      options: ['salire', 'uscire', 'subire', 'partire'],
      correct: 0,
      explanation: 'En italiano "salire" significa SUBIR (salir es "uscire", y "subire" significa sufrir/padecer!).'
    },
    {
      id: 'it_q6',
      domain: 'Congiuntivo de Opinión',
      prompt: 'Penso che questa soluzione ___ la migliore per tutti.',
      context: 'Oración afirmativa introducida por "Penso che...".',
      options: ['sia', 'è', 'sarà essere', 'stia'],
      correct: 0,
      explanation: 'A diferencia del español ("pienso que es"), en italiano "pensare che / credere che" exigen congiuntivo ("sia").'
    },
    {
      id: 'it_q7',
      domain: 'Posesión Coloquial (Ce l\'ho)',
      prompt: '— Hai un ombrello? Sta iniziando a piovere! — Sì, ___ nello zaino.',
      context: 'Respuesta natural italiana para "Sí, lo tengo".',
      options: ['ce l\'ho', 'lo ho', 'ci ho', 'ne ho'],
      correct: 0,
      explanation: 'Ante avere + lo/la, se inserta la partícula ci (convertida en ce): "ce l\'ho!".'
    },
    {
      id: 'it_q8',
      domain: 'Geografía Preposicional',
      prompt: 'Quest\'estate andiamo ___ Italia, prima ___ Firenze e poi ___ mio zio.',
      context: 'País vs. Ciudad vs. Persona.',
      options: ['in / a / da', 'a / in / a', 'in / in / con', 'a / a / dove'],
      correct: 0,
      explanation: 'Regla de oro: IN + país/región (in Italia), A + ciudad (a Firenze), DA + persona (da mio zio).'
    },
    {
      id: 'it_q9',
      domain: 'Subordinadas Temporales Futuras',
      prompt: 'Quando ___ a Milano domani, mandami un messaggio!',
      context: 'Equivalente de "Cuando llegues mañana...".',
      options: ['arriverai', 'arrivi (congiuntivo)', 'sia arrivato', 'arrivassi'],
      correct: 0,
      explanation: 'En italiano "quando" referido al futuro usa FUTURO SIMPLE (arriverai), nunca congiuntivo.'
    },
    {
      id: 'it_q10',
      domain: 'Heterogenéricos ES ↔ IT',
      prompt: 'Per colazione prendo ___ latte caldo con ___ miele.',
      context: 'Género de "leche" y "miel" en italiano.',
      options: ['il / il', 'la / la', 'il / la', 'lo / il'],
      correct: 0,
      explanation: 'Tanto "il latte" como "il miele" (igual que il fiore, il sale, il sangue) son MASCULINOS en italiano.'
    }
  ]
};

// 14. RUTA CURRICULAR CONTRASTIVA (ES ➔ IT)
export const esItRoadmap = [
  {
    day: 1,
    phase: 'Fase 1 • Desbloqueo Fonético & Artículos',
    title: 'Día 1: Fonética Cristalina (C/G/CH/GH/GLI/GN) & Il • Lo • La',
    badge: 'Base A1➔A2',
    objective: 'Dominar la lectura italiana al 100% y acertar entre il, lo y la sin dudar.',
    steps: [
      { id: 'it_s1_1', title: 'Completa el Sprint del Bar Italiano (7 palabras)', tab: 'sprint', xp: 15 },
      { id: 'it_s1_2', title: 'Entrena reflejos en Il • Lo • La y Heterogenéricos', tab: 'articles', xp: 20 },
      { id: 'it_s1_3', title: 'Practica el diálogo de desayuno en Roma', tab: 'dialogues', xp: 20 },
    ],
    cefrSkill: 'A1/A2: Pronunciación nativa y dominio del bar italiano'
  },
  {
    day: 2,
    phase: 'Fase 1 • Fin del Auxiliar Único',
    title: 'Día 2: Passato Prossimo — Essere vs. Avere',
    badge: 'Núcleo A2',
    objective: 'Eliminar para siempre el calco "*ho andato*" y automatizar la concordancia -o/-a/-i/-e.',
    steps: [
      { id: 'it_s2_1', title: 'Estudia el capítulo Essere vs. Avere y Rayos X', tab: 'grammar', xp: 25 },
      { id: 'it_s2_2', title: 'Resuelve los puzzles de sintaxis en pasado', tab: 'sentences', xp: 20 },
      { id: 'it_s2_3', title: 'Memoriza fichas SRS de movilidad y Trenitalia', tab: 'flashcards', xp: 15 },
    ],
    cefrSkill: 'A2: Narrar el pasado con precisión morfológica'
  },
  {
    day: 3,
    phase: 'Fase 2 • Inmersión Romana',
    title: 'Día 3: Café & Tandem con Giulia en Trastevere + Falsos Amigos',
    badge: 'Pragmática',
    objective: 'Distinguir burro/caldo/salire/officina y conversar con fluidez en un café romano.',
    steps: [
      { id: 'it_s3_1', title: 'Caza los 10 falsos amigos hispano-italianos', tab: 'cognates', xp: 20 },
      { id: 'it_s3_2', title: 'Supera el encuentro en Trastevere con Giulia', tab: 'dating', xp: 30 },
      { id: 'it_s3_3', title: 'Canta y analiza "Paracetamolo" de Calcutta', tab: 'karaoke', xp: 20 },
    ],
    cefrSkill: 'A2+: Interacción social espontánea sin interferencias del español'
  },
  {
    day: 4,
    phase: 'Fase 2 • Las Joyas Pronominales',
    title: 'Día 4: Dominio de CI, NE y "Ce l\'ho!"',
    badge: 'Salto a B1',
    objective: 'Incorporar ci y ne hasta sonar verdaderamente italiano ("Ne voglio due", "Ci penso io").',
    steps: [
      { id: 'it_s4_1', title: 'Estudia el capítulo de Partículas CI y NE', tab: 'grammar', xp: 25 },
      { id: 'it_s4_2', title: 'Corrige hispanismos en el Laboratorio Anti-Itañol', tab: 'yoda', xp: 25 },
      { id: 'it_s4_3', title: 'Practica el Aperitivo en los Navigli con Sofia', tab: 'dating', xp: 25 },
    ],
    cefrSkill: 'B1.1: Economía pronominal y fluidez idiomática'
  },
  {
    day: 5,
    phase: 'Fase 3 • Elegancia Sintáctica',
    title: 'Día 5: El Congiuntivo de Opinión & Futuro con Quando',
    badge: 'Nivel B1–B2',
    objective: 'Dominar el cruce modal ("Credo che sia" vs. "Quando arriverai") y aprobar el Test Diagnóstico.',
    steps: [
      { id: 'it_s5_1', title: 'Domina el capítulo del Congiuntivo contrastivo', tab: 'grammar', xp: 25 },
      { id: 'it_s5_2', title: 'Escucha y analiza "Torna a casa" de Måneskin', tab: 'karaoke', xp: 20 },
      { id: 'it_s5_3', title: 'Supera el Test Diagnóstico Anti-Itañol (>70%)', tab: 'test', xp: 35 },
    ],
    cefrSkill: 'B1/B2: Expresión de opiniones, matices e hipótesis complejas'
  }
];

export const esItCefrMilestones = [
  {
    level: 'A1 Exprés',
    name: 'Transparencia & Fonética Italiana',
    desc: 'Aprovechas el 82% de léxico compartido dominando C/CH, G/GH, GLI, GN y artículos il/lo/la.',
    status: 'Ventaja Hispana Activa',
    progress: 100,
    color: 'emerald'
  },
  {
    level: 'A2',
    name: 'Ruptura del "Itañol" (Foco Actual)',
    desc: 'Essere vs. Avere con concordancia, preposiciones articuladas (nel, sullo, dallo) y erradicación de falsos amigos.',
    status: 'En Entrenamiento',
    progress: 60,
    color: 'amber'
  },
  {
    level: 'B1–B2',
    name: 'Fluidez Nativa: CI, NE & Congiuntivo',
    desc: 'Uso automático de "ci/ne/ce l\'ho", congiuntivo tras verbos de opinión y marcadores pragmáticos (magari, mica, proprio).',
    status: 'Meta de Maestría',
    progress: 25,
    color: 'stone'
  }
];

// 15. BIBLIOTECA PEDAGÓGICA PARA ITALIANO (ES ➔ IT)
export const esItPedagogyArticles = [
  {
    id: 'it_ped_1',
    title: '1. La Paradoja de la Cercanía: Cómo Evitar la Fosilización del "Itañol"',
    subtitle: 'Por qué los hispanohablantes avanzan rápido al principio pero se estancan si no entrenan por contraste',
    icon: 'Brain',
    readingTime: '4 min',
    summary: 'En lingüística aplicada se denomina "transferencia negativa por transparencia": como te entienden aunque digas *ho andato* o *credo che è*, el cerebro deja de prestar atención a la forma. El método contrastivo invierte eso enfocando el 90% de tu energía solo donde el italiano diverge del español.',
    keyConcepts: [
      { term: 'Foco Asimétrico', desc: 'No pierdas horas memorizando qué es un subjuntivo o el imperfecto (son casi idénticos al español); invierte ese tiempo en CI, NE, essere/avere y preposiciones articuladas.' },
      { term: 'Consonantes Dobles (Doppie)', desc: 'En italiano la longitud consonántica distingue significados reales: pala (pala) vs. palla (pelota), pena (pena) vs. penna (bolígrafo), sete (sed) vs. sette (siete), nono (noveno) vs. nonno (abuelo).' }
    ],
    actionPlan: 'Escucha siempre el audio IA fijándote en la pausa microscópica de las consonantes dobles (tutto, bello, mamma, caffè) y repite en voz alta los chunks con ci y ne.'
  },
  {
    id: 'it_ped_2',
    title: '2. Mapa Completo de Pronunciación Italiana en 3 Minutos',
    subtitle: 'Cinco reglas infalibles: en italiano todo se lee exactamente según su ortografía',
    icon: 'Volume2',
    readingTime: '3 min',
    summary: 'El italiano tiene solo 7 sonidos vocálicos y cero letras mudas extrañas, pero invierte el valor de CH/GH frente al español.',
    keyConcepts: [
      { term: 'CE / CI vs. CHE / CHI', desc: 'CE/CI suenan como la CH española (cena = /tʃena/, ciao = /tʃao/). Para el sonido /k/ fuerte se escribe una H: CHE /ke/, CHI /ki/ (chiave = /kjave/, bruschetta = /brusketta/, ¡nunca *brusheta*!).' },
      { term: 'GE / GI vs. GHE / GHI', desc: 'GE/GI suenan suaves como el inglés J en "jazz" (gelato, giro). GHE/GHI suenan como "gue/gui" en español (spaghetti, ghiaccio).' },
      { term: 'GLI, GN y SCE/SCI', desc: 'GLI = LL palatal líquida (famiglia, aglio); GN = Ñ española (gnocchi, bagno); SCE/SCI = SH suave (pesce, uscire, sciopero).' }
    ],
    actionPlan: 'Lee en voz alta: "Chiara mangia gli gnocchi e la bruschetta al ghiaccio a Firenze" y compáralo con el botón de voz IA.'
  }
];
