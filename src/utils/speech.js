// Motor fonético híbrido multilingüe (Alemán / Italiano / Portugués Brasileño / Español):
// 1. Voz Neural IA (Google Neural TTS Stream natural para de, it, pt-BR y es-ES)
// 2. Síntesis local del navegador con priorización de voces Premium / Natural (de-DE, it-IT, pt-BR, es-ES) como respaldo.

const SUPPORTED_LANGS = ['de', 'it', 'pt', 'es'];

const LANG_CONFIG = {
  de: {
    ttsParam: 'de',
    bcp47: 'de-DE',
    preferredNames: ['Natural', 'Neural', 'Google', 'Premium', 'Katja', 'Anna', 'Markus', 'Yannick', 'Helena', 'Martin'],
  },
  it: {
    ttsParam: 'it',
    bcp47: 'it-IT',
    preferredNames: ['Natural', 'Neural', 'Google', 'Premium', 'Alice', 'Elsa', 'Isabella', 'Luca', 'Federica', 'Cosimo'],
  },
  pt: {
    ttsParam: 'pt-BR',
    bcp47: 'pt-BR',
    preferredNames: ['Natural', 'Neural', 'Google', 'Premium', 'Luciana', 'Francisca', 'Antonio', 'Fernanda', 'Felipe', 'Thalita'],
  },
  es: {
    ttsParam: 'es-ES',
    bcp47: 'es-ES',
    preferredNames: ['Natural', 'Neural', 'Google', 'Paulina', 'Monica', 'Mónica', 'Jorge', 'Juan', 'Diego', 'Helena', 'Laura'],
  },
};

class SpeechService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voicesByLang = { de: null, it: null, pt: null, es: null };
    this.rate = 0.9; // Velocidad pedagógica natural
    this.engine = 'neural'; // 'neural' | 'browser'
    this.defaultLang = 'de'; // 'de' | 'it' | 'pt' | 'es'
    this.currentAudio = null;
    this.audioCache = new Map();
    this.initVoices();
  }

  setDefaultTargetLang(lang) {
    const normalized = (lang || '').toLowerCase().split('-')[0];
    if (SUPPORTED_LANGS.includes(normalized)) {
      this.defaultLang = normalized;
    }
  }

  getDefaultTargetLang() {
    return this.defaultLang || 'de';
  }

  initVoices() {
    if (!this.synth) return;

    const findVoices = () => {
      const voices = this.synth.getVoices();
      if (!voices || voices.length === 0) return;

      // Alemán (de-DE)
      this.voicesByLang.de =
        voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith('de') &&
            LANG_CONFIG.de.preferredNames.some((name) => v.name.includes(name))
        ) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('de')) ||
        null;

      // Italiano (it-IT)
      this.voicesByLang.it =
        voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith('it') &&
            LANG_CONFIG.it.preferredNames.some((name) => v.name.includes(name))
        ) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('it')) ||
        null;

      // Portugués Brasileño priorizando pt-BR sobre pt-PT
      this.voicesByLang.pt =
        voices.find(
          (v) =>
            v.lang.toLowerCase().replace('_', '-').startsWith('pt-br') &&
            LANG_CONFIG.pt.preferredNames.some((name) => v.name.includes(name))
        ) ||
        voices.find((v) => v.lang.toLowerCase().replace('_', '-').startsWith('pt-br')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('pt')) ||
        null;

      // Español (es-ES / es-MX)
      this.voicesByLang.es =
        voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith('es') &&
            LANG_CONFIG.es.preferredNames.some((name) => v.name.includes(name))
        ) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('es')) ||
        null;
    };

    findVoices();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = findVoices;
    }
  }

  cleanText(text) {
    if (!text) return '';
    return String(text)
      .replace(/\[.*?\]/g, '')
      .replace(/\(.*?\)/g, '')
      .replace(/[¡¿]/g, '')
      .replace(/[*_#~`]/g, '')
      .replace(/___+/g, '')
      .replace(/👉|⭐|🔑|📌|💡|👻|❤️|🎸|⚡|☀️|🏆|🇩🇪|🇮🇹|🇧🇷|🇵🇹|🇪🇸|🇬🇧/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  detectLanguage(text) {
    const fallback = this.defaultLang || 'de';
    if (!text) return fallback;

    // Si estamos en una edición de italiano o portugués, priorizar el idioma meta salvo marcas claras de español
    if (/[¿¡ñ]/i.test(text)) return 'es';
    if (/[äöüß]/i.test(text)) return 'de';
    if (/[ãõçêôâ]/i.test(text)) return 'pt';
    if (/[àèìòù]/i.test(text) && fallback === 'it') return 'it';

    // Si el idioma activo es italiano o portugués, el contenido reproducido por botones de audio es casi siempre en la lengua meta
    if (fallback === 'it' || fallback === 'pt') {
      return fallback;
    }

    const words = text.toLowerCase().match(/[a-záéíóúü]+/g) || [];
    if (words.length === 0) return fallback;

    const esTokens = new Set([
      'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'al', 'del', 'de', 'en', 'y', 'o',
      'que', 'por', 'para', 'con', 'es', 'son', 'fue', 'era', 'esta', 'están', 'estoy', 'estás', 'hay',
      'no', 'sí', 'hombre', 'perro', 'mujer', 'este', 'esto', 'mi', 'mis', 'tu', 'tus', 'su', 'sus',
      'nuestro', 'nuestra', 'como', 'cuando', 'donde', 'porque', 'pero', 'tengo', 'tiene', 'tienen',
      'hola', 'gracias', 'buenos', 'días', 'mucho', 'también', 'aquí', 'solo', 'lo', 'le', 'les', 'se'
    ]);

    const deTokens = new Set([
      'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
      'und', 'oder', 'aber', 'denn', 'weil', 'dass', 'in', 'im', 'an', 'am', 'auf', 'mit', 'von',
      'zu', 'zur', 'zum', 'bei', 'beim', 'nach', 'aus', 'ist', 'sind', 'war', 'waren', 'nicht',
      'kein', 'keine', 'ich', 'du', 'er', 'sie', 'wir', 'ihr', 'man', 'mein', 'dein', 'sein',
      'wer', 'wen', 'wem', 'wie', 'was', 'wo', 'warum', 'sehr', 'auch', 'haben', 'hat', 'hallo', 'danke', 'bitte'
    ]);

    let esScore = 0;
    let deScore = 0;

    for (const w of words) {
      if (esTokens.has(w)) esScore += 2;
      if (deTokens.has(w)) deScore += 2;
    }

    if (esScore === deScore) return fallback;
    return esScore > deScore ? 'es' : 'de';
  }

  normalizeLangCode(lang) {
    if (!lang) return this.defaultLang || 'de';
    const base = lang.toLowerCase().split('-')[0];
    return SUPPORTED_LANGS.includes(base) ? base : this.defaultLang || 'de';
  }

  speak(text, customRate = null, forcedLang = null) {
    const clean = this.cleanText(text);
    if (!clean) return;

    // Detener cualquier audio previo
    this.cancel();

    const targetRate = customRate || this.rate;
    const targetLang = forcedLang
      ? this.normalizeLangCode(forcedLang)
      : this.detectLanguage(text);
    const cfg = LANG_CONFIG[targetLang] || LANG_CONFIG.de;

    // Si el motor es 'neural', reproducimos el stream de voz natural IA en el idioma correspondiente
    if (this.engine === 'neural') {
      try {
        const encoded = encodeURIComponent(clean.slice(0, 200));
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${cfg.ttsParam}&client=tw-ob&q=${encoded}`;

        let audio = this.audioCache.get(url);
        if (!audio) {
          audio = new Audio(url);
          this.audioCache.set(url, audio);
        }

        audio.playbackRate = targetRate;
        audio.currentTime = 0;
        this.currentAudio = audio;

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Fallback a síntesis local del navegador:', err);
            this.speakWithBrowserSynth(clean, targetRate, targetLang);
          });
        }
        return;
      } catch (e) {
        console.warn('Fallo en Audio Neural, usando síntesis local:', e);
      }
    }

    // Fallback a síntesis del navegador
    this.speakWithBrowserSynth(clean, targetRate, targetLang);
  }

  speakWithBrowserSynth(text, rate, targetLang = 'de') {
    if (!this.synth) return;

    const normalized = this.normalizeLangCode(targetLang);
    const cfg = LANG_CONFIG[normalized] || LANG_CONFIG.de;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = cfg.bcp47;
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const chosenVoice = this.voicesByLang[normalized];
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    this.synth.speak(utterance);
  }

  cancel() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (this.synth) {
      this.synth.cancel();
    }
  }

  setRate(newRate) {
    this.rate = newRate;
    if (this.currentAudio) {
      this.currentAudio.playbackRate = newRate;
    }
  }

  setEngine(mode) {
    if (mode === 'neural' || mode === 'browser') {
      this.engine = mode;
    }
  }

  getEngine() {
    return this.engine;
  }
}

export const speechService = new SpeechService();
