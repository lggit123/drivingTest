import { ALL_QUESTIONS } from '../data/questions/index.js';
import { CATEGORIES } from '../data/categories.js';

const STORAGE_KEY = 'gaimen_kirikae_studio_v1';

const DEFAULT_STATE = {
  langMode: 'bi', // 'bi' | 'ja' | 'zh'
  history: {},    // { [id]: { attempts, correct, wrong, lastCorrect, updatedAt } }
  mistakes: [],   // question ids currently in mistake notebook
  bookmarks: [],  // starred question ids
  exams: []       // recent mock exam summaries
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      history: parsed.history || {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      exams: Array.isArray(parsed.exams) ? parsed.exams : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/private mode errors gracefully
  }
  listeners.forEach(fn => fn(state));
}

export const store = {
  getState() {
    return state;
  },

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  setLangMode(mode) {
    if (!['bi', 'ja', 'zh'].includes(mode)) return;
    state.langMode = mode;
    persist();
  },

  recordAnswer(qid, isCorrect) {
    const prev = state.history[qid] || { attempts: 0, correct: 0, wrong: 0, lastCorrect: null, updatedAt: 0 };
    state.history[qid] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      lastCorrect: isCorrect,
      updatedAt: Date.now()
    };

    if (!isCorrect) {
      if (!state.mistakes.includes(qid)) {
        state.mistakes.unshift(qid);
      }
    }
    persist();
  },

  removeMistake(qid) {
    state.mistakes = state.mistakes.filter(id => id !== qid);
    persist();
  },

  clearMistakes() {
    state.mistakes = [];
    persist();
  },

  toggleBookmark(qid) {
    if (state.bookmarks.includes(qid)) {
      state.bookmarks = state.bookmarks.filter(id => id !== qid);
    } else {
      state.bookmarks.unshift(qid);
    }
    persist();
    return state.bookmarks.includes(qid);
  },

  isBookmarked(qid) {
    return state.bookmarks.includes(qid);
  },

  isMistake(qid) {
    return state.mistakes.includes(qid);
  },

  saveExamResult(result) {
    state.exams.unshift({
      id: `EX-${Date.now()}`,
      date: new Date().toISOString(),
      ...result
    });
    if (state.exams.length > 30) {
      state.exams = state.exams.slice(0, 30);
    }
    persist();
  },

  getOverallStats() {
    const total = ALL_QUESTIONS.length;
    let answered = 0;
    let mastered = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;

    for (const q of ALL_QUESTIONS) {
      const h = state.history[q.id];
      if (h && h.attempts > 0) {
        answered++;
        if (h.lastCorrect) mastered++;
        totalAttempts += h.attempts;
        totalCorrect += h.correct;
      }
    }

    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const passedExams = state.exams.filter(e => e.passed && e.total === 50).length;
    const totalFullExams = state.exams.filter(e => e.total === 50).length;

    return {
      total,
      answered,
      mastered,
      accuracy,
      mistakeCount: state.mistakes.length,
      bookmarkCount: state.bookmarks.length,
      passedExams,
      totalFullExams
    };
  },

  getCategoryStats(catId) {
    const qs = ALL_QUESTIONS.filter(q => q.category === catId);
    let answered = 0;
    let mastered = 0;
    let mistakes = 0;
    for (const q of qs) {
      const h = state.history[q.id];
      if (h && h.attempts > 0) {
        answered++;
        if (h.lastCorrect) mastered++;
      }
      if (state.mistakes.includes(q.id)) mistakes++;
    }
    return {
      total: qs.length,
      answered,
      mastered,
      mistakes,
      pct: qs.length > 0 ? Math.round((mastered / qs.length) * 100) : 0
    };
  },

  getAllCategoryStats() {
    return CATEGORIES.map(cat => ({
      ...cat,
      stats: this.getCategoryStats(cat.id)
    }));
  },

  exportJSON() {
    return JSON.stringify(state, null, 2);
  },

  importJSON(raw) {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || typeof parsed.history !== 'object') {
      throw new Error('Invalid backup format');
    }
    state = {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      history: parsed.history || {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      exams: Array.isArray(parsed.exams) ? parsed.exams : []
    };
    persist();
  },

  resetAll() {
    const langMode = state.langMode;
    state = { ...structuredClone(DEFAULT_STATE), langMode };
    persist();
  }
};
