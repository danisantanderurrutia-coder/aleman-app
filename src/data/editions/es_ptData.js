// =========================================================================
// PORTUGUÊSMESTRE (ES ➔ PT-BR): Portugués Brasileño Contrastivo para Hispanohablantes
// Fonética abierta, musicalidad brasileña y erradicación quirúrgica del "portuñol"
// =========================================================================

// 1. LOS 4 PILARES ESTRUCTURALES DEL PORTUGUÉS BRASILEÑO PARA HISPANOHABLANTES
export const esPtPillars = [
  {
    id: 'fonetica_brasileira',
    title: 'Fonética Brasileña & Nasales',
    subtitle: 'ão / õe, vocales abiertas (é/ó) vs. cerradas (ê/ô) y ti➔tchi / di➔dji',
    desc: 'El secreto del acento brasileño: vocales nasales resonantes (coração, pães), palatalización musical de T/D ante I o E final átona (leite = [leitchi], bom dia = [bom djia]) y R inicial aspirada suave.',
    action: 'Escuchar & Dominar',
    tab: 'grammar',
    badge: 'Pilar 1',
    color: 'emerald',
  },
  {
    id: 'contracoes_heterogenericos',
    title: 'Contracciones & Heterogenéricos',
    subtitle: 'No, na, pelo, pro + "a ponte, a viagem, o leite, o sangue"',
    desc: 'En Brasil las preposiciones se funden casi siempre con artículos (em+o=no, por+a=pela, para+o=pro), y decenas de palabras cotidianas invierten su género respecto al español (-agem siempre femenino!).',
    action: 'Entrenar O vs. A',
    tab: 'articles',
    badge: 'Pilar 2',
    color: 'amber',
  },
  {
    id: 'futuro_subjuntivo_pessoal',
    title: 'Futuro do Subjuntivo & Infinitivo Pessoal',
    subtitle: '"Quando você vier", "Se eu tiver" y "Para nós fazermos"',
    desc: 'Dos joyas vivas del portugués que el español perdió: toda condición o tiempo futuro usa Futuro do Subjuntivo (vier, for, tiver, quiser), y el infinitivo se conjuga por persona (antes de sairmos).',
    action: 'Anti-Portuñol Lab',
    tab: 'yoda',
    badge: 'Pilar 3',
    color: 'blue',
  },
  {
    id: 'falsos_amigos_portunhol',
    title: 'Cazador de Portuñol & Gírias',
    subtitle: 'Esquisito = raro, borracha = goma, presunto = jamón, acordar = despertar',
    desc: 'Con un 89% de similitud léxica escrita, el peligro real son los falsos amigos cotidianos y estructuras como "gostar DE", "morar vs. viver" y responder repitiendo el verbo ("Gostou? — Gostei!").',
    action: 'Cazar Trampas',
    tab: 'cognates',
    badge: 'Pilar 4',
    color: 'purple',
  },
];

// 2. TEMAS DE GRAMÁTICA CONTRASTIVA (ES ➔ PT-BR)
export const esPtGrammarTopics = [
  {
    id: 'pronomes_fonetica_br',
    title: 'El Sistema Brasileño Vivo: Você, A gente & Fonética Musical',
    subtitle: 'Cómo se habla realmente en Río, São Paulo y todo Brasil hoy',
    level: 'A1–A2 Esencial',
    icon: 'Layers',
    originExplanation: {
      whyItExists: 'Si intentas traducir "tú hablas / nosotros hablamos / vosotros habláis" literalmente, sonarás al siglo XIX. En el portugués brasileño estándar moderno, el sistema verbal cotidiano se simplificó a solo 3 conjugaciones activas gracias a VOCÊ ("tú", con verbo en 3.ª sg.) y A GENTE ("nosotros" coloquial, también con verbo en 3.ª sg.!).',
      theThreeRoles: [
        {
          name: '1. VOCÊ y A GENTE (La revolución de la 3.ª persona)',
          question: '¿Cómo se conjuga el 80% de la conversación brasileña?',
          role: '• Eu falo (yo hablo)\n• Você / Ele / Ela / A gente FALA (tú hablas, él/ella habla, ¡nosotros hablamos!)\n• Vocês / Eles / Elas FALAM (ustedes/vosotros hablan, ellos hablan).',
          example: 'Você mora no Rio? — Moro sim! A gente vai pra praia agora.',
          color: 'emerald',
          secret: '👉 ¡Atención hispanohablante! En español "la gente" significa "las personas en general". En Brasil "A GENTE" significa "NOSOTROS" ("A gente se vê amanhã!" = ¡Nos vemos mañana!).'
        },
        {
          name: '2.Las 4 Reglas de Oro del Acento Brasileño (PT-BR)',
          question: '¿Por qué escrito parece español pero hablado suena tan distinto?',
          role: '1) -E y -O átonas al final de palabra cierran en [i] y [u]: leite ➔ [leitchi], tudo ➔ [tudu].\n2) TI / DI (y TE/DE finales) palatalizan en [tʃi] y [dʒi]: dia ➔ [dʒia], noite ➔ [noitʃi].\n3) L al final de sílaba suena como [u]: Brasil ➔ [Braziu], sol ➔ [sou].\n4) R inicial o RR suena aspirada suave [h]: Rio ➔ [Hiu], carro ➔ [kahu].',
          example: 'Bom dia! Tudo bem com você? [Bom dʒia! Tudu bẽj kõ vosê?]',
          color: 'amber',
          secret: '⭐ Distinción vital de timbre: avô (ô cerrada = abuelo) vs. avó (ó abierta = abuela)!'
        },
        {
          name: '3. Gerundio Brasileño & "Ter" en vez de "Haver"',
          question: '¿Qué estás haciendo? ¿Qué hay aquí?',
          role: 'A diferencia de Portugal ("estou a fazer"), Brasil usa el gerundio igual que el español ("estou fazendo / tô fazendo"). Y para decir "HAY" existencial, en Brasil se usa "TEM": "Tem café?" (¿Hay café?), "Não tem problema!" (¡No hay problema!).',
          example: 'O que você tá fazendo? — Tô passando um café fresquinho. Tem bolo também!',
          color: 'blue',
          secret: '🔑 En el habla diaria brasileña "estou / está / estamos" se reducen oralmente a "tô / tá / tamo": "Tá tudo certo!"'
        }
      ],
      quickTrick: '🧠 3 Claves Brasileñas Inmediatas:\n• "Nosotros vamos" ➔ A gente vai (singular!) o Nós vamos.\n• "¿Hay lugar?" ➔ Tem lugar? (¡en Brasil TEM = hay!).\n• "Hecho" en tiempos compuestos usa TER, nunca haver: "Tenho trabalhado muito" (= llevo trabajando mucho últimamente).'
    },
    theoreticalDossier: [
      {
        title: 'Cuidado con el Pretérito Perfeito Composto (Tenho feito ≠ He hecho)',
        content: '¡Falso amigo gramatical enorme!\n\n• Para algo que ocurrió hoy ("Hoy he desayunado tarde"), el portugués NUNCA usa verbo compuesto: usa siempre Pretérito Perfeito Simples: "Hoje tomei café tarde".\n• El compuesto con TER ("Tenho estudado muito", "Ultimamente tenho dormido pouco") significa una ACCIÓN REPETIDA desde el pasado reciente hasta hoy ("He estado estudiando mucho últimamente / vengo estudiando").'
      }
    ],
    customTable: {
      title: 'Paradigma Verbal Real del Portugués Brasileño',
      subtitle: 'Observa cómo "você" y "a gente" reducen drásticamente la carga de conjugación.',
      headers: ['Pronombre BR', 'Equivalente ES', 'Falar (hablar)', 'Comer', 'Ir', 'Estar (oral BR)'],
      rows: [
        ['Eu', 'Yo', 'falo', 'como', 'vou', 'estou (tô)'],
        ['Você', 'Tú / Vos', 'fala', 'come', 'vai', 'está (tá)'],
        ['Ele / Ela', 'Él / Ella', 'fala', 'come', 'vai', 'está (tá)'],
        ['A gente', 'Nosotros (oral)', 'fala (!)', 'come (!)', 'vai (!)', 'está (tá)'],
        ['Nós', 'Nosotros (estándar)', 'falamos', 'comemos', 'vamos', 'estamos'],
        ['Vocês / Eles', 'Ustedes / Vosotros / Ellos', 'falam', 'comem', 'vão', 'estão (tão)']
      ]
    },
    sentenceRayX: [
      {
        de: 'A gente tá morando em São Paulo, perto do metrô.',
        es: 'Nosotros estamos viviendo en São Paulo, cerca del metro.',
        breakdown: [
          { segment: 'A gente', role: 'Nosotros coloquial (+ verbo 3.ª sg.)' },
          { segment: 'tá morando', role: 'está + gerúndio (residir = morar)' },
          { segment: 'em São Paulo', role: 'Sin artículo (São Paulo no lleva artículo)' },
          { segment: 'do metrô', role: 'Contracción: de + o = do' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo dices de forma 100% natural en Brasil "¿Hay algún cajero cerca de aquí?"?',
        translation: '¿Hay algún cajero automático cerca de aquí?',
        options: [
          'Tem algum caixa eletrônico perto daqui?',
          'Há algum cajero perto de aqui?',
          'Haverá alguma caixa perto daqui?',
          'Está algum caixa eletrônico cerca daqui?'
        ],
        correct: 0,
        explanation: 'En Brasil la existencia cotidiana ("hay") se expresa con TEM, y "de + aqui" se contrae obligatoriamente en "daqui". (¡Y "perto" = cerca!).'
      },
      {
        question: 'Completa con el verbo correcto: "Amanhã a gente ___ cedo para a praia."',
        translation: 'Mañana nosotros vamos temprano a la playa.',
        options: ['vai', 'vamos', 'vão', 'ides'],
        correct: 0,
        explanation: '"A gente" significa "nosotros", pero gramaticalmente concuerda SIEMPRE en 3.ª persona singular: "a gente vai"!'
      }
    ]
  },
  {
    id: 'contracoes_obrigatorias_pt',
    title: 'Contracciones Obligatorias & Crase (No, Na, Pelo, Pro, À)',
    subtitle: 'Por qué nunca se dice "em o Brasil" ni "por a rua"',
    level: 'A1–A2 Estructural',
    icon: 'Compass',
    originExplanation: {
      whyItExists: 'Mientras el español solo contrae "a + el = al" y "de + el = del", el portugués fusiona obligatoriamente las preposiciones DE, EM, A y POR (y oralmente PARA) con todos los artículos definidos (o, a, os, as), indefinidos (um, uma) y demostrativos (este, esse, aquele, isso, aqui). Decir *"em a casa"* es tan incorrecto como decir *"en el" -> "a el perro"* en español.',
      theThreeRoles: [
        {
          name: '1. EM + Artículo ➔ NO / NA / NOS / NAS (y NUM / NUMA)',
          question: '¿Dónde está? (Onde fica?)',
          role: 'em + o = NO, em + a = NA, em + os = NOS, em + as = NAS. También con demostrativos: neste, nesse, naquele, nisso.',
          example: 'Moro no Brasil, na cidade do Rio de Janeiro. / Pensei nisso ontem.',
          color: 'emerald',
          secret: '👉 Países con artículo (no Brasil, na Argentina, na Itália, nos Estados Unidos) vs. países/ciudades sin artículo (em Portugal, em São Paulo, em Madri).'
        },
        {
          name: '2. DE y POR + Artículo ➔ DO / DA y PELO / PELA',
          question: '¿De dónde viene? ¿Por dónde pasa?',
          role: 'de + o = DO, de + a = DA (y daqui, disso, daquele). por + o = PELO, por + a = PELA, por + os = PELOS, por + as = PELAS.',
          example: 'Obrigado pela ajuda! / Caminhamos pela praia de Ipanema.',
          color: 'blue',
          secret: '⭐ Regla de agradecimiento: hombres dicen "Obrigado", mujeres dicen "Obrigada", y siempre va seguido de POR contraído ("Obrigado pelo convite!").'
        },
        {
          name: '3. A + Artículo ➔ AO / À (Crase) y PARA ➔ PRO / PRA',
          question: '¿Adónde vas?',
          role: 'a + o = AO; a + a = À (con acento grave llamado "crase": vou à praia, às oito horas). En Brasil hablado, "para + o/a" se contrae constantemente en PRO / PRA ("Vou pra casa", "Dá pro gasto").',
          example: 'A reunião vai das nove às onze. / Vamos pro centro agora?',
          color: 'purple',
          secret: '🔑 Las horas determinadas llevan siempre AO / À / ÀS: "ao meio-dia", "à uma hora", "às sete da noite".'
        }
      ],
      quickTrick: '🧠 Las 4 Familias de Contracción:\n• EM: no, na, nos, nas\n• DE: do, da, dos, das\n• POR: pelo, pela, pelos, pelas\n• PARA (oral BR): pro, pra, pros, pras'
    },
    theoreticalDossier: [
      {
        title: 'Regimen de Verbos Comunes: Gostar DE, Precisar DE, Ir EM/PARA',
        content: 'En portugués varios verbos esenciales exigen preposiciones que disparan contracciones:\n\n• GOSTAR DE + algo: "¡Me gusta la música brasileña!" ➔ "Eu gosto DA música brasileira!" (nunca sin DE: *Eu gosto música* ❌).\n• PRECISAR DE + sustantivo: "Necesito el pasaporte" ➔ "Preciso DO passaporte" (con verbo va sin de: "Preciso ir").\n• ESQUECER / LEMBRAR: sin pronombre van directos ("Esqueci a chave"); si los haces reflexivos exigen DE ("Me esqueci DA chave").'
      }
    ],
    customTable: {
      title: 'Tabla Maestra de Contracciones Portuguesas',
      subtitle: 'Fusiones obligatorias en lengua escrita y hablada.',
      headers: ['Preposición', '+ o (el)', '+ a (la)', '+ os (los)', '+ as (las)', '+ isso / aqui'],
      rows: [
        ['DE (de)', 'do', 'da', 'dos', 'das', 'disso / daqui'],
        ['EM (en)', 'no', 'na', 'nos', 'nas', 'nisso / —'],
        ['POR (por)', 'pelo', 'pela', 'pelos', 'pelas', 'por isso'],
        ['A (a)', 'ao', 'à (crase)', 'aos', 'às', '—'],
        ['PARA (coloquial BR)', 'pro', 'pra', 'pros', 'pras', 'pra isso / pra cá']
      ]
    },
    sentenceRayX: [
      {
        de: 'Eu gosto muito da comida daqui, obrigado pela recomendação!',
        es: 'Me gusta mucho la comida de aquí, ¡gracias por la recomendación!',
        breakdown: [
          { segment: 'Eu gosto', role: 'Sujeto = persona que siente gusto' },
          { segment: 'da comida', role: 'gostar DE + a = da (obligatorio!)' },
          { segment: 'daqui', role: 'de + aqui' },
          { segment: 'pela recomendação', role: 'por + a = pela' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo traduces "Me gustan mucho las playas del nordeste de Brasil"?',
        translation: 'Me gustan mucho las playas del nordeste de Brasil.',
        options: [
          'Eu gosto muito das praias do nordeste do Brasil.',
          'Me gostam muito as praias del nordeste de Brasil.',
          'Eu gosto muito as praias do nordeste em Brasil.',
          'A mim me gosta das praias no Brasil.'
        ],
        correct: 0,
        explanation: 'Gostar rige siempre DE (de+as = das), nordeste masculino (de+o = do) y Brasil lleva artículo masculino (do Brasil).'
      },
      {
        question: 'Completa: "Muito obrigado ___ atenção! Nos vemos ___ oito horas ___ restaurante."',
        translation: '¡Muchas gracias por la atención! Nos vemos a las ocho en el restaurante.',
        options: ['pela / às / no', 'por a / as / em o', 'pelo / às / na', 'da / a as / no'],
        correct: 0,
        explanation: 'por + a atenção = pela; a + as oito horas = às (crase); em + o restaurante = no.'
      }
    ]
  },
  {
    id: 'futuro_subjuntivo_pt',
    title: 'El Futuro do Subjuntivo: El Tiempo Rey que Español Perdió',
    subtitle: 'Quando você vier, se eu tiver tempo, assim que ele chegar',
    level: 'A2–B1 Crítico',
    icon: 'Sparkles',
    originExplanation: {
      whyItExists: 'En el español medieval existía ("donde fueres, haz lo que vieres"), pero desapareció del habla moderna. ¡En portugués brasileño está MÁS VIVO QUE NUNCA! Cada vez que hablas del futuro después de QUANDO (cuando), SE (si condicional!), ENQUANTO (mientras), ASSIM QUE (en cuanto) o COMO, es obligatorio usar el Futuro do Subjuntivo. Usar presente (*se eu tenho*, *quando você vem*) delata inmediatamente el portuñol.',
      theThreeRoles: [
        {
          name: '1. ¿Cómo se forma? (A partir del "Eles" del Pretérito!)',
          question: '¿De dónde sale la raíz de los verbos irregulares?',
          role: 'Toma la 3.ª persona plural del pretérito indefinido (eles foram, tiveram, fizeram, vieram, quiseram, puderam, souberam) y quítale "-am". ¡En verbos regulares coincide con el infinitivo (falar, comer, abrir), pero en los irregulares cambia radicalmente!',
          example: 'ter (tiveram) ➔ se eu TIVER / ir-ser (foram) ➔ quando você FOR / vir (vieram) ➔ quando ela VIER.',
          color: 'blue',
          secret: '👉 Los 7 magníficos irregulares que oirás 50 veces al día en Brasil: FOR (ir/ser), TIVER (ter), FIZER (fazer), VIER (vir = venir), VIR (ver!), QUISER (querer), PUDER (poder).'
        },
        {
          name: '2. Condicionales Reales con SE ("Si tienes duda, pregunta")',
          question: '¿Por qué en español va en presente ("si tienes") y en PT no?',
          role: 'En español "si" rechaza el subjuntivo presente ("Si tienes hambre, come"). En portugués, si la condición apunta al futuro o eventualidad, SE exige FUTURO DO SUBJUNTIVO: "Se você tiver fome, pode comer!".',
          example: 'Se chover amanhã, a gente fica em casa. / Se você quiser, te busco no aeroporto.',
          color: 'amber',
          secret: '⭐ "¡Si Dios quiere!" en Brasil es "Se Deus quiser!" (nunca *Se Deus quer*).'
        },
        {
          name: '3. Temporales y Relativas Futuras (Quando, Assim que, O que)',
          question: '¿Cuándo me llamas? ¿Hago lo que quieras?',
          role: 'Tras quando, assim que / logo que (apenas/en cuanto), sempre que y relativos de futuro ("faça o que você quiser" = haz lo que quieras).',
          example: 'Quando você chegar em casa, me manda uma mensagem! / Assim que eu souber, te aviso.',
          color: 'purple',
          secret: '🔑 ¡Ojo al par mínimo más tramposo!: VIER = futuro de VIR (venir: "quando você vier aqui"), mientras que VIR = futuro de VER ("quando você vir o filme")!'
        }
      ],
      quickTrick: '🧠 Fórmula Anti-Portuñol Infalible:\n• ES "Si tienes / Cuando tengas" ➔ PT "Se você TIVER / Quando você TIVER"\n• ES "Si vas / Cuando vayas" ➔ PT "Se você FOR / Quando você FOR"\n• ES "Si vienes / Cuando vengas" ➔ PT "Se você VIER / Quando você VIER"'
    },
    theoreticalDossier: [
      {
        title: 'Tabla de los 8 Irregulares del Futuro do Subjuntivo',
        content: 'Conjugación para eu / você / ele / a gente (¡todas iguales!), nós (-mos), vocês/eles (-em):\n\n• SER / IR (foram) ➔ for, formos, forem ("Quando eu for ao Brasil...")\n• TER (tiveram) ➔ tiver, tivermos, tiverem ("Se a gente tiver tempo...")\n• FAZER (fizeram) ➔ fizer, fizermos, fizerem ("Faça o que você fizer...")\n• VIR [venir] (vieram) ➔ vier, viermos, vierem ("Quando ela vier...")\n• VER [ver] (viram) ➔ vir, virmos, virem ("Se você o vir, avise!")\n• QUERER (quiseram) ➔ quiser, quisermos, quiserem ("Quando você quiser!")\n• PODER (puderam) ➔ puder, pudermos, puderem ("Assim que eu puder...")\n• SABER (souberam) ➔ souber, soubermos, souberem ("Quando eu souber...")\n• ESTAR (estiveram) ➔ estiver ("Quando estiver pronto...")'
      }
    ],
    customTable: {
      title: 'Contraste Directo: Español vs. Futuro do Subjuntivo Brasileño',
      subtitle: 'Las frases más frecuentes de la vida diaria donde debes activar este tiempo.',
      headers: ['Español', 'Portuñol Incorrecto ❌', 'Portugués Brasileño Real ✅', 'Verbo Base'],
      rows: [
        ['Si tienes tiempo, llámame', '*Se você tem tempo...*', 'Se você TIVER tempo, me liga!', 'ter ➔ tiver'],
        ['Cuando vayas al súper...', '*Quando você vá...*', 'Quando você FOR ao mercado...', 'ir ➔ for'],
        ['Cuando vengas a Río...', '*Quando você venha...*', 'Quando você VIER pro Rio...', 'vir ➔ vier'],
        ['Haz lo que quieras', '*Faz o que queiras*', 'Faça o que você QUISER', 'querer ➔ quiser'],
        ['En cuanto esté listo', '*Assim que esteja pronto*', 'Assim que ESTIVER pronto', 'estar ➔ estiver']
      ]
    },
    sentenceRayX: [
      {
        de: 'Quando você vier ao Rio, se tiver tempo, a gente vai ao Pão de Açúcar!',
        es: 'Cuando vengas a Río, si tienes tiempo, ¡vamos al Pan de Azúcar!',
        breakdown: [
          { segment: 'Quando você vier', role: 'Futuro do subjuntivo de VIR (venir)' },
          { segment: 'ao Rio', role: 'a + o Rio (Río lleva artículo masc.)' },
          { segment: 'se tiver tempo', role: 'SE condicional futuro + TIVER (ter)' },
          { segment: 'a gente vai', role: 'Nosotros vamos (presente con valor futuro)' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo dices en portugués brasileño "Si tienes hambre más tarde, hay comida en la nevera"?',
        translation: 'Si tienes hambre más tarde, hay comida en la nevera.',
        options: [
          'Se você tiver fome mais tarde, tem comida na geladeira.',
          'Se você tem fome mais tarde, há comida na nevera.',
          'Se você tenha fome mais tarde, tem comida em a geladeira.',
          'Quando você tem fome, está comida na geladeira.'
        ],
        correct: 0,
        explanation: 'Condición eventual futura con SE exige Futuro do Subjuntivo ("tiver"), "hay" en Brasil es "tem", y nevera es "a geladeira" (em+a = na).'
      },
      {
        question: 'Completa: "Me avisa assim que você ___ em casa e ___ falar!"',
        translation: '¡Avísame en cuanto llegues a casa y puedas hablar!',
        options: ['chegar / puder', 'chegue / possa', 'chega / pode', 'chegará / poderá'],
        correct: 0,
        explanation: '"Assim que" (en cuanto) referido al futuro exige Futuro do Subjuntivo: regular "chegar" e irregular de poder "puder".'
      }
    ]
  },
  {
    id: 'infinitivo_pessoal_pt',
    title: 'El Infinitivo Pessoal & Morar vs. Viver',
    subtitle: 'Conjugar el infinitivo ("para fazermos") y distinciones léxico-sintácticas clave',
    level: 'B1 Singularidad Lusa',
    icon: 'BookOpen',
    originExplanation: {
      whyItExists: 'El portugués posee una herramienta sintáctica única entre las grandes lenguas romances: el Infinitivo Pessoal (infinitivo flexionado). Donde el español se ve obligado a abrir una subordinada pesada con "que + subjuntivo" ("Es importante que nosotros lleguemos temprano", "Antes de que ellos salgan"), el portugués usa directamente preposición + infinitivo con desinencia personal ("É importante chegarmos cedo", "Antes de eles saírem")!',
      theThreeRoles: [
        {
          name: '1. ¿Cómo se conjuga el Infinitivo Pessoal? (¡Cero irregulares!)',
          question: '¿Cuál es su fórmula mágica?',
          role: 'A diferencia del Futuro do Subjuntivo, ¡el Infinitivo Pessoal NO TIENE NINGÚN IRREGULAR! Basta añadir al infinitivo puro (incluso ser, ir, ter, fazer):\n• eu / você / ele / a gente: Ø (falar, ser, ir)\n• nós: -MOS (falarmos, sermos, irmos, termos)\n• vocês / eles: -EM (falarem, serem, irem, terem).',
          example: 'É melhor nós irmos agora. / Comprei ingressos para vocês entrarem sem fila.',
          color: 'emerald',
          secret: '👉 Nota la diferencia en irregulares: Futuro do Subjuntivo "quando nós FORMOS", pero Infinitivo Pessoal "para nós IRMOS / SERMOS"!'
        },
        {
          name: '2. ¿Cuándo se usa? (Tras preposiciones y expresiones impersonales)',
          question: '¿Cuándo es preferible al subjuntivo?',
          role: 'Después de PARA, ANTES DE, DEPOIS DE, SEM, APESAR DE, POR y expresiones como "É bom / É importante / É difícil..." cuando quieres dejar clarísimo quién realiza la acción.',
          example: 'Apesar de estarem cansados, eles continuaram. / Espere até nós chegarmos.',
          color: 'blue',
          secret: '⭐ ¡Ojo! Nunca contraigas la preposición con el sujeto del infinitivo: se dice "antes DE ELES saírem" (no *deles*, porque "eles" es sujeto, no complemento!).'
        },
        {
          name: '3. Contrastes Verbales Vitales: Morar vs. Viver & Ir para vs. Ir a',
          question: '¿Dónde vives? ¿Te mudas o vas de visita?',
          role: '• MORAR = residir en una dirección, barrio o ciudad ("Moro em Berlim"). VIVER = estar vivo o modo de vida ("Vivo bem").\n• IR PARA = ir para quedarse mucho tiempo o destino habitual ("Fui morar no Brasil / Vou pro trabalho"). IR A (o EM oral) = visita breve.',
          example: 'Onde você mora? — Moro em Florianópolis há dois anos.',
          color: 'purple',
          secret: '🔑 Para duración hasta el presente ("desde hace 2 años"), el portugués usa HÁ o FAZ: "Moro aqui há dois anos / Faz dois anos que moro aqui".'
        }
      ],
      quickTrick: '🧠 Atajo Elegante:\nEn vez de traducir "Para que nosotros podamos entender" (*Para que nós possamos entender*), usa el Infinitivo Pessoal: "Para (nós) podermos entender"!'
    },
    theoreticalDossier: [
      {
        title: 'Assistir, Atender, Puxar, Empurrar: Verbos de Alto Riesgo',
        content: 'Cuatro verbos cotidianos que engañan a todo hispanohablante:\n\n• ASSISTIR (a um filme / jogo) = VER como espectador una película, serie o partido ("Ontem assisti a um filme ótimo"). Para "ayudar" usa AJUDAR, y para "asistir a clase" usa IR À AULA.\n• ATENDER = contestar el teléfono o abrir la puerta ("Atende o celular!").\n• PUXAR (en puertas de tiendas!) = ¡TIRAR / HALAR hacia ti! (falso amigo visual con el inglés push!).\n• EMPURRAR = empujar hacia adelante.'
      }
    ],
    customTable: {
      title: 'Infinitivo Pessoal vs. Futuro do Subjuntivo',
      subtitle: 'En verbos regulares coinciden, pero en irregulares se distinguen con total nitidez.',
      headers: ['Verbo', 'Infinitivo Pessoal (nós)', 'Infinitivo Pessoal (vocês/eles)', 'Futuro Subj. (nós)', 'Ejemplo Real'],
      rows: [
        ['falar (reg.)', 'falarmos', 'falarem', 'falarmos', 'Antes de falarmos com ela...'],
        ['ser', 'sermos', 'serem', 'formos', 'É importante sermos sinceros.'],
        ['ir', 'irmos', 'irem', 'formos', 'É melhor irmos de metrô.'],
        ['ter', 'termos', 'terem', 'tivermos', 'Apesar de terem razão...'],
        ['fazer', 'fazermos', 'fazerem', 'fizermos', 'Para fazermos tudo bem...']
      ]
    },
    sentenceRayX: [
      {
        de: 'É melhor nós sairmos cedo para não pegarmos trânsito na ponte.',
        es: 'Es mejor que salgamos temprano para no pillar tráfico en el puente.',
        breakdown: [
          { segment: 'É melhor', role: 'Expresión impersonal activadora' },
          { segment: 'sairmos', role: 'Infinitivo pessoal (sair + -mos)' },
          { segment: 'para não pegarmos', role: 'Preposición + negación + infinitivo pessoal' },
          { segment: 'na ponte', role: 'em + a ponte (¡puente es FEMENINO!)' }
        ]
      }
    ],
    exercises: [
      {
        question: '¿Cómo expresas de forma idiomática "Es importante que ellos sepan la verdad antes de salir"?',
        translation: 'Es importante que ellos sepan la verdad antes de salir.',
        options: [
          'É importante eles saberem a verdade antes de saírem.',
          'É importante eles souberem a verdade antes de sair.',
          'É importante que eles sabem a verdade antes de saírem.',
          'Está importante deles saber a verdade.'
        ],
        correct: 0,
        explanation: 'El Infinitivo Pessoal se forma siempre sobre el infinitivo puro + -em ("saberem", "saírem"), a diferencia del futuro do subjuntivo ("souberem").'
      },
      {
        question: '¿Cómo preguntas "¿Dónde vives?" y respondes "Vivo en Río desde hace tres años"?',
        translation: '¿Dónde vives? — Vivo en Río desde hace tres años.',
        options: [
          'Onde você mora? — Moro no Rio há três anos.',
          'Onde você vive? — Levo três anos vivendo em Rio.',
          'Donde você mora? — Moro em o Rio desde três anos.',
          'Onde mora você? — Estou morando ao Rio por três anos.'
        ],
        correct: 0,
        explanation: 'Residir es "morar", Río lleva artículo masculino ("no Rio"), y "desde hace X tiempo" se expresa con "há" (de haver impersonal temporal) o "faz".'
      }
    ]
  },
  {
    id: 'pragmatica_colocacao_br',
    title: 'Pragmática Brasileña: Colocación Pronominal & Respuestas Eco',
    subtitle: 'Por qué en Brasil se dice "Me liga!" y cómo responder sin usar "Sim"',
    level: 'A2–B2 Naturalidad',
    icon: 'MessageSquare',
    originExplanation: {
      whyItExists: 'Mientras en Portugal prevalece la ênclise detrás del verbo ("Chamo-me", "Dá-me"), el portugués brasileño hablado y literario moderno prefiere abrumadoramente la PRÓCLISE suave antes del verbo principal o entre auxiliar y gerundio/infinitivo ("Me chama", "Eu te amo", "Vou te explicar"). Además, Brasil tiene una regla pragmática deliciosa: responder preguntas de sí/no repitiendo el verbo de la pregunta.',
      theThreeRoles: [
        {
          name: '1. Respuestas Eco (Repetir el verbo en lugar de solo "Sim")',
          question: 'Você gostou do café? Você fala alemão?',
          role: 'En Brasil responder secamente "Sim" suena frío o libresco. Lo nativo es devolver el MISMO verbo conjugado en 1.ª persona (opcionalmente reforzado con "sim" detrás): "Gostou?" ➔ "Gostei!" / "Vai chover?" ➔ "Vai!" / "Entendeu?" ➔ "Entendi!".',
          example: 'Você já conhecia o Rio? — Conhecia sim, vim no ano passado!',
          color: 'emerald',
          secret: '👉 Para enfatizar negación también se duplica oralmente el "não": "Não sei não" o "Hoje não dá não".'
        },
        {
          name: '2. Pronombres en Brasil: "Me liga!", "Vou te ajudar", "Deixa eu ver"',
          question: '¿Dónde van me, te, se en Brasil?',
          role: 'En conversación brasileña natural los pronombres átonos van delante del verbo principal, incluso en perifrásticas: "Vou TE mandar o link" (en vez de *vou mandar-te*), "Estou ME acostumando". Y para 3.ª persona directa ("lo vi"), en Brasil coloquial se usa "vi ele / vi ela" o se omite ("Você comprou o livro? — Comprei!").',
          example: 'Me avisa quando chegar! / Posso te fazer uma pergunta?',
          color: 'amber',
          secret: '⭐ Expresión comodín brasileña: "Deixa eu ver!" (¡Déjame ver!) y "Vamos embora / Bora!" (¡Vámonos!).'
        },
        {
          name: '3. Gírias Elegantes y Expresiones Universales en Brasil',
          question: '¿Qué significan legal, bacana, beleza, saudade, dar um jeito?',
          role: '• LEGAL / BACANA / MASSA = genial, buena onda, estupendo (¡"legal" no es solo jurídico!).\n• BELEZA? / TUDO JOIA? = ¿todo bien? / vale, perfecto.\n• FICAR = quedarse, ponerse (estado emocional: "fiquei feliz!") o salir románticamente sin compromiso.\n• SAUDADE = nostalgia afectiva cálida ("Estou com saudade de você").',
          example: 'Fiquei muito feliz com a notícia! Que legal, né?',
          color: 'purple',
          secret: '🔑 "FICAR" reemplaza casi todos los verbos de cambio de estado del español (ponerse triste = ficar triste, quedarse en casa = ficar em casa, volverse loco = ficar louco, estar ubicado = Onde fica?).'
        }
      ],
      quickTrick: '🧠 Sonido 100% Brasileño:\n• "¿Entendiste?" ➔ "Entendeu? — Entendi!"\n• "Me puse muy contento" ➔ "Fiquei muito feliz!"\n• "¿Dónde queda el metro?" ➔ "Onde fica o metrô?"'
    },
    theoreticalDossier: [
      {
        title: 'Los Mil Rostros del Verbo FICAR en Brasil',
        content: 'Si dominas FICAR, ganas cinco verbos españoles de golpe:\n1. Ubicación permanente de lugares (= estar/quedar): "O hotel fica em Copacabana."\n2. Permanencia (= quedarse): "Hoje vou ficar em casa."\n3. Cambio de estado emocional o físico (= ponerse / quedarse): "Ela ficou surpresa", "O café ficou frio."\n4. Resultado o coste: "Ficou ótimo!" (¡Quedó buenísimo!), "Quanto ficou a conta?" (¿Cuánto salió la cuenta?).\n5. Relación casual brasileña: "Eles estão ficando há um mês."'
      }
    ],
    customTable: {
      title: 'Pragmática Conversacional: Español vs. Brasil',
      subtitle: 'Respuestas eco y giros cotidianos.',
      headers: ['Situación', 'Español', 'Portugués Brasileño Nativo', 'Clave Pragmática'],
      rows: [
        ['Confirmar pregunta', '¿Compraste el pan? — Sí.', 'Comprou o pão? — Comprei!', 'Respuesta eco con el verbo'],
        ['Cambio emocional', 'Me puse nervioso', 'Fiquei nervoso', 'Ficar + adjetivo'],
        ['Nostalgia', 'Te echo de menos', 'Tô com saudade de você', 'Estar com saudade de'],
        ['Proponer irse', '¡Vamos, vámonos!', 'Bora! / Vamos embora!', 'Aféresis de vamos embora ➔ bora'],
        ['Viabilidad', 'Hoy no se puede / no me da', 'Hoje não dá (pra ir)', 'Dar (para) = ser posible']
      ]
    },
    sentenceRayX: [
      {
        de: 'Fiquei com muita saudade daquela viagem, foi legal demais!',
        es: 'Me quedé con mucha nostalgia de aquel viaje, ¡fue genial de verdad!',
        breakdown: [
          { segment: 'Fiquei com saudade', role: 'Sentir nostalgia / echar de menos' },
          { segment: 'daquela viagem', role: 'de + aquela + viagem (¡femenino!)' },
          { segment: 'legal demais', role: 'demais pospuesto = muchísimo / súper' }
        ]
      }
    ],
    exercises: [
      {
        question: 'Un amigo brasileño te pregunta: "Você conseguiu comprar os ingressos?" ¿Cuál es la respuesta afirmativa más natural?',
        translation: '¿Conseguiste comprar las entradas? — ¡Sí, lo conseguí!',
        options: ['Consegui! Já estão no meu e-mail.', 'Sim, os he conseguido.', 'Tenho conseguido sim.', 'Fiz sim!'],
        correct: 0,
        explanation: 'En Brasil las preguntas totales se responden repitiendo el verbo principal conjugado en el mismo tiempo: "Conseguiu? — Consegui!".'
      },
      {
        question: '¿Cómo traduces "Me quedé muy sorprendido cuando vi dónde queda su casa"?',
        translation: 'Me quedé muy sorprendido cuando vi dónde queda su casa.',
        options: [
          'Fiquei muito surpreso quando vi onde fica a casa dela.',
          'Me quedei muito surpreendido quando vi onde está sua casa.',
          'Estive muito surpreso quando vier onde fica a sua casa.',
          'Pus-me muito surpreso ao ver onde mora a casa.'
        ],
        correct: 0,
        explanation: 'Ficar cubre tanto el cambio emocional ("fiquei surpreso") como la ubicación geográfica fija ("onde fica"). Y "su casa (de ella)" en Brasil se aclara con "a casa dela"!'
      }
    ]
  }
];

// 3. ENTRENADOR DE REFLEJOS: HETEROGENÉRICOS O (Masc.) vs. A (Fem.)
export const esPtArticleGameList = [
  {
    id: 'pt_ag1',
    article: 'a',
    word: 'ponte',
    fullSentence: 'A ponte Rio-Niterói é impressionante.',
    plural: 'as pontes',
    translation: 'el puente (¡FEMENINO en portugués!)',
    tips: 'Heterogenérico clásico: en español es "el puente" (masc.), pero en portugués es FEMENINO: a ponte bonita.'
  },
  {
    id: 'pt_ag2',
    article: 'o',
    word: 'leite',
    fullSentence: 'Quero um café com o leite bem quente.',
    plural: 'os leites',
    translation: 'la leche (¡MASCULINO en portugués!)',
    tips: 'Nunca digas *a leite*: en portugués (igual que en italiano y francés) la leche es MASCULINO: o leite!'
  },
  {
    id: 'pt_ag3',
    article: 'a',
    word: 'viagem',
    fullSentence: 'Boa viagem! Aproveite muito as férias.',
    plural: 'as viagens',
    translation: 'el viaje (¡TODAS las palabras en -AGEM son FEMENINAS!)',
    tips: 'Regla de oro infalible: mientras en español -aje es masculino (el viaje, el paisaje, el mensaje), en portugués -AGEM es SIEMPRE FEMENINO (a viagem, a paisagem, a mensagem, a garagem)!'
  },
  {
    id: 'pt_ag4',
    article: 'a',
    word: 'árvore',
    fullSentence: 'A árvore do jardim dá muita sombra.',
    plural: 'as árvores',
    translation: 'el árbol (¡FEMENINO en portugués!)',
    tips: 'En español es "el árbol" (masc.), pero en portugués es FEMENINO: uma árvore alta.'
  },
  {
    id: 'pt_ag5',
    article: 'o',
    word: 'sangue',
    fullSentence: 'Fiz um exame para doar o sangue.',
    plural: 'os sangues',
    translation: 'la sangre (¡MASCULINO en portugués!)',
    tips: 'En español "la sangre" (fem.), pero en portugués es MASCULINO: o sangue.'
  },
  {
    id: 'pt_ag6',
    article: 'a',
    word: 'cor',
    fullSentence: 'Qual é a cor favorita da sua camisa?',
    plural: 'as cores',
    translation: 'el color (¡FEMENINO en portugués!)',
    tips: '¡Cuidado hispanohablante! Tanto "a cor" (el color) como "a dor" (el dolor) son FEMENINOS en portugués.'
  },
  {
    id: 'pt_ag7',
    article: 'a',
    word: 'dor',
    fullSentence: 'Estou sentindo uma dor forte nas costas.',
    plural: 'as dores',
    translation: 'el dolor (¡FEMENINO en portugués!)',
    tips: 'En español "el dolor" (masc.), en portugués "A dor" (uma dor de cabeça).'
  },
  {
    id: 'pt_ag8',
    article: 'o',
    word: 'nariz',
    fullSentence: 'Estou com o nariz entupido por causa do frio.',
    plural: 'os narizes',
    translation: 'la nariz (¡MASCULINO en portugués!)',
    tips: 'En español es femenino ("la nariz"), pero en portugués es MASCULINO: o meu nariz.'
  },
  {
    id: 'pt_ag9',
    article: 'o',
    word: 'sal',
    fullSentence: 'Você pode me passar o sal, por favor?',
    plural: 'os sais',
    translation: 'la sal (¡MASCULINO en portugués!)',
    tips: 'En la mesa brasileña siempre es masculino: "o sal grosso" (para el churrasco!).'
  },
  {
    id: 'pt_ag10',
    article: 'o',
    word: 'mel',
    fullSentence: 'Chá de gengibre com o mel faz bem pra garganta.',
    plural: 'os méis',
    translation: 'la miel (¡MASCULINO en portugués!)',
    tips: 'Al igual que o leite y o sal, la miel es MASCULINO en portugués: o mel (aunque "lua de mel" mantiene lua femenina).'
  },
  {
    id: 'pt_ag11',
    article: 'o',
    word: 'sorriso',
    fullSentence: 'Ela tem o sorriso mais bonito da sala.',
    plural: 'os sorrisos',
    translation: 'la sonrisa (¡MASCULINO en portugués!)',
    tips: 'Tanto "o riso" (la risa) como "o sorriso" (la sonrisa) son MASCULINOS en portugués ("um sorriso aberto").'
  },
  {
    id: 'pt_ag12',
    article: 'a',
    word: 'garagem',
    fullSentence: 'O apartamento tem uma vaga na garagem.',
    plural: 'as garagens',
    translation: 'el garaje (sufijo -agem ➔ FEMENINO)',
    tips: 'Termina en -agem ➔ automáticamente FEMENINO: a garagem.'
  },
  {
    id: 'pt_ag13',
    article: 'a',
    word: 'mensagem',
    fullSentence: 'Acabei de receber a mensagem no WhatsApp.',
    plural: 'as mensagens',
    translation: 'el mensaje (sufijo -agem ➔ FEMENINO)',
    tips: 'Error número 1 del portuñol escrito: escribir *o mensagem*. Es SIEMPRE femenino: "uma mensagem de voz"!'
  },
  {
    id: 'pt_ag14',
    article: 'a',
    word: 'paisagem',
    fullSentence: 'A paisagem da Chapada Diamantina é incrível.',
    plural: 'as paisagens',
    translation: 'el paisaje (sufijo -agem ➔ FEMENINO)',
    tips: 'Terminación -agem ➔ femenino: uma bela paisagem.'
  },
  {
    id: 'pt_ag15',
    article: 'o',
    word: 'costume',
    fullSentence: 'Tomar café fresco à tarde é o costume lá em casa.',
    plural: 'os costumes',
    translation: 'la costumbre (sustantivos en -UME son MASCULINOS!)',
    tips: 'Regla simétrica opuesta a -agem: ¡las palabras terminadas en -UME son MASCULINAS en portugués! (o costume, o legume, o ciúme).'
  },
  {
    id: 'pt_ag16',
    article: 'o',
    word: 'legume',
    fullSentence: 'Gosto de assar o legume no forno com azeite.',
    plural: 'os legumes',
    translation: 'la verdura / hortaliza (terminación -ume ➔ MASCULINO)',
    tips: 'Doble nota: es MASCULINO (os legumes) y en Brasil significa hortalizas/verduras cocinadas (zanahoria, calabacín), no solo legumbres secas.'
  },
  {
    id: 'pt_ag17',
    article: 'a',
    word: 'origem',
    fullSentence: 'Qual é a origem dessa expressão brasileira?',
    plural: 'as origens',
    translation: 'el origen (¡FEMENINO en portugués!)',
    tips: 'Termina en -gem igual que viagem ➔ FEMENINO: a origem.'
  },
  {
    id: 'pt_ag18',
    article: 'a',
    word: 'equipe',
    fullSentence: 'Toda a equipe comemorou o resultado do projeto.',
    plural: 'as equipes',
    translation: 'el equipo de trabajo (¡FEMENINO en Brasil!)',
    tips: 'En Brasil "el equipo" profesional es "A equipe" (fem.); para un club de fútbol se usa "o time" (masc., del inglés team).'
  },
  {
    id: 'pt_ag19',
    article: 'o',
    word: 'pesadelo',
    fullSentence: 'O trânsito na sexta-feira foi um verdadeiro pesadelo.',
    plural: 'os pesadelos',
    translation: 'la pesadilla (¡MASCULINO en portugués!)',
    tips: 'En español "la pesadilla" (fem.), en portugués "O pesadelo" (masc.).'
  },
  {
    id: 'pt_ag20',
    article: 'o',
    word: 'alarme',
    fullSentence: 'Esqueci de ativar o alarme do celular!',
    plural: 'os alarmes',
    translation: 'la alarma / el despertador (¡MASCULINO en portugués!)',
    tips: 'En español es "la alarma" (fem.), pero en portugués es MASCULINO: o alarme tocou.'
  },
  {
    id: 'pt_ag21',
    article: 'a',
    word: 'estante',
    fullSentence: 'Coloquei os livros novos na estante da sala.',
    plural: 'as estantes',
    translation: 'el estante / la estantería (FEMENINO en portugués)',
    tips: 'En portugués "estante" es siempre femenino: a estante.'
  },
  {
    id: 'pt_ag22',
    article: 'o',
    word: 'protesto',
    fullSentence: 'O protesto pacífico fechou a avenida Paulista.',
    plural: 'os protestos',
    translation: 'la protesta (¡MASCULINO en portugués!)',
    tips: 'Termina en -o y es masculino: o protesto.'
  },
  {
    id: 'pt_ag23',
    article: 'a',
    word: 'estreia',
    fullSentence: 'Fomos assistir à estreia do filme ontem.',
    plural: 'as estreias',
    translation: 'el estreno (¡FEMENINO en portugués!)',
    tips: '"Estrenar" es estrear, y "el estreno" es femenino: a estreia!'
  },
  {
    id: 'pt_ag24',
    article: 'o',
    word: 'sinal',
    fullSentence: 'O sinal fechou, espere na faixa de pedestres.',
    plural: 'os sinais',
    translation: 'la señal / el semáforo / cobertura móvil (¡MASCULINO!)',
    tips: 'En Brasil "o sinal" significa tanto la señal, la cobertura del móvil ("estou sem sinal") como el semáforo en Río!'
  }
];

// 4. CATEGORÍAS Y LÉXICO SRS CONTRASTIVO (ES ➔ PT-BR)
export const esPtVocabularyCategories = [
  { id: 'all', name: 'Todo el Léxico', icon: 'Layers' },
  { id: 'padaria_boteco', name: '☕ Padaria, Boteco & Praias', icon: 'Coffee' },
  { id: 'mobilidade', name: '🚇 Mobilidade & Viagens', icon: 'Plane' },
  { id: 'moradia', name: '🏠 Apê, Aluguel & Cidade', icon: 'Home' },
  { id: 'trabalho', name: '💼 Trabalho & Dia a Dia', icon: 'Briefcase' },
  { id: 'saude', name: '🩺 Saúde & Bem-estar', icon: 'HeartPulse' },
  { id: 'girias_br', name: '🇧🇷 Brasil Vivo & Expressões', icon: 'MessageCircle' },
];

export const esPtVocabularyList = [
  {
    id: 'pt_v1',
    article: 'o',
    word: 'pão de queijo',
    plural: 'os pães de queijo',
    translation: 'el panecillo de queso de mandioca típico de Minas Gerais',
    category: 'padaria_boteco',
    exampleDe: 'Nada melhor que um café coado com pão de queijo quentinho!',
    exampleEs: '¡Nada mejor que un café filtrado con pan de queso calentito!',
    tips: 'Observa el plural nasal irregular de pão ➔ OS PÃES (mientras que mão ➔ as mãos, y lição ➔ as lições).'
  },
  {
    id: 'pt_v2',
    article: 'a',
    word: 'gorjeta',
    plural: 'as gorjetas',
    translation: 'la propina (¡"propina" en PT significa soborno!)',
    category: 'padaria_boteco',
    exampleDe: 'No Brasil, a taxa de serviço de dez por cento já funciona como gorjeta.',
    exampleEs: 'En Brasil, el cargo de servicio del diez por ciento ya funciona como propina.',
    tips: '⚠️ ¡Falso amigo crítico! En Brasil "propina" es SOBORNO/COIMA ilegal. La propina al camarero es "a gorjeta" o "os 10%".'
  },
  {
    id: 'pt_v3',
    article: 'o',
    word: 'suco',
    plural: 'os sucos',
    translation: 'el zumo / jugo natural de fruta',
    category: 'padaria_boteco',
    exampleDe: 'Vou pedir um suco de maracujá bem gelado, sem açúcar.',
    exampleEs: 'Voy a pedir un jugo de maracuyá bien helado, sin azúcar.',
    tips: 'En cualquier "casa de sucos" o esquina brasileña hay decenas de frutas tropicales (caju, acerola, açaí, goiaba).'
  },
  {
    id: 'pt_v4',
    article: 'o',
    word: 'chopp',
    plural: 'os chopps',
    translation: 'la cerveza de barril bien tirada (equivalente a la caña)',
    category: 'padaria_boteco',
    exampleDe: 'Dois chopps bem gelados na mesa da varanda, por favor!',
    exampleEs: '¡Dos cervezas de barril bien frías en la mesa de la terraza, por favor!',
    tips: 'Se pronuncia [ʃopi] (del alemán Schoppen!). La cerveza en botella grande de 600 ml para compartir se pide como "uma cerveja de garrafa".'
  },
  {
    id: 'pt_v5',
    article: 'a',
    word: 'passagem',
    plural: 'as passagens',
    translation: 'el pasaje / billete de avión o autobús (femenino!)',
    category: 'mobilidade',
    exampleDe: 'Comprei uma passagem de ida e volta para Florianópolis.',
    exampleEs: 'Compré un pasaje de ida y vuelta para Florianópolis.',
    tips: 'Para transporte es "a passagem" (fem.); para conciertos, cine o museos es "o ingresso".'
  },
  {
    id: 'pt_v6',
    article: 'a',
    word: 'carona',
    plural: 'as caronas',
    translation: 'el aventón / llevar a alguien en coche ("dar uma carona")',
    category: 'mobilidade',
    exampleDe: 'Tá chovendo muito, quer que eu te dê uma carona até o metrô?',
    exampleEs: 'Está lloviendo mucho, ¿quieres que te acerque en auto hasta el metro?',
    tips: '"Pegar carona" = ir de aventón / compartir coche.'
  },
  {
    id: 'pt_v7',
    article: 'o',
    word: 'engarrafamento',
    plural: 'os engarrafamentos',
    translation: 'el atasco de tráfico / taco',
    category: 'mobilidade',
    exampleDe: 'Pegamos um engarrafamento enorme na Marginal Pinheiros.',
    exampleEs: 'Pillamos un atasco enorme en la Marginal Pinheiros.',
    tips: 'En São Paulo también se dice mucho "o trânsito pesado" o "o congestionamento".'
  },
  {
    id: 'pt_v8',
    article: 'o',
    word: 'aluguel',
    plural: 'os aluguéis',
    translation: 'el alquiler / arriendo',
    category: 'moradia',
    exampleDe: 'O valor do aluguel não inclui o condomínio nem o IPTU.',
    exampleEs: 'El valor del alquiler no incluye los gastos comunes ni el impuesto municipal.',
    tips: 'Plural de palabras agudas en -el: -ÉIS (aluguel ➔ aluguéis, papel ➔ papéis, hotel ➔ hotéis).'
  },
  {
    id: 'pt_v9',
    article: 'o',
    word: 'apê (apartamento)',
    plural: 'os apês',
    translation: 'el piso / departamento (forma cariñosa universal en Brasil)',
    category: 'moradia',
    exampleDe: 'Vamos fazer um jantar lá no meu apê novo sexta-feira!',
    exampleEs: '¡Vamos a hacer una cena en mi depa nuevo el viernes!',
    tips: 'En portugués los días laborables se numeran: segunda-feira (lunes), terça, quarta, quinta, sexta-feira (viernes)!'
  },
  {
    id: 'pt_v10',
    article: 'a',
    word: 'geladeira',
    plural: 'as geladeiras',
    translation: 'la nevera / el refrigerador (en Portugal: frigorífico)',
    category: 'moradia',
    exampleDe: 'Coloquei a água de coco na geladeira pra gelar.',
    exampleEs: 'Puse el agua de coco en la nevera para enfriar.',
    tips: 'Vocabulario propio de Brasil: geladeira (nevera), fogão (cocina/estufa), pia (fregadero/lavabo), chuveiro (ducha).'
  },
  {
    id: 'pt_v11',
    article: 'o',
    word: 'celular',
    plural: 'os celulares',
    translation: 'el teléfono móvil / celular (en Portugal: telemóvel)',
    category: 'trabalho',
    exampleDe: 'A bateria do meu celular está acabando, você tem carregador?',
    exampleEs: 'La batería de mi móvil se está acabando, ¿tienes cargador?',
    tips: 'En Brasil nadie dice "telemóvel": es siempre "o celular", y WhatsApp se llama cariñosamente "o Zap" ("Me manda um zap!").'
  },
  {
    id: 'pt_v12',
    article: 'a',
    word: 'folga',
    plural: 'as folgas',
    translation: 'el día libre del trabajo ("dia de folga")',
    category: 'trabalho',
    exampleDe: 'Amanhã estou de folga, bora fazer uma trilha?',
    exampleEs: 'Mañana tengo el día libre, ¿vamos a hacer un sendero de montaña?',
    tips: 'También "uma trilha" es una caminata/senderismo en la naturaleza (muy popular en Río y Floripa).'
  },
  {
    id: 'pt_v13',
    article: 'o',
    word: 'orçamento',
    plural: 'os orçamentos',
    translation: 'el presupuesto / cotización',
    category: 'trabalho',
    exampleDe: 'Já aprovamos o orçamento do projeto para o próximo mês.',
    exampleEs: 'Ya aprobamos el presupuesto del proyecto para el próximo mes.',
    tips: 'La Ç (cê-cedilha) suena siempre como /s/ suave ante a, o, u (nunca se escribe ç ante e, i).'
  },
  {
    id: 'pt_v14',
    article: 'a',
    word: 'saudade',
    plural: 'as saudades',
    translation: 'la nostalgia cálida / el echar profundamente de menos',
    category: 'girias_br',
    exampleDe: 'Que saudade de conversar com você tomando um açaí!',
    exampleEs: '¡Qué ganas / nostalgia de conversar contigo tomando un açaí!',
    tips: 'La palabra más emblemática de la lengua portuguesa. Al despedirte o escribir a alguien querido: "Saudades!".'
  },
  {
    id: 'pt_v15',
    article: 'o',
    word: 'jeitinho',
    plural: 'os jeitinhos',
    translation: 'la maña / ingenio creativo para resolver algo ("dar um jeito")',
    category: 'girias_br',
    exampleDe: 'Não se preocupe, a gente sempre dá um jeito de resolver!',
    exampleEs: '¡No te preocupes, nosotros siempre encontramos la forma de resolverlo!',
    tips: '"Tem jeito?" = ¿Tiene arreglo?; "Não tem jeito" = No hay caso / no hay remedio; "Desse jeito" = De esa manera.'
  },
  {
    id: 'pt_v16',
    article: 'a',
    word: 'resenha',
    plural: 'as resenhas',
    translation: 'la juntada relajada entre amigos con charla y risas (gíria BR)',
    category: 'girias_br',
    exampleDe: 'Vai rolar uma resenha tranquila na casa do Pedro hoje à noite.',
    exampleEs: 'Va a haber una juntada tranquila en casa de Pedro esta noche.',
    tips: 'Observa también el verbo brasileño "rolar" = surgir / haber / suceder algo espontáneo ("Vai rolar música ao vivo!").'
  },
  {
    id: 'pt_v17',
    article: 'o',
    word: 'remédio',
    plural: 'os remédios',
    translation: 'el medicamento / la medicina (uso estándar en farmacias BR)',
    category: 'saude',
    exampleDe: 'Preciso passar na farmácia para comprar um remédio pra dor de cabeça.',
    exampleEs: 'Necesito pasar por la farmacia para comprar un medicamento para el dolor de cabeza.',
    tips: 'En Brasil "medicina" se refiere casi siempre a la carrera universitaria; las pastillas o jarabes son "remédios".'
  },
  {
    id: 'pt_v18',
    article: 'o',
    word: 'joelho',
    plural: 'os joelhos',
    translation: 'la rodilla (¡MASCULINO en portugués!)',
    category: 'saude',
    exampleDe: 'Machuquei o joelho jogando futebol de areia.',
    exampleEs: 'Me lastimé la rodilla jugando fútbol playa.',
    tips: 'Dígrafo LH = sonido palatal /ʎ/ (como LL tradicional o GLI italiano): joelho, olho (ojo), espelho, trabalho.'
  }
];

// 5. SPRINTS DIARIOS DE 7 PALABRAS (ES ➔ PT-BR)
export const esPtDailySprints = [
  {
    id: 'sprint_pt_1',
    dayNumber: 1,
    title: '📅 Día 1: Los Días de la Semana Portugueses (¡El Sistema de Feiras!)',
    description: 'El portugués es la única lengua romance que numera los días laborables del 2.º al 6.º.',
    words: [
      { id: 'spt1', article: 'a', word: 'segunda-feira', plural: 'as segundas-feiras', translation: 'el lunes (femenino: "na segunda")', exampleDe: 'Na segunda-feira começo um curso novo.', exampleEs: 'El lunes empiezo un curso nuevo.' },
      { id: 'spt2', article: 'a', word: 'terça-feira', plural: 'as terças-feiras', translation: 'el martes ("na terça")', exampleDe: 'Terça à noite tem aula de violão.', exampleEs: 'El martes por la noche hay clase de guitarra.' },
      { id: 'spt3', article: 'a', word: 'quarta-feira', plural: 'as quartas-feiras', translation: 'el miércoles ("na quarta")', exampleDe: 'A gente se encontra na quarta depois do trabalho?', exampleEs: '¿Nos encontramos el miércoles después del trabajo?' },
      { id: 'spt4', article: 'a', word: 'quinta-feira', plural: 'as quintas-feiras', translation: 'el jueves ("na quinta")', exampleDe: 'Quinta-feira já tem clima de fim de semana.', exampleEs: 'El jueves ya tiene ambiente de fin de semana.' },
      { id: 'spt5', article: 'a', word: 'sexta-feira', plural: 'as sextas-feiras', translation: 'el viernes ("Sextou!" = ¡por fin es viernes!)', exampleDe: 'Sextou! Vamos tomar um chopp hoje?', exampleEs: '¡Ya es viernes! ¿Vamos a tomar una caña hoy?' },
      { id: 'spt6', article: 'o', word: 'sábado', plural: 'os sábados', translation: 'el sábado (masculino: "no sábado")', exampleDe: 'No sábado de manhã vou à praia.', exampleEs: 'El sábado por la mañana voy a la playa.' },
      { id: 'spt7', article: 'o', word: 'fim de semana', plural: 'os fins de semana', translation: 'el fin de semana (coloquial BR: "o fds")', exampleDe: 'Bom fim de semana pra você!', exampleEs: '¡Buen fin de semana para ti!' }
    ]
  },
  {
    id: 'sprint_pt_2',
    dayNumber: 2,
    title: '🥥 Día 2: Padaria, Praia & Boteco Brasileño',
    description: 'Las 7 palabras imprescindibles para pedir comida y bebida en Brasil.',
    words: [
      { id: 'spt8', article: 'o', word: 'cafezinho', plural: 'os cafezinhos', translation: 'el cafecito recién filtrado', exampleDe: 'Aceita um cafezinho passado na hora?', exampleEs: '¿Aceptas un cafecito recién pasado?' },
      { id: 'spt9', article: 'o', word: 'pão na chapa', plural: 'os pães na chapa', translation: 'el pan francés tostado con mantequilla a la plancha', exampleDe: 'Quero um pão na chapa e uma média, por favor.', exampleEs: 'Quiero un pan a la plancha y un café con leche, por favor.' },
      { id: 'spt10', article: 'o', word: 'suco', plural: 'os sucos', translation: 'el jugo natural', exampleDe: 'Um suco de caju com gelo, por favor.', exampleEs: 'Un jugo de cajú con hielo, por favor.' },
      { id: 'spt11', article: 'o', word: 'petisco', plural: 'os petiscos', translation: 'el picoteo / la tapa de bar ("tira-gosto")', exampleDe: 'Pedimos uma porção de petiscos pra dividir.', exampleEs: 'Pedimos una ración de picoteo para compartir.' },
      { id: 'spt12', article: 'o', word: 'guardanapo', plural: 'os guardanapos', translation: 'la servilleta', exampleDe: 'Me vê mais um guardanapo, por gentileza?', exampleEs: '¿Me pasas una servilleta más, por amabilidad?' },
      { id: 'spt13', article: 'a', word: 'conta', plural: 'as contas', translation: 'la cuenta', exampleDe: 'Garçom, pode fechar a conta pra gente?', exampleEs: 'Camarero, ¿puede cerrar la cuenta para nosotros?' },
      { id: 'spt14', article: 'a', word: 'gorjeta', plural: 'as gorjetas', translation: 'la propina (¡nunca digas "propina"!)', exampleDe: 'A gorjeta de dez por cento já está incluída.', exampleEs: 'La propina del diez por ciento ya está incluida.' }
    ]
  },
  {
    id: 'sprint_pt_3',
    dayNumber: 3,
    title: '👻 Día 3: Los 7 Falsos Amigos Más Peligrosos en Brasil',
    description: 'Evita malentendidos cómicos o serios con estas 7 palabras idénticas al español.',
    words: [
      { id: 'spt15', article: 'o', word: 'presunto', plural: 'os presuntos', translation: 'el jamón cocido (presunto culpable = suposto)', exampleDe: 'Quero um misto-quente de queijo e presunto.', exampleEs: 'Quiero un sándwich caliente de queso y jamón.' },
      { id: 'spt16', article: 'o', word: 'polvo', plural: 'os polvos', translation: 'el pulpo (polvo del suelo = o pó / a poeira)', exampleDe: 'O polvo grelhado desse restaurante é divino.', exampleEs: 'El pulpo a la parrilla de ese restaurante es divino.' },
      { id: 'spt17', article: 'a', word: 'borracha', plural: 'as borrachas', translation: 'la goma de borrar / el caucho (borracha = bêbada)', exampleDe: 'Você me empresta uma borracha e um lápis?', exampleEs: '¿Me prestas una goma de borrar y un lápiz?' },
      { id: 'spt18', article: 'o', word: 'apelido', plural: 'os apelidos', translation: 'el apodo / sobrenombre (apellido = o sobrenome!)', exampleDe: 'Qual é o seu sobrenome? E você tem algum apelido?', exampleEs: '¿Cuál es tu apellido? ¿Y tienes algún apodo?' },
      { id: 'spt19', article: 'a', word: 'oficina', plural: 'as oficinas', translation: 'el taller mecánico o workshop (oficina = o escritório!)', exampleDe: 'Meu trabalho fica num escritório; o carro está na oficina.', exampleEs: 'Mi trabajo queda en una oficina; el auto está en el taller.' },
      { id: 'spt20', article: 'a', word: 'salada', plural: 'as saladas', translation: 'la ensalada (salada de sal = salgada!)', exampleDe: 'Essa sopa está um pouco salgada; prefiro a salada.', exampleEs: 'Esta sopa está un poco salada; prefiero la ensalada.' },
      { id: 'spt21', article: 'o', word: 'copo', plural: 'os copos', translation: 'el vaso (¡vaso en Brasil es maceta o inodoro!)', exampleDe: 'Me traz um copo d\'água bem gelada?', exampleEs: '¿Me traes un vaso de agua bien helada?' }
    ]
  },
  {
    id: 'sprint_pt_4',
    dayNumber: 4,
    title: '🇧🇷 Día 4: Expresiones Brasileñas de Oro (Fluidez Instantánea)',
    description: 'Las 7 palabras que harán que cualquier brasileño sonría al escucharte.',
    words: [
      { id: 'spt22', article: 'a', word: 'saudade', plural: 'as saudades', translation: 'la añoranza afectiva / echar de menos', exampleDe: 'Estou morrendo de saudade da praia.', exampleEs: 'Me muero de nostalgia por la playa.' },
      { id: 'spt23', article: 'a', word: 'beleza', plural: 'as belezas', translation: '¡vale / todo genial / de acuerdo! ("Beleza!")', exampleDe: 'Combinado às oito então? — Beleza!', exampleEs: '¿Quedamos a las ocho entonces? — ¡Perfecto!' },
      { id: 'spt24', article: 'o', word: 'rolê', plural: 'os rolês', translation: 'la vuelta / el paseo / el plan social ("dar um rolê")', exampleDe: 'Bora dar um rolê na Vila Madalena hoje?', exampleEs: '¿Vamos a dar una vuelta por Vila Madalena hoy?' },
      { id: 'spt25', article: 'a', word: 'galera', plural: 'as galeras', translation: 'el grupo de amigos / la peña / la gente buena onda', exampleDe: 'A galera toda vai se encontrar no parque.', exampleEs: 'Todo el grupo de amigos se va a encontrar en el parque.' },
      { id: 'spt26', article: 'o', word: 'carinho', plural: 'os carinhos', translation: 'el afecto / cuidado amable', exampleDe: 'Fomos recebidos com muito carinho na Bahia.', exampleEs: 'Fuimos recibidos con mucho cariño en Bahía.' },
      { id: 'spt27', article: 'o', word: 'cafuné', plural: 'os cafunés', translation: 'la caricia suave en el pelo o la cabeza', exampleDe: 'Fazer cafuné é uma palavra intraduzível do Brasil.', exampleEs: 'Hacer cafuné es una palabra intraducible de Brasil.' },
      { id: 'spt28', article: 'a', word: 'parceria', plural: 'as parcerias', translation: 'la complicidad / alianza / compañerismo ("parceiro")', exampleDe: 'Valeu pela parceria de sempre, meu amigo!', exampleEs: '¡Gracias por el compañerismo de siempre, amigo mío!' }
    ]
  }
];

// 6. PUZZLES DE SINTAXIS ORACIONAL (ES ➔ PT-BR)
export const esPtSentencePuzzles = [
  {
    id: 'sp_pt1',
    category: 'Futuro do Subjuntivo con QUANDO',
    translation: 'Cuando vengas a Río de Janeiro, ¡avísame!',
    tokens: ['Quando', 'você', 'vier', 'ao', 'Rio', 'de', 'Janeiro,', 'me', 'avisa!'],
    hint: 'Futuro do subjuntivo de vir = "vier" + contracción "ao" + próclise brasileña "me avisa".',
    grammarFocus: 'Futuro do subjuntivo obligatorio tras quando futuro.'
  },
  {
    id: 'sp_pt2',
    category: 'Condicional con SE + TEM existencial',
    translation: 'Si tienes sed, hay agua de coco en la nevera.',
    tokens: ['Se', 'você', 'tiver', 'sede,', 'tem', 'água', 'de', 'coco', 'na', 'geladeira.'],
    hint: 'Se + tiver (futuro subjuntivo de ter) + tem (= hay) + na (em + a) geladeira.',
    grammarFocus: 'Condicional eventual con futuro do subjuntivo + tem existencial.'
  },
  {
    id: 'sp_pt3',
    category: 'Régimen de GOSTAR DE + Contracción',
    translation: 'A nosotros nos gusta mucho la música brasileña.',
    tokens: ['A', 'gente', 'gosta', 'muito', 'da', 'música', 'brasileira.'],
    hint: '"A gente" lleva verbo en 3.ª singular (gosta) + "muito" + contracción obligatoria "da" (de + a).',
    grammarFocus: 'Concordancia singular de a gente y régimen preposicional de gostar de.'
  },
  {
    id: 'sp_pt4',
    category: 'Infinitivo Pessoal',
    translation: 'Es mejor que salgamos temprano para no perder el vuelo.',
    tokens: ['É', 'melhor', 'nós', 'sairmos', 'cedo', 'para', 'não', 'perdermos', 'o', 'voo.'],
    hint: 'Infinitivo conjugado en 1.ª plural (-mos): sairmos y perdermos (vuelo sin acento = o voo).',
    grammarFocus: 'Sustitución elegante de subordinada con que por Infinitivo Pessoal.'
  },
  {
    id: 'sp_pt5',
    category: 'Heterogenéricos & Duración con HÁ',
    translation: 'Vivo cerca del puente desde hace dos años.',
    tokens: ['Moro', 'perto', 'da', 'ponte', 'há', 'dois', 'anos.'],
    hint: 'Residir = morar; cerca de = perto de; puente es femenino (de + a = da ponte); desde hace = há.',
    grammarFocus: 'Morar + heterogenérico femenino a ponte + há temporal.'
  },
  {
    id: 'sp_pt6',
    category: 'Saudade & Contracción Demostrativa',
    translation: '¡Me quedé con mucha nostalgia de aquel viaje increíble!',
    tokens: ['Fiquei', 'com', 'muita', 'saudade', 'daquela', 'viagem', 'incrível!'],
    hint: 'Fiquei com saudade + daquela (de + aquela, porque viagem en -agem es femenino!).',
    grammarFocus: 'Expresión idiomática con ficar + heterogenérico femenino a viagem.'
  }
];

// 7. LABORATORIO ANTI-PORTUÑOL (PARA YODA-SYNTAX TRAINER EN ES ➔ PT-BR)
export const esPtSyntaxStory = {
  title: 'Anatomía del "Portuñol": Cómo pasar de improvisar a hablar Portugués Brasileño Real',
  subtitle: 'Por qué el 89% de vocabulario compartido requiere un radar gramatical preciso',
  year: 'Filología Luso-Brasileña Contrastiva',
  protagonists: 'Machado de Assis, Clarice Lispector, Tom Jobim y el hispanohablante en Brasil',
  article: 'Entre el español y el portugués existe la mayor cercanía léxica entre dos grandes lenguas del mundo (casi el 89% en texto escrito). Sin embargo, el hispanohablante que improvisa "portuñol" comete sistemáticamente cinco errores estructurales que rompen la musicalidad brasileña:\n\n1) Olvida contraer preposiciones (*em a praia* en lugar de "na praia").\n2) Usa presente tras "cuando" o "si" (*quando você vem / se eu tenho*) en vez del Futuro do Subjuntivo ("quando você vier / se eu tiver").\n3) Omite el "DE" obligatorio con gostar y precisar (*eu gosto música* en lugar de "eu gosto de música").\n4) Aplica el género español a palabras en "-agem" (*o viagem* en lugar de "a viagem") o líquidos (*a leite* en lugar de "o leite").\n5) Cae en falsos amigos hilarantes como pedir "um vaso" (¡inodoro/maceta!) en vez de "um copo", o decir que una comida está "exquisita" (*esquisita* = ¡rara/extraña!).'
};

export const esPtSyntaxQuotesList = [
  {
    id: 'pt-lab-1',
    yodaGerman: 'Quando você vem amanhã, se tem tempo, vamos a comer presunto.',
    standardGerman: 'Quando você vier amanhã, se tiver tempo, a gente vai comer presunto!',
    alternativeStandard: 'Quando você vier amanhã, se tiver tempo, vamos comer presunto!',
    spanishMeaning: 'Cuando vengas mañana, si tienes tiempo, vamos a comer jamón.',
    context: 'Triple error clásico de portuñol en planes futuros',
    badge: 'Futuro do Subjuntivo & Ir + Inf.',
    brokenRule: 'Falta de Futuro do Subjuntivo tras quando/se + "ir A + infinitivo" hispánico',
    syntaxDiagnosis: '1) "Quando" y "se" futuros exigen Futuro do Subjuntivo ("vier" y "tiver"). 2) ¡En portugués el futuro perifrástico "ir + infinitivo" NUNCA lleva la preposición "a" en medio! Se dice "vou comer / vamos sair", jamás *vamos a comer*. (Y recuerda que "presunto" es jamón!).',
    explanation: '¡Impecable! Vier + tiver + ir directo al infinitivo sin "a" intermedia.',
    wrongOptions: [
      { text: 'Quando você venha amanhã, se tenha tempo, vamos a comer.', explanation: 'Incorrecto: eso es subjuntivo presente calco del español, y sobra la "a" en "vamos a comer".' },
      { text: 'Quando você vier amanhã, se tem tempo, a gente vai a comer.', explanation: 'Incorrecto: "se" futuro también exige "tiver", y "vai comer" no lleva "a".' }
    ]
  },
  {
    id: 'pt-lab-2',
    yodaGerman: 'Me gosta muito o viagem por em o Brasil, a gente somos felizes!',
    standardGerman: 'Eu gosto muito da viagem pelo Brasil, a gente fica muito feliz!',
    alternativeStandard: 'Gosto demais da viagem pelo Brasil, a gente é muito feliz!',
    spanishMeaning: 'Me gusta mucho el viaje por Brasil, ¡nosotros somos/estamos muy felices!',
    context: 'Sintaxis de gostar + género de -agem + contracciones + concordancia de "a gente"',
    badge: 'Gostar DE & Contracciones',
    brokenRule: 'Calco de "me gusta", género masculino en viagem, falta de pelo y plural con a gente',
    syntaxDiagnosis: '1) En portugués la persona es el sujeto de "gostar DE" ("Eu gosto da..."). 2) Todas las palabras en "-agem" son FEMENINAS ("a viagem" ➔ de+a = "da viagem"). 3) por + o Brasil = "pelo Brasil". 4) "A gente" concuerda siempre en singular ("a gente é / a gente fica feliz").',
    explanation: '¡Cero portuñol! Dominaste gostar de, el femenino de -agem, pelo Brasil y la concordancia singular de a gente.',
    wrongOptions: [
      { text: 'Eu gosto muito o viagem pelo Brasil, a gente é feliz.', explanation: 'Incorrecto: falta la preposición "de" obligatoria con gostar, y viagem es femenino ("da viagem").' },
      { text: 'Eu gosto muito da viagem por Brasil, a gente somos felizes.', explanation: 'Incorrecto: Brasil lleva artículo ("pelo Brasil") y "a gente" jamás va con "somos".' }
    ]
  },
  {
    id: 'pt-lab-3',
    yodaGerman: 'Garçom, a comida está esquisita! Me traz um vaso de água e a propina?',
    standardGerman: 'Garçom, a comida está deliciosa! Me traz um copo d\'água e a conta com os dez por cento?',
    alternativeStandard: 'Garçom, o prato ficou ótimo! Pode trazer um copo de água e a conta?',
    spanishMeaning: 'Camarero, ¡la comida está exquisita! ¿Me trae un vaso de agua y la cuenta con la propina?',
    context: 'La tormenta perfecta de 3 falsos amigos en un restaurante brasileño',
    badge: 'Alerta Roja en Restaurante',
    brokenRule: 'Esquisita = rara/extraña; vaso = inodoro/maceta; propina = soborno ilegal',
    syntaxDiagnosis: '¡Si dices esa frase en Río causarás pánico! "Esquisito" significa RARO o desagradable (usa "delicioso / maravilhoso / ótimo"). "Vaso" es maceta o taza del baño ("vaso sanitário"); para beber pide siempre "UM COPO". Y "propina" es soborno político; pide "a gorjeta" o "os dez por cento"!',
    explanation: '¡Salvada monumental! Deliciosa + um copo d\'água + os dez por cento / gorjeta.',
    wrongOptions: [
      { text: 'Garçom, a comida está esquisita! Me traz um copo de água e a gorjeta?', explanation: 'Incorrecto: seguiste insultando al chef diciendo que su comida es rara ("esquisita")!' },
      { text: 'Garçom, a comida está ótima! Me traz um vaso de água?', explanation: 'Incorrecto: "um vaso" no es un vaso para beber, sino una maceta o inodoro ("um copo").' }
    ]
  },
  {
    id: 'pt-lab-4',
    yodaGerman: 'Hoje acordei com ele que levo três anos vivendo cerca do ponte.',
    standardGerman: 'Hoje combinei com ele: já faz três anos que moro perto da ponte!',
    alternativeStandard: 'Hoje lembrei disso: moro perto da ponte há três anos!',
    spanishMeaning: 'Hoy acordé con él / recordé: ¡ya hace tres años que vivo cerca del puente!',
    context: 'Acordar vs. combinar/lembrar + morar + perto + género de ponte',
    badge: 'Falsos Amigos Verbales',
    brokenRule: '"Acordar" significa despertarse de dormir; cerca es "perto" (cerca = valla); ponte es femenino',
    syntaxDiagnosis: 'En Brasil "acordar cedo" es DESPERTARSE temprano (ponerse de acuerdo es "combinar", y recordar es "lembrar"). "Cerca" en portugués es una valla de madera; cerca espacial es "PERTO DE". Residir es "morar", y "ponte" es femenino ("da ponte").',
    explanation: '¡Nivel experto! Combinar, morar, perto da ponte y faz três anos.',
    wrongOptions: [
      { text: 'Hoje acordei tarde e moro cerca do ponte.', explanation: 'Incorrecto: "cerca" significa valla y "ponte" es femenino ("perto da ponte").' },
      { text: 'Hoje combinei com ele que porto três anos vivendo na ponte.', explanation: 'Incorrecto: no existe "portar/levar anos vivendo" como en español; usa "moro há três anos".' }
    ]
  }
];

// 8. DIÁLOGOS DE SITUACIONES REALES EN BRASIL (ES ➔ PT-BR)
export const esPtDialogues = [
  {
    id: 'padaria_sp',
    title: 'Café da Manhã na Padaria em São Paulo',
    description: 'Pide el desayuno clásico paulistano con naturalidad fonética y respuestas eco.',
    badge: 'Gastronomía BR',
    cultureTip: 'Las "padarias" de São Paulo son verdaderos centros sociales abiertos desde el amanecer: pide "pão na chapa", "pão de queijo" y "um pingado" o "uma média" (café con leche).',
    lines: [
      { speaker: 'Atendente', german: 'Bom dia, chefia! Tudo joia? O que vai ser hoje?', spanish: '¡Buenos días, jefe! ¿Todo genial? ¿Qué va a ser hoy?' },
      { speaker: 'Você', german: 'Bom dia! Tudo ótimo! Me vê uma média bem quentinha e dois pães de queijo, por gentileza.', spanish: '¡Buenos días! ¡Todo excelente! Ponme un café con leche bien calentito y dos panes de queso, por amabilidad.' },
      { speaker: 'Atendente', german: 'Saindo agora do forno! Vai querer um copo de suco de laranja também?', spanish: '¡Saliendo ahora mismo del horno! ¿Vas a querer un vaso de jugo de naranja también?' },
      { speaker: 'Você', german: 'Quero sim! Com gelo e sem açúcar, por favor.', spanish: '¡Sí quiero! Con hielo y sin azúcar, por favor.' },
      { speaker: 'Atendente', german: 'Beleza! Já levo lá na sua mesa. Bom apetite!', spanish: '¡Perfecto! Ya te lo llevo a tu mesa. ¡Buen provecho!' },
      { speaker: 'Você', german: 'Valeu, muito obrigado pela atenção!', spanish: '¡Gracias (coloquial), muchas gracias por la atención!' }
    ]
  },
  {
    id: 'ape_botafogo_rio',
    title: 'Visitando um Apê em Botafogo (Rio de Janeiro)',
    description: 'Conversa sobre alquiler, gastos de condominio, cercanía al metro y vistas en Río.',
    badge: 'Moradia',
    cultureTip: 'En Brasil el inquilino suele pagar "aluguel" + "condomínio" (gastos comunes del edificio con portería) + "IPTU" (impuesto predial urbano).',
    lines: [
      { speaker: 'Rafael', german: 'Oi, Daniel! Seja bem-vindo! Conseguiu achar a rua tranquilo?', spanish: '¡Hola, Daniel! ¡Bienvenido! ¿Conseguiste encontrar la calle tranquilo?' },
      { speaker: 'Você', german: 'Consegui sim! Desci na estação de Botafogo e vim caminhando, fica pertinho do metrô.', spanish: '¡Sí lo conseguí! Bajé en la estación de Botafogo y vine caminando, queda cerquita del metro.' },
      { speaker: 'Rafael', german: 'Fica mesmo, dá uns cinco minutos a pé. Olha só a vista da varanda para o Cristo!', spanish: 'Queda de verdad, son unos cinco minutos a pie. ¡Mira nada más la vista del balcón hacia el Cristo!' },
      { speaker: 'Você', german: 'Nossa, que vista maravilhosa! E quanto fica o aluguel junto com o condomínio?', spanish: '¡Guau, qué vista maravillosa! ¿Y en cuánto queda el alquiler junto con los gastos comunes?' },
      { speaker: 'Rafael', german: 'Fica três mil e quinhentos reais por mês tudo incluso, até a internet fibra.', spanish: 'Queda en tres mil quinientos reales al mes todo incluido, hasta el internet de fibra.' },
      { speaker: 'Você', german: 'Achei ótimo! Se estiver tudo certo com o contrato, já quero fechar esta semana.', spanish: '¡Me pareció excelente! Si está todo bien con el contrato, ya quiero cerrarlo esta semana.' }
    ]
  },
  {
    id: 'samba_vila_madalena',
    title: 'Roda de Samba e Chopp na Vila Madalena',
    description: 'Socializa con amigos brasileños usando futuro do subjuntivo, "bora" y gírias naturales.',
    badge: 'Cultura & Amigos',
    cultureTip: '"Valeu!" es el "gracias" amigable más usado entre jóvenes en Brasil, y "Nossa!" (de Nossa Senhora) expresa sorpresa positiva constante.',
    lines: [
      { speaker: 'Camila', german: 'E aí, sumido! Que bom que você veio! Já conhecia a Vila Madalena?', spanish: '¡Qué tal, perdido! ¡Qué bueno que viniste! ¿Ya conocías Vila Madalena?' },
      { speaker: 'Você', german: 'Ainda não conhecia! Achei o bairro super charmoso, cheio de música ao vivo.', spanish: '¡Todavía no lo conocía! Me pareció súper encantador el barrio, lleno de música en vivo.' },
      { speaker: 'Camila', german: 'Aqui é demais! Quando começar a roda de samba lá dentro, você vai adorar.', spanish: '¡Aquí es lo máximo! Cuando empiece la rueda de samba allá adentro, te va a encantar.' },
      { speaker: 'Você', german: 'Tô animado! Enquanto a banda não começa, bora pedir dois chopps e uma porção de pão de alho?', spanish: '¡Estoy entusiasmado! Mientras la banda no empieza, ¿pedimos dos cañas y una ración de pan de ajo?' },
      { speaker: 'Camila', german: 'Fechou! E se amanhã fizer sol, a gente pode dar um pulo no Parque Ibirapuera.', spanish: '¡Hecho! Y si mañana hace sol, podemos darnos una vuelta por el Parque Ibirapuera.' },
      { speaker: 'Você', german: 'Combinado! Assim que eu acordar amanhã te mando um zap.', spanish: '¡Quedamos así! En cuanto me despierte mañana te mando un WhatsApp.' }
    ]
  }
];

// 9. FALSOS AMIGOS, PUENTES MORFOLÓGICOS Y QUIZ ANTI-PORTUÑOL (ES ➔ PT-BR)
export const esPtCognates = {
  falseFriends: [
    {
      id: 'ff_pt_esquisito',
      german: 'esquisito / esquisita',
      looksLikeEn: 'exquisito (comida deliciosa)',
      looksLikeEs: 'Casi idéntico a "exquisito"',
      actualMeaning: 'RARO / EXTRAÑO / SOSPECHOSO',
      ghostAlert: '⚠️ ¡Falso amigo #1 en cenas! Jamás digas a un anfitrión brasileño "Sua comida está esquisita!". Le estarás diciendo que sabe rara o en mal estado. Di "Está deliciosa / maravilhosa / ótima!".',
      exampleDe: 'Achei aquele bar meio esquisito, vamos em outro?',
      exampleEs: 'Me pareció medio raro aquel bar, ¿vamos a otro?',
      trick: '👻 Esquisito = Raro/Extraño. Delicioso / Requintado = Exquisito.'
    },
    {
      id: 'ff_pt_borracha',
      german: 'a borracha',
      looksLikeEn: 'borracha (ebria)',
      looksLikeEs: 'Idéntico a "borracha"',
      actualMeaning: 'LA GOMA DE BORRAR / EL CAUCHO',
      ghostAlert: 'Totalmente inocente en escuelas y oficinas de Brasil: "Você tem uma borracha?" es "¿Tienes una goma de borrar?". Estar borracho/ebrio se dice "estar BÊBADO / BÊBADA"!',
      exampleDe: 'Apaguei o rascunho com a borracha.',
      exampleEs: 'Borré el borrador con la goma.',
      trick: '👻 A borracha = Goma/Caucho. Bêbado/a = Borracho/a.'
    },
    {
      id: 'ff_pt_presunto',
      german: 'o presunto',
      looksLikeEn: 'presunto culpable / supuesto',
      looksLikeEs: 'Idéntico a "presunto"',
      actualMeaning: 'EL JAMÓN COCIDO',
      ghostAlert: 'En los titulares o en la panadería: "sanduíche de queijo e presunto" es sándwich de queso y jamón. Para decir "presunto/supuesto" usa "SUPOSTO"!',
      exampleDe: 'Quero uma pizza portuguesa com presunto, cebola e ovo.',
      exampleEs: 'Quiero una pizza portuguesa con jamón, cebolla y huevo.',
      trick: '👻 O presunto = El jamón (como prosciutto italiano!). Suposto = Presunto.'
    },
    {
      id: 'ff_pt_copo_vaso',
      german: 'o copo (vs. o vaso)',
      looksLikeEn: 'copo de nieve / vaso de agua',
      looksLikeEs: 'Trampa doble copo ↔ vaso',
      actualMeaning: 'EL VASO PARA BEBER (¡"vaso" es maceta o inodoro!)',
      ghostAlert: '⚠️ ¡Emergencia cotidiana! Para beber agua o jugo pide SIEMPRE "um copo d\'água". En Brasil "o vaso" es una maceta de plantas ("vaso de planta") o la taza del inodoro ("vaso sanitário")! (Y una copa de vino es "uma taça").',
      exampleDe: 'Me traz um copo de água com gás e duas taças de vinho?',
      exampleEs: '¿Me traes un vaso de agua con gas y dos copas de vino?',
      trick: '👻 O copo = Vaso. A taça = Copa. O vaso = Maceta / Inodoro. Floco de neve = Copo de nieve.'
    },
    {
      id: 'ff_pt_apelido',
      german: 'o apelido (vs. o sobrenome)',
      looksLikeEn: 'apellido familiar',
      looksLikeEs: 'Casi idéntico a "apellido"',
      actualMeaning: 'EL APODO / SOBRENOMBRE CARIÑOSO',
      ghostAlert: 'Si en un formulario o control te piden "sobrenome" es tu APELLIDO familiar. Si te preguntan "Qual é o seu apelido?" quieren saber tu apodo (como Pelé, Kaká, Dudu)!',
      exampleDe: 'Meu sobrenome é Santander, mas meu apelido entre amigos é Dani.',
      exampleEs: 'Mi apellido es Santander, pero mi apodo entre amigos es Dani.',
      trick: '👻 O sobrenome = Apellido. O apelido = Apodo.'
    },
    {
      id: 'ff_pt_propina',
      german: 'a propina (vs. a gorjeta)',
      looksLikeEn: 'propina al camarero',
      looksLikeEs: 'Idéntico a "propina"',
      actualMeaning: 'EL SOBORNO / LA COIMA ILEGAL',
      ghostAlert: '⚠️ ¡Peligro legal! Si en Brasil preguntas "¿Acepta propina?" estás preguntando si acepta un soborno corrupto. La propina de restaurante es "A GORJETA"!',
      exampleDe: 'O fiscal foi demitido por cobrar propina; no restaurante deixamos uma boa gorjeta.',
      exampleEs: 'El inspector fue despedido por cobrar sobornos; en el restaurante dejamos una buena propina.',
      trick: '👻 A gorjeta = Propina del restaurante. A propina = Soborno/Coima.'
    },
    {
      id: 'ff_pt_polvo',
      german: 'o polvo (vs. o pó / a poeira)',
      looksLikeEn: 'polvo en los muebles',
      looksLikeEs: 'Idéntico a "polvo"',
      actualMeaning: 'EL PULPO (molusco marino)',
      ghostAlert: '"Arroz de polvo" es arroz con pulpo. El polvo de la casa o la calle se dice "a poeira" o "o pó" (café em pó, açúcar em pó).',
      exampleDe: 'Comemos um polvo à lagareiro maravilhoso em Florianópolis.',
      exampleEs: 'Comimos un pulpo al lagareiro maravilloso en Florianópolis.',
      trick: '👻 O polvo = El pulpo. A poeira / O pó = El polvo.'
    },
    {
      id: 'ff_pt_acordar',
      german: 'acordar (vs. lembrar / combinar)',
      looksLikeEn: 'acordarse de algo / acordar una cita',
      looksLikeEs: 'Idéntico a "acordar"',
      actualMeaning: 'DESPERTARSE DE DORMIR',
      ghostAlert: '"Acordei às sete da manhã" significa "¡Me desperté a las siete de la mañana!". Para decir "acordarse" usa "lembrar(-se)" y para "quedar de acuerdo" usa "combinar"!',
      exampleDe: 'Amanhã preciso acordar cedo porque combinei de correr na praia.',
      exampleEs: 'Mañana necesito despertarme temprano porque quedé en correr por la playa.',
      trick: '👻 Acordar = Despertarse (¡piensa en la canción Acorda Pedrinho!). Lembrar = Recordar.'
    },
    {
      id: 'ff_pt_tirar',
      german: 'tirar (vs. jogar fora)',
      looksLikeEn: 'tirar a la basura / lanzar',
      looksLikeEs: 'Idéntico a "tirar"',
      actualMeaning: 'SACAR / QUITAR (tirar foto, tirar os sapatos, tirar dúvida)',
      ghostAlert: '"Posso tirar uma foto?" = ¿Puedo sacar una foto?; "Tire o casaco" = Quítate el abrigo; "Tirar uma dúvida" = Resolver una duda. Tirar a la basura es "JOGAR no lixo"!',
      exampleDe: 'Você pode tirar uma foto da gente aqui no mirante?',
      exampleEs: '¿Puedes sacarnos una foto aquí en el mirador?',
      trick: '👻 Tirar = Sacar / Quitar. Jogar fora = Tirar a la basura.'
    },
    {
      id: 'ff_pt_oficina',
      german: 'a oficina (vs. o escritório)',
      looksLikeEn: 'oficina de empresa',
      looksLikeEs: 'Idéntico a "oficina"',
      actualMeaning: 'EL TALLER MECÁNICO O TALLER CREATIVO (WORKSHOP)',
      ghostAlert: 'Igual que en italiano: la oficina administrativa o despacho es "O ESCRITÓRIO". "A oficina" es el taller donde reparan tu coche o una "oficina de teatro" (workshop)!',
      exampleDe: 'Hoje trabalho de casa, não vou ao escritório.',
      exampleEs: 'Hoy trabajo desde casa, no voy a la oficina.',
      trick: '👻 O escritório = La oficina. A oficina = El taller.'
    }
  ],
  germanicBridges: [
    {
      id: 'pt_br_cao',
      title: 'Conversión Masiva: -ción (ES) ➔ -ção (PT) — Plural en -ções',
      rule: 'Más de 3.000 palabras españolas en -ción se convierten automáticamente en -ção (femeninas, pronunciadas con diptongo nasal [sɐ̃w]). Su plural es siempre -ÇÕES.',
      examples: [
        { de: 'a informação / as informações', en: 'la información / las informaciones' },
        { de: 'a estação / a situação', en: 'la estación / la situación' },
        { de: 'o coração / os corações', en: 'el corazón (masculino igual que en ES!)' },
        { de: 'a emoção / a canção', en: 'la emoción / la canción' }
      ]
    },
    {
      id: 'pt_br_pl_cl_fl_ch',
      title: 'Ley Etimológica Galaico-Portuguesa: LL / PL / CL / FL ➔ CH ([ʃ])',
      rule: 'Donde el español tiene LL- procedente de pl-, cl-, fl- latinos, el portugués evolucionó a CH- pronunciado suave como SH inglesa [ʃ] (¡nunca como la CH española!).',
      examples: [
        { de: 'chamar / a chave', en: 'llamar / la llave' },
        { de: 'chover / a chuva', en: 'llover / la lluvia' },
        { de: 'chorar / cheio', en: 'llorar / lleno' },
        { de: 'a chama / o chão', en: 'la llama / el suelo (llano)' }
      ]
    },
    {
      id: 'pt_br_lh_nh',
      title: 'Espejo Ortográfico: -LI- / -J- (ES) ➔ -LH- (PT) y -Ñ- (ES) ➔ -NH- (PT)',
      rule: 'La Ñ española equivale siempre a NH en portugués. Y muchas palabras españolas con J (procedentes de -li- latino: mujer, hijo, ojo, trabajo, espejo, ajo) tienen LH palatal en portugués!',
      examples: [
        { de: 'a manhã / o caminho / o sonho', en: 'la mañana / el camino / el sueño (NH = Ñ)' },
        { de: 'o trabalho / o espelho / o alho', en: 'el trabajo / el espejo / el ajo (LH)' },
        { de: 'a mulher / o filho / o olho', en: 'la mujer / el hijo / el ojo (LH)' },
        { de: 'melhor / velho / a folha', en: 'mejor / viejo / la hoja (LH)' }
      ]
    },
    {
      id: 'pt_br_dade_vel',
      title: 'Sufijos Transparentes: -dad ➔ -dade y -ble ➔ -vel (plural -veis)',
      rule: 'Cero esfuerzo de memoria: cambia -dad por -dade [dadʒi] y -ble por -vel (con acento gráfico en la sílaba previa porque termina en -l!).',
      examples: [
        { de: 'a cidade / a universidade', en: 'la ciudad / la universidad' },
        { de: 'a liberdade / a verdade', en: 'la libertad / la verdad' },
        { de: 'possível / impossíveis', en: 'posible / imposibles' },
        { de: 'incrível / amável / sustentável', en: 'increíble / amable / sostenible' }
      ]
    }
  ],
  trueCognates: [
    { de: 'o mar', en: 'el mar', es: 'R final suave en Brasil', note: '100% transparente' },
    { de: 'a praia', en: 'la playa', es: 'Grupo pl- ➔ pr- (praia, prato, prata)', note: 'Cultura carioca' },
    { de: 'o amigo / a amiga', en: 'el amigo / la amiga', es: '-o final suena [u]', note: 'Idéntico' },
    { de: 'a música', en: 'la música', es: 'S intervocálica suena sonora [z]!', note: '[múzika]' },
    { de: 'o livro', en: 'el libro', es: 'Escrito siempre con V (b y v suenan distinto!)', note: 'Distinción B vs V' },
    { de: 'o tempo', en: 'el tiempo', es: 'Sin diptongación ie ➔ e (tempo, vento, pedra)', note: 'Vocal pura' },
    { de: 'a vida', en: 'la vida', es: '-di- ante i suena [dʒi], con -a suena [da]', note: 'Transparente' },
    { de: 'o sol', en: 'el sol', es: 'L final vocalizada como [sow] en Brasil!', note: 'Fonética BR' },
    { de: 'a noite', en: 'la noche', es: 'Pronunciado [noitʃi] en gran parte de Brasil', note: '-ct- ➔ -it-' }
  ],
  quizQuestions: [
    { word: 'esquisito', isFalseFriend: true, trueMeaning: 'Raro, extraño o sospechoso (para comida rica di "delicioso" o "ótimo"!)', falseMeaning: 'Exquisito / delicioso' },
    { word: 'a borracha', isFalseFriend: true, trueMeaning: 'La goma de borrar o el caucho (borracho de alcohol es BÊBADO)', falseMeaning: 'Mujer ebria / borracha' },
    { word: 'a cidade', isFalseFriend: false, trueMeaning: 'La ciudad (regla directa -dad ➔ -dade)', falseMeaning: 'Un falso amigo' },
    { word: 'o presunto', isFalseFriend: true, trueMeaning: 'El jamón cocido (presunto/supuesto es SUPOSTO)', falseMeaning: 'Presunto implicado' },
    { word: 'a propina', isFalseFriend: true, trueMeaning: '¡El soborno / la coima ilegal! (La propina al camarero es A GORJETA)', falseMeaning: 'Propina en el restaurante' },
    { word: 'o trabalho', isFalseFriend: false, trueMeaning: 'El trabajo (regla directa J española ➔ LH portuguesa)', falseMeaning: 'Un falso amigo' },
    { word: 'o copo', isFalseFriend: true, trueMeaning: 'El vaso para beber agua o jugo (¡"o vaso" es maceta o inodoro!)', falseMeaning: 'Copo de nieve' },
    { word: 'acordar', isFalseFriend: true, trueMeaning: 'Despertarse de dormir (recordar = lembrar; quedar de acuerdo = combinar)', falseMeaning: 'Recordar algo' },
    { word: 'incrível', isFalseFriend: false, trueMeaning: 'Increíble (regla directa -ble ➔ -vel)', falseMeaning: 'Un falso amigo' },
    { word: 'o apelido', isFalseFriend: true, trueMeaning: 'El apodo cariñoso (¡el apellido familiar es O SOBRENOME!)', falseMeaning: 'El apellido de familia' },
    { word: 'o polvo', isFalseFriend: true, trueMeaning: 'El pulpo marino (el polvo del suelo es A POEIRA / O PÓ)', falseMeaning: 'Polvo de tierra' },
    { word: 'a chuva', isFalseFriend: false, trueMeaning: 'La lluvia (regla directa LL- ➔ CH- portuguesa)', falseMeaning: 'Un falso amigo' }
  ]
};

// 10. MATRIZ VISUAL 8×8 ADAPTADA A PORTUGUÉS BRASILEÑO (O vs. A — HETEROGENÉRICOS)
export const esPtPixelPuzzles = [
  {
    id: 'px_pt_arvore',
    word: 'árvore',
    article: 'a',
    translation: 'el árbol',
    genderTrap: '⭐ ¡Heterogenérico clásico! En español es masculino (el árbol), pero en portugués conserva el género femenino latino: A árvore.',
    mnemonic: '🌳 En portugués la naturaleza frondosa da sombra femenina: "uma árvore grande".',
    palette: ['transparent', '#15803d', '#22c55e', '#86efac', '#78350f'],
    grid: [
      [0, 0, 1, 2, 2, 1, 0, 0],
      [0, 1, 2, 3, 2, 2, 1, 0],
      [1, 2, 3, 2, 2, 1, 2, 1],
      [1, 2, 2, 2, 1, 2, 2, 1],
      [0, 1, 1, 4, 4, 1, 1, 0],
      [0, 0, 0, 4, 4, 0, 0, 0],
      [0, 0, 0, 4, 4, 0, 0, 0],
      [0, 0, 4, 4, 4, 4, 0, 0],
    ],
    distractors: ['folha', 'flor', 'praia']
  },
  {
    id: 'px_pt_ponte',
    word: 'ponte',
    article: 'a',
    translation: 'el puente',
    genderTrap: '⭐ En español e italiano es masculino (el puente / il ponte), ¡pero en portugués es SIEMPRE FEMENINO: A ponte!',
    mnemonic: '🌉 Piensa en "A Ponte Rio-Niterói" o "A Ponte Estaiada" en São Paulo.',
    palette: ['transparent', '#dc2626', '#94a3b8', '#0284c7', '#38bdf8'],
    grid: [
      [0, 1, 0, 0, 0, 0, 1, 0],
      [0, 1, 2, 0, 0, 2, 1, 0],
      [2, 1, 0, 2, 2, 0, 1, 2],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [0, 1, 0, 0, 0, 0, 1, 0],
      [3, 4, 3, 3, 4, 3, 4, 3],
      [4, 3, 4, 3, 3, 4, 3, 4],
      [3, 3, 3, 4, 3, 3, 3, 3],
    ],
    distractors: ['estrada', 'rua', 'barco']
  },
  {
    id: 'px_pt_leite',
    word: 'leite',
    article: 'o',
    translation: 'la leche',
    genderTrap: '⭐ ¡Heterogenérico diario! En español es femenino (la leche), pero en portugués es MASCULINO: O leite [u leitchi].',
    mnemonic: '🥛 O leite, o mel, o sal y o sangue son masculinos en portugués.',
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
    distractors: ['suco', 'água', 'queijo']
  },
  {
    id: 'px_pt_chave',
    word: 'chave',
    article: 'a',
    translation: 'la llave',
    genderTrap: 'Mantiene el género femenino (A chave), pero recuerda que CH suena suave [ʃ] y -e final suena [i]: [a ʃavi].',
    mnemonic: '🔑 LL española ➔ CH portuguesa: llave = chave, lluvia = chuva, llamar = chamar.',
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
    distractors: ['porta', 'mala', 'casa']
  },
  {
    id: 'px_pt_sorriso',
    word: 'sorriso',
    article: 'o',
    translation: 'la sonrisa',
    genderTrap: '⭐ En español es femenino (la sonrisa), pero en portugués es MASCULINO: O sorriso (pronunciado con RR aspirada suave [h] y S sonora [z]!).',
    mnemonic: '😊 "Um sorriso lindo" — en Brasil la sonrisa siempre es masculina.',
    palette: ['transparent', '#facc15', '#eab308', '#1e293b', '#ffffff'],
    grid: [
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [1, 1, 3, 1, 1, 3, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 4, 4, 4, 4, 3, 1],
      [1, 1, 3, 3, 3, 3, 1, 1],
      [0, 1, 2, 1, 1, 2, 1, 0],
      [0, 0, 2, 2, 2, 2, 0, 0],
    ],
    distractors: ['olhar', 'rosto', 'alegria']
  },
  {
    id: 'px_pt_viagem',
    word: 'viagem',
    article: 'a',
    translation: 'el viaje',
    genderTrap: '⭐ Regla de oro absoluta: TODAS las palabras terminadas en -AGEM son FEMENINAS en portugués (a viagem, a mensagem, a paisagem).',
    mnemonic: '✈️ "Boa viagem!" (¡Buen viaje! — con "boa" en femenino!).',
    palette: ['transparent', '#0284c7', '#f8fafc', '#38bdf8', '#f59e0b'],
    grid: [
      [0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 2, 2, 0, 0, 0],
      [2, 0, 0, 2, 2, 2, 0, 0],
      [2, 2, 2, 2, 2, 2, 2, 4],
      [2, 0, 0, 2, 2, 2, 0, 0],
      [0, 0, 0, 2, 2, 0, 0, 0],
      [0, 0, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
    ],
    distractors: ['passagem', 'praia', 'mala']
  }
];

// 11. SIMULADOR CAFÉ & TANDEM EN BRASIL (ES ➔ PT-BR)
export const esPtDatingScenarios = [
  {
    id: 'tandem_rio_camila',
    name: 'Camila',
    age: 25,
    archetype: 'Praia, Bossa Nova & Surf',
    city: 'Rio de Janeiro (Ipanema)',
    role: 'Oceanógrafa & Amante da MPB',
    image: 'characters/hamburg_summer_date.jpg',
    location: 'Quiosque Arpoador (Pedra do Arpoador, Ipanema)',
    ambience: 'Brisa cálida del Atlántico, sonido de olas y guitarra acústica tocando Tom Jobim mientras cae el sol sobre el Morro Dois Irmãos.',
    item: {
      name: 'A água de coco',
      article: 'a',
      meaning: 'el agua de coco bien helada frente al mar',
      palette: ['transparent', '#15803d', '#22c55e', '#f8fafc', '#ef4444'],
      grid: [
        [0, 0, 0, 0, 0, 4, 4, 0],
        [0, 0, 0, 0, 4, 0, 0, 0],
        [0, 0, 3, 3, 4, 3, 0, 0],
        [0, 2, 2, 2, 2, 2, 2, 0],
        [0, 1, 2, 2, 2, 2, 1, 0],
        [0, 1, 1, 2, 2, 1, 1, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Te encuentras con Camila en el mirador del Arpoador. Lleva dos cocos verdes helados en la mano.',
        herLine: 'Oi! Tudo bem com você? Que bom que deu certo da gente se encontrar antes do pôr do sol!',
        herTranslation: '¡Hola! ¿Todo bien contigo? ¡Qué bueno que resultó encontrarnos antes de la puesta de sol!',
        options: [
          {
            german: 'Oi, Camila! Tudo ótimo! Nossa, a paisagem daqui é incrível demais, obrigado pelo convite!',
            translation: '¡Hola, Camila! ¡Todo excelente! Guau, el paisaje de aquí es súper increíble, ¡gracias por la invitación!',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡100% carioca! "Nossa", femenino "a paisagem", contracción "daqui" y "obrigado pelo convite".',
            herReply: 'Imagina! Toma aqui sua água de coco bem geladinha. Primeira vez no Rio?',
            herReplyEs: '¡De nada ("imagina")! Toma aquí tu agua de coco bien heladita. ¿Primera vez en Río?'
          },
          {
            german: 'Sim, me gosta muito o paisagem esquisito de Rio.',
            translation: '(Portuñol letal): *Me gusta mucho el paisaje raro de Río.*',
            charmDelta: -30,
            heartDelta: -1,
            feedback: '¡Cuádruple portuñol!: "eu gosto da paisagem" (fem.), Río lleva artículo ("do Rio") y "esquisito" significa ¡raro!',
            herReply: 'Haha, calma aí! "Esquisito" em português quer dizer estranho! Você quis dizer lindo, né?',
            herReplyEs: '¡Jaja, espera ahí! ¡"Esquisito" en portugués quiere decir extraño! Quisiste decir lindo, ¿verdad?'
          }
        ]
      },
      {
        step: 2,
        situation: 'Un músico cerca empieza a tocar bossa nova. Camila te pregunta cómo estás aprendiendo portugués tan rápido.',
        herLine: 'Você já fala super bem, sem aquele portunhol travado! Você estuda português há muito tempo?',
        herTranslation: '¡Ya hablas súper bien, sin ese portuñol trabado! ¿Estudias portugués desde hace mucho tiempo?',
        options: [
          {
            german: 'Comecei há pouco tempo, mas adoro a musicalidade do português brasileiro e pratico ouvindo MPB todo dia!',
            translation: 'Empecé hace poco tiempo, pero me encanta la musicalidad del portugués brasileño y practico escuchando MPB todos los días.',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Uso impecable de "há pouco tempo", "adoro" y gerundio brasileño "ouvindo"!',
            herReply: 'Que massa! Se você quiser, depois te mando minhas músicas favoritas do Seu Jorge e do Rubel!',
            herReplyEs: '¡Qué genial! Si quieres, ¡después te mando mis canciones favoritas de Seu Jorge y de Rubel!'
          }
        ]
      },
      {
        step: 3,
        situation: 'La gente en la roca aplaude la puesta de sol (tradición clásica de Ipanema). Camila sonríe.',
        herLine: 'Quando escurecer um pouquinho mais, vai rolar um samba ótimo aqui perto. Você topa ir comigo?',
        herTranslation: 'Cuando oscurezca un poquito más, va a haber un samba buenísimo aquí cerca. ¿Te apuntas a ir conmigo?',
        options: [
          {
            german: 'Topo demais! Bora lá, vai ser incrível conhecer uma roda de samba de verdade!',
            translation: '¡Me apunto totalmente! Vamos allá, ¡va a ser increíble conocer una rueda de samba de verdad!',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Respuesta eco maestra ("Você topa? — Topo demais!") + "Bora lá" + futuro perifrástico sin "a" ("vai ser")!',
            herReply: 'Boa! Sabia que você ia curtir. Vamos nessa!',
            herReplyEs: '¡Buena! Sabía que te iba a encantar ("curtir"). ¡Vamos!'
          }
        ]
      }
    ]
  },
  {
    id: 'tandem_sp_beatriz',
    name: 'Beatriz',
    age: 27,
    archetype: 'Café Especial, Arquitetura & Indie',
    city: 'São Paulo (Vila Madalena)',
    role: 'Designer Gráfica & Paulistana',
    image: 'characters/clara_tandem.jpg',
    location: 'Coffee Lab (Rua Fradique Coutinho, Vila Madalena)',
    ambience: 'Patio arbolado escondido en Vila Madalena, aroma a granos de Minas Gerais tostados y murales del Beco do Batman a dos cuadras.',
    item: {
      name: 'O café coado',
      article: 'o',
      meaning: 'el café de especialidad filtrado de Minas',
      palette: ['transparent', '#451a03', '#92400e', '#f5f5f4', '#d97706'],
      grid: [
        [0, 0, 4, 0, 4, 0, 0, 0],
        [0, 3, 3, 3, 3, 3, 0, 0],
        [0, 0, 3, 1, 3, 0, 0, 0],
        [0, 0, 0, 1, 0, 0, 0, 0],
        [0, 2, 2, 2, 2, 2, 0, 0],
        [0, 2, 1, 1, 1, 2, 2, 0],
        [0, 2, 1, 1, 1, 2, 0, 0],
        [0, 0, 2, 2, 2, 0, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Llegas al patio del café en Vila Madalena. Beatriz levanta la mano desde una mesa junto al jardín.',
        herLine: 'Oi! Prazer em te conhecer! Pegou muito trânsito pra chegar aqui na Vila?',
        herTranslation: '¡Hola! ¡Mucho gusto en conocerte! ¿Pillaste mucho tráfico para llegar aquí a la Vila?',
        options: [
          {
            german: 'Oi, Bia! O prazer é todo meu! Vim de metrô, então foi super rápido e tranquilo.',
            translation: '¡Hola, Bia! ¡El placer es todo mío! Vine en metro, así que fue súper rápido y tranquilo.',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Naturalidad total! "O prazer é todo meu" y "vir DE metrô".',
            herReply: 'Fez muito bem! Em São Paulo, quando chove à tarde, o trânsito para tudo.',
            herReplyEs: '¡Hiciste muy bien! En São Paulo, cuando llueve por la tarde, el tráfico lo frena todo.'
          },
          {
            german: 'Sim, foi uma pesadilla chegar a tu escritório.',
            translation: '(Portuñol): *Sí, fue una pesadilla llegar a tu oficina.*',
            charmDelta: -25,
            heartDelta: -1,
            feedback: '"Pesadelo" es masculino en portugués ("um pesadelo") y están en una cafetería, no en su oficina.',
            herReply: 'Eita, imagino! Pelo menos agora já dá pra relaxar com um café bom.',
            herReplyEs: '¡Uf, me imagino! Al menos ahora ya se puede relajar con un buen café.'
          }
        ]
      },
      {
        step: 2,
        situation: 'Después del café y el pão de queijo, Beatriz sugiere recorrer las galerías del barrio.',
        herLine: 'Assim que a gente terminar o café, quer dar um pulo no Beco do Batman pra ver os grafites novos?',
        herTranslation: 'En cuanto terminemos el café, ¿quieres darnos una vuelta por el Beco do Batman para ver los grafitis nuevos?',
        options: [
          {
            german: 'Quero sim! E se você deixar, tiro umas fotos lá pra guardar de lembrança dessa tarde!',
            translation: '¡Sí quiero! Y si me dejas, ¡saco unas fotos allá para guardar de recuerdo de esta tarde!',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Respuesta eco ("Quero sim!") + futuro do subjuntivo ("se você deixar") + "tirar fotos"!',
            herReply: 'Combinadíssimo! Vamos lá que a luz de fim de tarde tá perfeita!',
            herReplyEs: '¡Súper acordado! ¡Vamos allá que la luz de final de tarde está perfecta!'
          }
        ]
      }
    ]
  }
];

// 12. INDIE & MPB MODERNA BRASILEÑA (CANCIONERO AUTÉNTICO CON ANÁLISIS)
export const esPtIndieSongs = [
  {
    id: 'tribalistas_ja_sei_namorar',
    title: 'Já Sei Namorar',
    artist: 'Tribalistas (Marisa Monte, Arnaldo Antunes & Carlinhos Brown)',
    album: 'Tribalistas',
    year: '2002',
    genre: 'MPB / Indie Pop Brasileño • Fácil A1–A2',
    coverColor: 'from-amber-800 to-stone-900',
    spotifyQuery: 'Tribalistas Ja Sei Namorar',
    youtubeQuery: 'Tribalistas Ja Sei Namorar oficial',
    description: 'Clásico luminoso e inmortal de la música brasileña contemporánea. Dicción cristalina de Marisa Monte, ideal para entrenar vocales nasales ("não", "mão"), "ninguém" y el ritmo abierto brasileño.',
    grammaticalFocus: 'Verbo saber + infinitivo, negación con ninguém, contracciones (no, pro) y fonética nasal.',
    vocabNotes: [
      { de: 'namorar', es: 'salir en pareja / ser novios (¡no es solo enamorarse: eso es apaixonar-se!)' },
      { de: 'o chute', es: 'el disparo / chut de balón' },
      { de: 'ninguém', es: 'nadie (acento agudo final nasalizado [-ẽj])' }
    ],
    sections: [
      {
        name: 'Estrofe 1 (Análise Fonética & Léxica)',
        lines: [
          {
            de: 'Já sei namorar, já sei beijar de língua agora, só me resta sonhar',
            es: 'Ya sé ser novio/a, ya sé besar con lengua ahora, solo me queda soñar',
            notes: '¡Falso matiz clave!: en portugués "enamorarse" es "apaixonar-se", mientras que "namorar" significa tener una relación / noviazgo (o namorado / a namorada).'
          },
          {
            de: 'Já sei onde ir, já sei onde ficar, agora só me falta sair',
            es: 'Ya sé adónde ir, ya sé dónde quedarme, ahora solo me falta salir',
            notes: 'Contraste directo entre "ir" (movimiento) y "ficar" (quedarse / permanecer).'
          }
        ]
      },
      {
        name: 'Refrão (Estribillo)',
        lines: [
          {
            de: 'Tô feliz, tô contente, sou feliz agora',
            es: 'Estoy feliz, estoy contento/a, soy feliz ahora',
            notes: 'Reducción oral brasileña universal de "estou" ➔ "tô" + palatalización de contente [kõtẽtʃi]!'
          }
        ]
      }
    ]
  },
  {
    id: 'rubel_partilhar',
    title: 'Partilhar',
    artist: 'Rubel (feat. ANAVITÓRIA)',
    album: 'Casas',
    year: '2018',
    genre: 'Indie Folk Carioca • A2–B1',
    coverColor: 'from-emerald-900 to-stone-900',
    spotifyQuery: 'Rubel Partilhar',
    youtubeQuery: 'Rubel Partilhar clipe oficial',
    description: 'Una de las canciones más queridas del indie brasileño actual. ¡Un regalo pedagógico porque su estribillo entero está construido sobre el FUTURO DO SUBJUNTIVO ("Se for preciso...") y el INFINITIVO PESSOAL!',
    grammaticalFocus: 'Futuro do Subjuntivo real en condicionales ("Se for preciso, eu giro a Terra inteira") y vocabulario afectivo carioca.',
    vocabNotes: [
      { de: 'partilhar / compartilhar', es: 'compartir la vida / compartir algo' },
      { de: 'se for preciso', es: 'si hace falta / si fuera necesario (futuro do subjuntivo!)' },
      { de: 'a gente', es: 'nosotros (con verbo en 3.ª singular)' }
    ],
    sections: [
      {
        name: 'Estrofe Principal (Futuro do Subjuntivo Vivo)',
        lines: [
          {
            de: 'Se for preciso, eu pego um barco, eu remo por seis meses, como peixe pra te ver',
            es: 'Si hace falta, tomo un barco, remo durante seis meses, como pescado para verte',
            notes: '¡"Se FOR preciso"! Futuro do Subjuntivo de "ser" tras condicional "se", más contracción "pra te ver".'
          },
          {
            de: 'Tão pra inventar um mar grande o bastante que me assuste e que eu desista de você',
            es: 'Aún están por inventar un mar lo bastante grande que me asuste y haga que desista de ti',
            notes: '"Tão" = reducción oral de "estão" + régimen "desistir DE você".'
          }
        ]
      },
      {
        name: 'Refrão',
        lines: [
          {
            de: 'Eu quero partilhar a vida boa com você',
            es: 'Quiero compartir la buena vida contigo',
            notes: 'Dígrafo LH en "partilhar" [partʃiʎah] y rima abierta luminosa.'
          }
        ]
      }
    ]
  },
  {
    id: 'anavitoria_trevo',
    title: 'Trevo (Tu)',
    artist: 'ANAVITÓRIA & Tiago Iorc',
    album: 'ANAVITÓRIA',
    year: '2016',
    genre: 'Pop Folk Acústico BR • A2–B1',
    coverColor: 'from-teal-900 to-stone-900',
    spotifyQuery: 'Anavitoria Trevo Tu',
    youtubeQuery: 'Anavitoria Tiago Iorc Trevo oficial',
    description: 'Canción delicada y luminosa que muestra una particularidad fascinante de varias regiones de Brasil (Sur, Norte y partes del Nordeste): el uso afectivo de "Tu" combinado con el verbo en 3.ª persona ("Tu é trevo de quatro folhas")!',
    grammaticalFocus: 'Variación regional brasileña ("Tu + verbo en 3.ª persona"), vocabulario poético cotidiano y contracciones.',
    vocabNotes: [
      { de: 'o trevo de quatro folhas', es: 'el trébol de cuatro hojas' },
      { de: 'domingo de manhã', es: 'domingo por la mañana' },
      { de: 'fazer morada', es: 'hacer morada / quedarse a vivir' }
    ],
    sections: [
      {
        name: 'Refrão Analisado',
        lines: [
          {
            de: 'Tu é trevo de quatro folhas, é manhã de domingo à toa',
            es: 'Tú eres trébol de cuatro hojas, eres mañana de domingo sin prisa',
            notes: 'En Brasil coloquial regional se oye mucho "Tu é / Tu vai" (3.ª sg.). Y "à toa" = relajado, sin rumbo fijo, disfrutando el momento!'
          },
          {
            de: 'Conversa rara e boa, pedaço de sonho que faz meu querer acordar pra vida',
            es: 'Conversación especial y buena, pedazo de sueño que hace que mis ganas despierten a la vida',
            notes: '"Acordar" = despertar + "raro" aquí como valioso/poco frecuente (no extraño, que es esquisito!).'
          }
        ]
      }
    ]
  }
];

// 13. TEST DIAGNÓSTICO CONTRASTIVO PORTUGUÉS BRASILEÑO (A1➔B2)
export const esPtDiagnosticTest = {
  id: 'test_pt_contrastivo',
  title: 'Test Diagnóstico de Portugués Brasileño (Anti-Portuñol A1–B2)',
  description: '10 reactivos sobre las trampas reales entre español y portugués brasileño: futuro do subjuntivo, heterogenéricos, contracciones, infinitivo pessoal y falsos amigos.',
  passingScore: 70,
  questions: [
    {
      id: 'pt_q1',
      domain: 'Futuro do Subjuntivo',
      prompt: 'Quando você ___ a São Paulo, me avisa que a gente sai pra jantar!',
      context: 'Verbo VIR (venir) referido a una visita futura.',
      options: ['vier', 'venha', 'vem', 'virá'],
      correct: 0,
      explanation: 'Tras "quando" futuro es obligatorio el Futuro do Subjuntivo: para VIR (venir) es "vier" (no confundir con "vir" que es el futuro de VER!).'
    },
    {
      id: 'pt_q2',
      domain: 'Heterogenéricos (-agem & líquidos)',
      prompt: '___ viagem foi ótima, mas esqueci de comprar ___ leite para amanhã.',
      context: 'Género gramatical de "viagem" y "leite" en portugués.',
      options: ['A / o', 'O / a', 'A / a', 'O / o'],
      correct: 0,
      explanation: 'Todas las palabras en -agem son FEMENINAS ("a viagem"), mientras que "leite" (igual que mel, sal y sangue) es MASCULINO ("o leite").'
    },
    {
      id: 'pt_q3',
      domain: 'Régimen de Gostar & Contracciones',
      prompt: 'A gente ___ muito ___ praias ___ Rio de Janeiro.',
      context: 'Concordancia de "a gente" + gostar de + contracciones.',
      options: ['gosta / das / do', 'gostamos / as / de', 'gosta / as / no', 'me gosta / das / em'],
      correct: 0,
      explanation: '"A gente" conjuga en 3.ª singular (gosta), gostar exige DE (de+as = das) y Río lleva artículo masculino (de+o = do).'
    },
    {
      id: 'pt_q4',
      domain: 'Falsos Amigos Críticos',
      prompt: 'No restaurante no Brasil: quero pedir "un vaso de agua" e deixar "propina". Como você diz?',
      context: 'Evitar "vaso" (inodoro/maceta) y "propina" (soborno).',
      options: ['um copo d\'água / a gorjeta', 'um vaso d\'água / a propina', 'uma taça d\'água / o suborno', 'um copo d\'água / a propina'],
      correct: 0,
      explanation: 'Vaso para beber es "um copo", y la propina del camarero es "a gorjeta" ("propina" significa soborno ilegal!).'
    },
    {
      id: 'pt_q5',
      domain: 'Condicional con SE',
      prompt: 'Se ___ sol no sábado, a gente vai fazer uma trilha!',
      context: 'Condición meteorológica futura con FAZER.',
      options: ['fizer', 'faz', 'faça', 'faria'],
      correct: 0,
      explanation: 'Las condicionales eventuales futuras con SE exigen Futuro do Subjuntivo: de fazer (fizeram) ➔ "se fizer sol".'
    },
    {
      id: 'pt_q6',
      domain: 'Infinitivo Pessoal',
      prompt: 'É melhor nós ___ um táxi para não ___ atrasados.',
      context: 'Infinitivo flexionado para "nós" con pegar y chegar.',
      options: ['pegarmos / chegarmos', 'peguemos / cheguemos', 'pegar / chegar-mos', 'pegamos / chegamos'],
      correct: 0,
      explanation: 'Tras expresiones impersonales y la preposición "para", el portugués emplea el Infinitivo Pessoal con desinencia "-mos" para nós.'
    },
    {
      id: 'pt_q7',
      domain: 'Falso Amigo Gastronómico',
      prompt: 'Você quer elogiar o jantar delicioso na casa de um amigo brasileiro. O que NUNCA deve dizer?',
      context: 'Trampa léxica clásica en la mesa.',
      options: ['A comida está esquisita!', 'A comida ficou maravilhosa!', 'O jantar está uma delícia!', 'Ficou bom demais!'],
      correct: 0,
      explanation: '"Esquisito/a" en portugués significa RARO, extraño o sospechoso, ¡jamás delicioso!'
    },
    {
      id: 'pt_q8',
      domain: 'Pragmática: Respuestas Eco & Existencia',
      prompt: '— ___ café pronto na cozinha? Você já tomou? — ___!',
      context: '"¿Hay café?" y respuesta afirmativa natural a "¿Ya tomaste?".',
      options: ['Tem / Tomei', 'Há / Tenho tomado', 'Está / Sim, he tomado', 'Tem / Fiz'],
      correct: 0,
      explanation: 'En Brasil "hay" cotidiano es "Tem", y a "¿Você já tomou?" se responde repitiendo el verbo conjugado: "Tomei!".'
    },
    {
      id: 'pt_q9',
      domain: 'Días de la Semana & Contracciones',
      prompt: 'A reunião foi remarcada para ___ (el viernes) ___ dez horas.',
      context: 'Viernes en el sistema portugués + crase de hora.',
      options: ['sexta-feira / às', 'quinta-feira / as', 'viernes / nas', 'sexta-feira / pelas'],
      correct: 0,
      explanation: 'Domingo = 1.º día, Segunda = lunes... por tanto viernes es "sexta-feira", y las horas llevan crase "às dez horas".'
    },
    {
      id: 'pt_q10',
      domain: 'Residencia & Heterogenéricos',
      prompt: 'Eu ___ em Florianópolis ___ dois anos, bem perto ___ ponte.',
      context: 'Vivir/residir + desde hace + género de puente.',
      options: ['moro / há / da', 'vivo / levo / do', 'estou / desde / da', 'moro / faz / do'],
      correct: 0,
      explanation: 'Residir es "morar", duración abierta "há dois anos", y "ponte" es femenino ("perto da ponte").'
    }
  ]
};

// 14. RUTA CURRICULAR CONTRASTIVA (ES ➔ PT-BR)
export const esPtRoadmap = [
  {
    day: 1,
    phase: 'Fase 1 • Musicalidad & Sistema Brasileño',
    title: 'Día 1: Fonética Brasileña (ão, tchi/dji), Você & A Gente',
    badge: 'Base A1➔A2',
    objective: 'Entender por qué el portugués brasileño suena tan melódico y dominar la conjugación real de 3 formas.',
    steps: [
      { id: 'pt_s1_1', title: 'Domina los días de la semana (segunda a sexta)', tab: 'sprint', xp: 15 },
      { id: 'pt_s1_2', title: 'Estudia el capítulo Você, A gente & Fonética BR', tab: 'grammar', xp: 20 },
      { id: 'pt_s1_3', title: 'Canta "Já Sei Namorar" de Tribalistas con voz IA', tab: 'karaoke', xp: 20 },
    ],
    cefrSkill: 'A1/A2: Comprensión auditiva brasileña y conversación inmediata'
  },
  {
    day: 2,
    phase: 'Fase 1 • Cero Portuñol en Artículos',
    title: 'Día 2: Contracciones (No, Na, Pelo, Pro) & Heterogenéricos',
    badge: 'Núcleo A2',
    objective: 'Automatizar a ponte, a viagem, o leite, o sorriso y todas las fusiones preposicionales.',
    steps: [
      { id: 'pt_s2_1', title: 'Entrena reflejos O vs. A en los 24 Heterogenéricos', tab: 'articles', xp: 25 },
      { id: 'pt_s2_2', title: 'Estudia la Tabla Maestra de Contracciones y Gostar DE', tab: 'grammar', xp: 20 },
      { id: 'pt_s2_3', title: 'Practica el diálogo en la Padaria de São Paulo', tab: 'dialogues', xp: 15 },
    ],
    cefrSkill: 'A2: Precisión de género y fluidez preposicional'
  },
  {
    day: 3,
    phase: 'Fase 2 • Inmersión Carioca',
    title: 'Día 3: Café & Tandem en Ipanema con Camila + Falsos Amigos',
    badge: 'Pragmática BR',
    objective: 'Erradicar esquisito/vaso/propina/borracha y conversar al atardecer en el Arpoador.',
    steps: [
      { id: 'pt_s3_1', title: 'Caza los 10 falsos amigos hispano-brasileños', tab: 'cognates', xp: 20 },
      { id: 'pt_s3_2', title: 'Supera el encuentro en Ipanema con Camila', tab: 'dating', xp: 30 },
      { id: 'pt_s3_3', title: 'Memoriza fichas SRS de Padaria, Boteco y Gírias', tab: 'flashcards', xp: 15 },
    ],
    cefrSkill: 'A2+: Interacción social auténtica sin malentendidos léxicos'
  },
  {
    day: 4,
    phase: 'Fase 2 • El Salto Sintáctico',
    title: 'Día 4: El Futuro do Subjuntivo (Quando vier / Se tiver)',
    badge: 'Salto a B1',
    objective: 'Incorporar el tiempo verbal rey del portugués y eliminar el presente hispánico tras quando y se.',
    steps: [
      { id: 'pt_s4_1', title: 'Domina los irregulares del Futuro do Subjuntivo', tab: 'grammar', xp: 25 },
      { id: 'pt_s4_2', title: 'Corrige portuñol en el Laboratorio Sintáctico', tab: 'yoda', xp: 25 },
      { id: 'pt_s4_3', title: 'Analiza "Partilhar" de Rubel ("Se for preciso...")', tab: 'karaoke', xp: 20 },
    ],
    cefrSkill: 'B1: Expresión impecable de planes, condiciones y eventualidades'
  },
  {
    day: 5,
    phase: 'Fase 3 • Elegancia Luso-Brasileña',
    title: 'Día 5: Infinitivo Pessoal, Respuestas Eco & Test Final',
    badge: 'Nivel B1–B2',
    objective: 'Dominar "para fazermos", responder repitiendo el verbo y superar el Test Anti-Portuñol.',
    steps: [
      { id: 'pt_s5_1', title: 'Estudia Infinitivo Pessoal y Pragmática de FICAR', tab: 'grammar', xp: 25 },
      { id: 'pt_s5_2', title: 'Conversa con Beatriz en Vila Madalena (São Paulo)', tab: 'dating', xp: 25 },
      { id: 'pt_s5_3', title: 'Supera el Test Diagnóstico Brasileño (>70%)', tab: 'test', xp: 35 },
    ],
    cefrSkill: 'B1/B2: Portugués brasileño natural, idiomático y sin interferencias'
  }
];

export const esPtCefrMilestones = [
  {
    level: 'A1 Exprés',
    name: 'Oído Brasileño & Transparencia',
    desc: 'Decodificas las nasales (ão), palatalización (tchi/dji), vocales finales [i]/[u] y el sistema Você / A gente.',
    status: 'Ventaja Hispana Activa',
    progress: 100,
    color: 'emerald'
  },
  {
    level: 'A2',
    name: 'Erradicación del Portuñol (Foco Actual)',
    desc: 'Contracciones automáticas (no, na, pelo, pro), heterogenéricos (-agem fem., -ume masc.), gostar DE y falsos amigos.',
    status: 'En Entrenamiento',
    progress: 60,
    color: 'amber'
  },
  {
    level: 'B1–B2',
    name: 'Ginga Sintáctica: Futuro Subj. & Infinitivo Pessoal',
    desc: 'Uso natural de "quando vier / se tiver", infinitivo flexionado ("para irmos"), verbos como ficar y respuestas eco.',
    status: 'Meta de Maestría',
    progress: 25,
    color: 'stone'
  }
];

// 15. BIBLIOTECA PEDAGÓGICA PARA PORTUGUÉS BRASILEÑO (ES ➔ PT-BR)
export const esPtPedagogyArticles = [
  {
    id: 'pt_ped_1',
    title: '1. La Ilusión del 89%: Por qué Leer Portugués es Gratis pero Hablarlo Requiere Contraste',
    subtitle: 'Cómo entrenar el oído para la reducción vocálica y la palatalización brasileña',
    icon: 'Volume2',
    readingTime: '4 min',
    summary: 'Un hispanohablante lee un periódico de São Paulo entendiendo casi el 90% sin haber estudiado nunca, pero al aterrizar en Guarulhos o el Galeão descubre que los sonidos son completamente distintos. La clave no es estudiar listas básicas ("la casa, el gato"), sino reprogramar 5 reglas fonéticas y 4 estructuras gramaticales.',
    keyConcepts: [
      { term: 'Siete Vocales Orales + Cinco Nasales', desc: 'El español solo tiene 5 vocales puras. El portugués distingue rigurosamente entre É abierta (pé, café, avó) y Ê cerrada (você, três, avô), además de las vocales nasales con ~ o seguidas de m/n en la misma sílaba (bom, tempo, irmã, coração).' },
      { term: 'S Sonora [z] y Distinción B / V', desc: 'A diferencia del español (donde B y V suenan igual y la S siempre es sorda), en portugués la V es labiodental vibrante (/v/ en vida, vinho) y toda S entre vocales suena zumbante /z/ (casa = [kaza], música = [múzika]).' }
    ],
    actionPlan: 'Pulsa el altavoz IA en cada frase fijándote especialmente en las finales en -e ([i]), -o ([u]), -l ([w]) y las sílabas ti/di ([tʃi]/[dʒi]).'
  },
  {
    id: 'pt_ped_2',
    title: '2. Brasil vs. Portugal: Lo que Cambia (y por qué ambos te entienden al 100%)',
    subtitle: 'Mapa rápido de diferencias entre pt-BR y pt-PT para viajeros globales',
    icon: 'Globe',
    readingTime: '3 min',
    summary: 'El portugués brasileño (215 millones de hablantes) conserva las vocales pretónicas abiertas y melodiosas, mientras que el portugués europeo cierra y reduce fuertemente las vocales átonas.',
    keyConcepts: [
      { term: 'Gerundio vs. A + Infinitivo', desc: 'Brasil: "Estou fazendo / Tô chegando" (igual que en español). Portugal: "Estou a fazer / Estou a chegar".' },
      { term: 'Você vs. Tu y Pronombres', desc: 'En gran parte de Brasil "você" es el trato cercano universal y los pronombres van delante ("Eu te amo", "Me ajuda"). En Portugal se usa "tu" en confianza y ênclise ("Amo-te", "Ajuda-me").' },
      { term: 'Léxico Cotidiano', desc: 'Brasil ➔ Portugal: o trem ➔ o comboio; o ônibus ➔ o autocarro; o celular ➔ o telemóvel; a geladeira ➔ o frigorífico; o cafezinho ➔ a bica; o banheiro ➔ a casa de banho.' }
    ],
    actionPlan: 'Tu curso está calibrado 100% en portugués brasileño contemporáneo (voz IA pt-BR, sintaxis y vocabulario vivo de Brasil), comprensible en toda la lusofonía.'
  }
];
