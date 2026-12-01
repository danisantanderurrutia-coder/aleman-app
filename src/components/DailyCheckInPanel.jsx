import React, { useState, useEffect } from 'react';
import { 
  addXP, getProgress, saveProgress, getLocalDateString, getTodayDate, 
  advanceToNextCurriculumDay, toggleRetroactiveCalendarDay, safeParseDate,
  getNextUncompletedCurriculumDay
} from '../utils/storage';
import { 
  Calendar, Flame, CheckCircle2, Circle, Gift, 
  ArrowRight, Sparkles, Trophy, Target, BookOpen, Heart, Zap, Clock,
  Compass, Dices, Layers, HelpCircle, ChevronRight, RotateCcw, Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import ProgressionRoadmap from './ProgressionRoadmap';
import { dailySprintsData } from '../data/dailySprint';

export default function DailyCheckInPanel({
  progress,
  setProgress,
  setActiveTab,
  onOpenCalendar,
  onAddConsecutiveDay,
  onOpenClaraMentor,
  edition = 'es_de',
  sprintsData,
  pillarsData,
  roadmapData,
  milestonesData
}) {
  const activeSprints = sprintsData || dailySprintsData;
  const todayDate = getTodayDate();
  const checkInKey = `daily_checkin_${todayDate}`;
  const isCheckedInToday = !!progress[checkInKey];

  // Live Clock (Hora y día actual en tiempo real)
  const [liveTime, setLiveTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Day of week for calendar display
  const dayOfWeekIdx = new Date().getDay();
  const dayNamesByEdition = {
    es_de: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
    de_es: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
    en_de: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  };
  const dayNames = dayNamesByEdition[edition] || dayNamesByEdition.es_de;
  const dayName = dayNames[dayOfWeekIdx];

  // User Study Day Progression (Día 1, 2, 3...) - NO atado a qué día de la semana sea
  const currentCurriculumDay = progress.curriculumDay || 1;
  const completedCurriculumDays = progress.completedCurriculumDays || [];
  const isCurrentDayDone = completedCurriculumDays.includes(currentCurriculumDay);
  const nextUncompletedDay = getNextUncompletedCurriculumDay(completedCurriculumDays, currentCurriculumDay);

  const sprintIndex = (currentCurriculumDay - 1) % activeSprints.length;
  const todaySprintTheme = activeSprints[sprintIndex] || activeSprints[0];

  // Daily Quests calculation based on user progress today
  const dailyQuestsKey = `quests_${todayDate}`;
  const questsState = progress[dailyQuestsKey] || {
    focusDone: false,
    vocabDone: false,
    grammarDone: false,
    claimedBonus: false
  };

  // Progression Curriculum System por Día de Estudio (1 a 7), adaptado al idioma activo
  const isIt = edition === 'es_it';
  const isPt = edition === 'es_pt';
  const curriculumDayFocus = {
    1: { 
      focus: isIt
        ? 'Passato Prossimo: Essere vs. Avere'
        : isPt
          ? 'Fonética Brasileña, Você & A Gente'
          : 'Génesis & Origen de los Casos', 
      desc: isIt
        ? 'Domina cuándo usar essere o avere y la concordancia del participio (-o/-a/-i/-e) frente al español.'
        : isPt
          ? 'Siente las nasales (ão), la palatalización (tchi/dji) y la conjugación viva de 3 formas en Brasil.'
          : 'Comprende la lógica profunda de Nominativ, Akkusativ y Dativ y el porqué de las declinaciones.', 
      tab: 'grammar', 
      icon: BookOpen,
      badge: 'Génesis Teórico 📖',
      actionLabel: 'Ver Dossier Teórico →'
    },
    2: { 
      focus: isIt
        ? 'Las Partículas CI, NE & "Ce l\'ho!"'
        : isPt
          ? 'Contracciones Totales (No, Na, Pelo, Pro)'
          : 'Uso del Acusativo: Compras & Alimentos', 
      desc: isIt
        ? 'Incorpora las dos partículas que separan el itañol del italiano auténtico en cantidades y lugares.'
        : isPt
          ? 'Automatiza las fusiones obligatorias de em, de, por y a con artículos y el régimen de gostar DE.'
          : 'Domina el cambio morfológico der → den y ein → einen en compras cotidianas de alimentos.', 
      tab: 'grammar', 
      icon: Target,
      badge: 'Misión Estrella ⭐',
      actionLabel: 'Completar Ejercicios →'
    },
    3: { 
      focus: isIt
        ? 'Café & Tandem en Trastevere y Navigli'
        : isPt
          ? 'Agua de Coco en Ipanema & Café en SP'
          : edition === 'de_es'
            ? 'Sprachtandem & Alltag auf Spanisch'
            : edition === 'en_de'
              ? 'Café & Sprachtandem in Berlin'
              : 'Café & Tandem en Berlín', 
      desc: isIt
        ? 'Conversa con Giulia en Roma o Sofia en Milán evitando falsos amigos y haciendo bella figura.'
        : isPt
          ? 'Conversa al atardecer en Río con Camila o en Vila Madalena con Beatriz usando respuestas eco.'
          : edition === 'de_es'
            ? 'Übe natürliche Gespräche im Café und verwende Schlüsselobjekte im interaktiven Tandem-Simulator.'
            : edition === 'en_de'
              ? 'Practice natural social conversations, order coffee, and use situational items in Café & Tandem.'
              : 'Practica conversaciones amigables, pide un café y utiliza objetos situacionales en Café & Tandem.', 
      tab: 'dating', 
      icon: Heart,
      badge: 'Café & Tandem ☕',
      actionLabel: edition === 'de_es' ? 'Tandem starten →' : edition === 'en_de' ? 'Start Tandem →' : 'Iniciar Tandem →'
    },
    4: { 
      focus: 'Falsos Amigos & Cazafantasmas 👻', 
      desc: isIt
        ? 'Desactiva trampas hispano-italianas críticas (il burro, salire, caldo, officina, l\'aceto).'
        : isPt
          ? 'Desactiva trampas hispano-brasileñas críticas (esquisito, copo/vaso, propina, borracha, acordar).'
          : 'Distingue trampas anglosajonas de cognados reales del español con tu lengua materna.', 
      tab: 'cognates', 
      icon: Sparkles,
      badge: 'Filología & Oído 👻',
      actionLabel: 'Cazar Fantasmas →'
    },
    5: { 
      focus: isIt
        ? 'Sintaxis: Congiuntivo & Laboratorio Anti-Itañol'
        : isPt
          ? 'Futuro do Subjuntivo & Infinitivo Pessoal'
          : 'Sintaxis & Subordinadas con "weil"', 
      desc: isIt
        ? 'Domina por qué "credo che sia" va en congiuntivo pero "quando arriverai" va en futuro.'
        : isPt
          ? 'Entrena "quando você vier / se eu tiver" y el infinitivo conjugado ("para nós fazermos").'
          : 'Aprende la regla de la catapulta oracional: "weil" envía el verbo conjugado al final de la frase.', 
      tab: 'sentences', 
      icon: Compass,
      badge: 'Sintaxis Avanzada 🧱',
      actionLabel: 'Construir Frases →'
    },
    6: { 
      focus: isIt
        ? 'Ludificación Visual 8×8: Il • Lo • La'
        : isPt
          ? 'Ludificación Visual 8×8: Heterogenéricos O • A'
          : 'Ludificación Visual 8×8: Der • Die • Das', 
      desc: 'Asocia pictogramas en la matriz de píxeles para fijar géneros invertidos sin listas planas.', 
      tab: 'pixel', 
      icon: Zap,
      badge: 'Visual 8×8 🎨',
      actionLabel: 'Jugar Matriz 8×8 →'
    },
    7: { 
      focus: isIt
        ? 'Auditoría & Test Anti-Itañol (A1–B2)'
        : isPt
          ? 'Auditoría & Test Anti-Portuñol (A1–B2)'
          : 'Auditoría & Checkpoint A2.1', 
      desc: 'Comprueba tu dominio contrastivo semanal con la batería diagnóstica de reactivos.', 
      tab: 'test', 
      icon: Trophy,
      badge: 'Checkpoint Semanal 🏆',
      actionLabel: 'Iniciar Test →'
    },
  };

  // Misión 3: Práctica Complementaria Dinámica
  const articleQuestTitle = isIt ? 'Il • Lo • La' : isPt ? 'Heterogenéricos O • A' : 'Der • Die • Das';
  const musicQuestTitle = isIt ? 'Indie Italiano' : isPt ? 'MPB & Indie Brasileño' : 'Indie Lyrics Alemán';
  const complementaryQuestSchedule = {
    1: {
      title: `Entrenamiento de Reflejos: ${articleQuestTitle}`,
      desc: 'Fija el artículo y vence las inversiones de género respecto al español en segundos.',
      tab: 'articles',
      buttonLabel: `Ir a ${articleQuestTitle} →`
    },
    2: {
      title: 'Estructura & Sintaxis Oracional',
      desc: 'Construye al menos 1 oración colocando pronombres, verbos y preposiciones en su lugar exacto.',
      tab: 'sentences',
      buttonLabel: 'Ir a Sintaxis →'
    },
    3: {
      title: `Oído & Ritmo: ${musicQuestTitle}`,
      desc: 'Escucha una canción real y analiza verso a verso su gramática y expresiones cotidianas.',
      tab: 'karaoke',
      buttonLabel: `Ir a ${musicQuestTitle} →`
    },
    4: {
      title: isIt ? 'Laboratorio Anti-Itañol' : isPt ? 'Laboratorio Anti-Portuñol' : 'Estructura & Sintaxis: Regla V2',
      desc: 'Detecta interferencias del español y reconstruye la oración con sintaxis 100% nativa.',
      tab: 'sentences',
      buttonLabel: 'Ir a Sintaxis →'
    },
    5: {
      title: 'Gramática Práctica en Contexto',
      desc: 'Resuelve un ejercicio contrastivo en el entrenador de gramática para consolidar la regla.',
      tab: 'grammar',
      buttonLabel: 'Ir a Gramática →'
    },
    6: {
      title: 'Situaciones Cotidianas & Diálogos',
      desc: 'Lee y escucha un diálogo realista con voz IA y notas culturales auténticas.',
      tab: 'dialogues',
      buttonLabel: 'Ir a Diálogos →'
    },
    7: {
      title: `Cultura & Cancionero: ${musicQuestTitle}`,
      desc: 'Cierra tu ciclo semanal analizando las letras completas de una canción icónica.',
      tab: 'karaoke',
      buttonLabel: `Ir a ${musicQuestTitle} →`
    }
  };

  const focusCycleDay = ((currentCurriculumDay - 1) % 7) + 1;
  const todayCurriculum = curriculumDayFocus[focusCycleDay] || curriculumDayFocus[1];
  const todayComplementaryQuest = complementaryQuestSchedule[focusCycleDay] || complementaryQuestSchedule[1];
  const FocusIcon = todayCurriculum.icon;

  const handleNextStudyDay = () => {
    const nextDay = currentCurriculumDay + 1;
    const updated = saveProgress({ curriculumDay: nextDay });
    setProgress(updated);
  };

  const handlePrevStudyDay = () => {
    if (currentCurriculumDay <= 1) return;
    const prevDay = currentCurriculumDay - 1;
    const updated = saveProgress({ curriculumDay: prevDay });
    setProgress(updated);
  };

  // Reiniciar contador al Día 1 de Estudio tras fase de testing
  const handleResetToDay1 = () => {
    const today = getTodayDate();
    const questsKey = `quests_${today}`;
    const existingLogs = progress.calendarLogs || {};
    const updatedLogs = { ...existingLogs };
    
    // Anotar los días previos como fase de testing para preservar la racha y el historial
    Object.keys(updatedLogs).forEach(date => {
      if (date <= today && updatedLogs[date]?.completed) {
        const oldNotes = updatedLogs[date].notes || '';
        if (!oldNotes.includes('[Testing previo]')) {
          updatedLogs[date] = {
            ...updatedLogs[date],
            notes: oldNotes ? `${oldNotes} [Testing previo]` : '[Fase Testing inicial completada]'
          };
        }
      }
    });

    const updated = saveProgress({
      curriculumDay: 1,
      calendarLogs: updatedLogs,
      [questsKey]: {
        focusDone: false,
        vocabDone: false,
        grammarDone: false,
        claimedBonus: false
      }
    });
    setProgress(updated);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  // Handle Daily Attendance Check-in
  const handleCheckIn = () => {
    if (isCheckedInToday) return;

    addXP(25);
    const updated = saveProgress({
      [checkInKey]: true,
      lastActiveDate: todayDate,
    });
    setProgress(updated);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  // Handle Manual/Trigger Quest Toggle (previene inflado de XP en clicks repetidos)
  const handleToggleQuest = (questName) => {
    const isCurrentlyDone = !!questsState[questName];
    const willBeDone = !isCurrentlyDone;
    const awardedKey = `${questName}_awarded`;

    const updatedQuests = {
      ...questsState,
      [questName]: willBeDone
    };

    // Solo añade XP una vez por quest por día
    if (willBeDone && !questsState[awardedKey]) {
      addXP(15);
      updatedQuests[awardedKey] = true;
    }

    const updated = saveProgress({ [dailyQuestsKey]: updatedQuests });
    setProgress(updated);
  };

  // Claim all-quests daily bonus
  const handleClaimBonus = () => {
    if (questsState.claimedBonus) return;

    addXP(50);
    const updated = saveProgress({
      [dailyQuestsKey]: { ...questsState, claimedBonus: true }
    });
    setProgress(updated);

    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.5 }
    });
  };

  const completedQuestsCount = [questsState.focusDone, questsState.vocabDone, questsState.grammarDone].filter(Boolean).length;
  const allQuestsDone = completedQuestsCount === 3;

  // Estado para popover de acción rápida en los puntos semanales
  const [selectedWeekDot, setSelectedWeekDot] = useState(null);

  const handleToggleWeekDay = (targetDateStr, currentIsDone) => {
    const newStatus = !currentIsDone;
    const updated = toggleRetroactiveCalendarDay(targetDateStr, newStatus);
    setProgress(updated);
    if (newStatus) {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    }
    setSelectedWeekDot(prev => prev ? { ...prev, isDone: newStatus } : null);
  };

  // Calcular los 7 días de la semana actual (Lunes a Domingo) de forma local y exacta
  const currDate = new Date();
  const currDayOfWeek = currDate.getDay(); // 0 es Domingo, 1 es Lunes...
  const distToMonday = (currDayOfWeek + 6) % 7; // 0 para Lun, 1 para Mar, ..., 6 para Dom
  const mondayOfThisWeek = new Date(currDate.getFullYear(), currDate.getMonth(), currDate.getDate() - distToMonday, 12, 0, 0);

  const weekDayLabels = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const weekDayFullNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const weekDaysData = weekDayLabels.map((label, idx) => {
    const d = new Date(mondayOfThisWeek);
    d.setDate(mondayOfThisWeek.getDate() + idx);
    const dateStr = getLocalDateString(d);
    const isToday = dateStr === todayDate;
    const isDone = !!(progress.calendarLogs?.[dateStr]?.completed || (isToday && isCheckedInToday));
    return { label, name: weekDayFullNames[idx], dateStr, isToday, isDone };
  });

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Top Banner: Login Dossier & Daily Streak */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white border border-stone-200 shadow-sm mb-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-stone-100">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-md text-xs font-mono font-bold bg-stone-900 text-white uppercase tracking-wider">
                {dayName} • Sesión de Hoy
              </span>
              
              {/* Study Day Selector Pill: permite al usuario controlar en qué día de estudio va */}
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-300 px-2.5 py-1 rounded-md shadow-2xs">
                <button
                  onClick={handlePrevStudyDay}
                  disabled={currentCurriculumDay <= 1}
                  className="text-amber-800 hover:text-amber-950 disabled:opacity-30 cursor-pointer font-mono font-bold px-1"
                  title="Día de estudio anterior"
                >
                  ◀
                </button>
                <span className="text-xs font-mono font-bold text-amber-900">
                  Día de Estudio {currentCurriculumDay} de 28 ({todaySprintTheme.dayTitle})
                </span>
                <button
                  onClick={handleNextStudyDay}
                  className="text-amber-800 hover:text-amber-950 cursor-pointer font-mono font-bold px-1"
                  title="Avanzar al siguiente día de estudio"
                >
                  ▶
                </button>
              </div>

              {/* Distintivo de día completado y salto al día pendiente si ya fue hecho */}
              {isCurrentDayDone && (
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-mono font-bold border border-emerald-300 flex items-center gap-1">
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>Día {currentCurriculumDay} Completado</span>
                  </span>
                  {nextUncompletedDay !== currentCurriculumDay && (
                    <button
                      onClick={() => {
                        const updated = saveProgress({ curriculumDay: nextUncompletedDay });
                        setProgress(updated);
                      }}
                      className="px-2.5 py-1 rounded-md bg-stone-900 hover:bg-black text-white text-[11px] font-mono font-bold cursor-pointer transition-all hover:scale-103 shadow-2xs"
                      title="Saltar directamente a tu día pendiente de aprendizaje"
                    >
                      Continuar al Día {nextUncompletedDay} →
                    </button>
                  )}
                </div>
              )}

              {/* Botón de reinicio al Día 1 (Modo Oficial tras Testing) */}
              {currentCurriculumDay > 1 && (
                <button
                  onClick={handleResetToDay1}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 border border-stone-300 text-xs font-mono font-semibold cursor-pointer shadow-2xs transition-colors"
                  title="Reiniciar contador al Día 1 para hacer el ciclo completo en modo oficial (mantiene el historial anterior como Testing)"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-stone-600" />
                  <span>Reiniciar al Día 1</span>
                </button>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Panel de Ingreso Diario & Misiones
            </h2>
            <p className="text-xs text-stone-500 mt-1 max-w-xl">
              Tu currículum avanza según tu ritmo (Día {currentCurriculumDay}). Registra tu asistencia diaria para no perder la racha de días consecutivos.
            </p>
          </div>

          {/* Daily Check-in Button */}
          <div>
            {!isCheckedInToday ? (
              <button
                onClick={handleCheckIn}
                className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-serif font-bold text-xs flex items-center gap-2.5 cursor-pointer shadow-md shadow-amber-500/20 transition-all hover:scale-102"
              >
                <Gift className="w-4 h-4 fill-stone-950" />
                <span>Registrar Entrada (+25 XP)</span>
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                <div className="px-5 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-mono font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Asistencia de Hoy Registrada</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const updated = advanceToNextCurriculumDay();
                    setProgress(updated);
                    confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-serif font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-all hover:scale-102"
                  title="¿Estudiando de noche o listo para avanzar? Desbloquea de inmediato las misiones del siguiente día"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Empezar Nuevo Día Ahora (Día {nextUncompletedDay}) →</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Weekly Attendance Heatmap / Streak Tracker */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700">
              <Flame className="w-6 h-6 fill-amber-500" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xl font-bold text-stone-900 block leading-none">
                  {progress.streak} {progress.streak === 1 ? 'Día Consecutivo' : 'Días Consecutivos'}
                </span>
                {/* Emoji de calendario al lado de días consecutivos */}
                <button
                  onClick={() => onOpenCalendar && onOpenCalendar()}
                  title="Abrir Calendario Académico & Registrar Progreso Diario"
                  className="px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-serif font-bold text-xs flex items-center gap-1.5 cursor-pointer border border-amber-300 transition-all hover:scale-103 shadow-2xs"
                >
                  <span className="text-sm">📅</span>
                  <span className="font-mono text-[11px]">Calendario</span>
                </button>
              </div>
              <div className="flex items-center gap-2 mt-1 text-[11px] text-stone-500 font-mono">
                <Clock className="w-3.5 h-3.5 text-stone-400" />
                <span className="font-semibold text-stone-800">
                  {liveTime.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
                <span>•</span>
                <span className="capitalize">
                  {liveTime.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })}
                </span>
              </div>
            </div>
          </div>

          {/* 7-Day Dots de la semana actual con estado verídico y selector interactivo */}
          <div className="flex flex-col items-end gap-2 self-stretch sm:self-auto">
            <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-start">
              {weekDaysData.map((item) => {
                const isSelected = selectedWeekDot?.dateStr === item.dateStr;
                return (
                  <button
                    type="button"
                    key={item.dateStr}
                    onClick={() => setSelectedWeekDot(isSelected ? null : item)}
                    title={`${item.dateStr} (${item.name}): ${item.isDone ? 'Jornada Completada ✓' : 'Pendiente'}. Haz clic para marcar o abrir.`}
                    className="text-center group cursor-pointer focus:outline-hidden"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-all border ${
                        isSelected
                          ? 'bg-amber-500 text-stone-950 border-amber-500 ring-2 ring-stone-900 ring-offset-2 scale-105 shadow-xs'
                          : item.isToday
                          ? item.isDone
                            ? 'bg-emerald-600 text-white border-emerald-600 ring-2 ring-emerald-400 ring-offset-2 shadow-xs group-hover:scale-105'
                            : 'bg-stone-900 text-white border-stone-900 ring-2 ring-amber-400 ring-offset-2 group-hover:scale-105'
                          : item.isDone
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 group-hover:bg-emerald-100 group-hover:scale-105'
                          : 'bg-stone-50 text-stone-400 border-stone-200 group-hover:bg-stone-100 group-hover:text-stone-700'
                      }`}
                    >
                      {item.isDone ? '✓' : item.label}
                    </div>
                    <span className="text-[9px] font-mono text-stone-400 group-hover:text-stone-700 block mt-0.5">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mini Drawer de Acción Rápida para el Día Semanal Seleccionado */}
        {selectedWeekDot && (
          <div className="mt-4 p-4 bg-stone-900 text-white rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-md border border-stone-800 animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <span className="text-base">📅</span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-amber-300">{selectedWeekDot.name}</span>
                  <span className="font-mono text-stone-400 text-[11px]">({selectedWeekDot.dateStr})</span>
                  {selectedWeekDot.isToday && (
                    <span className="px-2 py-0.2 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-mono font-bold">
                      Hoy
                    </span>
                  )}
                </div>
                <span className={`text-[11px] font-mono font-semibold block ${selectedWeekDot.isDone ? 'text-emerald-400' : 'text-stone-300'}`}>
                  {selectedWeekDot.isDone ? '✓ Jornada Registrada como Completada' : '⏳ Jornada Pendiente'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end flex-wrap">
              <button
                type="button"
                onClick={() => handleToggleWeekDay(selectedWeekDot.dateStr, selectedWeekDot.isDone)}
                className={`px-3.5 py-2 rounded-xl font-serif font-bold text-xs cursor-pointer transition-all flex items-center gap-1.5 ${
                  selectedWeekDot.isDone
                    ? 'bg-stone-800 hover:bg-stone-700 text-stone-300 border border-stone-700'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-stone-950 shadow-sm hover:scale-102'
                }`}
              >
                {selectedWeekDot.isDone ? (
                  <span>Desmarcar Jornada</span>
                ) : (
                  <>
                    <Check className="w-3.5 h-3.5 text-stone-950 stroke-[3]" />
                    <span>Marcar Completado (+50 XP)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenCalendar && onOpenCalendar(selectedWeekDot.dateStr);
                  setSelectedWeekDot(null);
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-serif font-bold text-xs cursor-pointer transition-all hover:scale-102 shadow-xs"
              >
                Detalle en Calendario ↗
              </button>

              <button
                type="button"
                onClick={() => setSelectedWeekDot(null)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 cursor-pointer text-xs"
                title="Cerrar"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Centro de Control del Desafío Diario (3 Misiones Unificadas y Sincronizadas) */}
      <div className="p-8 sm:p-10 rounded-3xl bg-white border border-stone-200 shadow-sm mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-stone-100">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-md text-xs font-mono font-bold bg-stone-900 text-white uppercase tracking-wider">
                Desafío del Día de Estudio {currentCurriculumDay}
              </span>
              <span className="text-xs font-mono font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                {todaySprintTheme.dayTitle} • {dayName}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              3 Misiones de Aprendizaje ({completedQuestsCount}/3 Completadas)
            </h3>
            <p className="text-xs text-stone-500 mt-1 max-w-xl">
              Completa las 3 metas clave de hoy (enfoque temático, vocabulario activo y estructura) para consolidar tu avance y registrar tu día consecutivo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Botón al Cuaderno Pedagógico de Clara */}
            <button
              onClick={onOpenClaraMentor}
              className="px-4 py-2.5 rounded-2xl bg-amber-100/80 hover:bg-amber-200 text-amber-950 font-serif font-bold text-xs flex items-center gap-2 cursor-pointer border border-amber-300 shadow-2xs transition-all hover:scale-102"
              title="Ver por qué aprendemos esto hoy y consejos pedagógicos de Clara"
            >
              <span>✍️ Cuaderno de Clara</span>
              <span className="text-[10px] bg-amber-300/80 px-1.5 py-0.5 rounded font-mono font-semibold">¿Por qué hoy?</span>
            </button>

            {allQuestsDone && !questsState.claimedBonus && (
              <button
                onClick={handleClaimBonus}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-serif font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm animate-bounce"
              >
                <Gift className="w-4 h-4" />
                <span>Reclamar Cofre Diario (+50 XP)</span>
              </button>
            )}
            {questsState.claimedBonus && (
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                ¡Todas las Misiones Cumplidas! 🎉
              </span>
            )}
          </div>
        </div>

        {/* Banner de día completado si el usuario está visualizando un día que ya superó */}
        {isCurrentDayDone && (
          <div className="mt-4 mb-2 p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">🎓</span>
              <div>
                <h4 className="font-serif font-bold text-sm text-emerald-950">
                  ¡Ya superaste los contenidos del Día {currentCurriculumDay}!
                </h4>
                <p className="text-xs text-emerald-800 mt-0.5">
                  Este día ya está acreditado en tu aprendizaje. Puedes repasar sus actividades libremente o continuar con tu día activo.
                </p>
              </div>
            </div>
            {nextUncompletedDay !== currentCurriculumDay && (
              <button
                type="button"
                onClick={() => {
                  const updated = saveProgress({ curriculumDay: nextUncompletedDay });
                  setProgress(updated);
                }}
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-black text-white font-serif font-bold text-xs shrink-0 cursor-pointer shadow-xs transition-all hover:scale-102 flex items-center gap-1.5"
              >
                <span>Avanzar al Día Pendiente (Día {nextUncompletedDay})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Quest 1: Enfoque Temático de Hoy (Misión Estrella) */}
        <div className="divide-y divide-stone-100 mt-2">
          <div
            onClick={() => handleToggleQuest('focusDone')}
            className="py-4.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-50/60 px-2 rounded-xl transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <button className="text-stone-300 hover:text-stone-900 cursor-pointer">
                {questsState.focusDone ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-50" />
                ) : (
                  <Circle className="w-6 h-6 text-stone-300" />
                )}
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-serif font-bold text-sm text-stone-900">
                    Misión 1: Enfoque del Día • {todayCurriculum.focus}
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold border border-amber-300">
                    {todayCurriculum.badge || 'Misión Estrella ⭐'}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  {todayCurriculum.desc} (+15 XP)
                </p>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab(todayCurriculum.tab);
              }}
              className="text-xs font-mono font-medium text-amber-800 hover:text-stone-900 underline"
            >
              {todayCurriculum.actionLabel || 'Completar Enfoque →'}
            </button>
          </div>

          {/* Quest 2: Léxico Activo (Sprint de 7 Palabras de Hoy) */}
          <div
            onClick={() => handleToggleQuest('vocabDone')}
            className="py-4.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-50/60 px-2 rounded-xl transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <button className="text-stone-300 hover:text-stone-900 cursor-pointer">
                {questsState.vocabDone ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-50" />
                ) : (
                  <Circle className="w-6 h-6 text-stone-300" />
                )}
              </button>
              <div>
                <h4 className="font-serif font-bold text-sm text-stone-900">
                  Misión 2: Léxico Activo • {todaySprintTheme.title.replace(/Tag \d+: /, '')}
                </h4>
                <p className="text-xs text-stone-500 mt-0.5">
                  Aprende o repasa las 7 palabras de hoy ({todaySprintTheme.description}). (+15 XP)
                </p>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab('sprint');
              }}
              className="text-xs font-mono font-medium text-stone-500 hover:text-stone-900 underline"
            >
              Ir al Sprint de Hoy →
            </button>
          </div>

          {/* Quest 3: Práctica Complementaria Dinámica */}
          <div
            onClick={() => handleToggleQuest('grammarDone')}
            className="py-4.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-50/60 px-2 rounded-xl transition-colors"
          >
            <div className="flex items-center gap-3.5">
              <button className="text-stone-300 hover:text-stone-900 cursor-pointer">
                {questsState.grammarDone ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-50" />
                ) : (
                  <Circle className="w-6 h-6 text-stone-300" />
                )}
              </button>
              <div>
                <h4 className="font-serif font-bold text-sm text-stone-900">
                  Misión 3: {todayComplementaryQuest.title}
                </h4>
                <p className="text-xs text-stone-500 mt-0.5">
                  {todayComplementaryQuest.desc} (+15 XP)
                </p>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveTab(todayComplementaryQuest.tab);
              }}
              className="text-xs font-mono font-medium text-stone-500 hover:text-stone-900 underline"
            >
              {todayComplementaryQuest.buttonLabel}
            </button>
          </div>
        </div>

        {/* Botón en negro con letras blancas cuando se completan las 3 misiones */}
        {allQuestsDone && (
          <div className="mt-8 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-stone-50 p-6 rounded-2xl border border-stone-200 animate-in fade-in">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-wider">
                  ¡3 de 3 Misiones Cumplidas! 🎉
                </span>
              </div>
              <p className="text-xs text-stone-600 mt-0.5">
                Has cumplido todos los objetivos didácticos del Día {currentCurriculumDay}. Tu aprendizaje quedará registrado y pasarás al Día {nextUncompletedDay}.
              </p>
            </div>
            <button
              onClick={onAddConsecutiveDay || handleCheckIn}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-stone-900 hover:bg-black text-white font-serif font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 cursor-pointer shadow-lg hover:scale-102 transition-all shrink-0"
            >
              <span>Añadir día consecutivo & Avanzar al Día {nextUncompletedDay} 📅</span>
            </button>
          </div>
        )}
      </div>

      {/* Los 4 Pilares Estructurales (Adaptados a la Morfología de la Edición Activa) */}
      <div className="mt-8 p-8 rounded-3xl bg-white border border-stone-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100">
          <div>
            <span className="text-xs font-mono font-bold text-stone-400 uppercase tracking-widest">
              {edition === 'es_it'
                ? 'Pilastri Strutturali • Los 4 Pilares Contrastivos del Italiano'
                : edition === 'es_pt'
                  ? 'Pilares Estruturais • Los 4 Pilares del Portugués Brasileño'
                  : edition === 'de_es'
                    ? 'Strukturelle Säulen • Die 4 Säulen des Spanischen (für Deutsche)'
                    : edition === 'en_de'
                      ? 'Grammatische Säulen • The 4 Structural Pillars of German'
                      : 'Grammatische Säulen • Los 4 Pilares Estructurales'}
            </span>
            <h3 className="text-xl font-serif font-bold text-stone-900 mt-0.5">
              {edition === 'es_it'
                ? 'Asimetrías Clave ES ➔ IT (Cero Itañol)'
                : edition === 'es_pt'
                  ? 'Asimetrías Clave ES ➔ PT-BR (Cero Portuñol)'
                  : edition === 'de_es'
                    ? 'Kontrastive Kernphänomene des Spanischen'
                    : edition === 'en_de'
                      ? 'Core Contrastive Pillars in the Platform'
                      : 'Pilares Lingüísticos Fundamentales en la App'}
            </h3>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-stone-100 text-stone-700 font-semibold border border-stone-200 self-start sm:self-auto">
            {edition === 'es_it'
              ? '100% Contrastivo ES➔IT'
              : edition === 'es_pt'
                ? '100% Contrastivo ES➔PT-BR'
                : edition === 'de_es'
                  ? '100% Kontrastiv DE➔ES'
                  : edition === 'en_de'
                    ? '100% Contrastive EN➔DE'
                    : '100% Integrados & Activos'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {(pillarsData && pillarsData.length > 0 ? pillarsData : [
            {
              num: 1,
              badge: 'Cap. 7',
              title: 'Partículas Modales',
              desc: 'doch, mal, denn, ja, eigentlich, eben/halt. El matiz para sonar empático y nativo.',
              action: 'Practicar',
              tab: 'grammar',
              color: 'amber'
            },
            {
              num: 2,
              badge: 'Cap. 8',
              title: 'Declinaciones',
              desc: 'Artículos determinados, indeterminados y desinencias de adjetivos débil, mixta y fuerte.',
              action: 'Practicar',
              tab: 'grammar',
              color: 'blue'
            },
            {
              num: 3,
              badge: 'Módulo',
              title: 'Géneros (Der • Die • Das)',
              desc: 'Reglas morfológicas (-ung, -heit, -or, -chen), colores asociados y juego de velocidad.',
              action: 'Entrenar',
              tab: 'articles',
              color: 'emerald'
            },
            {
              num: 4,
              badge: 'Cap. 1 & 8',
              title: 'Casos Gramaticales',
              desc: 'Nominativ, Akkusativ, Dativ, Genitiv y las 9 Wechselpräpositionen (Wohin vs. Wo).',
              action: 'Dominar',
              tab: 'grammar',
              color: 'purple'
            }
          ]).map((p, idx) => {
            const colorStyles = [
              'bg-amber-100 text-amber-800',
              'bg-blue-100 text-blue-800',
              'bg-emerald-100 text-emerald-800',
              'bg-purple-100 text-purple-800'
            ][idx % 4];
            return (
              <div
                key={p.id || idx}
                onClick={() => setActiveTab(p.tab || (idx === 2 ? 'articles' : 'grammar'))}
                className="p-5 rounded-2xl bg-stone-50/70 border border-stone-200 hover:border-stone-400 hover:bg-stone-50 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`w-7 h-7 rounded-lg ${colorStyles} flex items-center justify-center font-mono text-xs font-bold`}>
                    {idx + 1}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {p.badge || (edition === 'de_es' ? 'Kernmodul' : edition === 'en_de' ? 'Core Pillar' : 'Módulo')}
                  </span>
                </div>
                <h4 className="font-serif font-bold text-stone-900 text-sm group-hover:text-amber-800 transition-colors">
                  {p.title}
                </h4>
                <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                  {p.desc || p.subtitle || p.summary}
                </p>
                <div className="mt-3 flex items-center gap-1 text-[11px] font-mono font-semibold text-stone-700 group-hover:text-stone-950">
                  <span>{p.action || (edition === 'de_es' ? 'Üben' : edition === 'en_de' ? 'Practice' : 'Practicar')}</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Embedded Progression Roadmap (De A2 hacia B1 y B2) */}
      <ProgressionRoadmap 
        progress={progress} 
        setProgress={setProgress} 
        setActiveTab={setActiveTab} 
        isEmbedded={true}
        edition={edition}
        roadmapData={roadmapData}
        milestonesData={milestonesData}
      />
    </div>
  );
}
