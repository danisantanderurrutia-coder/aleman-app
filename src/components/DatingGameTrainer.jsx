import React, { useState, useEffect } from 'react';
import { datingScenarios } from '../data/datingGame';
import { speechService } from '../utils/speech';
import { addXP } from '../utils/storage';
import { 
  Heart, Volume2, Sparkles, MessageCircle, RotateCcw, 
  MapPin, CheckCircle2, XCircle, ArrowRight, Bookmark, Eye, EyeOff 
} from 'lucide-react';
import confetti from 'canvas-confetti';

const resolveCharacterImage = (imgPath) => {
  if (!imgPath) return '';
  if (imgPath.startsWith('http')) return imgPath;
  const cleanPath = imgPath.replace(/^\.?\//, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};

export default function DatingGameTrainer({ progress, setProgress, edition = 'es_de', scenariosData }) {
  const activeScenarios = scenariosData || datingScenarios;
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [charm, setCharm] = useState(25); // 0 to 100
  const [chosenOption, setChosenOption] = useState(null);
  const [isStepEvaluated, setIsStepEvaluated] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [dateState, setDateState] = useState('playing'); // 'playing' | 'won' | 'lost'

  const scenario = activeScenarios[selectedScenarioIdx] || activeScenarios[0];
  const currentStep = scenario?.steps?.[stepIdx] || scenario?.steps?.[0];

  const uiText = {
    es_de: {
      badge: 'Pragmática Interactiva • Café & Tandem A2',
      title: 'Simulador de Tandem & Vida Social en Alemania',
      subtitle: 'Rompe el hielo con naturalidad, conversa sobre música, arte o deporte y usa objetos cotidianos en contextos reales.',
      meterLabel: 'Simpatía:',
      keyObject: 'Objeto Clave',
      says: 'dice:',
      hideTrans: 'Ocultar',
      showTrans: 'Traducir',
      situationLabel: 'Contexto:',
      choosePrompt: (step, total) => `¿Qué respondes en alemán? (Paso ${step} de ${total})`,
      replyFrom: (name) => `Respuesta de ${name}:`,
      listenBtn: 'Escuchar',
      nextStepBtn: 'Continuar conversación',
      finishBtn: 'Ver resultado del encuentro',
      wonBadge: (score) => `¡Intercambio Exitoso! • Simpatía: ${score}%`,
      wonTitle: (name) => `¡Gran conexión conversacional con ${name}! 🎉`,
      wonDesc: 'Supiste iniciar y mantener una charla amigable con educación, vocabulario apropiado y naturalidad pragmática.',
      rewardText: 'Recompensa: +40 XP para tu expediente académico',
      otherCharBtn: 'Conversar con otro personaje',
      lostBadge: 'Se agotó la fluidez del diálogo (0 ❤️)',
      lostTitle: 'La conversación perdió sintonía...',
      lostDesc: 'Frases demasiado bruscas o cortantes frenan el intercambio cultural. ¡Vuelve a intentarlo con conectores amables!',
      retryBtn: (name) => `Reiniciar conversación con ${name}`,
    },
    de_es: {
      badge: 'Interaktive Pragmatik • Café & Tandem (Spanisch)',
      title: 'Sprachtandem & Alltagsszenarien in Spanien & Lateinamerika',
      subtitle: 'Übe natürliche Gespräche im Café, beim Kulturaustausch oder im Viertel – mit authentischen Redewendungen auf Spanisch.',
      meterLabel: 'Sympathie:',
      keyObject: 'Schlüsselobjekt',
      says: 'sagt:',
      hideTrans: 'Ausblenden',
      showTrans: 'Übersetzen',
      situationLabel: 'Kontext:',
      choosePrompt: (step, total) => `Was antwortest du auf Spanisch? (Schritt ${step} von ${total})`,
      replyFrom: (name) => `Antwort von ${name}:`,
      listenBtn: 'Anhören',
      nextStepBtn: 'Gespräch fortsetzen',
      finishBtn: 'Ergebnis ansehen',
      wonBadge: (score) => `Tandem-Erfolg! • Sympathie: ${score}%`,
      wonTitle: (name) => `Tolles Gespräch mit ${name}! 🎉`,
      wonDesc: 'Du hast das Gespräch freundlich, idiomatisch und mit dem richtigen kulturellen Feingefühl auf Spanisch geführt.',
      rewardText: 'Belohnung: +40 XP für dein Studienprofil',
      otherCharBtn: 'Andere Person auswählen',
      lostBadge: 'Gesprächsfluss unterbrochen (0 ❤️)',
      lostTitle: 'Das Gespräch ist ins Stocken geraten...',
      lostDesc: 'Zu schroffe Antworten oder fehlendes Eingehen auf das Gegenüber bremsen den Austausch. Versuche es noch einmal!',
      retryBtn: (name) => `Gespräch mit ${name} neu starten`,
    },
    en_de: {
      badge: 'Interactive Pragmatics • Café & Tandem A2',
      title: 'Sprachtandem & Social Life Simulator in Germany',
      subtitle: 'Break the ice naturally, chat about music, art, or sports, and use situational objects in authentic German contexts.',
      meterLabel: 'Rapport:',
      keyObject: 'Key Object',
      says: 'says:',
      hideTrans: 'Hide',
      showTrans: 'Translate',
      situationLabel: 'Context:',
      choosePrompt: (step, total) => `How do you reply in German? (Step ${step} of ${total})`,
      replyFrom: (name) => `${name}'s reply:`,
      listenBtn: 'Listen',
      nextStepBtn: 'Continue conversation',
      finishBtn: 'See conversation outcome',
      wonBadge: (score) => `Great Exchange! • Rapport: ${score}%`,
      wonTitle: (name) => `Awesome conversation with ${name}! 🎉`,
      wonDesc: 'You broke the ice politely, paid attention to context, and used natural A2 German expressions.',
      rewardText: 'Reward: +40 XP added to your academic record',
      otherCharBtn: 'Chat with another character',
      lostBadge: 'Out of conversation points (0 ❤️)',
      lostTitle: 'The conversation stalled...',
      lostDesc: 'Overly blunt or dismissive phrasing breaks social rapport in German. Try again using polite connectors!',
      retryBtn: (name) => `Restart conversation with ${name}`,
    },
    es_it: {
      badge: 'Pragmática Interactiva • Trastevere & Navigli (Italiano)',
      title: 'Simulador de Tandem & Aperitivo en Italia',
      subtitle: 'Conversa con naturalidad en Roma y Milán usando "ci/ne", el congiuntivo y cortesía italiana real sin caer en el itañol.',
      meterLabel: 'Simpatía:',
      keyObject: 'Objeto Clave',
      says: 'dice:',
      hideTrans: 'Ocultar',
      showTrans: 'Traducir',
      situationLabel: 'Contexto:',
      choosePrompt: (step, total) => `¿Qué respondes en italiano? (Paso ${step} de ${total})`,
      replyFrom: (name) => `Respuesta de ${name}:`,
      listenBtn: 'Escuchar',
      nextStepBtn: 'Continuar conversación',
      finishBtn: 'Ver resultado del encuentro',
      wonBadge: (score) => `¡Bella Figura! • Simpatía: ${score}%`,
      wonTitle: (name) => `¡Conexión auténtica en italiano con ${name}! 🎉`,
      wonDesc: 'Hablaste con elegancia italiana, evitando falsos amigos e integrando expresiones genuinas como "Magari!" y "Ma figurati!".',
      rewardText: 'Recompensa: +40 XP para tu expediente de Italiano',
      otherCharBtn: 'Conversar en otra ciudad italiana',
      lostBadge: 'Se cortó la fluidez del encuentro (0 ❤️)',
      lostTitle: 'El "itañol" jugó una mala pasada...',
      lostDesc: 'Ojo con falsos amigos como "salire" o "portare". ¡Vuelve a intentarlo con estructuras italianas genuinas!',
      retryBtn: (name) => `Reiniciar encuentro con ${name}`,
    },
    es_pt: {
      badge: 'Pragmática Brasileña • Ipanema & Vila Madalena (PT-BR)',
      title: 'Simulador de Conversación & Vida Social en Brasil',
      subtitle: 'Rompe el hielo frente al mar en Río o tomando café en São Paulo con respuestas eco, futuro do subjuntivo y cero portuñol.',
      meterLabel: 'Simpatía:',
      keyObject: 'Objeto Clave',
      says: 'dice:',
      hideTrans: 'Ocultar',
      showTrans: 'Traducir',
      situationLabel: 'Contexto:',
      choosePrompt: (step, total) => `¿Qué respondes en portugués brasileño? (Paso ${step} de ${total})`,
      replyFrom: (name) => `Respuesta de ${name}:`,
      listenBtn: 'Escuchar',
      nextStepBtn: 'Continuar conversación',
      finishBtn: 'Ver resultado del encuentro',
      wonBadge: (score) => `¡Sintonia Total! • Simpatía: ${score}%`,
      wonTitle: (name) => `¡Gran conexión brasileña con ${name}! 🎉`,
      wonDesc: 'Usaste expresiones brasileñas reales, contracciones exactas y respuestas eco naturales sin rastro de portuñol.',
      rewardText: 'Recompensa: +40 XP para tu expediente de Portugués',
      otherCharBtn: 'Conversar en otra ciudad de Brasil',
      lostBadge: 'Se perdió el ritmo de la charla (0 ❤️)',
      lostTitle: '¡Alerta de Portuñol!',
      lostDesc: 'Cuidado con trampas como "esquisito" (= raro) o el género de "-agem". ¡Inténtalo de nuevo!',
      retryBtn: (name) => `Reiniciar charla con ${name}`,
    }
  }[edition] || {};

  // Reset when edition or scenario changes
  useEffect(() => {
    setSelectedScenarioIdx(0);
    resetDate();
  }, [edition]);

  // Reset date whenever scenario changes
  useEffect(() => {
    resetDate();
  }, [selectedScenarioIdx]);

  // Speak character line when step changes
  useEffect(() => {
    if (currentStep && dateState === 'playing') {
      speechService.speak(currentStep.herLine);
    }
  }, [stepIdx, selectedScenarioIdx, dateState]);

  const resetDate = () => {
    setStepIdx(0);
    setHearts(3);
    setCharm(25);
    setChosenOption(null);
    setIsStepEvaluated(false);
    setDateState('playing');
  };

  const handleSelectOption = (opt) => {
    if (isStepEvaluated || dateState !== 'playing') return;

    setChosenOption(opt);
    setIsStepEvaluated(true);

    // Cancelar cualquier audio en curso de inmediato
    speechService.cancel();

    const newHearts = Math.max(0, hearts + opt.heartDelta);
    const newCharm = Math.min(100, Math.max(0, charm + opt.charmDelta));
    setHearts(newHearts);
    setCharm(newCharm);

    if (newHearts <= 0) {
      setDateState('lost');
    } else {
      // Reproducir ÚNICAMENTE la respuesta de la chica con pausa natural
      setTimeout(() => {
        speechService.speak(opt.herReply);
      }, 400);
    }
  };

  const handleNextStep = () => {
    if (stepIdx < scenario.steps.length - 1) {
      setStepIdx(stepIdx + 1);
      setChosenOption(null);
      setIsStepEvaluated(false);
    } else {
      // Date completed successfully!
      setDateState('won');
      addXP(40);
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1 text-stone-500 text-xs font-mono tracking-widest uppercase">
            <Bookmark className="w-3.5 h-3.5 text-stone-700" />
            <span>{uiText.badge}</span>
          </div>
          <h2 className="text-3xl font-serif font-bold text-stone-900">
            {uiText.title}
          </h2>
          <p className="text-xs text-stone-500 mt-1 max-w-xl">
            {uiText.subtitle}
          </p>
        </div>

        {/* Status Bar: Hearts & Charm */}
        <div className="flex items-center gap-4 p-2 px-4 rounded-2xl bg-white border border-stone-200 shadow-2xs self-start sm:self-auto">
          {/* Hearts */}
          <div className="flex items-center gap-1">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className={`w-5 h-5 transition-all ${
                  i < hearts ? 'text-rose-600 fill-rose-600 scale-100' : 'text-stone-300 fill-stone-100 scale-90'
                }`}
              />
            ))}
          </div>

          <div className="h-5 w-[1px] bg-stone-200" />

          {/* Sympathy Meter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-stone-700">{uiText.meterLabel}</span>
            <div className="w-20 h-2 bg-stone-100 rounded-full overflow-hidden border border-stone-200">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full transition-all duration-500"
                style={{ width: `${charm}%` }}
              />
            </div>
            <span className="font-mono text-xs font-bold text-rose-800">{charm}%</span>
          </div>
        </div>
      </div>

      {/* Scenario Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {activeScenarios.map((sc, idx) => {
          const isSelected = idx === selectedScenarioIdx;
          return (
            <button
              key={sc.id}
              onClick={() => setSelectedScenarioIdx(idx)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                isSelected
                  ? 'bg-white border-stone-900 shadow-sm ring-1 ring-stone-900'
                  : 'bg-white hover:bg-stone-50 border-stone-200'
              }`}
            >
              <img
                src={resolveCharacterImage(sc.image)}
                alt={sc.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = `./characters/${sc.image.split('/').pop()}`;
                }}
                className="w-12 h-12 rounded-xl object-cover border border-stone-200 shadow-2xs shrink-0"
              />
              <div className="overflow-hidden">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif font-bold text-stone-900 text-sm truncate">{sc.name}, {sc.age}</h4>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-stone-100 text-stone-600">
                    {sc.city.split(' ')[0]}
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 truncate mt-0.5">{sc.role}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stage */}
      {dateState === 'playing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Girl Photo + Scene Info + 8x8 Item Sprite */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-3xl bg-white border border-stone-200 shadow-sm">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-stone-100 shadow-inner">
                <img
                  src={resolveCharacterImage(scenario.image)}
                  alt={scenario.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = `./characters/${scenario.image.split('/').pop()}`;
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-950/80 via-stone-950/40 to-transparent p-4 text-white">
                  <h3 className="text-xl font-serif font-bold">
                    {scenario.name}, {scenario.age}
                  </h3>
                  <p className="text-xs text-stone-200 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{scenario.location}</span>
                  </p>
                </div>
              </div>

              {/* Situational Item (8x8 pixel sprite box) */}
              <div className="mt-4 p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center gap-3.5">
                {/* 8x8 Sprite Display */}
                <div className="w-12 h-12 grid grid-cols-8 grid-rows-8 gap-0.5 bg-white p-1 rounded-xl border border-stone-300 shadow-2xs shrink-0">
                  {scenario.item.grid.map((row, r) =>
                    row.map((cell, c) => (
                      <div
                        key={`${r}-${c}`}
                        style={{ backgroundColor: scenario.item.palette[cell] }}
                      />
                    ))
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white text-stone-700 border border-stone-200 uppercase">
                      {uiText.keyObject}
                    </span>
                    <span className="font-serif font-bold text-xs text-stone-900">
                      {scenario.item.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 font-sans mt-0.5 leading-snug">
                    {scenario.item.meaning}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Her Dialogue Bubble + Player Choices */}
          <div className="lg:col-span-7 space-y-6">
            {/* Her Speech Bubble */}
            <div className="p-7 rounded-3xl bg-white border border-stone-200 shadow-sm relative">
              <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-stone-100">
                <span className="text-xs font-mono font-bold text-stone-500 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-rose-600" />
                  <span>{scenario.name} {uiText.says}</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowTranslation(!showTranslation)}
                    className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-600 text-[11px] font-mono flex items-center gap-1 cursor-pointer"
                    title="Ver traducción"
                  >
                    {showTranslation ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showTranslation ? uiText.hideTrans : uiText.showTrans}</span>
                  </button>
                  <button
                    onClick={() => speechService.speak(currentStep.herLine)}
                    className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer shadow-2xs"
                    title="Repetir audio"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-lg font-serif font-bold text-stone-900 leading-relaxed">
                "{currentStep.herLine}"
              </p>

              {showTranslation && (
                <p className="text-xs font-sans text-stone-500 mt-2 italic">
                  "{currentStep.herTranslation}"
                </p>
              )}

              <p className="text-xs text-stone-400 mt-4 pt-3 border-t border-stone-100 font-sans">
                💡 <strong>{uiText.situationLabel}</strong> {currentStep.situation}
              </p>
            </div>

            {/* Choices */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-stone-500 uppercase tracking-widest block">
                {uiText.choosePrompt(currentStep.step, scenario.steps.length)}
              </span>

              {currentStep.options.map((opt, idx) => {
                const isChosen = chosenOption === opt;
                let btnStyle = 'bg-white hover:bg-stone-50 border-stone-200 text-stone-800';

                if (isStepEvaluated) {
                  if (isChosen) {
                    btnStyle = opt.charmDelta > 0
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-xs'
                      : 'bg-rose-50 border-rose-400 text-rose-950';
                  } else {
                    btnStyle = 'bg-stone-50/50 border-stone-200 text-stone-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt)}
                    disabled={isStepEvaluated}
                    className={`w-full text-left p-5 rounded-2xl border text-sm transition-all cursor-pointer shadow-2xs ${btnStyle}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-serif font-bold text-base leading-snug">
                          {opt.german}
                        </p>
                        <p className="text-xs text-stone-500 mt-1 italic font-sans">
                          "{opt.translation}"
                        </p>
                      </div>

                      {isStepEvaluated && isChosen && (
                        opt.charmDelta > 0 ? (
                          <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full shrink-0">
                            +{opt.charmDelta}%
                          </span>
                        ) : (
                          <span className="font-mono text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-1 rounded-full shrink-0">
                            -1 ❤️
                          </span>
                        )
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Evaluation & Her Followup Reply */}
            {isStepEvaluated && chosenOption && (
              <div className="p-6 rounded-3xl bg-stone-900 text-white shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  {chosenOption.charmDelta > 0 ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400" />
                  )}
                  <span className="font-serif font-bold text-sm">
                    {chosenOption.feedback}
                  </span>
                </div>

                {/* Her actual reply to your choice */}
                <div className="p-3.5 rounded-xl bg-stone-800 border border-stone-700 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-stone-400 text-[11px]">{uiText.replyFrom(scenario.name)}</span>
                    <button
                      onClick={() => speechService.speak(chosenOption.herReply)}
                      className="p-1 rounded-md bg-stone-700 hover:bg-stone-600 text-stone-200 cursor-pointer flex items-center gap-1 text-[10px]"
                      title="Volver a escuchar"
                    >
                      <Volume2 className="w-3 h-3 text-stone-300" />
                      <span>{uiText.listenBtn}</span>
                    </button>
                  </div>
                  <p className="font-serif font-medium text-stone-100 text-sm">"{chosenOption.herReply}"</p>
                  <p className="text-stone-400 text-[11px] italic mt-0.5">"{chosenOption.herReplyEs}"</p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleNextStep}
                    className="px-6 py-2.5 rounded-xl bg-white hover:bg-stone-100 text-stone-900 font-medium text-xs flex items-center gap-2 cursor-pointer shadow-xs"
                  >
                    <span>{stepIdx < scenario.steps.length - 1 ? uiText.nextStepBtn : uiText.finishBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CONVERSATION WON SCREEN */}
      {dateState === 'won' && (
        <div className="p-10 sm:p-14 rounded-3xl bg-white border border-emerald-300 shadow-md text-center max-w-xl mx-auto space-y-6">
          <div className="w-24 h-24 rounded-full mx-auto overflow-hidden border-4 border-emerald-400 shadow-sm">
            <img 
              src={resolveCharacterImage(scenario.image)} 
              alt={scenario.name} 
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = `./characters/${scenario.image.split('/').pop()}`;
              }}
              className="w-full h-full object-cover" 
            />
          </div>

          <div>
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {uiText.wonBadge(charm)}
            </span>
            <h3 className="text-3xl font-serif font-bold text-stone-900 mt-3">
              {uiText.wonTitle(scenario.name)}
            </h3>
            <p className="text-xs text-stone-600 mt-2 max-w-md mx-auto leading-relaxed">
              {uiText.wonDesc}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs font-mono text-stone-700">
            {uiText.rewardText}
          </div>

          <button
            onClick={resetDate}
            className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs cursor-pointer shadow-xs"
          >
            {uiText.otherCharBtn}
          </button>
        </div>
      )}

      {/* CONVERSATION LOST SCREEN */}
      {dateState === 'lost' && (
        <div className="p-10 sm:p-14 rounded-3xl bg-white border border-rose-300 shadow-md text-center max-w-xl mx-auto space-y-6">
          <div className="w-20 h-20 rounded-full mx-auto bg-rose-50 border-2 border-rose-200 flex items-center justify-center text-rose-500">
            <Heart className="w-10 h-10 stroke-1 fill-rose-200" />
          </div>

          <div>
            <span className="text-xs font-mono font-bold text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
              {uiText.lostBadge}
            </span>
            <h3 className="text-3xl font-serif font-bold text-stone-900 mt-3">
              {uiText.lostTitle}
            </h3>
            <p className="text-xs text-stone-600 mt-2 max-w-md mx-auto leading-relaxed">
              {uiText.lostDesc}
            </p>
          </div>

          <button
            onClick={resetDate}
            className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs cursor-pointer shadow-xs"
          >
            {uiText.retryBtn(scenario.name)}
          </button>
        </div>
      )}
    </div>
  );
}
