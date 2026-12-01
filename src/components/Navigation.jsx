import React from 'react';
import { 
  Sun, Compass, BookOpen, Layers, Dices, Puzzle, MessageSquare, 
  Ghost, Calendar, Palette, Award, Library, BarChart3, Coffee, Music, Sparkles 
} from 'lucide-react';

const TABS_BY_EDITION = {
  es_de: [
    { id: 'checkin', label: '☀️ Día y Misiones ☀️', icon: Sun },
    { id: 'roadmap', label: '🗺️ Ruta B1/B2 🗺️', icon: Compass },
    { id: 'karaoke', label: '🎸 Indie Alemán 🎸', icon: Music },
    { id: 'dating', label: '☕ Café & Tandem ☕', icon: Coffee },
    { id: 'sprint', label: '⚡ 7 Palabras ⚡', icon: Calendar },
    { id: 'grammar', label: '📖 Gramática A2 📖', icon: BookOpen },
    { id: 'flashcards', label: '🗂️ Léxico SRS 🗂️', icon: Layers },
    { id: 'articles', label: '🎲 Der • Die • Das 🎲', icon: Dices },
    { id: 'sentences', label: '🧱 Sintaxis 🧱', icon: Puzzle },
    { id: 'yoda', label: '🪐 Yoda-Deutsch 🪐', icon: Sparkles },
    { id: 'dialogues', label: '🎙️ Situaciones 🎙️', icon: MessageSquare },
    { id: 'cognates', label: '👻 Falsos Amigos 👻', icon: Ghost },
    { id: 'pixel', label: '🎨 Píxel 8×8 🎨', icon: Palette },
    { id: 'test', label: '🏆 Test A2 🏆', icon: Award },
    { id: 'pedagogy', label: '📚 Biblioteca 📚', icon: Library },
    { id: 'dashboard', label: '📊 Dashboard 📊', icon: BarChart3 },
  ],
  es_it: [
    { id: 'checkin', label: '☀️ Día & 4 Pilares ☀️', icon: Sun },
    { id: 'roadmap', label: '🗺️ Ruta A1➔B2 🗺️', icon: Compass },
    { id: 'karaoke', label: '🎸 Indie Italiano 🎸', icon: Music },
    { id: 'dating', label: '☕ Trastevere & Navigli ☕', icon: Coffee },
    { id: 'sprint', label: '⚡ 7 Palabras ⚡', icon: Calendar },
    { id: 'grammar', label: '📖 Gramática IT 📖', icon: BookOpen },
    { id: 'flashcards', label: '🗂️ Léxico SRS 🗂️', icon: Layers },
    { id: 'articles', label: '🎲 Il • Lo • La 🎲', icon: Dices },
    { id: 'sentences', label: '🧱 Sintaxis & CI/NE 🧱', icon: Puzzle },
    { id: 'yoda', label: '🌀 Lab Anti-Itañol 🌀', icon: Sparkles },
    { id: 'dialogues', label: '🎙️ Situaciones 🎙️', icon: MessageSquare },
    { id: 'cognates', label: '👻 Falsos Amigos 👻', icon: Ghost },
    { id: 'pixel', label: '🎨 Píxel 8×8 🎨', icon: Palette },
    { id: 'test', label: '🏆 Test IT 🏆', icon: Award },
    { id: 'pedagogy', label: '📚 Fonética & Método 📚', icon: Library },
    { id: 'dashboard', label: '📊 Dashboard 📊', icon: BarChart3 },
  ],
  es_pt: [
    { id: 'checkin', label: '☀️ Día & 4 Pilares ☀️', icon: Sun },
    { id: 'roadmap', label: '🗺️ Ruta A1➔B2 🗺️', icon: Compass },
    { id: 'karaoke', label: '🎸 MPB & Indie BR 🎸', icon: Music },
    { id: 'dating', label: '🥥 Ipanema & SP 🥥', icon: Coffee },
    { id: 'sprint', label: '⚡ 7 Palabras ⚡', icon: Calendar },
    { id: 'grammar', label: '📖 Gramática PT-BR 📖', icon: BookOpen },
    { id: 'flashcards', label: '🗂️ Léxico SRS 🗂️', icon: Layers },
    { id: 'articles', label: '🎲 O • A (Géneros) 🎲', icon: Dices },
    { id: 'sentences', label: '🧱 Sintaxis BR 🧱', icon: Puzzle },
    { id: 'yoda', label: '🌀 Lab Anti-Portuñol 🌀', icon: Sparkles },
    { id: 'dialogues', label: '🎙️ Situaciones BR 🎙️', icon: MessageSquare },
    { id: 'cognates', label: '👻 Falsos Amigos 👻', icon: Ghost },
    { id: 'pixel', label: '🎨 Píxel 8×8 🎨', icon: Palette },
    { id: 'test', label: '🏆 Test PT-BR 🏆', icon: Award },
    { id: 'pedagogy', label: '📚 Fonética & Método 📚', icon: Library },
    { id: 'dashboard', label: '📊 Dashboard 📊', icon: BarChart3 },
  ],
  de_es: [
    { id: 'checkin', label: '☀️ Tagesplan & 4 Säulen ☀️', icon: Sun },
    { id: 'roadmap', label: '🗺️ Lernpfad A2➔B2 🗺️', icon: Compass },
    { id: 'karaoke', label: '🎸 Indie Español 🎸', icon: Music },
    { id: 'dating', label: '☕ Café & Tandem ☕', icon: Coffee },
    { id: 'sprint', label: '⚡ 7-Wörter-Sprint ⚡', icon: Calendar },
    { id: 'grammar', label: '📖 Spanische Grammatik 📖', icon: BookOpen },
    { id: 'flashcards', label: '🗂️ Wortschatz SRS 🗂️', icon: Layers },
    { id: 'articles', label: '⚖️ Ser • Estar • Hay ⚖️', icon: Dices },
    { id: 'sentences', label: '🧱 Satzbau & Clíticos 🧱', icon: Puzzle },
    { id: 'yoda', label: '🌀 Subjuntivo-Labor 🌀', icon: Sparkles },
    { id: 'dialogues', label: '🎙️ Alltagssituationen 🎙️', icon: MessageSquare },
    { id: 'cognates', label: '👻 Falsche Freunde 👻', icon: Ghost },
    { id: 'pixel', label: '🎨 Pixel 8×8 🎨', icon: Palette },
    { id: 'test', label: '🏆 Diagnose-Test 🏆', icon: Award },
    { id: 'pedagogy', label: '📚 Methodik 📚', icon: Library },
    { id: 'dashboard', label: '📊 Dashboard 📊', icon: BarChart3 },
  ],
  en_de: [
    { id: 'checkin', label: '☀️ Daily & 4 Pillars ☀️', icon: Sun },
    { id: 'roadmap', label: '🗺️ B1/B2 Roadmap 🗺️', icon: Compass },
    { id: 'karaoke', label: '🎸 Indie Lyrics 🎸', icon: Music },
    { id: 'dating', label: '☕ Café & Tandem ☕', icon: Coffee },
    { id: 'sprint', label: '⚡ 7-Word Sprint ⚡', icon: Calendar },
    { id: 'grammar', label: '📖 A2 Grammar 📖', icon: BookOpen },
    { id: 'flashcards', label: '🗂️ SRS Lexicon 🗂️', icon: Layers },
    { id: 'articles', label: '🎲 Der • Die • Das 🎲', icon: Dices },
    { id: 'sentences', label: '🧱 V2 Syntax 🧱', icon: Puzzle },
    { id: 'yoda', label: '🪐 Yoda-Deutsch 🪐', icon: Sparkles },
    { id: 'dialogues', label: '🎙️ Dialogues 🎙️', icon: MessageSquare },
    { id: 'cognates', label: '👻 Grimm & False Friends 👻', icon: Ghost },
    { id: 'pixel', label: '🎨 8×8 Pixel 🎨', icon: Palette },
    { id: 'test', label: '🏆 A2 Test 🏆', icon: Award },
    { id: 'pedagogy', label: '📚 Pedagogy 📚', icon: Library },
    { id: 'dashboard', label: '📊 Dashboard 📊', icon: BarChart3 },
  ]
};

export default function Navigation({ activeTab, setActiveTab, edition = 'es_de' }) {
  const tabs = TABS_BY_EDITION[edition] || TABS_BY_EDITION.es_de;

  return (
    <nav className="bg-white/90 border-b border-stone-200 px-6 py-2 sticky top-[69px] z-40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex items-center justify-start overflow-x-auto gap-2 py-1 no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-stone-900 text-white font-semibold shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100 font-medium border border-transparent'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
