import { ALL_QUESTIONS, QUESTION_MAP } from '../data/questions/index.js';
import { CATEGORIES } from '../data/categories.js';

const STORAGE_KEY = 'gaimen_kirikae_studio_v1';
const VALID_LANG_MODES = new Set(['bi', 'ja', 'zh']);

const DEFAULT_STATE = {
  langMode: 'bi', // 'bi' | 'ja' | 'zh'
  history: {},    // { [id]: { attempts, correct, wrong, lastCorrect, updatedAt } }
  mistakes: [],   // question ids currently in mistake notebook
  bookmarks: [],  // starred question ids
  exams: []       // recent mock exam summaries
};

function isPlainObject(val) {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

/**
 * 厳格な状態サニタイズ（破損データ・不正JSONインポートによるXSSやクラッシュを防止）
 */
function normalizeState(raw) {
  const clean = structuredClone(DEFAULT_STATE);
  if (!isPlainObject(raw)) return clean;

  if (typeof raw.langMode === 'string' && VALID_LANG_MODES.has(raw.langMode)) {
    clean.langMode = raw.langMode;
  }

  if (isPlainObject(raw.history)) {
    for (const [qid, entry] of Object.entries(raw.history)) {
      if (!QUESTION_MAP[qid] || !isPlainObject(entry)) continue;
      const attempts = Math.max(0, Math.floor(Number(entry.attempts) || 0));
      const correct = Math.max(0, Math.min(attempts, Math.floor(Number(entry.correct) || 0)));
      const wrong = Math.max(0, Math.min(attempts, Math.floor(Number(entry.wrong) || 0)));
      const lastCorrect = typeof entry.lastCorrect === 'boolean' ? entry.lastCorrect : null;
      const updatedAt = Number.isFinite(Number(entry.updatedAt)) ? Number(entry.updatedAt) : 0;
      clean.history[qid] = { attempts, correct, wrong, lastCorrect, updatedAt };
    }
  }

  if (Array.isArray(raw.mistakes)) {
    clean.mistakes = [...new Set(raw.mistakes.filter(id => typeof id === 'string' && Boolean(QUESTION_MAP[id])))];
  }

  if (Array.isArray(raw.bookmarks)) {
    clean.bookmarks = [...new Set(raw.bookmarks.filter(id => typeof id === 'string' && Boolean(QUESTION_MAP[id])))];
  }

  if (Array.isArray(raw.exams)) {
    clean.exams = raw.exams
      .filter(e => isPlainObject(e) && Number(e.total) > 0)
      .slice(0, 30)
      .map((e, idx) => {
        const total = Math.max(1, Math.floor(Number(e.total)));
        const correct = Math.max(0, Math.min(total, Math.floor(Number(e.correct) || 0)));
        const durationSec = Math.max(0, Math.floor(Number(e.durationSec) || 0));
        const passed = Boolean(e.passed);
        const dateVal = typeof e.date === 'string' && !Number.isNaN(Date.parse(e.date))
          ? e.date
          : new Date().toISOString();
        return {
          id: typeof e.id === 'string' ? e.id.slice(0, 40) : `EX-${idx}`,
          date: dateVal,
          total,
          correct,
          passed,
          durationSec
        };
      });
  }

  return clean;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return normalizeState(JSON.parse(raw));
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

function applyAnswerInPlace(qid, isCorrect) {
  if (!QUESTION_MAP[qid]) return;
  const prev = state.history[qid] || { attempts: 0, correct: 0, wrong: 0, lastCorrect: null, updatedAt: 0 };
  state.history[qid] = {
    attempts: prev.attempts + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    wrong: prev.wrong + (isCorrect ? 0 : 1),
    lastCorrect: isCorrect,
    updatedAt: Date.now()
  };

  if (!isCorrect && !state.mistakes.includes(qid)) {
    state.mistakes.unshift(qid);
  }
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
    if (!VALID_LANG_MODES.has(mode)) return;
    state.langMode = mode;
    persist();
  },

  recordAnswer(qid, isCorrect) {
    applyAnswerInPlace(qid, isCorrect);
    persist();
  },

  recordAnswers(entries) {
    if (!Array.isArray(entries) || entries.length === 0) return;
    for (const { qid, isCorrect } of entries) {
      applyAnswerInPlace(qid, isCorrect);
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
    if (!QUESTION_MAP[qid]) return false;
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
      total: result.total,
      correct: result.correct,
      passed: result.passed,
      durationSec: result.durationSec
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
    const validMistakeCount = state.mistakes.filter(id => Boolean(QUESTION_MAP[id])).length;
    const validBookmarkCount = state.bookmarks.filter(id => Boolean(QUESTION_MAP[id])).length;

    return {
      total,
      answered,
      mastered,
      accuracy,
      mistakeCount: validMistakeCount,
      bookmarkCount: validBookmarkCount,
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
    if (!isPlainObject(parsed) || !isPlainObject(parsed.history)) {
      throw new Error('Invalid backup format');
    }
    state = normalizeState(parsed);
    persist();
  },

  resetAll() {
    const langMode = state.langMode;
    state = { ...structuredClone(DEFAULT_STATE), langMode };
    persist();
  }
};
