// Manejo de almacenamiento local para progreso, XP, racha, estadísticas y edición lingüística activa

const EDITION_STORAGE_KEY = 'linguistic_platform_active_edition';

export const EDITION_STORAGE_KEYS = {
  es_de: 'deutschmeister_a2_progress', // Preserva el 100% del progreso actual en ES ➔ DE
  es_it: 'italianomaestro_es_it_progress', // Progreso independiente ES ➔ IT
  es_pt: 'portuguesmestre_es_pt_progress', // Progreso independiente ES ➔ PT-BR
  de_es: 'spanischmeister_de_es_progress',
  en_de: 'deutschmeister_en_de_progress',
};

export const getActiveEdition = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(EDITION_STORAGE_KEY);
      if (saved && EDITION_STORAGE_KEYS[saved]) return saved;
    }
  } catch (_) {}
  return 'es_de';
};

export const setActiveEdition = (editionId) => {
  if (!EDITION_STORAGE_KEYS[editionId]) return 'es_de';
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(EDITION_STORAGE_KEY, editionId);
    }
  } catch (_) {}
  return editionId;
};

const getStorageKey = (editionOverride = null) => {
  const ed = editionOverride || getActiveEdition();
  return EDITION_STORAGE_KEYS[ed] || EDITION_STORAGE_KEYS.es_de;
};

// Helper de fecha local inmutable a diferencias de zona horaria (UTC vs Local)
export const getLocalDateString = (d = new Date()) => {
  if (typeof d === 'string') {
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
    d = new Date(d);
  }
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Parser de fecha seguro inmune a desvíos por huso horario o UTC medianoche
export const safeParseDate = (dateVal) => {
  if (!dateVal) return new Date();
  if (typeof dateVal === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateVal)) {
    const [y, m, d] = dateVal.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
  }
  const d = new Date(dateVal);
  return isNaN(d.getTime()) ? new Date() : d;
};

// Regla del búho nocturno (Night Owl) inteligente:
// 1. Si el usuario practica antes de las 4 AM (00:00 a 03:59) y la jornada de ayer NO estaba completada,
//    la sesión se considera parte de la jornada de ayer para no romper su racha.
// 2. Si la jornada de ayer YA estaba completada, o el usuario activó la nueva jornada,
//    el sistema reconoce que ya es su nuevo día de estudio para que no se quede bloqueado.
export const getCurrentStudyDate = (now = new Date(), cutoffHour = 4) => {
  const d = new Date(now);
  const calendarToday = getLocalDateString(d);

  if (d.getHours() < cutoffHour) {
    const yesterday = new Date(d);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = getLocalDateString(yesterday);

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(getStorageKey());
        if (raw) {
          const parsed = JSON.parse(raw);
          const yesterdayLog = parsed.calendarLogs?.[yesterdayStr];
          const yesterdayDone = !!(yesterdayLog?.completed || parsed[`daily_checkin_${yesterdayStr}`]);
          if (parsed.forcedStudyDate === calendarToday || yesterdayDone) {
            return calendarToday;
          }
        }
      }
    } catch (_) {}

    return yesterdayStr;
  }
  return calendarToday;
};

// Helper para obtener el siguiente día no completado en el currículum de 28 días
export const getNextUncompletedCurriculumDay = (completedDays = [], currentDay = 1, maxDays = 28) => {
  const completedSet = new Set((completedDays || []).map(Number));
  const currentNum = Number(currentDay) || 1;
  // Si el día actual NO ha sido completado, mantener currentDay
  if (!completedSet.has(currentNum)) {
    return currentNum;
  }
  // Si el día actual YA fue completado, buscar el primer día posterior que esté pendiente
  for (let day = currentNum + 1; day <= maxDays; day++) {
    if (!completedSet.has(day)) {
      return day;
    }
  }
  // Si todos los posteriores están completados, buscar cualquier día pendiente desde el 1
  for (let day = 1; day <= maxDays; day++) {
    if (!completedSet.has(day)) {
      return day;
    }
  }
  return maxDays;
};

// Sincroniza completedCurriculumDays con los logs guardados en calendarLogs
export const syncCompletedCurriculumDays = (data) => {
  if (!data) return data;
  
  const completedFromLogs = Object.values(data.calendarLogs || {})
    .filter(log => log && log.completed && log.syllabusDay)
    .map(log => Number(log.syllabusDay));

  const allCompleted = Array.from(new Set([
    ...(data.completedCurriculumDays || []).map(Number),
    ...completedFromLogs
  ])).sort((a, b) => a - b);

  data.completedCurriculumDays = allCompleted;
  return data;
};

// Permite al usuario iniciar inmediatamente la siguiente jornada académica sin esperar a las 4 AM
export const advanceToNextCurriculumDay = () => {
  const current = getProgress();
  const nextDay = getNextUncompletedCurriculumDay(current.completedCurriculumDays, current.curriculumDay);
  const now = new Date();
  const calendarToday = getLocalDateString(now);
  const questsKey = `quests_${calendarToday}`;

  return saveProgress({
    curriculumDay: nextDay,
    forcedStudyDate: calendarToday,
    lastActiveDate: calendarToday,
    [questsKey]: {
      focusDone: false,
      vocabDone: false,
      grammarDone: false,
      claimedBonus: false
    }
  });
};

export const getYesterdayLocalDateString = (d = new Date()) => {
  let prev;
  if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) {
    const [y, m, day] = d.split('-').map(Number);
    prev = new Date(y, m - 1, day, 12, 0, 0);
  } else {
    prev = new Date(d);
  }
  prev.setDate(prev.getDate() - 1);
  return getLocalDateString(prev);
};

// Recalcular racha de días consecutivos ininterrumpidos a partir de calendarLogs (100% inmune a husos horarios)
export const calculateStreakFromLogs = (calendarLogs = {}, currentStudyDate = getCurrentStudyDate()) => {
  let streak = 0;
  let checkDate = safeParseDate(currentStudyDate);

  // Si hoy está marcado como completado, suma 1 y mira los días previos
  const todayStr = getLocalDateString(checkDate);
  const isTodayCompleted = !!calendarLogs[todayStr]?.completed;

  if (isTodayCompleted) {
    streak++;
    checkDate.setDate(checkDate.getDate() - 1);
  } else {
    // Si hoy aún no se completa, evaluar desde ayer para no romper la racha mientras estudia hoy
    checkDate.setDate(checkDate.getDate() - 1);
  }

  // Contar días consecutivos hacia atrás con límite de seguridad de 365 días
  let safetyCounter = 0;
  while (safetyCounter < 365) {
    safetyCounter++;
    const dStr = getLocalDateString(checkDate);
    if (calendarLogs[dStr]?.completed) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return Math.max(1, streak);
};

const defaultState = {
  xp: 0,
  streak: 1,
  curriculumDay: 1,
  completedCurriculumDays: [],
  lastActiveDate: getCurrentStudyDate(),
  completedGrammarExercises: {}, // { [topicId]: [exerciseIndex, ...] }
  masteredVocab: [], // IDs de palabras dominadas
  learningVocab: [], // IDs de palabras en proceso
  articleGameHighScore: 0,
  completedDialogues: [],
  completedSentences: [],
  dailyGoalXP: 50,
  todayXP: 0,
  calendarLogs: {},
};

export const getProgress = (editionOverride = null) => {
  try {
    const raw = localStorage.getItem(getStorageKey(editionOverride));
    if (!raw) return defaultState;
    const data = JSON.parse(raw);
    
    // Sincronizar días completados con el historial de calendarLogs
    syncCompletedCurriculumDays(data);

    // Verificar racha diaria con la regla de corte a las 4 AM
    const today = getCurrentStudyDate();
    if (data.lastActiveDate !== today) {
      const yesterday = getYesterdayLocalDateString(today);
      if (data.lastActiveDate === yesterday) {
        // Mantiene racha
      } else {
        // Si no fue ayer, verificar si los logs del calendario confirman días consecutivos
        const computedStreak = calculateStreakFromLogs(data.calendarLogs || {}, today);
        data.streak = computedStreak;
      }

      // Si el usuario vuelve tras varios días de ausencia, asegurar que su día activo no sea uno que ya completó
      if ((data.completedCurriculumDays || []).includes(Number(data.curriculumDay))) {
        data.curriculumDay = getNextUncompletedCurriculumDay(data.completedCurriculumDays, data.curriculumDay);
      }

      data.lastActiveDate = today;
      data.todayXP = 0; // Reiniciar meta diaria de XP
    }
    
    return { ...defaultState, ...data };
  } catch (e) {
    console.error('Error reading localStorage', e);
    return defaultState;
  }
};

export const saveProgress = (updates, editionOverride = null) => {
  try {
    const current = getProgress(editionOverride);
    const updated = { ...current, ...updates };
    localStorage.setItem(getStorageKey(editionOverride), JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error saving to localStorage', e);
    return defaultState;
  }
};

// Permite marcar o desmarcar cualquier fecha retroactiva de forma inmediata y consistente
export const toggleRetroactiveCalendarDay = (dateStr, isCompleted = true, syllabusDay = null, studyMinutes = 20) => {
  const current = getProgress();
  const calendarLogs = { ...(current.calendarLogs || {}) };
  const existingLog = calendarLogs[dateStr] || {};
  const today = getCurrentStudyDate();

  const chosenSyllabusDay = syllabusDay || existingLog.syllabusDay || current.curriculumDay || 1;

  calendarLogs[dateStr] = {
    ...existingLog,
    date: dateStr,
    completed: isCompleted,
    syllabusDay: chosenSyllabusDay,
    studyMinutes: existingLog.studyMinutes || studyMinutes,
    updatedAt: new Date().toISOString()
  };

  let newCompletedDays = current.completedCurriculumDays || [];
  if (isCompleted && !newCompletedDays.includes(chosenSyllabusDay)) {
    newCompletedDays = [...newCompletedDays, chosenSyllabusDay].sort((a, b) => a - b);
  } else if (!isCompleted && newCompletedDays.includes(chosenSyllabusDay)) {
    const stillHasSyllabusDay = Object.values(calendarLogs).some(l => l.completed && l.syllabusDay === chosenSyllabusDay);
    if (!stillHasSyllabusDay) {
      newCompletedDays = newCompletedDays.filter(d => d !== chosenSyllabusDay);
    }
  }

  const newStreak = calculateStreakFromLogs(calendarLogs, today);

  if (isCompleted && !existingLog.completed) {
    addXP(50);
  }

  // Si se marcó como completado y el día elegido era el día actual o superior,
  // avanzar el currículum al siguiente día pendiente para mantener el progreso didáctico
  let nextCurriculumDay = current.curriculumDay || 1;
  if (isCompleted && chosenSyllabusDay >= nextCurriculumDay) {
    nextCurriculumDay = getNextUncompletedCurriculumDay(newCompletedDays, chosenSyllabusDay);
  }

  return saveProgress({
    calendarLogs,
    completedCurriculumDays: newCompletedDays,
    curriculumDay: nextCurriculumDay,
    streak: newStreak
  });
};

export const addXP = (amount) => {
  const current = getProgress();
  const newXP = current.xp + amount;
  const newTodayXP = (current.todayXP || 0) + amount;
  return saveProgress({
    xp: newXP,
    todayXP: newTodayXP,
  });
};

export const getTodayDate = () => getCurrentStudyDate();

export const getDailyQuests = (progressState) => {
  const current = progressState || getProgress();
  const today = getTodayDate();
  return current[`quests_${today}`] || {
    focusDone: false,
    vocabDone: false,
    grammarDone: false,
    claimedBonus: false
  };
};

export const updateDailyQuest = (questName, isDone = true) => {
  const current = getProgress();
  const today = getTodayDate();
  const key = `quests_${today}`;
  const currentQuests = current[key] || {
    focusDone: false,
    vocabDone: false,
    grammarDone: false,
    claimedBonus: false
  };
  
  const updatedQuests = {
    ...currentQuests,
    [questName]: isDone,
    [`${questName}_awarded`]: true
  };
  
  return saveProgress({ [key]: updatedQuests });
};

export const areAllQuestsCompleted = (progressState) => {
  const quests = getDailyQuests(progressState);
  return !!(quests.focusDone && quests.vocabDone && quests.grammarDone);
};
