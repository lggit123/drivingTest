import { store } from './store.js';
import {
  buildOfficialMockExam,
  buildSprintMockExam,
  buildPracticeDeck,
  buildSignFlashQuiz
} from './quiz-engine.js';
import {
  renderHeader,
  renderHome,
  renderPractice,
  renderMockLanding,
  renderMockActive,
  renderMockResult,
  renderSignsView,
  renderSignsGridHtml,
  renderCheatsheet,
  renderGlossaryRowsHtml,
  renderNotebook
} from './render-views.js';
import { formatDuration, escapeHtml, biText } from './i18n.js';

const headerEl = document.getElementById('site-header');
const rootEl = document.getElementById('app-root');
const toastEl = document.getElementById('toast');
const modalRoot = document.getElementById('modal-root');
const importInput = document.getElementById('import-file-input');

const ui = {
  tab: 'home',         // 'home' | 'practice' | 'mock' | 'signs' | 'cheatsheet' | 'notebook'
  practice: null,      // active practice session
  lastPracticeOpts: null,
  mock: null,          // active or finished mock exam
  mockTimerId: null,
  signGroup: 'all',
  signSearch: '',
  signQuiz: null,
  cheatTab: 'numbers',
  glossSearch: '',
  noteTab: 'mistakes',
  modal: null,
  lastFocusedBeforeModal: null
};

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function syncDocumentLang() {
  const mode = store.getState().langMode;
  document.documentElement.lang = mode === 'ja' ? 'ja' : 'zh-CN';
}

function renderModal() {
  if (!modalRoot) return;
  if (!ui.modal) {
    modalRoot.innerHTML = '';
    return;
  }
  const langMode = store.getState().langMode;
  const m = ui.modal;
  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-dialog-title">
        <h3 id="modal-dialog-title" class="modal-title">${biText(m.titleJa, m.titleZh, langMode)}</h3>
        <div class="modal-body">
          ${langMode !== 'zh' ? `<div lang="ja">${escapeHtml(m.msgJa)}</div>` : ''}
          ${langMode !== 'ja' ? `<div lang="zh-CN" style="margin-top:${langMode === 'bi' ? '6px' : '0'};">${escapeHtml(m.msgZh)}</div>` : ''}
        </div>
        <div class="modal-actions">
          <button type="button" id="btn-modal-cancel" class="btn btn-secondary btn-sm" data-action="modal-cancel">
            ${biText('キャンセル', '取消', langMode)}
          </button>
          <button type="button" id="btn-modal-confirm" class="btn ${m.danger ? 'btn-danger' : 'btn-primary'} btn-sm" data-action="modal-confirm">
            ${biText(m.confirmJa, m.confirmZh, langMode)}
          </button>
        </div>
      </div>
    </div>
  `;
  requestAnimationFrame(() => {
    document.getElementById('btn-modal-confirm')?.focus();
  });
}

function openConfirmModal(opts) {
  ui.lastFocusedBeforeModal = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  ui.modal = opts;
  renderModal();
}

function closeConfirmModal() {
  const prev = ui.lastFocusedBeforeModal;
  ui.modal = null;
  ui.lastFocusedBeforeModal = null;
  renderModal();
  if (prev && prev.isConnected) {
    prev.focus();
  }
}

function stopMockTimer() {
  if (ui.mockTimerId) {
    clearInterval(ui.mockTimerId);
    ui.mockTimerId = null;
  }
}

function syncMockElapsed() {
  if (!ui.mock || ui.mock.submitted) return;
  ui.mock.elapsedSec = Math.max(0, Math.floor((Date.now() - ui.mock.startedAt) / 1000));
  const remaining = Math.max(0, ui.mock.timeLimitSec - ui.mock.elapsedSec);
  const timerNode = document.getElementById('exam-timer-display');
  if (timerNode) {
    timerNode.textContent = `⏱ ${formatDuration(remaining)}`;
    timerNode.classList.toggle('urgent', remaining <= 180);
  }
  if (remaining <= 0) {
    finishMockExam(true);
  }
}

function startMockTimer() {
  stopMockTimer();
  ui.mockTimerId = setInterval(syncMockElapsed, 1000);
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && ui.mock && !ui.mock.submitted) {
    syncMockElapsed();
  }
});

function finishMockExam(timeUp = false) {
  if (!ui.mock || ui.mock.submitted) return;
  stopMockTimer();
  closeConfirmModal();

  const exam = ui.mock;
  exam.elapsedSec = Math.min(
    exam.timeLimitSec,
    Math.max(0, Math.floor((Date.now() - exam.startedAt) / 1000))
  );

  let correct = 0;
  const categoryStats = {};
  const batchEntries = [];

  for (const q of exam.questions) {
    const ans = exam.answers[q.id];
    const isCorrect = ans === q.answer;
    if (isCorrect) correct++;

    if (!categoryStats[q.category]) {
      categoryStats[q.category] = { total: 0, correct: 0 };
    }
    categoryStats[q.category].total++;
    if (isCorrect) categoryStats[q.category].correct++;

    batchEntries.push({ qid: q.id, isCorrect });
  }

  store.recordAnswers(batchEntries);

  const passed = correct >= exam.passScore;
  const result = {
    total: exam.questions.length,
    correct,
    passed,
    durationSec: exam.elapsedSec,
    categoryStats
  };

  exam.submitted = true;
  exam.result = result;
  exam.reviewFilter = correct === exam.questions.length ? 'all' : 'wrong';

  store.saveExamResult(result);
  if (timeUp) {
    showToast('時間切れのため自動採点しました / 时间到，已自动交卷评分');
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startPractice(opts) {
  const deck = buildPracticeDeck(opts);
  ui.lastPracticeOpts = opts;
  ui.practice = {
    ...deck,
    index: 0,
    answersByIndex: {},
    peek: false,
    finished: false
  };
  ui.tab = 'practice';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startMock(mode) {
  stopMockTimer();
  closeConfirmModal();
  const examData = mode === '15' ? buildSprintMockExam() : buildOfficialMockExam();
  ui.mock = {
    ...examData,
    index: 0,
    answers: {},
    flags: new Set(),
    startedAt: Date.now(),
    elapsedSec: 0,
    peek: false,
    submitted: false,
    result: null,
    reviewFilter: 'wrong'
  };
  ui.tab = 'mock';
  startMockTimer();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
  syncDocumentLang();
  const langMode = store.getState().langMode;
  const navTab = ui.tab === 'practice' ? 'home' : ui.tab;
  headerEl.innerHTML = renderHeader(navTab, langMode);

  const isNarrow = ui.tab === 'practice' || (ui.tab === 'signs' && ui.signQuiz);
  rootEl.className = `main-container ${isNarrow ? 'narrow' : ''}`;

  if (ui.tab === 'home') {
    rootEl.innerHTML = renderHome(langMode);
  } else if (ui.tab === 'practice') {
    rootEl.innerHTML = renderPractice(ui.practice, langMode);
  } else if (ui.tab === 'mock') {
    if (!ui.mock) {
      rootEl.innerHTML = renderMockLanding(langMode);
    } else if (!ui.mock.submitted) {
      rootEl.innerHTML = renderMockActive(ui.mock, langMode);
    } else {
      rootEl.innerHTML = renderMockResult(ui.mock, langMode);
    }
  } else if (ui.tab === 'signs') {
    rootEl.innerHTML = renderSignsView(ui, langMode);
  } else if (ui.tab === 'cheatsheet') {
    rootEl.innerHTML = renderCheatsheet(ui, langMode);
  } else if (ui.tab === 'notebook') {
    rootEl.innerHTML = renderNotebook(ui, langMode);
  }
}

// Event Delegation for clicks
document.addEventListener('click', e => {
  // Backdrop click dismisses modal without blocking button clicks inside .modal-dialog
  if (e.target instanceof Element && e.target.classList.contains('modal-backdrop')) {
    closeConfirmModal();
    return;
  }

  const btn = e.target instanceof Element ? e.target.closest('[data-action]') : null;
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === 'modal-cancel') {
    closeConfirmModal();
    return;
  }

  if (action === 'modal-confirm') {
    const fn = ui.modal?.onConfirm;
    closeConfirmModal();
    if (typeof fn === 'function') fn();
    return;
  }

  if (action === 'set-lang') {
    store.setLangMode(btn.dataset.lang);
    render();
    renderModal();
    return;
  }

  if (action === 'nav') {
    const target = btn.dataset.tab;
    if (ui.tab === 'mock' && ui.mock && !ui.mock.submitted && target !== 'mock') {
      openConfirmModal({
        titleJa: '模擬試験を中断しますか？',
        titleZh: '确定退出当前模拟考试？',
        msgJa: '進行中の模擬試験の解答内容は破棄されます。',
        msgZh: '退出后，本次尚未交卷的模拟考作答进度将不会保存。',
        confirmJa: '中断して移動',
        confirmZh: '确认退出',
        danger: true,
        onConfirm: () => {
          stopMockTimer();
          ui.mock = null;
          ui.signQuiz = null;
          ui.tab = target;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
      return;
    }
    if (target === 'mock' && ui.mock && ui.mock.submitted) {
      ui.mock = null;
    }
    ui.signQuiz = null;
    ui.tab = target;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (action === 'start-practice') {
    startPractice({
      type: btn.dataset.type || 'all',
      categoryId: btn.dataset.category || null,
      order: 'shuffle'
    });
    return;
  }

  if (action === 'restart-practice') {
    if (ui.lastPracticeOpts) startPractice(ui.lastPracticeOpts);
    return;
  }

  if (action === 'practice-session-wrongs') {
    if (!ui.practice) return;
    const wrongQs = Object.values(ui.practice.answersByIndex || {})
      .filter(r => !r.correct)
      .map(r => r.question);
    ui.practice = {
      type: 'review-wrong',
      titleJa: '今回の誤答 集中復習',
      titleZh: '本次错题集中复盘',
      questions: wrongQs,
      index: 0,
      answersByIndex: {},
      peek: false,
      finished: false
    };
    render();
    return;
  }

  if (action === 'answer-practice') {
    if (!ui.practice || ui.practice.answersByIndex[ui.practice.index]) return;
    const val = btn.dataset.val === 'true';
    const q = ui.practice.questions[ui.practice.index];
    const correct = val === q.answer;
    ui.practice.answersByIndex[ui.practice.index] = {
      question: q,
      userAnswer: val,
      correct
    };
    store.recordAnswer(q.id, correct);
    render();
    return;
  }

  if (action === 'practice-next' || action === 'practice-skip') {
    if (!ui.practice) return;
    if (ui.practice.index + 1 < ui.practice.questions.length) {
      ui.practice.index += 1;
      ui.practice.peek = false;
    } else {
      ui.practice.finished = true;
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (action === 'practice-prev') {
    if (!ui.practice || ui.practice.index === 0) return;
    ui.practice.index -= 1;
    ui.practice.peek = false;
    render();
    return;
  }

  if (action === 'toggle-peek') {
    if (!ui.practice) return;
    ui.practice.peek = !ui.practice.peek;
    render();
    return;
  }

  if (action === 'toggle-bookmark') {
    const qid = btn.dataset.qid;
    const saved = store.toggleBookmark(qid);
    showToast(saved ? '★ お気に入りに保存しました / 已加入收藏夹' : 'お気に入りから外しました / 已取消收藏');
    render();
    return;
  }

  if (action === 'remove-mistake') {
    store.removeMistake(btn.dataset.qid);
    showToast('✓ 誤答ノートから外しました / 已移出错题本');
    render();
    return;
  }

  if (action === 'clear-mistakes') {
    openConfirmModal({
      titleJa: '誤答ノートをクリア',
      titleZh: '清空错题本',
      msgJa: '誤答ノートに登録されたすべての問題を消去しますか？',
      msgZh: '确定要清空错题本中的全部题目吗？',
      confirmJa: 'クリアする',
      confirmZh: '确认清空',
      danger: true,
      onConfirm: () => {
        store.clearMistakes();
        showToast('誤答ノートをクリアしました / 已清空错题本');
        render();
      }
    });
    return;
  }

  // Mock exam actions
  if (action === 'start-mock') {
    startMock(btn.dataset.mode || '50');
    return;
  }

  if (action === 'abort-mock') {
    openConfirmModal({
      titleJa: '模擬試験を中断してホームへ戻る',
      titleZh: '退出模拟考试并返回首页',
      msgJa: '進行中の模擬試験を終了してホーム画面に戻りますか？',
      msgZh: '确定要退出本次模拟考试并返回首页吗？',
      confirmJa: 'ホームへ戻る',
      confirmZh: '退出并返回首页',
      danger: true,
      onConfirm: () => {
        stopMockTimer();
        ui.mock = null;
        ui.tab = 'home';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    return;
  }

  if (action === 'answer-mock') {
    if (!ui.mock || ui.mock.submitted) return;
    const q = ui.mock.questions[ui.mock.index];
    ui.mock.answers[q.id] = btn.dataset.val === 'true';
    render();
    return;
  }

  if (action === 'mock-next') {
    if (!ui.mock || ui.mock.index + 1 >= ui.mock.questions.length) return;
    ui.mock.index += 1;
    ui.mock.peek = false;
    render();
    return;
  }

  if (action === 'mock-prev') {
    if (!ui.mock || ui.mock.index === 0) return;
    ui.mock.index -= 1;
    ui.mock.peek = false;
    render();
    return;
  }

  if (action === 'mock-jump') {
    if (!ui.mock) return;
    ui.mock.index = Number(btn.dataset.idx);
    ui.mock.peek = false;
    render();
    return;
  }

  if (action === 'toggle-mock-flag') {
    if (!ui.mock) return;
    const q = ui.mock.questions[ui.mock.index];
    if (ui.mock.flags.has(q.id)) ui.mock.flags.delete(q.id);
    else ui.mock.flags.add(q.id);
    render();
    return;
  }

  if (action === 'toggle-mock-peek') {
    if (!ui.mock) return;
    ui.mock.peek = !ui.mock.peek;
    render();
    return;
  }

  if (action === 'submit-mock') {
    if (!ui.mock || ui.mock.submitted) return;
    const unanswered = ui.mock.questions.length - Object.keys(ui.mock.answers).length;
    if (unanswered > 0) {
      openConfirmModal({
        titleJa: '未回答の問題があります',
        titleZh: '尚有未作答题目',
        msgJa: `未回答の問題が ${unanswered} 問あります。このまま提出して採点しますか？`,
        msgZh: `还有 ${unanswered} 题尚未作答（未答将按错误处理），确定现在交卷评分吗？`,
        confirmJa: '採点する',
        confirmZh: '确认交卷',
        danger: false,
        onConfirm: () => finishMockExam(false)
      });
      return;
    }
    finishMockExam(false);
    return;
  }

  if (action === 'set-review-filter') {
    if (!ui.mock) return;
    ui.mock.reviewFilter = btn.dataset.filter;
    render();
    return;
  }

  // Road signs & flash quiz
  if (action === 'set-sign-group') {
    ui.signGroup = btn.dataset.group;
    render();
    return;
  }

  if (action === 'start-sign-quiz') {
    ui.signQuiz = {
      items: buildSignFlashQuiz(12),
      index: 0,
      score: 0,
      pickedId: null
    };
    ui.tab = 'signs';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (action === 'close-sign-quiz') {
    ui.signQuiz = null;
    render();
    return;
  }

  if (action === 'pick-sign-choice') {
    if (!ui.signQuiz || ui.signQuiz.pickedId) return;
    const cur = ui.signQuiz.items[ui.signQuiz.index];
    ui.signQuiz.pickedId = btn.dataset.id;
    if (btn.dataset.id === cur.target.id) ui.signQuiz.score += 1;
    render();
    return;
  }

  if (action === 'next-sign-quiz') {
    if (!ui.signQuiz) return;
    ui.signQuiz.index += 1;
    ui.signQuiz.pickedId = null;
    render();
    return;
  }

  // Cheatsheet & Notebook subtabs
  if (action === 'set-cheat-tab') {
    ui.cheatTab = btn.dataset.sub;
    render();
    return;
  }

  if (action === 'set-note-tab') {
    ui.noteTab = btn.dataset.sub;
    render();
    return;
  }

  // Backup Export / Import / Reset
  if (action === 'export-data') {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gaimen-kirikae-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('バックアップを保存しました / 已导出进度备份');
    return;
  }

  if (action === 'import-data') {
    importInput.click();
    return;
  }

  if (action === 'reset-data') {
    openConfirmModal({
      titleJa: '学習データをリセット',
      titleZh: '重置全部学习数据',
      msgJa: 'すべての学習履歴・誤答ノート・模擬試験結果を完全にリセットしますか？',
      msgZh: '此操作将清除所有刷题进度、错题本、收藏夹和模拟考记录，且无法撤销。',
      confirmJa: 'リセットする',
      confirmZh: '确认重置',
      danger: true,
      onConfirm: () => {
        store.resetAll();
        showToast('学習データをリセットしました / 学习进度已重置');
        render();
      }
    });
  }
});

// CJK IME-safe live search: update only result containers without touching <input>
function applyLiveSearch(el) {
  const langMode = store.getState().langMode;
  if (el.dataset.action === 'search-signs') {
    ui.signSearch = el.value;
    const container = document.getElementById('signs-grid-container');
    if (container) {
      container.innerHTML = renderSignsGridHtml(ui.signGroup, ui.signSearch, langMode);
    }
  } else if (el.dataset.action === 'search-glossary') {
    ui.glossSearch = el.value;
    const tbody = document.getElementById('glossary-tbody');
    if (tbody) {
      tbody.innerHTML = renderGlossaryRowsHtml(ui.glossSearch, langMode);
    }
  }
}

document.addEventListener('input', e => {
  if (e.isComposing) return;
  const el = e.target;
  if (el instanceof HTMLInputElement && (el.dataset.action === 'search-signs' || el.dataset.action === 'search-glossary')) {
    applyLiveSearch(el);
  }
});

document.addEventListener('compositionend', e => {
  const el = e.target;
  if (el instanceof HTMLInputElement && (el.dataset.action === 'search-signs' || el.dataset.action === 'search-glossary')) {
    applyLiveSearch(el);
  }
});

// Import JSON file handler
importInput.addEventListener('change', async () => {
  const file = importInput.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    store.importJSON(text);
    showToast('学習データを復元しました / 已成功导入进度备份');
    render();
  } catch {
    showToast('ファイルの読み込みに失敗しました / 备份文件格式无效');
  } finally {
    importInput.value = '';
  }
});

// Keyboard shortcuts for snappy practice & mock exam navigation
document.addEventListener('keydown', e => {
  if (ui.modal) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeConfirmModal();
      return;
    }
    if (e.key === 'Tab') {
      const dialog = modalRoot?.querySelector('.modal-dialog');
      const focusables = dialog ? [...dialog.querySelectorAll('button:not([disabled])')] : [];
      if (focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    return;
  }

  // Never hijack browser shortcuts (Cmd/Ctrl/Alt combos)
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

  const key = e.key.toLowerCase();
  const isInteractiveFocused = Boolean(document.activeElement?.closest('button, a'));

  // Practice shortcuts
  if (ui.tab === 'practice' && ui.practice && !ui.practice.finished) {
    const q = ui.practice.questions[ui.practice.index];
    const hasAnswered = Boolean(ui.practice.answersByIndex[ui.practice.index]);

    if (!hasAnswered) {
      if (key === 'o' || key === 'arrowleft' || key === '1') {
        e.preventDefault();
        document.getElementById('btn-ans-true')?.click();
      } else if (key === 'x' || key === 'arrowright' || key === '2') {
        e.preventDefault();
        document.getElementById('btn-ans-false')?.click();
      }
    } else if ((key === 'enter' || key === ' ') && !isInteractiveFocused) {
      e.preventDefault();
      document.getElementById('btn-practice-next')?.click();
    }

    if (key === 'b' && q) {
      e.preventDefault();
      const saved = store.toggleBookmark(q.id);
      showToast(saved ? '★ お気に入りに保存しました / 已加入收藏夹' : 'お気に入りから外しました / 已取消收藏');
      render();
    } else if (key === 't' && store.getState().langMode !== 'bi') {
      e.preventDefault();
      ui.practice.peek = !ui.practice.peek;
      render();
    }
    return;
  }

  // Mock exam shortcuts
  if (ui.tab === 'mock' && ui.mock && !ui.mock.submitted) {
    const q = ui.mock.questions[ui.mock.index];
    if (key === 'o' || key === '1') {
      e.preventDefault();
      ui.mock.answers[q.id] = true;
      render();
    } else if (key === 'x' || key === '2') {
      e.preventDefault();
      ui.mock.answers[q.id] = false;
      render();
    } else if (key === 'arrowright' || (key === 'enter' && !isInteractiveFocused)) {
      e.preventDefault();
      if (ui.mock.index + 1 < ui.mock.questions.length) {
        ui.mock.index += 1;
        ui.mock.peek = false;
        render();
      }
    } else if (key === 'arrowleft') {
      e.preventDefault();
      if (ui.mock.index > 0) {
        ui.mock.index -= 1;
        ui.mock.peek = false;
        render();
      }
    } else if (key === 'f') {
      e.preventDefault();
      if (ui.mock.flags.has(q.id)) ui.mock.flags.delete(q.id);
      else ui.mock.flags.add(q.id);
      render();
    } else if (key === 't' && store.getState().langMode !== 'bi') {
      e.preventDefault();
      ui.mock.peek = !ui.mock.peek;
      render();
    }
  }
});

// Initial render
render();
