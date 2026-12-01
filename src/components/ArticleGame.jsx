import React, { useState } from 'react';
import { vocabularyList } from '../data/vocabulary';
import { speechService } from '../utils/speech';
import { addXP, saveProgress } from '../utils/storage';
import { Trophy, Flame, Sparkles, Check, X, Bookmark, Lightbulb, BookOpen, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import GenderMorphologyGuide from './GenderMorphologyGuide';

const GAME_CONFIG_BY_EDITION = {
  es_de: {
    validChoices: ['der', 'die', 'das'],
    buttons: [
      { value: 'der', label: 'DER', sub: 'Maskulinum', style: 'bg-blue-900 hover:bg-blue-800 border-blue-950' },
      { value: 'die', label: 'DIE', sub: 'Femininum', style: 'bg-rose-900 hover:bg-rose-800 border-rose-950' },
      { value: 'das', label: 'DAS', sub: 'Neutrum', style: 'bg-emerald-900 hover:bg-emerald-800 border-emerald-950' },
    ],
    kicker: 'Genusbestimmung • Determinación del Género Gramatical',
    title: 'Der • Die • Das',
    subtitle: 'Sección especializada en morfología nominal, sufijos invariables y práctica auditiva.',
    streakLabel: 'Racha',
    bestLabel: 'Récord',
    gameTab: '🎯 Juego de Asignación',
    guideTab: '📚 Guía Maestra de Sufijos & Reglas',
    prompt: 'Asignación de Género Nominal',
    jumpLabel: 'Ir a palabra:',
    pluralPrefix: 'Plural',
    nextBtn: 'Siguiente sustantivo →',
    rulesTitle: 'Resumen de Determinación Morfológica:',
    viewGuideLink: 'Ver Guía Completa de los 24 Sufijos',
    rules: [
      { gender: 'DIE • Femininum', rule: 'Terminaciones morfológicas: -ung, -heit, -keit, -schaft, -tät, -tion, -ik, -ie, -in, -ei, -ur.' },
      { gender: 'DAS • Neutrum', rule: 'Diminutivos en -chen y -lein; infinitivos sustantivados (das Essen, das Lernen); prefijo Ge- (das Gebäude); -ment, -um.' },
      { gender: 'DER • Maskulinum', rule: 'Sufijos de agente: -or, -er, -ling, -ismus, -ist; días de la semana, meses y estaciones del año.' },
    ],
  },
  en_de: {
    validChoices: ['der', 'die', 'das'],
    buttons: [
      { value: 'der', label: 'DER', sub: 'Masculine', style: 'bg-blue-900 hover:bg-blue-800 border-blue-950' },
      { value: 'die', label: 'DIE', sub: 'Feminine', style: 'bg-rose-900 hover:bg-rose-800 border-rose-950' },
      { value: 'das', label: 'DAS', sub: 'Neuter', style: 'bg-emerald-900 hover:bg-emerald-800 border-emerald-950' },
    ],
    kicker: 'Genusbestimmung • Grammatical Gender Reflex Trainer',
    title: 'Der • Die • Das',
    subtitle: 'Specialized training in noun morphology, invariable suffixes, and rapid gender assignment.',
    streakLabel: 'Streak',
    bestLabel: 'Best',
    gameTab: '🎯 Gender Reflex Game',
    guideTab: '📚 Master Guide of 24 Gender Suffixes',
    prompt: 'Assign the Correct Grammatical Gender',
    jumpLabel: 'Jump to word:',
    pluralPrefix: 'Plural',
    nextBtn: 'Next noun →',
    rulesTitle: 'Morphological Gender Rules Summary:',
    viewGuideLink: 'View Complete Guide of 24 Suffixes',
    rules: [
      { gender: 'DIE • Feminine', rule: 'Morphological endings: -ung, -heit, -keit, -schaft, -tät, -tion, -ik, -ie, -in, -ei, -ur.' },
      { gender: 'DAS • Neuter', rule: 'Diminutives in -chen and -lein; nominalized infinitives (das Essen, das Lernen); prefix Ge- (das Gebäude); -ment, -um.' },
      { gender: 'DER • Masculine', rule: 'Agent suffixes: -or, -er, -ling, -ismus, -ist; days of the week, months, and seasons.' },
    ],
  },
  es_it: {
    validChoices: ['il', 'lo', 'la'],
    buttons: [
      { value: 'il', label: 'IL (pl. I)', sub: 'Masc. consonante simple', style: 'bg-blue-900 hover:bg-blue-800 border-blue-950' },
      { value: 'lo', label: 'LO (pl. GLI)', sub: 'Masc. Z / S+cons / GN / PS', style: 'bg-emerald-900 hover:bg-emerald-800 border-emerald-950' },
      { value: 'la', label: 'LA (pl. LE)', sub: 'Femminile', style: 'bg-rose-900 hover:bg-rose-800 border-rose-950' },
    ],
    kicker: 'Fonotattica & Genere • Artículos y Heterogenéricos Italianos',
    title: 'Il • Lo • La',
    subtitle: 'Domina cuándo el masculino exige LO (z, s+consonante, gn, ps) y los sustantivos que invierten su género frente al español (il fiore, il latte, la domenica).',
    streakLabel: 'Racha',
    bestLabel: 'Récord',
    gameTab: '🎯 Reflejo Il • Lo • La',
    guideTab: '📚 Guía de Artículos & Heterogenéricos IT',
    prompt: 'Elige el artículo italiano exacto (Il • Lo • La)',
    jumpLabel: 'Ir a palabra:',
    pluralPrefix: 'Plural italiano',
    nextBtn: 'Siguiente sustantivo →',
    rulesTitle: 'Las 3 Leyes de Oro del Artículo Italiano:',
    viewGuideLink: 'Ver Tabla Completa & Heterogenéricos',
    rules: [
      { gender: 'IL ➔ plural I', rule: 'Masculinos que empiezan por consonante normal (il libro, il treno) + falsos femeninos hispanos: il fiore, il latte, il miele, il sale, il sangue.' },
      { gender: 'LO ➔ plural GLI', rule: 'Masculinos que empiezan por S+consonante (lo specchio, lo studente, lo sciopero), Z (lo zaino, lo zio), GN (lo gnocco), PS (lo psicologo) o Y (lo yogurt).' },
      { gender: 'LA ➔ plural LE', rule: 'Femeninos (¡la S+consonante NO cambia el femenino: la stazione, la scuola!) + inversiones frente al español: la domenica, la tigre, la macchina, la mappa.' },
    ],
  },
  es_pt: {
    validChoices: ['o', 'a'],
    buttons: [
      { value: 'o', label: 'O (pl. OS)', sub: 'Masculino en Portugués', style: 'bg-blue-900 hover:bg-blue-800 border-blue-950' },
      { value: 'a', label: 'A (pl. AS)', sub: 'Femenino en Portugués', style: 'bg-emerald-900 hover:bg-emerald-800 border-emerald-950' },
    ],
    kicker: 'Anti-Portuñol • Entrenador de Heterogenéricos ES ↔ PT-BR',
    title: 'O • A (Heterogenéricos)',
    subtitle: 'Palabras de altísima frecuencia cuyo género en portugués brasileño es el OPUESTO al español: a ponte, a viagem, a árvore vs. o leite, o sorriso, o sangue.',
    streakLabel: 'Racha',
    bestLabel: 'Récord',
    gameTab: '🎯 Duelo O vs. A',
    guideTab: '📚 Regla -AGEM / -UME & Contracciones',
    prompt: '¡Cuidado con el español! ¿Es Masculino (O) o Femenino (A) en portugués?',
    jumpLabel: 'Ir a palabra:',
    pluralPrefix: 'Plural portugués',
    nextBtn: 'Siguiente heterogenérico →',
    rulesTitle: 'Las 3 Leyes Anti-Portuñol de Género:',
    viewGuideLink: 'Ver Guía Completa de Heterogenéricos',
    rules: [
      { gender: 'Sufijo -AGEM ➔ SIEMPRE A (Femenino)', rule: 'Mientras en español -aje es masculino, en portugués -AGEM es 100% femenino: a viagem, a paisagem, a mensagem, a garagem, a passagem.' },
      { gender: 'Sufijo -UME ➔ SIEMPRE O (Masculino)', rule: 'En español son femeninos (-umbre), pero en portugués -UME es masculino: o costume (la costumbre), o legume (la verdura), o ciúme.' },
      { gender: 'Clásicos Invertidos Diarios', rule: 'Femeninos PT: a ponte, a árvore, a cor, a dor, a equipe, a origem. Masculinos PT: o leite, o sangue, o sal, o mel, o nariz, o sorriso.' },
    ],
  },
  de_es: {
    validChoices: ['ser', 'estar', 'hay'],
    buttons: [
      { value: 'ser', label: 'SER', sub: 'Essenz • Ereignis', style: 'bg-blue-900 hover:bg-blue-800 border-blue-950' },
      { value: 'estar', label: 'ESTAR', sub: 'Zustand • Ort', style: 'bg-rose-900 hover:bg-rose-800 border-rose-950' },
      { value: 'hay', label: 'HAY', sub: 'Unbest. Existenz', style: 'bg-emerald-900 hover:bg-emerald-800 border-emerald-950' },
    ],
    kicker: 'Ontologisches Training • Das Sein-Dilemma im Spanischen',
    title: 'Ser • Estar • Hay',
    subtitle: 'Für Deutschsprachige entspricht ein einziges "sein" / "es gibt" drei völlig verschiedenen ontologischen Verben auf Spanisch.',
    streakLabel: 'Serie',
    bestLabel: 'Rekord',
    gameTab: '⚖️ Ontologie-Trainer',
    guideTab: '📚 Kompendium: Semantische Chamäleons',
    prompt: 'Wähle das korrekte Verb (Ser • Estar • Hay)',
    jumpLabel: 'Beispiel wählen:',
    pluralPrefix: 'Konjugierte Form',
    nextBtn: 'Nächster Satz →',
    rulesTitle: 'Zusammenfassung der Ontologischen Regeln:',
    viewGuideLink: 'Alle Semantischen Chamäleons ansehen',
    rules: [
      { gender: 'SER • Essenz & Ereignis-Ort', rule: 'Identität, Herkunft, Beruf, Material, Uhrzeit, Besitz und der Ort, an dem ein EREIGNIS stattfindet (La fiesta es en Madrid).' },
      { gender: 'ESTAR • Zustand & Physischer Ort', rule: 'Physische Position von Personen/Dingen (Madrid está en España), vorübergehende Zustände, Gefühle und Ergebnisse (está roto, está cansado).' },
      { gender: 'HAY • Unbestimmte Existenz', rule: 'Einführung neuer, unbestimmter Dinge im Raum ("es gibt": ¿Hay una farmacia cerca? vs. La farmacia está en la esquina).' },
    ],
  },
};

export default function ArticleGame({ progress, setProgress, edition = 'es_de', vocabData }) {
  const cfg = GAME_CONFIG_BY_EDITION[edition] || GAME_CONFIG_BY_EDITION.es_de;
  const isSpanishTarget = edition === 'de_es';
  const sourceList = vocabData || vocabularyList;
  const wordsWithArticles = sourceList.filter((v) => cfg.validChoices.includes(v.article?.toLowerCase()));

  const [activeView, setActiveView] = useState('game'); // 'game' | 'guide'
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastAnswer, setLastAnswer] = useState(null);
  const [highScore, setHighScore] = useState(progress.articleGameHighScore || 0);

  const currentWord = wordsWithArticles[currentWordIndex] || wordsWithArticles[0];

  React.useEffect(() => {
    setCurrentWordIndex(0);
    setStreak(0);
    setLastAnswer(null);
    setActiveView('game');
    setHighScore(progress.articleGameHighScore || 0);
  }, [edition]);

  const nextRandomWord = () => {
    let nextIdx = Math.floor(Math.random() * wordsWithArticles.length);
    if (nextIdx === currentWordIndex && wordsWithArticles.length > 1) {
      nextIdx = (nextIdx + 1) % wordsWithArticles.length;
    }
    setCurrentWordIndex(nextIdx);
    setLastAnswer(null);
  };

  const handleGuess = (articleChoice) => {
    if (!currentWord || lastAnswer) return;

    const isCorrect = articleChoice.toLowerCase() === currentWord.article.toLowerCase();
    const spokenText = currentWord.fullSentence || `${currentWord.article} ${currentWord.word}`;
    speechService.speak(spokenText);

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      addXP(5);

      if (newStreak > highScore) {
        setHighScore(newStreak);
        const updated = saveProgress({ articleGameHighScore: newStreak });
        setProgress(updated);
      }

      if (newStreak % 5 === 0) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      }

      setLastAnswer({
        isCorrect: true,
        chosen: articleChoice,
        correctArticle: currentWord.article,
        word: currentWord.word,
        translation: currentWord.translation,
        tips: currentWord.tips,
      });
    } else {
      setStreak(0);
      setLastAnswer({
        isCorrect: false,
        chosen: articleChoice,
        correctArticle: currentWord.article,
        word: currentWord.word,
        translation: currentWord.translation,
        tips: currentWord.tips,
      });
    }
  };

  const renderEditionGuide = () => {
    if (edition === 'es_it') {
      return (
        <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-widest">
              Compendio Contrastivo ES ➔ IT
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
              Mapa Completo del Artículo Italiano y Sustantivos que Cambian de Género
            </h3>
            <p className="text-xs text-stone-600 mt-1 leading-relaxed">
              En italiano el artículo depende primero del <strong>género</strong> y luego del <strong>sonido inicial</strong> de la palabra siguiente (incluso si hay un adjetivo delante: <em>lo zaino</em> ➔ <em>il mio zaino</em>!):
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'IL ➔ I (Masculino general)', ex: 'il caffè ➔ i caffè, il ragazzo ➔ i ragazzi, il problema ➔ i problemi', note: 'Ante cualquier consonante simple.' },
              { title: 'LO ➔ GLI (S+cons., Z, GN, PS, Y)', ex: 'lo specchio ➔ gli specchi, lo zaino ➔ gli zaini, lo studente ➔ gli studenti, lo gnocco ➔ gli gnocchi', note: 'También el indefinido cambia a UNO (uno zaino, uno studente).' },
              { title: 'L\' ➔ GLI (Masculino ante vocal)', ex: 'l\'amico ➔ gli amici, l\'albero ➔ gli alberi, l\'orologio ➔ gli orologi', note: 'Indefinido masculino SIN apóstrofo: un amico, un albero!' },
              { title: 'LA / L\' ➔ LE (Femenino)', ex: 'la casa ➔ le case, la stazione ➔ le stazioni, l\'amica ➔ le amiche', note: 'Indefinido femenino ante vocal CON apóstrofo: un\'amica, un\'ora!' },
              { title: 'Masculinos en IT (Femeninos en ES)', ex: 'il fiore (la flor), il latte (la leche), il miele (la miel), il sale (la sal), il sangue (la sangre), il serpente, il carcere', note: 'Error muy común del hispanohablante: ¡memorízalos con IL!' },
              { title: 'Femeninos en IT (Masculinos en ES)', ex: 'la domenica (el domingo), la tigre (el tigre), la scimmia (el mono), la macchina / l\'auto (el coche), la mappa (el mapa), l\'aria (el aire)', note: 'En italiano todos los días son masculinos salvo LA domenica.' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="font-serif font-bold text-stone-900 text-base border-b border-stone-200 pb-1.5">
                  {item.title}
                </div>
                <p className="text-xs font-mono text-emerald-950 bg-emerald-50/80 p-2.5 rounded-xl border border-emerald-200">
                  {item.ex}
                </p>
                <p className="text-xs text-stone-600">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (edition === 'es_pt') {
      return (
        <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-mono font-bold text-amber-700 uppercase tracking-widest">
              Guía Maestra Anti-Portuñol ES ➔ PT-BR
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
              Heterogenéricos: Palabras que Invierten su Género entre Español y Portugués
            </h3>
            <p className="text-xs text-stone-600 mt-1 leading-relaxed">
              Como el artículo portugués es tan breve (<strong>o / a</strong>) y se contrae con todas las preposiciones (<strong>no/na, do/da, pelo/pela</strong>), equivocar el género cambia toda la frase:
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: '1. Regla Infalible: -AGEM es SIEMPRE Femenino (A)', ex: 'a viagem, a paisagem, a mensagem, a garagem, a passagem, a bagagem, a coragem, a origem', note: 'En español "-aje" es masculino (el viaje), ¡en portugués "-agem" es 100% femenino ("Boa viagem!")!' },
              { title: '2. Regla Simétrica: -UME es SIEMPRE Masculino (O)', ex: 'o costume (la costumbre), o legume (la verdura), o ciúme (los celos), o cume (la cumbre)', note: 'En español "-umbre" es femenino, en portugués "-ume" es 100% masculino.' },
              { title: '3. Femeninos Clave en PT (Masculinos en ES)', ex: 'a ponte (el puente), a árvore (el árbol), a cor (el color), a dor (el dolor), a equipe (el equipo), a estante, a estreia (el estreno), a análise', note: 'Cuidado al contraer: "na ponte", "da árvore", "pela equipe".' },
              { title: '4. Masculinos Clave en PT (Femeninos en ES)', ex: 'o leite (la leche), o sangue (la sangre), o sal (la sal), o mel (la miel), o nariz (la nariz), o sorriso (la sonrisa), o alarme, o pesadelo, o protesto, o sinal', note: 'Cuidado al contraer: "no nariz", "do leite", "um belo sorriso".' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="font-serif font-bold text-stone-900 text-base border-b border-stone-200 pb-1.5">
                  {item.title}
                </div>
                <p className="text-xs font-mono text-blue-950 bg-blue-50/80 p-2.5 rounded-xl border border-blue-200">
                  {item.ex}
                </p>
                <p className="text-xs text-stone-600">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (isSpanishTarget) {
      return (
        <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-mono font-bold text-amber-700 uppercase tracking-widest">
              Kontrastive Ontologie DE ➔ ES
            </span>
            <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
              Semantische Chamäleons: Adjektive, die mit SER und ESTAR ihre Bedeutung ändern
            </h3>
            <p className="text-xs text-stone-600 mt-1 leading-relaxed">
              Im Deutschen übersetzt man beides oft mit „ist“, doch im Spanischen entscheidet die Wahl zwischen <strong>ser</strong> und <strong>estar</strong> über eine völlig andere Bedeutung:
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { adj: 'listo / lista', ser: 'ser listo = klug, schlau sein (Carlos es muy listo)', estar: 'estar listo = fertig, bereit sein (¿Ya estás lista?)' },
              { adj: 'aburrido / aburrida', ser: 'ser aburrido = ein langweiliger Mensch/Film sein', estar: 'estar aburrido = sich gerade langweilen' },
              { adj: 'rico / rica', ser: 'ser rico = reich / wohlhabend sein', estar: 'estar rico = köstlich schmecken (¡Está riquísimo!)' },
              { adj: 'malo / mala', ser: 'ser malo = böse / schlechter Qualität sein', estar: 'estar malo = krank sein' },
              { adj: 'verde', ser: 'ser verde = grüne Farbe haben', estar: 'estar verde = unreif oder unerfahren sein' },
              { adj: 'orgulloso / orgullosa', ser: 'ser orgulloso = hochmütig / arrogant sein', estar: 'estar orgulloso (de) = stolz auf jemanden sein' },
            ].map((item) => (
              <div key={item.adj} className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="font-serif font-bold text-stone-900 text-base border-b border-stone-200 pb-1.5">
                  {item.adj}
                </div>
                <p className="text-xs text-blue-950 bg-blue-50/80 p-2.5 rounded-xl border border-blue-200">
                  <strong>SER:</strong> {item.ser}
                </p>
                <p className="text-xs text-rose-950 bg-rose-50/80 p-2.5 rounded-xl border border-rose-200">
                  <strong>ESTAR:</strong> {item.estar}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return <GenderMorphologyGuide />;
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1 text-stone-500 text-xs font-mono tracking-widest uppercase">
            <Bookmark className="w-3.5 h-3.5 text-stone-700" />
            <span>{cfg.kicker}</span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-stone-900">
            {cfg.title}
          </h2>
          <p className="text-xs text-stone-500 mt-1 max-w-2xl leading-relaxed">
            {cfg.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-stone-800 text-xs font-mono shadow-2xs">
            <Flame className="w-4 h-4 text-amber-600 fill-amber-500" />
            <span>{cfg.streakLabel}: {streak}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-stone-800 text-xs font-mono shadow-2xs">
            <Trophy className="w-4 h-4 text-stone-600" />
            <span>{cfg.bestLabel}: {highScore}</span>
          </div>
        </div>
      </div>

      {/* Dual Tab Mode Selector */}
      <div className="flex items-center gap-2 p-1.5 bg-stone-100 rounded-2xl border border-stone-200 mb-8 w-fit flex-wrap">
        <button
          onClick={() => setActiveView('game')}
          className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeView === 'game'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
          }`}
        >
          <span>{cfg.gameTab}</span>
        </button>

        <button
          onClick={() => setActiveView('guide')}
          className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeView === 'guide'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 text-amber-500" />
          <span>{cfg.guideTab}</span>
        </button>
      </div>

      {activeView === 'guide' ? (
        renderEditionGuide()
      ) : (
        <>
          {/* Main Play Area */}
          <div className="p-10 sm:p-14 rounded-3xl bg-white border border-stone-200/90 shadow-sm text-center mb-10">
            <span className="text-xs font-mono font-semibold text-stone-400 uppercase tracking-widest block mb-3">
              {cfg.prompt}
            </span>

            {/* Selector rápido de palabra */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
              <span className="text-[11px] font-mono text-stone-400">
                {cfg.jumpLabel}
              </span>
              <select
                value={currentWordIndex}
                onChange={(e) => {
                  setCurrentWordIndex(Number(e.target.value));
                  setLastAnswer(null);
                }}
                className="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-serif bg-stone-50 text-stone-800 focus:outline-hidden focus:ring-1 focus:ring-amber-400 cursor-pointer max-w-xs truncate"
              >
                {wordsWithArticles.map((w, idx) => (
                  <option key={w.id} value={idx}>
                    {w.word} ({w.translation.split('(')[0].trim()})
                  </option>
                ))}
              </select>
            </div>

            {/* Word Display */}
            <div className="my-6">
              <h3 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight">
                {currentWord?.word}
              </h3>
              <p className="text-sm font-serif italic text-stone-500 mt-2">
                "{currentWord?.translation}"
              </p>
              {currentWord?.plural && (
                <p className="text-xs font-mono text-stone-400 mt-1">
                  {cfg.pluralPrefix}: {currentWord.plural}
                </p>
              )}
            </div>

            {/* Feedback Alert */}
            {lastAnswer ? (
              <div className={`p-6 rounded-2xl mb-6 text-sm border flex flex-col items-center justify-center gap-2 max-w-lg mx-auto ${
                lastAnswer.isCorrect
                  ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50/80 border-rose-200 text-rose-950'
              }`}>
                <div className="flex items-center gap-2 font-serif font-bold text-base">
                  {lastAnswer.isCorrect ? (
                    <>
                      <Check className="w-5 h-5 text-emerald-700 shrink-0" />
                      <span>
                        {isSpanishTarget
                          ? `Richtig: ${lastAnswer.correctArticle.toUpperCase()} — ${currentWord?.fullSentence || lastAnswer.word}`
                          : `¡Correcto!: ${lastAnswer.correctArticle} ${lastAnswer.word}`}
                      </span>
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5 text-rose-700 shrink-0" />
                      <span>
                        {isSpanishTarget
                          ? `Falsch: Es erfordert ${lastAnswer.correctArticle.toUpperCase()} (${currentWord?.fullSentence || lastAnswer.word})`
                          : `Incorrecto: es "${lastAnswer.correctArticle} ${lastAnswer.word}" (elegiste ${lastAnswer.chosen})`}
                      </span>
                    </>
                  )}
                </div>
                {currentWord?.fullSentence && !isSpanishTarget && (
                  <p className="text-xs font-serif italic text-stone-700 mt-0.5">
                    «{currentWord.fullSentence}»
                  </p>
                )}
                {lastAnswer.tips && (
                  <p className="text-xs text-stone-600 mt-1 font-sans leading-relaxed">{lastAnswer.tips}</p>
                )}

                <button
                  onClick={nextRandomWord}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs transition-all cursor-pointer shadow-xs"
                >
                  {cfg.nextBtn}
                </button>
              </div>
            ) : (
              <div className={`grid grid-cols-1 ${cfg.buttons.length === 2 ? 'sm:grid-cols-2 max-w-sm' : 'sm:grid-cols-3 max-w-md'} gap-4 mx-auto my-6`}>
                {cfg.buttons.map((btn) => (
                  <button
                    key={btn.value}
                    onClick={() => handleGuess(btn.value)}
                    className={`py-4 px-6 rounded-2xl text-white font-serif font-bold text-xl transition-all cursor-pointer shadow-xs active:scale-98 border ${btn.style}`}
                  >
                    {btn.label}
                    <span className="block font-mono text-[11px] font-normal opacity-80 mt-0.5">
                      {btn.sub}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Academic Rules Reference */}
          <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
              <h4 className="text-xs font-mono font-bold text-stone-600 uppercase tracking-widest flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-stone-700" />
                {cfg.rulesTitle}
              </h4>
              <button
                type="button"
                onClick={() => setActiveView('guide')}
                className="text-xs font-serif font-bold text-amber-900 hover:text-amber-950 flex items-center gap-1.5 cursor-pointer underline self-start sm:self-auto"
              >
                <span>{cfg.viewGuideLink}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {cfg.rules.map((rule, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-stone-50 border border-stone-200 text-xs">
                  <span className="font-serif font-bold text-stone-900 text-sm block mb-1">{rule.gender}</span>
                  <p className="text-stone-600 leading-relaxed font-sans">{rule.rule}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
