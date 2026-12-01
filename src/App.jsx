import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import DailyCheckInPanel from './components/DailyCheckInPanel';
import ProgressionRoadmap from './components/ProgressionRoadmap';
import GrammarTrainer from './components/GrammarTrainer';
import FlashcardsTrainer from './components/FlashcardsTrainer';
import ArticleGame from './components/ArticleGame';
import SentenceTrainer from './components/SentenceTrainer';
import DialoguesTrainer from './components/DialoguesTrainer';
import DailySprintTrainer from './components/DailySprintTrainer';
import CognatesTrainer from './components/CognatesTrainer';
import PixelGame from './components/PixelGame';
import DatingGameTrainer from './components/DatingGameTrainer';
import SelfTest from './components/SelfTest';
import PedagogyLibrary from './components/PedagogyLibrary';
import ProgressDashboard from './components/ProgressDashboard';
import AppGuideModal from './components/AppGuideModal';
import ProgressCalendarModal from './components/ProgressCalendarModal';
import ClaraMentorModal from './components/ClaraMentorModal';
import IndieKaraokeTrainer from './components/IndieKaraokeTrainer';
import YodaSyntaxTrainer from './components/YodaSyntaxTrainer';
import { 
  getProgress, saveProgress, addXP, getLocalDateString, getTodayDate, 
  getNextUncompletedCurriculumDay, getActiveEdition, setActiveEdition 
} from './utils/storage';
import { getEditionData } from './data/editions';
import { speechService } from './utils/speech';
import confetti from 'canvas-confetti';

export default function App() {
  const [edition, setEdition] = useState(getActiveEdition());
  const [activeTab, setActiveTab] = useState('checkin');
  const [progress, setProgress] = useState(() => getProgress(getActiveEdition()));
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarInitialDate, setCalendarInitialDate] = useState(null);
  const [isClaraMentorOpen, setIsClaraMentorOpen] = useState(false);

  const editionData = getEditionData(edition);

  const handleOpenCalendar = (dateStr = null) => {
    const validDate = (typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) ? dateStr : null;
    setCalendarInitialDate(validDate);
    setIsCalendarOpen(true);
  };

  useEffect(() => {
    const currentEd = getActiveEdition();
    setEdition(currentEd);
    const data = getEditionData(currentEd);
    speechService.setDefaultTargetLang(data.targetLanguage || 'de');
    setProgress(getProgress(currentEd));
  }, []);

  useEffect(() => {
    const titles = {
      es_de: 'DeutschMeister • Alemán A2–B2',
      es_it: 'ItalianoMaestro • Italiano Contrastivo A1–B2',
      es_pt: 'PortuguêsMestre • Portugués Brasileño A1–B2',
      de_es: 'SpanischMeister • Spanisch A2–B2',
      en_de: 'DeutschMeister • German A2–B2',
    };
    if (typeof document !== 'undefined') {
      document.title = titles[edition] || titles.es_de;
    }
  }, [edition]);

  const handleEditionChange = (newEdition) => {
    setActiveEdition(newEdition);
    setEdition(newEdition);
    const data = getEditionData(newEdition);
    speechService.setDefaultTargetLang(data.targetLanguage || 'de');
    setProgress(getProgress(newEdition));
  };

  // Añadir día consecutivo, celebrar con confeti y abrir calendario
  const handleAddConsecutiveDay = () => {
    const todayDate = getTodayDate();
    const checkInKey = `daily_checkin_${todayDate}`;
    const isCheckedInToday = !!progress[checkInKey];

    const currentStreak = progress.streak || 1;
    const newStreak = isCheckedInToday ? currentStreak : currentStreak + 1;
    if (!isCheckedInToday) {
      addXP(50);
    }

    const currentCurriculumDay = progress.curriculumDay || 1;
    const completedDays = progress.completedCurriculumDays || [];
    const newCompletedDays = completedDays.includes(currentCurriculumDay)
      ? completedDays
      : [...completedDays, currentCurriculumDay].sort((a, b) => a - b);

    // Calcular el siguiente día de estudio pendiente (mantiene el progreso didáctico)
    const nextCurriculumDay = getNextUncompletedCurriculumDay(newCompletedDays, currentCurriculumDay);

    const calendarLogs = progress.calendarLogs || {};
    const existingLog = calendarLogs[todayDate] || {};

    const updated = saveProgress({
      [checkInKey]: true,
      streak: newStreak,
      lastActiveDate: todayDate,
      curriculumDay: nextCurriculumDay,
      completedCurriculumDays: newCompletedDays,
      calendarLogs: {
        ...calendarLogs,
        [todayDate]: {
          ...existingLog,
          date: todayDate,
          completed: true,
          syllabusDay: currentCurriculumDay,
          studyMinutes: existingLog.studyMinutes || 20,
          updatedAt: new Date().toISOString()
        }
      }
    });

    setProgress(updated);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setIsCalendarOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Top Bar with sparkle button linked to App Guide and Calendar button */}
      <Header 
        progress={progress} 
        edition={edition}
        onChangeEdition={handleEditionChange}
        onOpenGuide={() => setIsGuideOpen(true)} 
        onOpenCalendar={() => handleOpenCalendar()} 
        onGoToDaily={() => setActiveTab('checkin')}
        onOpenClaraMentor={() => setIsClaraMentorOpen(true)}
      />

      {/* Main Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} edition={edition} />

      {/* Dynamic View Workspace */}
      <main className="flex-1 pb-20">
        {activeTab === 'checkin' && (
          <DailyCheckInPanel 
            progress={progress} 
            setProgress={setProgress} 
            setActiveTab={setActiveTab} 
            onOpenCalendar={handleOpenCalendar}
            onAddConsecutiveDay={handleAddConsecutiveDay}
            onOpenClaraMentor={() => setIsClaraMentorOpen(true)}
            edition={edition}
            pillarsData={editionData.pillars}
            sprintsData={editionData.dailySprints}
            roadmapData={editionData.roadmap}
            milestonesData={editionData.cefrMilestones}
          />
        )}
        {activeTab === 'roadmap' && (
          <ProgressionRoadmap 
            progress={progress} 
            setProgress={setProgress} 
            setActiveTab={setActiveTab}
            edition={edition}
            roadmapData={editionData.roadmap}
            milestonesData={editionData.cefrMilestones}
          />
        )}
        {activeTab === 'karaoke' && (
          <IndieKaraokeTrainer 
            progress={progress} 
            setProgress={setProgress}
            edition={edition}
            songsData={editionData.indieSongs}
          />
        )}
        {activeTab === 'dating' && (
          <DatingGameTrainer 
            progress={progress} 
            setProgress={setProgress} 
            setActiveTab={setActiveTab}
            onOpenCalendar={() => setIsCalendarOpen(true)}
            onAddConsecutiveDay={handleAddConsecutiveDay}
            edition={edition}
            scenariosData={editionData.datingScenarios}
          />
        )}
        {activeTab === 'sprint' && (
          <DailySprintTrainer 
            progress={progress} 
            setProgress={setProgress} 
            setActiveTab={setActiveTab}
            onOpenCalendar={() => setIsCalendarOpen(true)}
            onAddConsecutiveDay={handleAddConsecutiveDay}
            edition={edition}
            sprintsData={editionData.dailySprints}
          />
        )}
        {activeTab === 'grammar' && (
          <GrammarTrainer 
            progress={progress} 
            setProgress={setProgress} 
            setActiveTab={setActiveTab}
            onOpenCalendar={() => setIsCalendarOpen(true)}
            onAddConsecutiveDay={handleAddConsecutiveDay}
            edition={edition}
            topicsData={editionData.grammarTopics}
          />
        )}
        {activeTab === 'flashcards' && (
          <FlashcardsTrainer 
            progress={progress} 
            setProgress={setProgress}
            edition={edition}
            vocabData={editionData.vocabularyList}
            categoriesData={editionData.vocabularyCategories}
          />
        )}
        {activeTab === 'articles' && (
          <ArticleGame 
            progress={progress} 
            setProgress={setProgress} 
            setActiveTab={setActiveTab}
            onOpenCalendar={() => setIsCalendarOpen(true)}
            onAddConsecutiveDay={handleAddConsecutiveDay}
            edition={edition}
            vocabData={editionData.articleOrSerEstarList}
          />
        )}
        {activeTab === 'sentences' && (
          <SentenceTrainer 
            progress={progress} 
            setProgress={setProgress} 
            setActiveTab={setActiveTab}
            onOpenCalendar={() => setIsCalendarOpen(true)}
            onAddConsecutiveDay={handleAddConsecutiveDay}
            edition={edition}
            puzzlesData={editionData.sentencePuzzles}
            quotesData={editionData.yodaQuotes}
            storyData={editionData.yodaStory}
          />
        )}
        {activeTab === 'yoda' && (
          <YodaSyntaxTrainer 
            setActiveTab={setActiveTab}
            edition={edition}
            quotesData={editionData.yodaQuotes}
            storyData={editionData.yodaStory}
          />
        )}
        {activeTab === 'dialogues' && (
          <DialoguesTrainer 
            progress={progress} 
            setProgress={setProgress}
            edition={edition}
            dialoguesData={editionData.dialogues}
          />
        )}
        {activeTab === 'cognates' && (
          <CognatesTrainer 
            edition={edition}
            cognatesData={editionData.cognates}
          />
        )}
        {activeTab === 'pixel' && (
          <PixelGame 
            progress={progress} 
            setProgress={setProgress}
            edition={edition}
            puzzlesData={editionData.pixelPuzzles}
          />
        )}
        {activeTab === 'test' && (
          <SelfTest 
            progress={progress} 
            setProgress={setProgress}
            edition={edition}
            testData={editionData.diagnosticTest}
          />
        )}
        {activeTab === 'pedagogy' && (
          <PedagogyLibrary 
            setActiveTab={setActiveTab}
            edition={edition}
            articlesData={editionData.pedagogy}
          />
        )}
        {activeTab === 'dashboard' && (
          <ProgressDashboard 
            progress={progress} 
            setActiveTab={setActiveTab} 
            onOpenClaraMentor={() => setIsClaraMentorOpen(true)}
            edition={edition}
          />
        )}
      </main>

      {/* App Guide Modal triggered by Sparkle Button */}
      <AppGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        setActiveTab={setActiveTab}
        edition={edition}
      />

      {/* Progress Calendar Modal triggered by 📅 Button */}
      <ProgressCalendarModal
        isOpen={isCalendarOpen}
        onClose={() => {
          setIsCalendarOpen(false);
          setCalendarInitialDate(null);
        }}
        progress={progress}
        setProgress={setProgress}
        setActiveTab={setActiveTab}
        initialDate={calendarInitialDate}
      />

      {/* Clara / Giulia / Camila Mentor Notebook Modal */}
      <ClaraMentorModal
        isOpen={isClaraMentorOpen}
        onClose={() => setIsClaraMentorOpen(false)}
        progress={progress}
        setActiveTab={setActiveTab}
        edition={edition}
      />

      {/* Colophon */}
      <footer className="border-t border-stone-200 bg-white py-8 px-6 text-xs text-stone-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-stone-800">
              {edition === 'es_it'
                ? 'ItalianoMaestro'
                : edition === 'es_pt'
                  ? 'PortuguêsMestre'
                  : edition === 'de_es'
                    ? 'SpanischMeister'
                    : 'DeutschMeister'}
            </span>
            <span className="text-stone-300">•</span>
            <span>
              {edition === 'es_it'
                ? 'Marco Común Europeo (MCER A1–B2 Contrastivo • Italiano)'
                : edition === 'es_pt'
                  ? 'Marco Común Europeo (MCER A1–B2 Contrastivo • Portugués Brasileño)'
                  : edition === 'de_es'
                    ? 'Gemeinsamer europäischer Referenzrahmen für Sprachen (GeR / MCER A2–B2)'
                    : 'Marco Común Europeo de Referencia (GeR / MCER A2–B2 • Alemán)'}
            </span>
          </div>
          <div className="flex items-center gap-4 text-stone-400 font-mono text-[11px]">
            <span>Suite Multilingüe Caballero Jaguar</span>
            <span>•</span>
            <span>
              Fonética IA{' '}
              {edition === 'es_it'
                ? 'it-IT'
                : edition === 'es_pt'
                  ? 'pt-BR'
                  : edition === 'de_es'
                    ? 'es-ES'
                    : 'de-DE'}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
