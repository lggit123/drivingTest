import { ALL_QUESTIONS, QUESTION_MAP } from '../data/questions/index.js';
import { CATEGORIES } from '../data/categories.js';
import { SIGNS } from '../data/signs.js';
import { store } from './store.js';

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 构建本番模擬試験（50問 / 30分 / 45問以上合格）
 * 按12个分类官方权重分层抽题，确保每次模拟考覆盖全部考点
 */
export function buildOfficialMockExam() {
  const selected = [];
  const state = store.getState();

  for (const cat of CATEGORIES) {
    const pool = ALL_QUESTIONS.filter(q => q.category === cat.id);
    // 稍微优先抽取未做过或曾经做错的题目，但保持随机感
    const unseenOrWrong = shuffle(pool.filter(q => {
      const h = state.history[q.id];
      return !h || !h.lastCorrect;
    }));
    const mastered = shuffle(pool.filter(q => {
      const h = state.history[q.id];
      return h && h.lastCorrect;
    }));

    const combined = [...unseenOrWrong, ...mastered];
    selected.push(...combined.slice(0, cat.weight));
  }

  return {
    mode: 'mock-50',
    titleJa: '本番模擬試験（50問・30分）',
    titleZh: '全真模拟考试（50题・30分钟）',
    questions: shuffle(selected),
    timeLimitSec: 30 * 60,
    passScore: 45
  };
}

/**
 * 构建快速冲刺模拟（15問 / 10分 / 14問以上合格）
 */
export function buildSprintMockExam() {
  const picked = shuffle(ALL_QUESTIONS).slice(0, 15);
  return {
    mode: 'mock-15',
    titleJa: 'ミニ模擬テスト（15問・10分）',
    titleZh: '速测小模拟（15题・10分钟）',
    questions: picked,
    timeLimitSec: 10 * 60,
    passScore: 14
  };
}

/**
 * 构建练习题组
 */
export function buildPracticeDeck(options = {}) {
  const { type = 'all', categoryId = null, order = 'shuffle', onlyUnseen = false } = options;
  const state = store.getState();
  let list = [];
  let titleJa = '総合練習';
  let titleZh = '综合刷题';

  if (type === 'category' && categoryId) {
    const cat = CATEGORIES.find(c => c.id === categoryId);
    list = ALL_QUESTIONS.filter(q => q.category === categoryId);
    titleJa = cat ? cat.ja : '分野別練習';
    titleZh = cat ? cat.zh : '分类练习';
  } else if (type === 'cnDiff') {
    list = ALL_QUESTIONS.filter(q => q.cnDiff);
    titleJa = '日中ルール相違 重点対策';
    titleZh = '中日交规差异专项';
  } else if (type === 'signs') {
    list = ALL_QUESTIONS.filter(q => Boolean(q.signId));
    titleJa = '標識・標示 実践問題';
    titleZh = '标志与标线专项';
  } else if (type === 'hard') {
    list = ALL_QUESTIONS.filter(q => q.difficulty >= 3);
    titleJa = 'ひっかけ・難問チャレンジ';
    titleZh = '高频陷阱・难题攻坚';
  } else if (type === 'mistakes') {
    list = state.mistakes.map(id => QUESTION_MAP[id]).filter(Boolean);
    titleJa = '誤答ノート復習';
    titleZh = '错题本攻坚';
  } else if (type === 'bookmarks') {
    list = state.bookmarks.map(id => QUESTION_MAP[id]).filter(Boolean);
    titleJa = 'お気に入り復習';
    titleZh = '收藏夹复习';
  } else {
    list = [...ALL_QUESTIONS];
    titleJa = `全${ALL_QUESTIONS.length}問 総合練習`;
    titleZh = `全${ALL_QUESTIONS.length}题 综合练习`;
  }

  if (onlyUnseen && type !== 'mistakes' && type !== 'bookmarks') {
    const unseen = list.filter(q => !state.history[q.id]);
    if (unseen.length > 0) list = unseen;
  }

  if (order === 'shuffle') {
    list = shuffle(list);
  }

  return {
    type,
    categoryId,
    titleJa,
    titleZh,
    questions: list
  };
}

/**
 * 构建标志快闪4选1测验（12道随机标志）
 */
export function buildSignFlashQuiz(count = 12) {
  const pool = shuffle(SIGNS).slice(0, Math.min(count, SIGNS.length));
  return pool.map(target => {
    // 优先从同组挑选干扰项，提高辨析训练价值
    const sameGroup = shuffle(SIGNS.filter(s => s.id !== target.id && s.group === target.group));
    const others = shuffle(SIGNS.filter(s => s.id !== target.id && s.group !== target.group));
    const distractors = [...sameGroup, ...others].slice(0, 3);
    const choices = shuffle([target, ...distractors]);
    return {
      target,
      choices
    };
  });
}
