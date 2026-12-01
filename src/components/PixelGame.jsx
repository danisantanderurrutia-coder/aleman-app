import React, { useState, useEffect } from 'react';
import { pixelPuzzles as defaultPixelPuzzles } from '../data/pixelPuzzles';
import { speechService } from '../utils/speech';
import { addXP } from '../utils/storage';
import { 
  Volume2, Check, RotateCcw, Flame, 
  ArrowRight, ArrowLeft, CheckCircle2, ShieldAlert 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export { defaultPixelPuzzles as pixelPuzzles };

const PIXEL_CONFIG_BY_EDITION = {
  es_de: {
    blitzLabel: 'Ráfaga Der•Die•Das',
    subtitle: 'Pictogramas diseñados con trampas de género frente al español. Identifica el objeto y domina der, die y das.',
    choices: [
      { value: 'der', label: 'DER', sub: 'Masculino', active: 'bg-blue-600 text-white border-blue-600', idle: 'bg-blue-50/80 hover:bg-blue-100 border-blue-300 text-blue-950', blitz: 'bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-950 border-blue-300' },
      { value: 'die', label: 'DIE', sub: 'Femenino', active: 'bg-rose-600 text-white border-rose-600', idle: 'bg-rose-50/80 hover:bg-rose-100 border-rose-300 text-rose-950', blitz: 'bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-950 border-rose-300' },
      { value: 'das', label: 'DAS', sub: 'Neutro', active: 'bg-emerald-600 text-white border-emerald-600', idle: 'bg-emerald-50/80 hover:bg-emerald-100 border-emerald-300 text-emerald-950', blitz: 'bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-950 border-emerald-300' },
    ],
  },
  es_it: {
    blitzLabel: 'Ráfaga Il•Lo•La',
    subtitle: 'Pictogramas italianos con fonotáctica especial (z-, s+consonante) y géneros invertidos respecto al español (il fiore, il latte).',
    choices: [
      { value: 'il', label: 'IL', sub: 'Masc. simple', active: 'bg-blue-600 text-white border-blue-600', idle: 'bg-blue-50/80 hover:bg-blue-100 border-blue-300 text-blue-950', blitz: 'bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-950 border-blue-300' },
      { value: 'lo', label: 'LO', sub: 'Z / S+cons.', active: 'bg-emerald-600 text-white border-emerald-600', idle: 'bg-emerald-50/80 hover:bg-emerald-100 border-emerald-300 text-emerald-950', blitz: 'bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-950 border-emerald-300' },
      { value: 'la', label: 'LA', sub: 'Femenino', active: 'bg-rose-600 text-white border-rose-600', idle: 'bg-rose-50/80 hover:bg-rose-100 border-rose-300 text-rose-950', blitz: 'bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-950 border-rose-300' },
    ],
  },
  es_pt: {
    blitzLabel: 'Ráfaga O vs. A',
    subtitle: 'Pictogramas brasileños centrados en heterogenéricos (a árvore, a ponte, a viagem, o leite, o sorriso).',
    choices: [
      { value: 'o', label: 'O', sub: 'Masculino PT', active: 'bg-blue-600 text-white border-blue-600', idle: 'bg-blue-50/80 hover:bg-blue-100 border-blue-300 text-blue-950', blitz: 'bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-950 border-blue-300' },
      { value: 'a', label: 'A', sub: 'Femenino PT', active: 'bg-emerald-600 text-white border-emerald-600', idle: 'bg-emerald-50/80 hover:bg-emerald-100 border-emerald-300 text-emerald-950', blitz: 'bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-950 border-emerald-300' },
    ],
  },
};

export default function PixelGame({ progress, setProgress, edition = 'es_de', puzzlesData }) {
  const activePuzzles = (puzzlesData && puzzlesData.length > 0) ? puzzlesData : defaultPixelPuzzles;
  const cfg = PIXEL_CONFIG_BY_EDITION[edition] || PIXEL_CONFIG_BY_EDITION.es_de;

  const [activeTab, setActiveTab] = useState('dual');
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [stage, setStage] = useState('word');
  const [selectedWord, setSelectedWord] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [wordCorrect, setWordCorrect] = useState(false);
  const [articleCorrect, setArticleCorrect] = useState(false);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [blitzFeedback, setBlitzFeedback] = useState(null);
  const [completedPuzzles, setCompletedPuzzles] = useState([]);

  const [customCanvas, setCustomCanvas] = useState(
    Array(8).fill(null).map(() => Array(8).fill(0))
  );
  const [selectedColorIdx, setSelectedColorIdx] = useState(1);
  const drawingPalette = ['#ffffff', '#1e293b', '#dc2626', '#2563eb', '#16a34a', '#ca8a04', '#7c3aed', '#ec4899'];

  useEffect(() => {
    setPuzzleIdx(0);
    setBlitzStreak(0);
    setCompletedPuzzles([]);
    resetPuzzleState();
  }, [edition]);

  const puzzle = activePuzzles[puzzleIdx] || activePuzzles[0];
  const fullCorrectName = `${puzzle.article} ${puzzle.word}`;

  const wordOptions = React.useMemo(() => {
    return [puzzle.word, ...(puzzle.distractors || [])].sort();
  }, [puzzle]);

  const resetPuzzleState = () => {
    setStage('word');
    setSelectedWord(null);
    setSelectedArticle(null);
    setWordCorrect(false);
    setArticleCorrect(false);
    setBlitzFeedback(null);
  };

  const handleSelectWord = (chosenWord) => {
    if (stage !== 'word') return;
    setSelectedWord(chosenWord);
    const isMatch = chosenWord === puzzle.word;
    setWordCorrect(isMatch);
    if (isMatch) addXP(5);
    setStage('article');
  };

  const handleSelectArticle = (chosenArticle) => {
    if (stage !== 'article') return;
    setSelectedArticle(chosenArticle);
    const isMatch = chosenArticle.toLowerCase() === puzzle.article.toLowerCase();
    setArticleCorrect(isMatch);
    setStage('finished');
    speechService.speak(fullCorrectName);

    if (isMatch && wordCorrect) {
      addXP(15);
      if (!completedPuzzles.includes(puzzle.id)) {
        setCompletedPuzzles((prev) => [...prev, puzzle.id]);
      }
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } else if (isMatch) {
      addXP(10);
    }
  };

  const handleBlitzChoice = (chosenArticle) => {
    if (blitzFeedback) return;
    const isMatch = chosenArticle.toLowerCase() === puzzle.article.toLowerCase();
    speechService.speak(fullCorrectName);

    if (isMatch) {
      setBlitzStreak((prev) => prev + 1);
      setBlitzFeedback({ correct: true, expected: puzzle.article });
      addXP(10);
      if (!completedPuzzles.includes(puzzle.id)) {
        setCompletedPuzzles((prev) => [...prev, puzzle.id]);
      }
    } else {
      setBlitzStreak(0);
      setBlitzFeedback({ correct: false, expected: puzzle.article });
    }

    setTimeout(() => {
      setPuzzleIdx((prev) => (prev + 1) % activePuzzles.length);
      setBlitzFeedback(null);
    }, 1300);
  };

  const handleNextPuzzle = () => {
    setPuzzleIdx((prev) => (prev + 1) % activePuzzles.length);
    resetPuzzleState();
  };

  const handlePrevPuzzle = () => {
    setPuzzleIdx((prev) => (prev - 1 + activePuzzles.length) % activePuzzles.length);
    resetPuzzleState();
  };

  const handlePixelClick = (r, c) => {
    const updated = customCanvas.map((row, ri) =>
      row.map((val, ci) => (ri === r && ci === c ? selectedColorIdx : val))
    );
    setCustomCanvas(updated);
  };

  const handleResetCanvas = () => {
    setCustomCanvas(Array(8).fill(null).map(() => Array(8).fill(0)));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-mono font-bold text-stone-500 uppercase tracking-widest block mb-1">
            Ludificación Visual 8×8 & Mnemotecnia de Género
          </span>
          <h2 className="text-3xl font-serif font-bold text-stone-900">
            Pictogramas 8×8 & Reto de Artículos
          </h2>
          <p className="text-xs text-stone-500 mt-1 max-w-xl">
            {cfg.subtitle}
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-stone-100 border border-stone-200 self-start">
          <button
            onClick={() => { setActiveTab('dual'); resetPuzzleState(); }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeTab === 'dual' ? 'bg-stone-900 text-white shadow-2xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Desafío 2 Fases
          </button>
          <button
            onClick={() => { setActiveTab('blitz'); resetPuzzleState(); }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'blitz' ? 'bg-stone-900 text-white shadow-2xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>{cfg.blitzLabel}</span>
          </button>
          <button
            onClick={() => setActiveTab('canvas')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activeTab === 'canvas' ? 'bg-stone-900 text-white shadow-2xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Lienzo 8×8
          </button>
        </div>
      </div>

      {/* Sprite Selector Carousel */}
      {activeTab !== 'canvas' && (
        <div className="mb-6 p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-stone-500 uppercase tracking-wider">
                Catálogo de Pictogramas:
              </span>
              <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                ✓ {completedPuzzles.length} de {activePuzzles.length} Dominados
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrevPuzzle}
                className="p-1 rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100 cursor-pointer"
                title="Pictograma anterior"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleNextPuzzle}
                className="p-1 rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100 cursor-pointer"
                title="Siguiente pictograma"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {activePuzzles.map((p, idx) => {
              const isDone = completedPuzzles.includes(p.id);
              const isSelected = idx === puzzleIdx;
              return (
                <button
                  key={p.id}
                  onClick={() => { setPuzzleIdx(idx); resetPuzzleState(); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                      : isDone
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                      : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                  }`}
                  title={`${idx + 1}: ${p.word} (${p.translation})`}
                >
                  <span>{idx + 1}</span>
                  {isDone && <span className="text-[10px]">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 1. MODO DESAFÍO EN 2 FASES */}
      {activeTab === 'dual' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="p-8 rounded-3xl bg-white border border-stone-300 shadow-sm inline-block w-full text-center">
              <div className="w-56 h-56 sm:w-64 sm:h-64 mx-auto grid grid-cols-8 grid-rows-8 gap-1.5 bg-stone-100 p-3 rounded-2xl border border-stone-200 shadow-inner">
                {puzzle.grid.map((row, rIdx) =>
                  row.map((cellVal, cIdx) => (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className="rounded-xs transition-colors duration-150 shadow-2xs"
                      style={{ backgroundColor: puzzle.palette[cellVal] || 'transparent' }}
                    />
                  ))
                )}
              </div>
              <div className="text-center mt-4 text-[11px] font-mono text-stone-400">
                Matriz de Píxeles 8×8 • Enigma {puzzleIdx + 1} de {activePuzzles.length}
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <div className="p-7 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-2xs">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-stone-100">
                <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase ${
                  stage === 'word' ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                }`}>
                  {stage === 'word' ? 'Paso 1: ¿Qué objeto es?' : 'Paso 2: ¡El Reto del Artículo!'}
                </span>
              </div>

              {stage === 'word' && (
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
                    ¿Qué sustantivo representa este pictograma?
                  </h3>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {wordOptions.map((w) => (
                      <button
                        key={w}
                        onClick={() => handleSelectWord(w)}
                        className="p-4 rounded-2xl bg-stone-50 hover:bg-stone-100 text-stone-800 font-serif font-bold text-base border border-stone-200 hover:border-stone-400 transition-all cursor-pointer text-center shadow-2xs hover:scale-101"
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(stage === 'article' || stage === 'finished') && (
                <div className="space-y-5">
                  <div>
                    <span className="text-xs font-mono font-bold text-stone-400 uppercase">Sustantivo identificado:</span>
                    <h3 className="text-2xl font-serif font-bold text-stone-900 mt-0.5">
                      {wordCorrect ? (
                        <span className="text-emerald-700 flex items-center gap-1.5">
                          <Check className="w-5 h-5 text-emerald-600" />
                          <span>{puzzle.word} ({puzzle.translation})</span>
                        </span>
                      ) : (
                        <span className="text-stone-700">
                          {puzzle.word} ({puzzle.translation})
                        </span>
                      )}
                    </h3>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950">
                    <p className="font-serif font-semibold text-sm">
                      Ahora la prueba de fuego: ¿Cuál es su artículo exacto?
                    </p>
                  </div>

                  <div className={`grid ${cfg.choices.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-3`}>
                    {cfg.choices.map((c) => {
                      const isTarget = puzzle.article.toLowerCase() === c.value;
                      const isPicked = selectedArticle === c.value;
                      return (
                        <button
                          key={c.value}
                          onClick={() => handleSelectArticle(c.value)}
                          disabled={stage === 'finished'}
                          className={`p-4 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                            stage === 'finished'
                              ? isTarget
                                ? `${c.active} shadow-md scale-102 font-bold`
                                : isPicked
                                ? 'bg-rose-50 border-rose-300 text-rose-700 line-through opacity-70'
                                : 'bg-stone-50 border-stone-200 text-stone-400 opacity-40'
                              : `${c.idle} hover:scale-102 shadow-2xs`
                          }`}
                        >
                          <span className="text-xl font-mono font-extrabold block">{c.label}</span>
                          <span className="text-[10px] font-sans opacity-80">{c.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {stage === 'finished' && (
                <div className="mt-6 pt-5 border-t border-stone-100 space-y-4">
                  <div className={`p-4 rounded-2xl border ${
                    articleCorrect && wordCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-stone-50 border-stone-300 text-stone-900'
                  }`}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        {articleCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : (
                          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
                        )}
                        <span className="font-serif font-bold text-base">
                          {fullCorrectName} ({puzzle.translation})
                        </span>
                      </div>
                      <button
                        onClick={() => speechService.speak(fullCorrectName)}
                        className="p-1.5 rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 cursor-pointer shadow-2xs"
                        title="Escuchar pronunciación con voz IA"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 space-y-1.5 text-xs">
                      {puzzle.genderTrap && (
                        <p className="font-sans text-amber-900 bg-amber-50 p-2.5 rounded-xl border border-amber-200/60 leading-relaxed">
                          ⚠️ {puzzle.genderTrap}
                        </p>
                      )}
                      <p className="font-sans text-stone-600 bg-white p-2.5 rounded-xl border border-stone-200 leading-relaxed">
                        💡 {puzzle.mnemonic}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-mono text-stone-500">
                      {articleCorrect && wordCorrect ? '¡Combo Perfecto! (+20 XP)' : '¡Sigue entrenando!'}
                    </span>
                    <button
                      onClick={handleNextPuzzle}
                      className="px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-black text-white font-serif font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm transition-all hover:scale-102"
                    >
                      <span>Siguiente Pictograma ({puzzleIdx + 1}/{activePuzzles.length})</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. MODO BLITZ */}
      {activeTab === 'blitz' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 font-mono text-xs">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-600" />
              <span>Racha de Aciertos Seguidos:</span>
              <span className="text-base font-bold text-amber-900">{blitzStreak}</span>
            </div>
            <span className="text-[11px] text-amber-800">Velocidad & Memoria Muscular</span>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-stone-200 shadow-sm text-center">
            <div className="w-48 h-48 mx-auto grid grid-cols-8 grid-rows-8 gap-1.5 bg-stone-100 p-3 rounded-2xl border border-stone-200 shadow-inner mb-6">
              {puzzle.grid.map((row, rIdx) =>
                row.map((cellVal, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className="rounded-xs transition-colors duration-150 shadow-2xs"
                    style={{ backgroundColor: puzzle.palette[cellVal] || 'transparent' }}
                  />
                ))
              )}
            </div>

            <div className="text-3xl font-serif font-bold text-stone-900 mb-2">
              <span className="text-amber-600 underline mr-2">___</span> {puzzle.word}
            </div>
            <p className="text-xs text-stone-500 font-sans mb-6">
              "{puzzle.translation}"
            </p>

            <div className={`grid ${cfg.choices.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-3`}>
              {cfg.choices.map((c) => (
                <button
                  key={c.value}
                  onClick={() => handleBlitzChoice(c.value)}
                  className={`py-4 rounded-2xl font-mono font-extrabold text-lg border transition-all cursor-pointer shadow-xs active:scale-95 ${c.blitz}`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {blitzFeedback && (
              <div className={`mt-5 p-3 rounded-xl border text-xs font-mono font-bold animate-in fade-in ${
                blitzFeedback.correct
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-rose-50 border-rose-300 text-rose-900'
              }`}>
                {blitzFeedback.correct
                  ? `¡Correcto! ${fullCorrectName} (+10 XP)`
                  : `¡Error! El artículo correcto es "${puzzle.article.toUpperCase()}" (${fullCorrectName})`}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. MODO LIENZO LIBRE 8×8 */}
      {activeTab === 'canvas' && (
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-stone-200 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <h3 className="text-xl font-serif font-bold text-stone-900">
                Lienzo de Píxeles 8×8: Crea tu Mnemotecnia Visual
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Dibuja un icono para fijar una palabra que te cueste recordar.
              </p>
            </div>

            <button
              onClick={handleResetCanvas}
              className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-mono font-medium flex items-center gap-2 cursor-pointer border border-stone-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpiar lienzo</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="w-64 h-64 sm:w-72 sm:h-72 grid grid-cols-8 grid-rows-8 gap-1.5 bg-stone-100 p-3 rounded-2xl border-2 border-stone-300 shadow-inner">
              {customCanvas.map((row, r) =>
                row.map((colorIdx, c) => (
                  <button
                    key={`${r}-${c}`}
                    onClick={() => handlePixelClick(r, c)}
                    className="rounded-xs transition-colors cursor-pointer border border-stone-200/50 hover:opacity-80"
                    style={{ backgroundColor: drawingPalette[colorIdx] }}
                  />
                ))
              )}
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-stone-600 uppercase tracking-widest block">
                Paleta Cromática:
              </span>
              <div className="grid grid-cols-4 gap-2">
                {drawingPalette.map((col, idx) => (
                  <button
                    key={col}
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`w-9 h-9 rounded-xl border-2 transition-transform cursor-pointer ${
                      selectedColorIdx === idx ? 'scale-110 border-stone-900 shadow-sm' : 'border-stone-300'
                    }`}
                    style={{ backgroundColor: col }}
                    title={`Color ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
