import { grammarTopics } from '../grammar';
import { vocabularyList, vocabularyCategories } from '../vocabulary';
import { dailySprintsData } from '../dailySprint';
import { sentencePuzzles } from '../sentenceBuilder';
import { yodaQuotesList, yodaHistoryStory } from '../yodaQuotes';
import { dialoguesData } from '../dialogues';
import { cognatesData } from '../cognates';
import { datingScenarios } from '../datingGame';
import { indieSongs } from '../indieSongs';
import { a2DiagnosticTest } from '../tests';
import { curriculumRoadmap, cefrMilestones } from '../curriculumRoadmap';
import { pedagogyArticles } from '../pedagogy';
import { pixelPuzzles } from '../pixelPuzzles';

// Import edition datasets
import * as deEs from './de_esData';
import * as enDe from './en_deData';
import * as esIt from './es_itData';
import * as esPt from './es_ptData';

export const getEditionData = (edition = 'es_de') => {
  if (edition === 'es_it') {
    return {
      pillars: esIt.esItPillars,
      grammarTopics: esIt.esItGrammarTopics,
      articleOrSerEstarList: esIt.esItArticleGameList,
      vocabularyCategories: esIt.esItVocabularyCategories,
      vocabularyList: esIt.esItVocabularyList,
      dailySprints: esIt.esItDailySprints,
      sentencePuzzles: esIt.esItSentencePuzzles,
      yodaStory: esIt.esItSyntaxStory,
      yodaQuotes: esIt.esItSyntaxQuotesList,
      dialogues: esIt.esItDialogues,
      cognates: esIt.esItCognates,
      pixelPuzzles: esIt.esItPixelPuzzles,
      datingScenarios: esIt.esItDatingScenarios,
      indieSongs: esIt.esItIndieSongs,
      diagnosticTest: esIt.esItDiagnosticTest,
      roadmap: esIt.esItRoadmap,
      cefrMilestones: esIt.esItCefrMilestones,
      pedagogy: esIt.esItPedagogyArticles,
      targetLanguage: 'it',
    };
  }

  if (edition === 'es_pt') {
    return {
      pillars: esPt.esPtPillars,
      grammarTopics: esPt.esPtGrammarTopics,
      articleOrSerEstarList: esPt.esPtArticleGameList,
      vocabularyCategories: esPt.esPtVocabularyCategories,
      vocabularyList: esPt.esPtVocabularyList,
      dailySprints: esPt.esPtDailySprints,
      sentencePuzzles: esPt.esPtSentencePuzzles,
      yodaStory: esPt.esPtSyntaxStory,
      yodaQuotes: esPt.esPtSyntaxQuotesList,
      dialogues: esPt.esPtDialogues,
      cognates: esPt.esPtCognates,
      pixelPuzzles: esPt.esPtPixelPuzzles,
      datingScenarios: esPt.esPtDatingScenarios,
      indieSongs: esPt.esPtIndieSongs,
      diagnosticTest: esPt.esPtDiagnosticTest,
      roadmap: esPt.esPtRoadmap,
      cefrMilestones: esPt.esPtCefrMilestones,
      pedagogy: esPt.esPtPedagogyArticles,
      targetLanguage: 'pt',
    };
  }

  if (edition === 'de_es') {
    return {
      pillars: deEs.deEsPillars,
      grammarTopics: deEs.deEsGrammarTopics,
      articleOrSerEstarList: deEs.deEsSerEstarGameList,
      vocabularyCategories: deEs.deEsVocabularyCategories,
      vocabularyList: deEs.deEsVocabularyList,
      dailySprints: deEs.deEsDailySprints,
      sentencePuzzles: deEs.deEsSentencePuzzles,
      yodaStory: deEs.deEsSubjuntivoStory,
      yodaQuotes: deEs.deEsSubjuntivoQuotesList,
      dialogues: deEs.deEsDialogues,
      cognates: deEs.deEsCognates,
      pixelPuzzles,
      datingScenarios: deEs.deEsDatingScenarios,
      indieSongs: deEs.deEsIndieSongs,
      diagnosticTest: deEs.deEsDiagnosticTest,
      roadmap: deEs.deEsRoadmap,
      cefrMilestones: deEs.deEsCefrMilestones,
      pedagogy: deEs.deEsPedagogyArticles,
      targetLanguage: 'es',
    };
  }

  if (edition === 'en_de') {
    return {
      pillars: enDe.enDePillars,
      grammarTopics: enDe.enDeGrammarTopics,
      articleOrSerEstarList: enDe.enDeVocabularyList,
      vocabularyCategories: enDe.enDeVocabularyCategories,
      vocabularyList: enDe.enDeVocabularyList,
      dailySprints: enDe.enDeDailySprints,
      sentencePuzzles: enDe.enDeSentencePuzzles,
      yodaStory: enDe.enDeYodaStory,
      yodaQuotes: enDe.enDeYodaQuotesList,
      dialogues: enDe.enDeDialogues,
      cognates: enDe.enDeCognates,
      pixelPuzzles,
      datingScenarios: enDe.enDeDatingScenarios,
      indieSongs: enDe.enDeIndieSongs,
      diagnosticTest: enDe.enDeDiagnosticTest,
      roadmap: enDe.enDeRoadmap,
      cefrMilestones: enDe.enDeCefrMilestones,
      pedagogy: enDe.enDePedagogyArticles,
      targetLanguage: 'de',
    };
  }

  // Default: es_de (Aprender alemán desde el español)
  return {
    pillars: null, // usa los 4 pilares nativos en español
    grammarTopics,
    articleOrSerEstarList: vocabularyList,
    vocabularyCategories,
    vocabularyList,
    dailySprints: dailySprintsData,
    sentencePuzzles,
    yodaStory: yodaHistoryStory,
    yodaQuotes: yodaQuotesList,
    dialogues: dialoguesData,
    cognates: cognatesData,
    pixelPuzzles,
    datingScenarios,
    indieSongs,
    diagnosticTest: a2DiagnosticTest,
    roadmap: curriculumRoadmap,
    cefrMilestones,
    pedagogy: pedagogyArticles,
    targetLanguage: 'de',
  };
};
