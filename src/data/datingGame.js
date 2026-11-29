// Datos para el simulador conversacional interactivo: "Café & Tandem A2"
// Encuentros sociales, intercambios lingüísticos y vida cultural en Berlín, Múnich y Hamburgo

export const datingScenarios = [
  // 1. CLARA - INTERCAMBIO EN KREUZBERG (Kreuzberg Tandem)
  {
    id: 'date_tandem',
    name: 'Clara',
    age: 23,
    archetype: 'Indie & Bohemio',
    city: 'Berlin (Kreuzberg)',
    role: 'Estudiante de Lenguas & Música Indie',
    image: 'characters/clara_tandem.jpg',
    location: 'Café Morgenstern (Sprachtandem Meetup)',
    ambience: 'Mesa de madera junto a la ventana. Clara lleva chaqueta vaquera vintage, moño despeinado y tiene su cuaderno de notas abierto.',
    item: {
      name: 'Das Notizbuch',
      article: 'das',
      meaning: 'el cuaderno de notas de vocabulario',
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
        situation: 'Llegas al evento de intercambio de idiomas y Clara está sentada con un cartel que dice "Suche Spanisch-Tandem" (Busco compañero de español).',
        herLine: 'Hallo! Suchst du auch jemanden zum Deutsch und Spanisch üben?',
        herTranslation: '¡Hola! ¿Tú también buscas a alguien para practicar alemán y español?',
        options: [
          {
            german: 'Hallo Clara! Ja, genau. Ich spreche fließend Spanisch und lerne Deutsch auf Niveau A2. Darf ich mich zu dir setzen?',
            translation: '¡Hola Clara! Sí, exacto. Hablo español fluido y estoy aprendiendo alemán nivel A2. ¿Puedo sentarme contigo?',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Saludo abierto y natural! Clara se alegra de encontrar un compañero de tándem ideal.',
            herReply: 'Wie schön! Dein Deutsch klingt schon super flüssig. Setz dich unbedingt!',
            herReplyEs: '¡Qué bien! Tu alemán ya suena super fluido. ¡Siéntate por favor!'
          },
          {
            german: 'Mein Deutsch ist schlecht und ich habe keine Lust zu sprechen.',
            translation: 'Mi alemán es malo y no tengo ganas de hablar.',
            charmDelta: -30,
            heartDelta: -1,
            feedback: 'Actitud derrotista que frena el intercambio.',
            herReply: 'Oh... aber hier sind wir doch zum Üben da...',
            herReplyEs: 'Oh... pero si aquí estamos justamente para practicar...'
          },
          {
            german: 'Ja, ich lerne Deutsch.',
            translation: 'Sí, aprendo alemán.',
            charmDelta: +10,
            heartDelta: 0,
            feedback: 'Muy escueto, pero correcto.',
            herReply: 'Schön! Erzähl mir ein bisschen über dich.',
            herReplyEs: '¡Qué bien! Cuéntame un poco sobre ti.'
          }
        ]
      },
      {
        step: 2,
        situation: 'Ves que Clara tiene dificultades con la diferencia entre "por" y "para" en español.',
        herLine: 'Spanische Präpositionen machen mich verrückt! Kannst du mir das kurz erklären?',
        herTranslation: '¡Las preposiciones en español me vuelven loca! ¿Me lo puedes explicar brevemente?',
        options: [
          {
            german: 'Sehr gern! Im Gegenzug erklärst du mir die deutschen Wechselpräpositionen bei einem Tee, abgemacht?',
            translation: '¡Con mucho gusto! A cambio, me explicas las preposiciones mixtas alemanas con un té, ¿trato hecho?',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Propuesta de intercambio equilibrada y simpática! Clara acepta encantada.',
            herReply: 'Haha, ein perfekter Deal! Das machen wir!',
            herReplyEs: '¡Jaja, un trato perfecto! ¡Hagámoslo!'
          },
          {
            german: 'Das ist doch total einfach, verstehst du das etwa nicht?',
            translation: 'Pero si eso es facilísimo, ¿es que no lo entiendes?',
            charmDelta: -35,
            heartDelta: -1,
            feedback: 'Condescendiente y poco empático.',
            herReply: 'Na danke... das war jetzt nicht besonders hilfreich.',
            herReplyEs: 'Pues gracias... eso no ha sido muy útil.'
          }
        ]
      },
      {
        step: 3,
        situation: 'Termina el tiempo oficial del evento de Tandem y recogen las mesas.',
        herLine: 'Die Zeit verging wie im Flug! Gehst du jetzt schon nach Hause?',
        herTranslation: '¡El tiempo pasó volando! ¿Te vas ya a casa?',
        options: [
          {
            german: 'Noch nicht! Wollen wir noch ein Stück am Kanal spazieren gehen und auf Spanisch und Deutsch weiterplaudern?',
            translation: '¡Todavía no! ¿Damos un paseo junto al canal y seguimos charlando en español y alemán?',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Excelente iniciativa para continuar la práctica conversacional de forma amigable!',
            herReply: 'Sehr gerne! Der Kanal ist gleich um die Ecke. Lass uns gehen!',
            herReplyEs: '¡Con mucho gusto! El canal está aquí al lado. ¡Vamos!'
          },
          {
            german: 'Ja, ich muss schlafen.',
            translation: 'Sí, tengo que dormir.',
            charmDelta: 0,
            heartDelta: 0,
            feedback: 'Respuesta demasiado seca para cerrar la charla.',
            herReply: 'Ach so... na dann gute Nacht.',
            herReplyEs: 'Vaya... pues buenas noches.'
          }
        ]
      }
    ]
  },

  // 2. ZOE - CULTURA POST-PUNK & VINILOS (Friedrichshain)
  {
    id: 'date_emo',
    name: 'Zoe',
    age: 22,
    archetype: 'Post-Punk & Vinilos',
    city: 'Berlin (Friedrichshain)',
    role: 'Música & Coleccionista de Vinilos',
    image: 'characters/zoe_emo.jpg',
    location: 'Vinyl-Bar am Boxhagener Platz',
    ambience: 'Bar tenue con velas, posters de Joy Division y estantes de discos de vinilo. Zoe revisa un catálogo de ediciones raras junto al tocadiscos.',
    item: {
      name: 'Die Schallplatte',
      article: 'die',
      meaning: 'el disco de vinilo de post-punk',
      palette: ['transparent', '#1c1917', '#475569', '#cbd5e1', '#b91c1c'],
      grid: [
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 2, 2, 2, 2, 1, 0],
        [1, 2, 3, 4, 4, 3, 2, 1],
        [1, 2, 4, 4, 4, 4, 2, 1],
        [1, 2, 4, 4, 4, 4, 2, 1],
        [1, 2, 3, 4, 4, 3, 2, 1],
        [0, 1, 2, 2, 2, 2, 1, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Zoe está en la barra escuchando el vinilo que gira en el tocadiscos. Parece reservada y muy enfocada en la música.',
        herLine: '(schaut kurz auf) Bist du auch wegen der Post-Punk-Platten hier oder hast du dich verlaufen?',
        herTranslation: '(levanta la vista) ¿Estás aquí también por los discos de post-punk o te has perdido?',
        options: [
          {
            german: 'Weder noch: Die Musik ist genial, und ich wollte wissen, welche Schallplatte gerade läuft.',
            translation: 'Ni lo uno ni lo otro: la música es genial y quería saber qué vinilo está sonando ahora mismo.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Uso impecable de "weder... noch" y una pregunta genuina sobre su interés musical!',
            herReply: '(ein Lächeln blitzt auf) Gute Frage. Das ist eine alte Aufnahme aus Manchester. Setz dich ruhig.',
            herReplyEs: '(sonríe levemente) Buena pregunta. Es una grabación antigua de Mánchester. Siéntate tranquila/o.'
          },
          {
            german: 'Warum guckst du so ernst? Lächle doch mal!',
            translation: '¿Por qué miras tan seria? ¡Sonríe un poco!',
            charmDelta: -40,
            heartDelta: -1,
            feedback: 'Comentario invasivo que rompe la cortesía en un ambiente tranquilo.',
            herReply: 'Bitte lass solche Sprüche. Ich höre hier nur Musik.',
            herReplyEs: 'Por favor, ahorra esos comentarios. Solo estoy escuchando música.'
          },
          {
            german: 'Hallo, ich mag auch alte Musik.',
            translation: 'Hola, a mí también me gusta la música antigua.',
            charmDelta: +10,
            heartDelta: 0,
            feedback: 'Comentario sencillo y correcto.',
            herReply: 'Analog klingt einfach ehrlicher als Streaming.',
            herReplyEs: 'Lo analógico simplemente suena más honesto que el streaming.'
          }
        ]
      },
      {
        step: 2,
        situation: 'El camarero pone un tema clásico de The Cure en el tocadiscos.',
        herLine: 'Viele Cafés in der Stadt spielen nur noch Radio-Charts. Was für Musik hörst du am liebsten?',
        herTranslation: 'Muchos cafés de la ciudad ya solo ponen éxitos de radio. ¿Qué tipo de música te gusta más escuchar?',
        options: [
          {
            german: 'Ich mag handgemachte Musik mit guten Texten, Indie-Rock und Konzerte in kleinen Clubs.',
            translation: 'Me gusta la música artesanal con buenas letras, el indie-rock y los conciertos en clubes pequeños.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Excelente vocabulario cultural! Zoe asiente con entusiasmo.',
            herReply: 'Sehr sympathisch! In Friedrichshain gibt es noch ein paar richtig gute Plattenläden.',
            herReplyEs: '¡Qué bien! En Friedrichshain todavía quedan un par de tiendas de discos muy buenas.'
          },
          {
            german: 'Musik ist mir eigentlich völlig egal.',
            translation: 'La música en realidad me da completamente igual.',
            charmDelta: -30,
            heartDelta: -1,
            feedback: 'Cierra la conversación sobre el tema principal del lugar.',
            herReply: 'Ach so... in einer Vinyl-Bar ist das natürlich schwierig.',
            herReplyEs: 'Ah, vaya... en un bar de vinilos eso es difícil, claro.'
          }
        ]
      },
      {
        step: 3,
        situation: 'Zoe guarda su libreta y comenta sobre una feria de discos el fin de semana.',
        herLine: 'Am Sonntag ist übrigens ein kleiner Plattenflohmarkt am Boxhagener Platz. Kennst du den schon?',
        herTranslation: 'Por cierto, el domingo hay un pequeño mercadillo de vinilos en Boxhagener Platz. ¿Ya lo conoces?',
        options: [
          {
            german: 'Noch nicht! Ich komme sehr gern vorbei. Vielleicht sehen wir uns dort auf einen Kaffee!',
            translation: '¡Todavía no! Me pasaré con mucho gusto. ¡Quizá nos veamos allí para tomar un café!',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Cierre amistoso y muy natural para la vida de barrio en Berlín!',
            herReply: 'Klar, mach das! Ich bin meistens gegen Mittag am Stand mit den Indie-Platten.',
            herReplyEs: '¡Claro, hazlo! Suelo estar hacia el mediodía en el puesto de discos indie.'
          },
          {
            german: 'Nein, Flohmärkte sind mir zu laut.',
            translation: 'No, los mercadillos son demasiado ruidosos para mí.',
            charmDelta: -20,
            heartDelta: 0,
            feedback: 'Respuesta cortante.',
            herReply: 'Na gut, dann noch einen schönen Abend.',
            herReplyEs: 'Bueno, pues que pases buena tarde.'
          }
        ]
      }
    ]
  },

  // 3. KIRA - ESCENA ROCK & SALA DE ENSAYO (RAW-Gelände)
  {
    id: 'date_punk',
    name: 'Kira',
    age: 24,
    archetype: 'Rock & DIY Kultur',
    city: 'Berlin (RAW-Gelände)',
    role: 'Ilustradora & Baterista',
    image: 'characters/kira_punk.jpg',
    location: 'Cassiopeia Sommergarten (RAW-Gelände)',
    ambience: 'Paredes con murales urbanos, música rock de fondo y bancos de madera. Kira lleva chaqueta de cuero con parches de bandas y repasa el repertorio de su grupo.',
    item: {
      name: 'Die Lederjacke',
      article: 'die',
      meaning: 'la chaqueta de cuero con parches',
      palette: ['transparent', '#1c1917', '#e11d48', '#f8fafc', '#64748b'],
      grid: [
        [0, 1, 1, 0, 0, 1, 1, 0],
        [1, 2, 2, 1, 1, 2, 2, 1],
        [1, 2, 3, 2, 2, 3, 2, 1],
        [1, 2, 2, 4, 4, 2, 2, 1],
        [0, 1, 2, 4, 4, 2, 1, 0],
        [0, 1, 2, 2, 2, 2, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 0, 0, 1, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Kira está en el jardín cultural del RAW-Gelände ajustando las baquetas de su batería antes del ensayo.',
        herLine: 'Hey! Bist du auch für das Open-Air-Konzert heute Abend hier?',
        herTranslation: '¡Hey! ¿Tú también estás aquí para el concierto al aire libre de esta tarde?',
        options: [
          {
            german: 'Ja, genau! Spielt deine Band heute Abend? Die Patches auf deiner Lederjacke sehen super aus!',
            translation: '¡Sí, exacto! ¿Toca tu banda esta noche? ¡Los parches de tu chaqueta de cuero se ven geniales!',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Comentario entusiasta y observador usando el vocabulario del objeto clave!',
            herReply: '(lacht) Danke dir! Ja, wir sind heute die Vorband. Ich habe die Patches selbst genäht.',
            herReplyEs: '(se ríe) ¡Gracias! Sí, hoy somos los teloneros. Cosí los parches yo misma.'
          },
          {
            german: 'Entschuldigung, ich wollte nicht stören, ich gehe schon weg!',
            translation: 'Disculpa, no quería molestar, ¡ya me voy!',
            charmDelta: -30,
            heartDelta: -1,
            feedback: 'Demasiado inseguro cuando ella solo hacía una pregunta amistosa.',
            herReply: 'Alles gut, du störst doch gar nicht!',
            herReplyEs: '¡Todo bien, no molestas en absoluto!'
          }
        ]
      },
      {
        step: 2,
        situation: 'Kira toma un refresco mientras comentan sobre la escena musical de Berlín.',
        herLine: 'Wir suchen übrigens noch Leute, die beim Verteilen der Konzert-Flyer helfen. Hast du kurz Zeit?',
        herTranslation: 'Por cierto, buscamos gente que ayude a repartir los flyers del concierto. ¿Tienes un momento?',
        options: [
          {
            german: 'Klar, gib mir gern einen Stapel! So kann ich gleich mein Deutsch mit den Leuten hier üben.',
            translation: '¡Claro, pásame un montón con gusto! Así puedo practicar mi alemán con la gente de aquí.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Actitud proactiva e ideal para integrarse en actividades culturales locales!',
            herReply: 'Mega cool von dir! Dafür setzen wir dich nachher auf die Gästeliste.',
            herReplyEs: '¡Qué genial de tu parte! A cambio te ponemos luego en la lista de invitados.'
          },
          {
            german: 'Nein, ich mag keine Live-Musik.',
            translation: 'No, no me gusta la música en vivo.',
            charmDelta: -35,
            heartDelta: -1,
            feedback: 'Respuesta contradictoria estando en un recinto de conciertos.',
            herReply: 'Uff... okay, dann viel Spaß noch.',
            herReplyEs: 'Uff... vale, pues que lo pases bien.'
          }
        ]
      },
      {
        step: 3,
        situation: 'Se escucha el inicio de la prueba de sonido desde el escenario.',
        herLine: 'Gleich geht unser Soundcheck los! Kommst du mit vor die Bühne?',
        herTranslation: '¡Ya empieza nuestra prueba de sonido! ¿Vienes frente al escenario?',
        options: [
          {
            german: 'Auf jeden Fall! Ich bin schon gespannt auf euren Sound. Viel Erfolg!',
            translation: '¡Por supuesto! Ya tengo curiosidad por escuchar vuestro sonido. ¡Mucha suerte!',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Expresión idiomática perfecta ("Auf jeden Fall" + "gespannt auf")!',
            herReply: 'Danke! Bis gleich nach dem Konzert!',
            herReplyEs: '¡Gracias! ¡Nos vemos ahora después del concierto!'
          }
        ]
      }
    ]
  },

  // 4. MAYA - DEPORTE & VÓLEY EN MAUERPARK (BeachMitte)
  {
    id: 'date_sport',
    name: 'Maya',
    age: 23,
    archetype: 'Deporte & Aire Libre',
    city: 'Berlin (BeachMitte)',
    role: 'Jugadora de Vóley Playa & Estudiante',
    image: 'characters/maya_sport.jpg',
    location: 'BeachMitte Sandplätze (Mauerpark)',
    ambience: 'Canchas de arena bajo el sol veraniego. Maya está en la red tras un partido amistoso, con el balón bajo el brazo.',
    item: {
      name: 'Der Volleyball',
      article: 'der',
      meaning: 'el balón de vóley playa',
      palette: ['transparent', '#1d4ed8', '#facc15', '#ffffff', '#0f172a'],
      grid: [
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 2, 2, 3, 3, 1, 0],
        [1, 2, 2, 3, 3, 2, 2, 1],
        [1, 3, 3, 2, 2, 3, 3, 1],
        [1, 3, 3, 2, 2, 3, 3, 1],
        [1, 2, 2, 3, 3, 2, 2, 1],
        [0, 1, 2, 2, 3, 3, 1, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'El balón sale de la cancha y rueda hasta tus pies. Maya se acerca sonriendo para recogerlo.',
        herLine: 'Hey! Kannst du mir bitte den Ball zuwerfen? Danke dir!',
        herTranslation: '¡Hey! ¿Me puedes lanzar el balón por favor? ¡Muchas gracias!',
        options: [
          {
            german: 'Hier, bitte! Schöner Aufschlag eben! Sucht ihr zufällig noch jemanden für die nächste Runde?',
            translation: '¡Aquí tienes! ¡Buen saque hace un momento! ¿Por casualidad buscan a alguien más para la siguiente ronda?',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Muy buena forma de integrarse a un grupo deportivo en Alemania!',
            herReply: '(fängt den Ball lächelnd) Danke! Ja, tatsächlich fehlt uns noch eine Person im Team. Spielst du gern?',
            herReplyEs: '(atrapa el balón sonriendo) ¡Gracias! Sí, de hecho nos falta una persona en el equipo. ¿Te gusta jugar?'
          },
          {
            german: 'Ich werfe den Ball nicht. Hol ihn dir selbst.',
            translation: 'No te lanzo el balón. Ven a buscarlo tú misma.',
            charmDelta: -40,
            heartDelta: -1,
            feedback: 'Antipático y fuera de lugar.',
            herReply: 'Ähm... okay, sehr unfreundlich.',
            herReplyEs: 'Ehm... vale, qué poco amable.'
          }
        ]
      },
      {
        step: 2,
        situation: 'Terminan el set amistoso y descansan un momento junto a la red.',
        herLine: 'Sport im Freien ist einfach der beste Ausgleich nach der Uni. Machst du auch gern Sport?',
        herTranslation: 'El deporte al aire libre es simplemente el mejor equilibrio después de la uni. ¿A ti también te gusta hacer deporte?',
        options: [
          {
            german: 'Absolut! Ich gehe mehrmals pro Woche trainieren. Nach der Arbeit oder dem Studium tut Bewegung richtig gut.',
            translation: '¡Totalmente! Voy a entrenar varias veces por semana. Después del trabajo o el estudio, moverse sienta genial.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Uso excelente de expresiones de frecuencia ("mehrmals pro Woche")!',
            herReply: 'Genau meine Meinung! Wir treffen uns hier jeden Donnerstag zum Spielen.',
            herReplyEs: '¡Opino exactamente igual! Nos reunimos aquí todos los jueves para jugar.'
          },
          {
            german: 'Nein, ich hasse Bewegung.',
            translation: 'No, odio moverme.',
            charmDelta: -25,
            heartDelta: 0,
            feedback: 'Poca sintonía con la actividad del grupo.',
            herReply: 'Haha, dann war das heute wohl eine Ausnahme!',
            herReplyEs: '¡Jaja, entonces lo de hoy habrá sido una excepción!'
          }
        ]
      },
      {
        step: 3,
        situation: 'El equipo va a tomar algo refrescante tras el partido.',
        herLine: 'Unser Team trinkt drüben an der Bar noch eine Apfelschorle. Kommst du mit?',
        herTranslation: 'Nuestro equipo se va a tomar un Apfelschorle en el quiosco de enfrente. ¿Te vienes?',
        options: [
          {
            german: 'Sehr gern! Nach dem Spiel ist eine kalte Apfelschorle genau das Richtige!',
            translation: '¡Con mucho gusto! ¡Después del partido una Apfelschorle fría es justo lo que hace falta!',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Frase idiomática perfecta ("genau das Richtige")!',
            herReply: 'Super! Komm, die anderen warten schon am Tisch.',
            herReplyEs: '¡Genial! Vamos, los demás ya esperan en la mesa.'
          }
        ]
      }
    ]
  },

  // 5. ROXANNE - VERNISSAGE & ARTE ESCÉNICO (Galerie & Clubkultur Berlin)
  {
    id: 'date_kinky',
    name: 'Roxanne',
    age: 26,
    archetype: 'Arte Escénico & Vanguardia',
    city: 'Berlin (Mitte / Köpenicker Str.)',
    role: 'Artista Visual & Escenógrafa de Teatro',
    image: 'characters/roxanne_kinky.jpg',
    location: 'Vernissage & Kultur-Lounge (Köpenicker Straße)',
    ambience: 'Galería iluminada con luces cálidas, música electrónica ambiental y exposición de máscaras venecianas y teatrales. Roxanne presenta su colección artística.',
    item: {
      name: 'Die Maske',
      article: 'die',
      meaning: 'la máscara teatral de la exposición',
      palette: ['transparent', '#1c1917', '#be123c', '#ffffff'],
      grid: [
        [0, 1, 1, 0, 0, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 2, 0, 1, 1, 0, 2, 1],
        [1, 0, 0, 1, 1, 0, 0, 1],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 2, 2, 1, 0, 0],
        [0, 0, 0, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Roxanne está junto a las obras de su exposición de teatro y diseño en Berlín. Te ve observando una de las máscaras.',
        herLine: 'Guten Abend! Du betrachtest die Ausstellung sehr aufmerksam. Was gefällt dir an dieser Installation?',
        herTranslation: '¡Buenas noches! Observas la exposición con mucha atención. ¿Qué te gusta de esta instalación?',
        options: [
          {
            german: 'Guten Abend! Ich finde den Kontrast zwischen klassischem Theater und moderner Berliner Kunst sehr spannend.',
            translation: '¡Buenas noches! Encuentro muy interesante el contraste entre el teatro clásico y el arte berlinés moderno.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Comentario cultural articulado y perfecto para una inauguración artística (Vernissage)!',
            herReply: '(lächelt erfreut) Danke! Genau diese Verbindung wollte ich mit den Masken zeigen.',
            herReplyEs: '(sonríe complacida) ¡Gracias! Justamente esa conexión quería mostrar con las máscaras.'
          },
          {
            german: 'Moderne Kunst ergibt für mich überhaupt keinen Sinn.',
            translation: 'El arte moderno no tiene ningún sentido para mí.',
            charmDelta: -45,
            heartDelta: -1,
            feedback: 'Descalificar el trabajo de la artista en su propia exposición corta el diálogo.',
            herReply: 'Schade, dass du dich gar nicht darauf einlässt.',
            herReplyEs: 'Qué lástima que ni siquiera intentes abrirte a ello.'
          }
        ]
      },
      {
        step: 2,
        situation: 'Roxanne comenta sobre la escena creativa e intercultural de Berlín.',
        herLine: 'In Berlin arbeiten Künstler aus der ganzen Welt zusammen. Machst du selbst auch etwas Kreatives?',
        herTranslation: 'En Berlín trabajan juntos artistas de todo el mundo. ¿Tú también haces algo creativo?',
        options: [
          {
            german: 'Ich interessiere mich sehr für Fotografie, Design und Sprachen. Berlin ist dafür eine riesige Inspiration.',
            translation: 'Me interesa mucho la fotografía, el diseño y los idiomas. Berlín es una gran inspiración para eso.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Uso impecable de "sich interessieren für + Akkusativ"!',
            herReply: 'Das stimmt! Sprachen und Kunst öffnen immer neue Perspektiven.',
            herReplyEs: '¡Es verdad! Los idiomas y el arte abren siempre nuevas perspectivas.'
          },
          {
            german: 'Nein, Kultur interessiert mich eigentlich nicht.',
            translation: 'No, la cultura en realidad no me interesa.',
            charmDelta: -30,
            heartDelta: -1,
            feedback: 'Respuesta apática.',
            herReply: 'Ach so... na dann.',
            herReplyEs: 'Ah, vaya... bueno.'
          }
        ]
      },
      {
        step: 3,
        situation: 'Empieza la charla abierta con los demás artistas invitados de la galería.',
        herLine: 'Gleich beginnt die Diskussionsrunde mit den anderen Künstlern im Hauptsaal. Kommst du mit rüber?',
        herTranslation: 'Ya empieza el coloquio con los demás artistas en la sala principal. ¿Vienes hacia allá?',
        options: [
          {
            german: 'Sehr gern! Ich bin gespannt auf die Fragen und die Diskussion.',
            translation: '¡Con mucho gusto! Tengo curiosidad por escuchar las preguntas y el debate.',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Excelente dominio del registro cultural en alemán!',
            herReply: 'Wunderbar, ich stelle dir gleich noch die Kuratorin vor!',
            herReplyEs: '¡Maravilloso, ahora mismo te presento también a la curadora!'
          }
        ]
      }
    ]
  },

  // 6. LENA - CAFÉ & DISEÑO EN KOLLWITZPLATZ (Berlin Mitte)
  {
    id: 'date_berlin',
    name: 'Lena',
    age: 24,
    archetype: 'Diseño & Café',
    city: 'Berlin (Mitte)',
    role: 'Diseñadora Gráfica & Barista Amateur',
    image: 'characters/berlin_date_chic.jpg',
    location: 'Café & Kultur am Kollwitzplatz',
    ambience: 'Café bohemio iluminado por el sol matutino. Lena trabaja con su cuaderno de bocetos junto a la ventana tomando un capuchino.',
    item: {
      name: 'Der Cappuccino',
      article: 'der',
      meaning: 'el capuchino con espuma de avena',
      palette: ['transparent', '#ffffff', '#78350f', '#d97706', '#e7e5e4'],
      grid: [
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 3, 3, 3, 3, 1, 0],
        [1, 3, 2, 2, 2, 2, 3, 1],
        [1, 2, 2, 2, 2, 2, 2, 1],
        [1, 2, 2, 2, 2, 2, 2, 1],
        [0, 1, 2, 2, 2, 2, 1, 4],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Llegas al café y ves que casi todas las mesas están llenas, excepto una silla libre en la mesa compartida de Lena.',
        herLine: 'Hallo! Suchst du auch einen freien Platz? Heute ist das Café ganz schön voll.',
        herTranslation: '¡Hola! ¿Tú también buscas un sitio libre? Hoy el café está bastante lleno.',
        options: [
          {
            german: 'Entschuldigung, ist dieser Platz hier noch frei? Darf ich mich kurz an den Tisch setzen?',
            translation: 'Disculpa, ¿está libre este asiento? ¿Puedo sentarme un momento a la mesa?',
            charmDelta: +25,
            heartDelta: 0,
            feedback: '¡Excelente educación y cortesía en A2! Lena sonríe y aparta sus carpetas de dibujo.',
            herReply: 'Ja, natürlich! Nimm gerne Platz. Ich zeichne hier nur ein bisschen.',
            herReplyEs: '¡Sí, por supuesto! Toma asiento con gusto. Solo estoy dibujando un poco aquí.'
          },
          {
            german: 'Hier sitze ich jetzt. Gib mir mal die Speisekarte.',
            translation: 'Aquí me siento ahora. Pásame la carta de menú.',
            charmDelta: -30,
            heartDelta: -1,
            feedback: 'Demasiado brusco e imperativo.',
            herReply: 'Ähm... bitte? Ein "Bitte" wäre nett gewesen.',
            herReplyEs: 'Ehm... ¿perdona? Un "por favor" habría estado bien.'
          }
        ]
      },
      {
        step: 2,
        situation: 'Miras el objeto situacional sobre la mesa: su taza de capuchino con latte art.',
        herLine: 'Der Kaffee hier schmeckt wirklich fantastisch. Trinkst du auch gerne Cappuccino?',
        herTranslation: 'El café aquí sabe realmente fantástico. ¿A ti también te gusta beber capuchino?',
        options: [
          {
            german: 'Ja, total! Der Cappuccino sieht lecker aus. Welchen Kuchen kannst du hier empfehlen?',
            translation: '¡Sí, totalmente! El capuchino tiene una pinta deliciosa. ¿Qué pastel puedes recomendar aquí?',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Uso natural del acusativo ("Welchen Kuchen") en una charla cotidiana de cafetería!',
            herReply: 'Der Apfelstrudel und die Schokocroissants sind hier frisch aus dem Ofen!',
            herReplyEs: '¡El strudel de manzana y los cruasanes de chocolate están recién salidos del horno!'
          }
        ]
      },
      {
        step: 3,
        situation: 'Lena recoge sus lápices de diseño antes de ir a su estudio.',
        herLine: 'Es war sehr nett, mit dir zu plaudern! Ich muss jetzt leider weiter ins Grafikstudio.',
        herTranslation: '¡Ha sido muy agradable charlar contigo! Ahora lamentablemente tengo que seguir hacia el estudio gráfico.',
        options: [
          {
            german: 'Hat mich auch sehr gefreut! Viel Erfolg bei deinem Projekt und bis zum nächsten Mal im Café!',
            translation: '¡A mí también me dio mucho gusto! ¡Mucho éxito con tu proyecto y hasta la próxima en el café!',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Despedida cordial y 100% idiomática en alemán!',
            herReply: 'Danke dir! Ich bin fast jeden Vormittag hier. Bis bald!',
            herReplyEs: '¡Gracias! Estoy casi todas las mañanas por aquí. ¡Hasta pronto!'
          }
        ]
      }
    ]
  },

  // 7. SOPHIE - BIBLIOTECA UNIVERSITARIA (LMU München)
  {
    id: 'date_munich',
    name: 'Sophie',
    age: 23,
    archetype: 'Académica & Literatura',
    city: 'München (LMU)',
    role: 'Estudiante de Historia del Arte & Filología',
    image: 'characters/munich_library_date.jpg',
    location: 'Universitätsbibliothek München',
    ambience: 'Biblioteca clásica con mesas de madera noble. Sophie lleva gafas elegantes y está consultando un gran catálogo de arte.',
    item: {
      name: 'Das Buch',
      article: 'das',
      meaning: 'el libro de arte de Kandinsky',
      palette: ['transparent', '#1e3a8a', '#fbbf24', '#ffffff', '#78350f'],
      grid: [
        [0, 1, 1, 1, 1, 1, 1, 0],
        [1, 2, 2, 2, 2, 2, 2, 1],
        [1, 2, 3, 3, 3, 3, 2, 1],
        [1, 2, 3, 3, 3, 3, 2, 1],
        [1, 2, 3, 3, 3, 3, 2, 1],
        [1, 2, 2, 2, 2, 2, 2, 1],
        [1, 4, 4, 4, 4, 4, 4, 1],
        [0, 1, 1, 1, 1, 1, 1, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'Compartes mesa de estudio en la biblioteca de la universidad en Múnich.',
        herLine: '(flüstert leise) Pssst... hallo! Suchst du auch Fachliteratur für das Seminar?',
        herTranslation: '(susurra en voz baja) Pssst... ¡hola! ¿Tú también buscas bibliografía para el seminario?',
        options: [
          {
            german: 'Entschuldige die Störung, aber das Buch über den "Blauen Reiter" sieht faszinierend aus. Studierst du Kunstgeschichte?',
            translation: 'Disculpa la molestia, pero el libro sobre "Der Blaue Reiter" se ve fascinante. ¿Estudias Historia del Arte?',
            charmDelta: +30,
            heartDelta: 0,
            feedback: '¡Excelente pregunta académica para romper el hielo entre estudiantes!',
            herReply: '(lächelt) Ja, genau! Kandinsky und Franz Marc sind mein Thema für die Abschlussarbeit.',
            herReplyEs: '(sonríe) ¡Sí, exacto! Kandinsky y Franz Marc son mi tema de trabajo final.'
          }
        ]
      },
      {
        step: 2,
        situation: 'A Sophie se le acaba la tinta del bolígrafo mientras toma apuntes.',
        herLine: 'Mist, mein Stift schreibt nicht mehr... Hast du vielleicht einen Kugelschreiber für mich?',
        herTranslation: 'Vaya, mi bolígrafo ya no escribe... ¿Tienes quizás un bolígrafo para mí?',
        options: [
          {
            german: 'Klar, hier bitte! Du kannst meinen blauen Kugelschreiber gern behalten, ich habe noch einen zweiten.',
            translation: '¡Claro, aquí tienes! Puedes quedarte con mi bolígrafo azul si quieres, tengo un segundo.',
            charmDelta: +30,
            heartDelta: 0,
            feedback: '¡Generoso y natural usando el acusativo masculino ("meinen blauen Kugelschreiber")!',
            herReply: 'Tausend Dank! Du hast gerade meine Zusammenfassung gerettet.',
            herReplyEs: '¡Mil gracias! Acabas de salvar mi resumen.'
          }
        ]
      },
      {
        step: 3,
        situation: 'Sophie cierra el catálogo tras dos horas de lectura intensiva.',
        herLine: 'Puh, mein Kopf raucht! Ich mache jetzt erst mal Pause in der Mensa.',
        herTranslation: 'Uff, ¡me echa humo la cabeza! Voy a hacer una pausa en la cafetería universitaria.',
        options: [
          {
            german: 'Gute Idee! Ich hole mir auch einen Kaffee in der Mensa. Gehen wir zusammen rüber?',
            translation: '¡Buena idea! Yo también voy por un café a la cafetería. ¿Vamos juntos hacia allá?',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Compañerismo universitario natural y fluido!',
            herReply: 'Sehr gern! Dann kannst du mir erzählen, was du studierst.',
            herReplyEs: '¡Con mucho gusto! Así me cuentas qué estudias tú.'
          }
        ]
      }
    ]
  },

  // 8. HANNAH - CHARLA DE VIAJES EN EL PUERTO (Alster Hamburg)
  {
    id: 'date_hamburg',
    name: 'Hannah',
    age: 25,
    archetype: 'Viajes & Fotografía',
    city: 'Hamburg (Binnenalster)',
    role: 'Fotógrafa Documental & Viajera',
    image: 'characters/hamburg_summer_date.jpg',
    location: 'Sonnenterrasse an der Alster',
    ambience: 'Terraza al atardecer junto al lago Alster con veleros de fondo. Hannah revisa las fotos de su cámara réflex.',
    item: {
      name: 'Die Sonnenbrille',
      article: 'die',
      meaning: 'las gafas de sol polarizadas',
      palette: ['transparent', '#1c1917', '#d97706', '#475569'],
      grid: [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 2, 2, 2, 2, 2, 2, 0],
        [2, 1, 1, 2, 2, 1, 1, 2],
        [2, 3, 1, 2, 2, 3, 1, 2],
        [2, 1, 1, 2, 2, 1, 1, 2],
        [0, 2, 2, 0, 0, 2, 2, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
      ]
    },
    steps: [
      {
        step: 1,
        situation: 'En una terraza compartida junto al lago Alster en Hamburgo, Hannah comenta sobre el buen clima.',
        herLine: 'Moin moin! Hamburg zeigt sich heute endlich mal ohne Regen, findest du nicht auch?',
        herTranslation: '¡Moin moin! Hamburgo se muestra hoy por fin sin lluvia, ¿no te parece?',
        options: [
          {
            german: 'Moin! Absolut, das Licht über der Alster ist heute perfekt zum Fotografieren.',
            translation: '¡Moin! Totalmente, la luz sobre el Alster hoy está perfecta para fotografiar.',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Saludo norteño ("Moin!") y observación conectada con su profesión!',
            herReply: 'Stimmt genau! Ich habe gerade eine Serie über die Segelboote gemacht.',
            herReplyEs: '¡Exacto! Acabo de hacer una serie de fotos sobre los veleros.'
          }
        ]
      },
      {
        step: 2,
        situation: 'Conversan sobre lugares recomendados para visitar en el norte de Alemania.',
        herLine: 'Bist du zum ersten Mal in Hamburg oder kennst du dich hier schon ein bisschen aus?',
        herTranslation: '¿Estás por primera vez en Hamburgo o ya conoces un poco la ciudad?',
        options: [
          {
            german: 'Ich bin erst seit ein paar Tagen hier. Welche Viertel am Hafen kannst du mir empfehlen?',
            translation: 'Solo llevo un par de días aquí. ¿Qué barrios junto al puerto me puedes recomendar?',
            charmDelta: +35,
            heartDelta: 0,
            feedback: '¡Excelente uso de "seit + Dativ" y petición de recomendaciones!',
            herReply: 'Du musst unbedingt durch die Speicherstadt laufen und danach mit der Fähre 62 fahren!',
            herReplyEs: '¡Tienes que caminar sin falta por la Speicherstadt y luego tomar el ferri 62!'
          }
        ]
      },
      {
        step: 3,
        situation: 'Hannah guarda su cámara para ir a tomar fotos del atardecer en el puerto.',
        herLine: 'Ich gehe gleich noch Richtung Elbphilharmonie, um das Abendlicht einzufangen.',
        herTranslation: 'Voy a ir ahora hacia la Filarmónica del Elba para captar la luz del atardecer.',
        options: [
          {
            german: 'Darf ich ein Stück mitkommen? Ich wollte mir die Aussichtsplattform dort ohnehin ansehen!',
            translation: '¿Puedo acompañarte un tramo? ¡De todas formas quería ver el mirador de allí!',
            charmDelta: +40,
            heartDelta: 0,
            feedback: '¡Conversación fluida y amistosa con el adverbio "ohnehin"!',
            herReply: 'Klar, komm gern mit! Von oben hat man den besten Blick über den ganzen Hafen.',
            herReplyEs: '¡Claro, ven con gusto! Desde arriba se tiene la mejor vista de todo el puerto.'
          }
        ]
      }
    ]
  }
];
