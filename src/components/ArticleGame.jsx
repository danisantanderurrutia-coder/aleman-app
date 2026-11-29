import React, { useState } from 'react';
import { vocabularyList } from '../data/vocabulary';
import { speechService } from '../utils/speech';
import { addXP, saveProgress } from '../utils/storage';
import { Trophy, Flame, Volume2, Sparkles, Check, X, Bookmark, Lightbulb, BookOpen, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import GenderMorphologyGuide from './GenderMorphologyGuide';

export default function ArticleGame({ progress, setProgress, edition = 'es_de', vocabData }) {
  const isSpanishTarget = edition === 'de_es';
  const sourceList = vocabData || vocabularyList;
  const validChoices = isSpanishTarget ? ['ser', 'estar', 'hay'] : ['der', 'die', 'das'];
  const wordsWithArticles = sourceList.filter(v => validChoices.includes(v.article?.toLowerCase()));

  const [activeView, setActiveView] = useState('game'); // 'game' | 'guide'
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastAnswer, setLastAnswer] = useState(null);
  const [highScore, setHighScore] = useState(progress.articleGameHighScore || 0);

  const currentWord = wordsWithArticles[currentWordIndex] || wordsWithArticles[0];

  React.useEffect(() => {
    setCurrentWordIndex(0);
    setLastAnswer(null);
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

  const articleRules = isSpanishTarget
    ? [
        { gender: 'SER • Essenz & Ereignis-Ort', rule: 'Identität, Herkunft, Beruf, Material, Uhrzeit, Besitz und der Ort, an dem ein EREIGNIS stattfindet (La fiesta es en Madrid).' },
        { gender: 'ESTAR • Zustand & Physischer Ort', rule: 'Physische Position von Personen/Dingen (Madrid está en España), vorübergehende Zustände, Gefühle und Ergebnisse (está roto, está cansado).' },
        { gender: 'HAY • Unbestimmte Existenz', rule: 'Einführung neuer, unbestimmter Dinge im Raum ("es gibt": ¿Hay una farmacia cerca? vs. La farmacia está en la esquina).' },
      ]
    : edition === 'en_de'
      ? [
          { gender: 'DIE • Feminine', rule: 'Morphological endings: -ung, -heit, -keit, -schaft, -tät, -tion, -ik, -ie, -in, -ei, -ur.' },
          { gender: 'DAS • Neuter', rule: 'Diminutives in -chen and -lein; nominalized infinitives (das Essen, das Lernen); prefix Ge- (das Gebäude); -ment, -um.' },
          { gender: 'DER • Masculine', rule: 'Agent suffixes: -or, -er, -ling, -ismus, -ist; days of the week, months, and seasons.' },
        ]
      : [
          { gender: 'DIE • Femininum', rule: 'Terminaciones morfológicas: -ung, -heit, -keit, -schaft, -tät, -tion, -ik, -ie, -in, -ei, -ur.' },
          { gender: 'DAS • Neutrum', rule: 'Diminutivos en -chen y -lein; infinitivos sustantivados (das Essen, das Lernen); prefijo Ge- (das Gebäude); -ment, -um.' },
          { gender: 'DER • Maskulinum', rule: 'Sufijos de agente: -or, -er, -ling, -ismus, -ist; días de la semana, meses y estaciones del año.' },
        ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1 text-stone-500 text-xs font-mono tracking-widest uppercase">
            <Bookmark className="w-3.5 h-3.5 text-stone-700" />
            <span>
              {isSpanishTarget
                ? 'Ontologisches Training • Das Sein-Dilemma im Spanischen'
                : edition === 'en_de'
                  ? 'Genusbestimmung • Grammatical Gender Reflex Trainer'
                  : 'Genusbestimmung • Determinación del Género Gramatical'}
            </span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-stone-900">
            {isSpanishTarget ? 'Ser • Estar • Hay' : 'Der • Die • Das'}
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            {isSpanishTarget
              ? 'Für Deutschsprachige entspricht ein einziges "sein" / "es gibt" drei völlig verschiedenen ontologischen Verben auf Spanisch.'
              : edition === 'en_de'
                ? 'Specialized training in noun morphology, invariable suffixes, and rapid gender assignment.'
                : 'Sección especializada en morfología nominal, sufijos invariables y práctica auditiva.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-stone-800 text-xs font-mono shadow-2xs">
            <Flame className="w-4 h-4 text-amber-600 fill-amber-500" />
            <span>{isSpanishTarget ? 'Serie' : edition === 'en_de' ? 'Streak' : 'Racha'}: {streak}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-stone-800 text-xs font-mono shadow-2xs">
            <Trophy className="w-4 h-4 text-stone-600" />
            <span>{isSpanishTarget ? 'Rekord' : edition === 'en_de' ? 'Best' : 'Récord'}: {highScore}</span>
          </div>
        </div>
      </div>

      {/* Dual Tab Mode Selector */}
      <div className="flex items-center gap-2 p-1.5 bg-stone-100 rounded-2xl border border-stone-200 mb-8 w-fit">
        <button
          onClick={() => setActiveView('game')}
          className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeView === 'game'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
          }`}
        >
          <span>{isSpanishTarget ? '⚖️ Ontologie-Trainer' : edition === 'en_de' ? '🎯 Gender Reflex Game' : '🎯 Juego de Asignación'}</span>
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
          <span>
            {isSpanishTarget
              ? '📚 Kompendium: Semantische Chamäleons (Ser vs. Estar)'
              : edition === 'en_de'
                ? '📚 Master Guide of 24 Gender Suffixes'
                : '📚 Guía Maestra de Sufijos & Reglas'}
          </span>
        </button>
      </div>

      {activeView === 'guide' ? (
        isSpanishTarget ? (
          <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-amber-700 uppercase tracking-widest">
                Kontrastive Ontologie DE ➔ ES
              </span>
              <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
                Semantische Chamäleons: Adjektive, die mit SER und ESTAR ihre Bedeutung ändern
              </h3>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                Im Deutschen übersetzt man beides oft mit „ist“, doch im Spanischen entscheidet die Wahl zwischen <strong>ser</strong> (inhärente Eigenschaft) und <strong>estar</strong> (aktueller Zustand / Resultat) über eine völlig andere Bedeutung:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { adj: 'listo / lista', ser: 'ser listo = klug, schlau, gerissen sein (Carlos es muy listo)', estar: 'estar listo = fertig, bereit sein (¿Ya estás lista para salir?)' },
                { adj: 'aburrido / aburrida', ser: 'ser aburrido = ein langweiliger Mensch/Film sein (La película es aburrida)', estar: 'estar aburrido = sich gerade langweilen (Estoy aburrido en casa)' },
                { adj: 'rico / rica', ser: 'ser rico = reich / wohlhabend sein (Su familia es rica)', estar: 'estar rico = köstlich schmecken (¡Esta paella está riquísima!)' },
                { adj: 'malo / mala', ser: 'ser malo = böse / von schlechter Qualität sein (Es una mala idea)', estar: 'estar malo = krank sein / schlecht schmecken (Hoy estoy malo, tengo fiebre)' },
                { adj: 'bueno / buena', ser: 'ser bueno = gutmütig / moralisch gut / hochwertig sein', estar: 'estar bueno = gesund sein / gut schmecken / attraktiv aussehen' },
                { adj: 'verde', ser: 'ser verde = grüne Farbe haben / ökologisch sein', estar: 'estar verde = unreif sein (Obst) / noch unerfahren sein (Proyecto)' },
                { adj: 'seguro / segura', ser: 'ser seguro = ein sicherer Ort sein (Este barrio es muy seguro)', estar: 'estar seguro = sich einer Sache sicher sein (Estoy seguro de que vendrá)' },
                { adj: 'orgulloso / orgullosa', ser: 'ser orgulloso = hochmütig / arrogant sein', estar: 'estar orgulloso (de) = stolz auf jemanden/etwas sein (Estoy orgulloso de ti)' },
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
        ) : (
          <GenderMorphologyGuide />
        )
      ) : (
        /* Game View */
        <>
          {/* Main Play Area */}
          <div className="p-10 sm:p-14 rounded-3xl bg-white border border-stone-200/90 shadow-sm text-center mb-10">
            <span className="text-xs font-mono font-semibold text-stone-400 uppercase tracking-widest block mb-3">
              {isSpanishTarget ? 'Wähle das korrekte Verb (Ser • Estar • Hay)' : edition === 'en_de' ? 'Assign the Correct Grammatical Gender' : 'Asignación de Género Nominal'}
            </span>

            {/* Selector rápido de palabra o búsqueda directa */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
              <span className="text-[11px] font-mono text-stone-400">
                {isSpanishTarget ? 'Beispiel wählen:' : edition === 'en_de' ? 'Jump to word:' : 'Ir a palabra:'}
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
                    {w.word} ({w.translation.split('/')[0].trim()})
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
              <p className="text-xs font-mono text-stone-400 mt-1">
                {isSpanishTarget ? `Konjugierte Form: ${currentWord?.plural}` : `Plural: ${currentWord?.plural}`}
              </p>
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
                      <Check className="w-5 h-5 text-emerald-700" />
                      <span>
                        {isSpanishTarget
                          ? `Richtig: ${lastAnswer.correctArticle.toUpperCase()} — ${currentWord?.fullSentence || lastAnswer.word}`
                          : `Correcto: ${lastAnswer.correctArticle} ${lastAnswer.word}`}
                      </span>
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5 text-rose-700" />
                      <span>
                        {isSpanishTarget
                          ? `Falsch: Es erfordert ${lastAnswer.correctArticle.toUpperCase()} (${currentWord?.fullSentence || lastAnswer.word})`
                          : `Incorrecto: es ${lastAnswer.correctArticle} ${lastAnswer.word} (indicaste ${lastAnswer.chosen})`}
                      </span>
                    </>
                  )}
                </div>
                {lastAnswer.tips && (
                  <p className="text-xs text-stone-600 mt-1 font-sans">{lastAnswer.tips}</p>
                )}

                <button
                  onClick={nextRandomWord}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs transition-all cursor-pointer shadow-xs"
                >
                  {isSpanishTarget ? 'Nächster Satz →' : edition === 'en_de' ? 'Next noun →' : 'Siguiente sustantivo →'}
                </button>
              </div>
            ) : (
              /* 3 Buttons: SER/ESTAR/HAY in de_es, or DER/DIE/DAS in es_de & en_de */
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-md mx-auto my-6">
                <button
                  onClick={() => handleGuess(isSpanishTarget ? 'ser' : 'der')}
                  className="py-4 px-6 rounded-2xl bg-blue-900 hover:bg-blue-800 text-white font-serif font-bold text-xl transition-all cursor-pointer shadow-xs active:scale-98 border border-blue-950"
                >
                  {isSpanishTarget ? 'SER' : 'DER'}
                  <span className="block font-mono text-[11px] font-normal opacity-80 mt-0.5">
                    {isSpanishTarget ? 'Essenz • Ereignis' : 'Maskulinum'}
                  </span>
                </button>

                <button
                  onClick={() => handleGuess(isSpanishTarget ? 'estar' : 'die')}
                  className="py-4 px-6 rounded-2xl bg-rose-900 hover:bg-rose-800 text-white font-serif font-bold text-xl transition-all cursor-pointer shadow-xs active:scale-98 border border-rose-950"
                >
                  {isSpanishTarget ? 'ESTAR' : 'DIE'}
                  <span className="block font-mono text-[11px] font-normal opacity-80 mt-0.5">
                    {isSpanishTarget ? 'Zustand • Ort' : 'Femininum'}
                  </span>
                </button>

                <button
                  onClick={() => handleGuess(isSpanishTarget ? 'hay' : 'das')}
                  className="py-4 px-6 rounded-2xl bg-emerald-900 hover:bg-emerald-800 text-white font-serif font-bold text-xl transition-all cursor-pointer shadow-xs active:scale-98 border border-emerald-950"
                >
                  {isSpanishTarget ? 'HAY' : 'DAS'}
                  <span className="block font-mono text-[11px] font-normal opacity-80 mt-0.5">
                    {isSpanishTarget ? 'Unbest. Existenz' : 'Neutrum'}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Academic Rules Reference */}
          <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
              <h4 className="text-xs font-mono font-bold text-stone-600 uppercase tracking-widest flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-stone-700" />
                {isSpanishTarget
                  ? 'Zusammenfassung der Ontologischen Regeln:'
                  : edition === 'en_de'
                    ? 'Morphological Gender Rules Summary:'
                    : 'Resumen de Determinación Morfológica:'}
              </h4>
              <button
                type="button"
                onClick={() => setActiveView('guide')}
                className="text-xs font-serif font-bold text-amber-900 hover:text-amber-950 flex items-center gap-1.5 cursor-pointer underline self-start sm:self-auto"
              >
                <span>
                  {isSpanishTarget
                    ? 'Alle Semantischen Chamäleons ansehen'
                    : edition === 'en_de'
                      ? 'View Complete Guide of 24 Suffixes'
                      : 'Ver Guía Completa de los 24 Sufijos'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {articleRules.map((rule, idx) => (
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
