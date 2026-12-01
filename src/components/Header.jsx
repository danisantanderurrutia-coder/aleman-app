import React, { useState } from 'react';
import { Volume2, Sparkles, GraduationCap, Flame, Globe } from 'lucide-react';
import { speechService } from '../utils/speech';

const EDITION_META = {
  es_de: {
    seal: 'DE',
    title: 'DeutschMeister',
    badge: 'NIVEAU A2',
    subtitle: 'Estudio Académico y Contrastivo de la Lengua Alemana',
    phoneticsLabel: 'Fonética:',
    voiceBadge: 'DE IA',
    bcp47: 'de-DE',
    mentorBtn: '✍️ Cuaderno de Clara',
    guideBtn: 'Guía',
    streakSin: 'día',
    streakPlur: 'días',
    calendarBtn: 'Calendario',
    greetingText: 'Guten Tag! Willkommen beim Institut für deutsche Sprache.',
    greetingLang: 'de',
  },
  es_it: {
    seal: 'IT',
    title: 'ItalianoMaestro',
    badge: 'A1–B2 CONTRASTIVO',
    subtitle: 'Filología Contrastiva Italiana para Hispanohablantes (Cero Itañol)',
    phoneticsLabel: 'Fonética:',
    voiceBadge: 'IT IA',
    bcp47: 'it-IT',
    mentorBtn: '✍️ Cuaderno de Giulia',
    guideBtn: 'Guía',
    streakSin: 'día',
    streakPlur: 'días',
    calendarBtn: 'Calendario',
    greetingText: 'Ciao! Benvenuto all\'Istituto di Lingua e Cultura Italiana!',
    greetingLang: 'it',
  },
  es_pt: {
    seal: 'BR',
    title: 'PortuguêsMestre',
    badge: 'A1–B2 BRASIL',
    subtitle: 'Portugués Brasileño Musical y Contrastivo (Cero Portuñol)',
    phoneticsLabel: 'Fonética:',
    voiceBadge: 'PT-BR IA',
    bcp47: 'pt-BR',
    mentorBtn: '✍️ Cuaderno de Camila',
    guideBtn: 'Guía',
    streakSin: 'día',
    streakPlur: 'días',
    calendarBtn: 'Calendario',
    greetingText: 'Oi! Tudo bem? Seja muito bem-vindo ao estudo do português brasileiro!',
    greetingLang: 'pt',
  },
  de_es: {
    seal: 'ES',
    title: 'SpanischMeister',
    badge: 'NIVEAU A2–B2',
    subtitle: 'Kontrastives Spanisch-Studium für Deutschsprachige',
    phoneticsLabel: 'Phonetik:',
    voiceBadge: 'ES IA',
    bcp47: 'es-ES',
    mentorBtn: '✍️ Claras Notizbuch',
    guideBtn: 'Leitfaden',
    streakSin: 'Tag',
    streakPlur: 'Tage',
    calendarBtn: 'Kalender',
    greetingText: '¡Hola! Bienvenido al Instituto de Lengua Española y Filología Contrastiva.',
    greetingLang: 'es',
  },
  en_de: {
    seal: 'DE',
    title: 'DeutschMeister',
    badge: 'CEFR A2–B2',
    subtitle: 'Contrastive German Philology for English Speakers',
    phoneticsLabel: 'Phonetics:',
    voiceBadge: 'DE IA',
    bcp47: 'de-DE',
    mentorBtn: "✍️ Clara's Notebook",
    guideBtn: 'Guide',
    streakSin: 'day',
    streakPlur: 'days',
    calendarBtn: 'Calendar',
    greetingText: 'Guten Tag! Willkommen beim Institut für deutsche Sprache.',
    greetingLang: 'de',
  }
};

const MAIN_EDITIONS = [
  { id: 'es_de', label: '🇩🇪 Alemán', tip: 'Aprender Alemán desde el Español (A2–B2)' },
  { id: 'es_it', label: '🇮🇹 Italiano', tip: 'Aprender Italiano desde el Español (A1–B2 Contrastivo)' },
  { id: 'es_pt', label: '🇧🇷 Portugués', tip: 'Aprender Portugués Brasileño desde el Español (A1–B2)' },
];

const EXTRA_EDITIONS = [
  { id: 'de_es', label: '🇩🇪➔🇪🇸 ES', tip: 'Spanisch lernen für Deutschsprachige' },
  { id: 'en_de', label: '🇬🇧➔🇩🇪 DE', tip: 'Learn German from English' },
];

export default function Header({
  progress,
  edition = 'es_de',
  onChangeEdition,
  onOpenGuide,
  onOpenCalendar,
  onGoToDaily,
  onOpenClaraMentor
}) {
  const [speechRate, setSpeechRate] = useState(0.85);
  const meta = EDITION_META[edition] || EDITION_META.es_de;

  const toggleRate = () => {
    const newRate = speechRate === 0.85 ? 1.0 : 0.85;
    setSpeechRate(newRate);
    speechService.setRate(newRate);
  };

  const handleSparkleClick = () => {
    speechService.speak(meta.greetingText, null, meta.greetingLang);
    if (onOpenGuide) {
      onOpenGuide();
    }
  };

  const todayGoal = progress.dailyGoalXP || 50;
  const progressPercent = Math.min(100, Math.round(((progress.todayXP || 0) / todayGoal) * 100));

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200 px-6 py-4 transition-colors">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand / Academic Seal */}
        <div 
          onClick={onGoToDaily}
          className="flex items-center gap-3.5 cursor-pointer group transition-all"
          title="Ir a Inicio"
        >
          <div className="w-11 h-11 rounded-xl bg-stone-900 text-stone-50 flex items-center justify-center font-serif font-bold text-sm tracking-wider shadow-sm border border-stone-800 group-hover:bg-amber-600 transition-colors">
            {meta.seal}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-serif font-bold tracking-tight text-stone-900 group-hover:text-amber-700 transition-colors">
                {meta.title}
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-mono font-semibold rounded-md bg-stone-100 text-stone-700 border border-stone-300">
                {meta.badge}
              </span>
            </div>
            <p className="text-xs text-stone-500 font-sans tracking-wide">
              {meta.subtitle}
            </p>
          </div>
        </div>

        {/* Academic Utilities, Multilingual Selector & Metrics */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Primary Target Language Switcher (DE / IT / PT-BR) + Extra Modes */}
          {onChangeEdition && (
            <div
              className="flex items-center gap-1 p-1 rounded-xl bg-stone-100 border border-stone-200 shadow-2xs flex-wrap"
              title="Cambiar idioma de estudio (tu progreso, racha y XP se guardan por separado en cada idioma)"
            >
              <Globe className="w-3.5 h-3.5 text-stone-500 ml-1.5 mr-0.5 hidden sm:inline" />
              {MAIN_EDITIONS.map((ed) => {
                const isActive = edition === ed.id;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => onChangeEdition(ed.id)}
                    title={ed.tip}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-stone-900 text-white shadow-2xs'
                        : 'text-stone-700 hover:text-stone-950 hover:bg-white/80'
                    }`}
                  >
                    {ed.label}
                  </button>
                );
              })}
              <span className="h-4 w-[1px] bg-stone-300 mx-0.5 hidden md:inline-block" />
              {EXTRA_EDITIONS.map((ed) => {
                const isActive = edition === ed.id;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => onChangeEdition(ed.id)}
                    title={ed.tip}
                    className={`px-2 py-1 rounded-lg text-[10px] font-mono font-semibold transition-all cursor-pointer hidden md:inline-block ${
                      isActive
                        ? 'bg-stone-900 text-white shadow-2xs'
                        : 'text-stone-500 hover:text-stone-900 hover:bg-white/70'
                    }`}
                  >
                    {ed.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Audio Speed & Neural AI Voice Controller */}
          <button
            onClick={toggleRate}
            title={`Voz Neural IA (${meta.bcp47}). Velocidad: ${speechRate === 0.85 ? '0.85x' : '1.0x'}`}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-stone-50 hover:bg-stone-100 text-xs font-medium text-stone-700 border border-stone-200 transition-all cursor-pointer shadow-2xs"
          >
            <Volume2 className="w-4 h-4 text-emerald-600" />
            <span className="font-mono font-semibold text-stone-900">
              {speechRate === 0.85 ? '0.85×' : '1.0×'}
            </span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">
              {meta.voiceBadge}
            </span>
          </button>

          {/* Mentor Notebook Button */}
          <button
            onClick={onOpenClaraMentor}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-serif font-semibold transition-all cursor-pointer shadow-2xs"
            title="Cuaderno pedagógico contrastivo"
          >
            <span>{meta.mentorBtn}</span>
          </button>

          {/* Sparkle Guide Button */}
          <button
            onClick={handleSparkleClick}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 text-xs font-serif font-semibold transition-all cursor-pointer shadow-2xs"
            title="Manual didáctico y saludo en voz IA"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            <span className="hidden xl:inline">{meta.guideBtn}</span>
          </button>

          {/* Racha académica */}
          <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-amber-50/70 border border-amber-200/80 text-amber-900 text-xs font-semibold shadow-2xs">
            <Flame className="w-4 h-4 text-amber-600 fill-amber-500" />
            <span>{progress.streak} {progress.streak === 1 ? meta.streakSin : meta.streakPlur}</span>
          </div>

          {/* Calendario */}
          <button
            onClick={onOpenCalendar}
            title="Abrir Calendario Académico y Registro de Progresión Diaria"
            className="flex items-center gap-1 px-2.5 py-2 rounded-lg bg-amber-100 hover:bg-amber-200/90 text-amber-950 text-xs font-serif font-bold border border-amber-300 transition-all cursor-pointer shadow-2xs hover:scale-103"
          >
            <span className="text-sm">📅</span>
            <span className="hidden lg:inline text-[11px] font-mono font-semibold">{meta.calendarBtn}</span>
          </button>

          {/* XP Progress */}
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs shadow-2xs">
            <div className="flex items-center gap-1 text-stone-800 font-bold">
              <GraduationCap className="w-4 h-4 text-stone-700" />
              <span className="font-mono">{progress.xp}</span>
              <span className="text-[10px] text-stone-500 font-normal uppercase">XP</span>
            </div>
            <div className="w-12 h-1.5 bg-stone-200 rounded-full overflow-hidden" title={`Meta de hoy: ${progress.todayXP || 0}/${todayGoal} XP`}>
              <div
                className="h-full bg-stone-800 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
