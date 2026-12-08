import { CATEGORIES, CATEGORY_MAP } from '../data/categories.js';
import { ALL_QUESTIONS, QUESTION_MAP } from '../data/questions/index.js';
import { SIGNS, SIGN_GROUPS, SIGN_MAP } from '../data/signs.js';
import { KEY_NUMBERS, CN_JP_DIFFS, GLOSSARY_TERMS, EXAM_GUIDE } from '../data/glossary.js';
import { store } from './store.js';
import { escapeHtml, renderBilingualBlock, biText, uiLabel, formatDuration } from './i18n.js';

export function renderHeader(activeTab, langMode) {
  const stats = store.getOverallStats();
  const navItems = [
    { id: 'home', ja: '練習', zh: '练习' },
    { id: 'mock', ja: '模擬試験', zh: '模拟考' },
    { id: 'signs', ja: '標識図鑑', zh: '标志图鉴' },
    { id: 'cheatsheet', ja: '速査・ガイド', zh: '速查指南' },
    { id: 'notebook', ja: '誤答・記録', zh: '错题记录', badge: stats.mistakeCount }
  ];

  const brandSub = langMode === 'ja'
    ? '50問新制・日中バイリンガル問題集'
    : langMode === 'zh'
    ? '50题新制 · 中日双语题库'
    : '50問新制 · 日中双语题库';

  return `
    <div class="header-inner">
      <button type="button" class="brand" data-action="nav" data-tab="home" id="btn-brand-home">
        <span class="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/>
            <circle cx="12" cy="12" r="2.2"/>
            <line x1="12" y1="3" x2="12" y2="9.8"/>
            <line x1="4.5" y1="15.5" x2="9.9" y2="13.1"/>
            <line x1="19.5" y1="15.5" x2="14.1" y2="13.1"/>
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-title">${langMode === 'zh' ? '外免切替 知识确认' : '外免切替 知識確認'}</span>
          <span class="brand-sub">${brandSub}</span>
        </span>
      </button>

      <nav class="primary-nav" aria-label="Main navigation">
        ${navItems.map(item => `
          <button type="button"
            id="nav-${item.id}"
            class="nav-btn ${activeTab === item.id ? 'active' : ''}"
            ${activeTab === item.id ? 'aria-current="page"' : ''}
            data-action="nav"
            data-tab="${item.id}">
            <span>${langMode === 'zh' ? item.zh : item.ja}</span>
            ${item.badge > 0 ? `<span class="nav-badge">${item.badge}</span>` : ''}
          </button>
        `).join('')}
      </nav>

      <div class="lang-switcher" role="group" aria-label="Language display mode">
        <button type="button" id="lang-bi" class="lang-btn ${langMode === 'bi' ? 'active' : ''}" aria-pressed="${langMode === 'bi'}" data-action="set-lang" data-lang="bi">日中</button>
        <button type="button" id="lang-ja" class="lang-btn ${langMode === 'ja' ? 'active' : ''}" aria-pressed="${langMode === 'ja'}" data-action="set-lang" data-lang="ja">日本語</button>
        <button type="button" id="lang-zh" class="lang-btn ${langMode === 'zh' ? 'active' : ''}" aria-pressed="${langMode === 'zh'}" data-action="set-lang" data-lang="zh">中文</button>
      </div>
    </div>
  `;
}

export function renderHome(langMode) {
  const stats = store.getOverallStats();
  const catStats = store.getAllCategoryStats();
  const cnDiffCount = ALL_QUESTIONS.filter(q => q.cnDiff).length;
  const signQCount = ALL_QUESTIONS.filter(q => Boolean(q.signId)).length;
  const hardCount = ALL_QUESTIONS.filter(q => q.difficulty >= 3).length;

  return `
    <section class="hero-panel">
      <div>
        <span class="hero-eyebrow">${uiLabel('2025年10月改正 50問・90%合格基準対応', '适配2025年10月新制 50题・90%合格标准', langMode)}</span>
        <h1 class="hero-heading">${biText('外免切替 知識確認 対策スタジオ', '日本外免切替 笔试练习工具', langMode)}</h1>
        <p class="hero-desc">
          ${langMode === 'ja'
            ? `日本の道路交通法に基づく全${stats.total}問の日中バイリンガル正誤問題と${SIGNS.length}種の道路標識図鑑を収録。本番と同じ50問・30分・45問正解基準の模擬試験で一発合格を目指せます。`
            : langMode === 'zh'
            ? `收录基于日本最新《道路交通法》的 ${stats.total} 道日中双语正误真题风格题库与 ${SIGNS.length} 种道路标志SVG图鉴，完全还原 50 题・30 分钟・45 题合格的全真模拟考试。`
            : `全${stats.total}問の日中双语正误题库 + ${SIGNS.length}种道路标志SVG图鉴，严格对照「50問・30分・45問以上合格（90%）」新制，助你系统攻克中日交规差异与高频陷阱。`}
        </p>
        <div class="hero-actions">
          <button type="button" id="btn-start-mock-50" class="btn btn-primary" data-action="start-mock" data-mode="50">
            ${biText('50問 本番模擬を開始', '开始50题全真模拟', langMode)}
          </button>
          <button type="button" id="btn-start-all-practice" class="btn btn-secondary" data-action="start-practice" data-type="all">
            ${biText(`全${stats.total}問 ランダム練習`, `全${stats.total}题随机刷题`, langMode)}
          </button>
          <button type="button" id="btn-start-mock-15" class="btn btn-secondary" data-action="start-mock" data-mode="15">
            ${biText('15問ミニ模擬', '15题速测', langMode)}
          </button>
        </div>
      </div>

      <div class="hero-metrics">
        <div class="metric-box">
          <div class="metric-value accent">${stats.answered} / ${stats.total}</div>
          <div class="metric-label">${uiLabel('解答済み', '已刷题数', langMode)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-value good">${stats.accuracy}%</div>
          <div class="metric-label">${uiLabel('正答率', '累计正确率', langMode)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-value">${stats.mistakeCount}</div>
          <div class="metric-label">${uiLabel('誤答ノート', '待攻克错题', langMode)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-value">${stats.passedExams} / ${stats.totalFullExams}</div>
          <div class="metric-label">${uiLabel('50問模擬合格', '50题模拟合格', langMode)}</div>
        </div>
      </div>
    </section>

    <div class="section-header">
      <div>
        <h2 class="section-title">${biText('重点テーマ別ドリル', '高频专项突破', langMode)}</h2>
      </div>
    </div>

    <div class="special-decks">
      <button type="button" class="deck-card" id="deck-cndiff" data-action="start-practice" data-type="cnDiff">
        <span class="deck-tag warn">${uiLabel('最重要・差違対策', '中国驾照必刷', langMode)}</span>
        <div class="deck-title">${biText('日中ルール相違 重点問題', '中日交规核心差异专项', langMode)}</div>
        <div class="deck-meta">
          <span>${cnDiffCount} ${langMode === 'zh' ? '题' : '問'}</span>
          <span>→</span>
        </div>
      </button>

      <button type="button" class="deck-card" id="deck-signs" data-action="start-practice" data-type="signs">
        <span class="deck-tag">${uiLabel('イラスト・標識', '看图辨标志', langMode)}</span>
        <div class="deck-title">${biText('標識・標示 実践ドリル', '道路标志与标线专项', langMode)}</div>
        <div class="deck-meta">
          <span>${signQCount} ${langMode === 'zh' ? '题' : '問'}</span>
          <span>→</span>
        </div>
      </button>

      <button type="button" class="deck-card" id="deck-hard" data-action="start-practice" data-type="hard">
        <span class="deck-tag danger">${uiLabel('ひっかけ対策', '避坑提分', langMode)}</span>
        <div class="deck-title">${biText('ひっかけ・難問チャレンジ', '高频陷阱难题攻坚', langMode)}</div>
        <div class="deck-meta">
          <span>${hardCount} ${langMode === 'zh' ? '题' : '問'}</span>
          <span>→</span>
        </div>
      </button>

      <button type="button" class="deck-card" id="deck-mistakes" data-action="${stats.mistakeCount > 0 ? 'start-practice' : 'nav'}" data-type="mistakes" data-tab="signs">
        <span class="deck-tag ${stats.mistakeCount > 0 ? 'danger' : ''}">${stats.mistakeCount > 0 ? uiLabel('弱点克服', '精准复盘', langMode) : uiLabel('図鑑クイズ', '标志速记', langMode)}</span>
        <div class="deck-title">
          ${stats.mistakeCount > 0
            ? biText('誤答ノートを一気に復習', '错题本集中攻坚', langMode)
            : biText('道路標識図鑑・4択テスト', '道路标志图鉴与快闪测验', langMode)}
        </div>
        <div class="deck-meta">
          <span>${stats.mistakeCount > 0 ? `${stats.mistakeCount} ${langMode === 'zh' ? '题待复习' : '問'}` : `${SIGNS.length} ${langMode === 'zh' ? '种标志' : '種'}`}</span>
          <span>→</span>
        </div>
      </button>
    </div>

    <div class="section-header">
      <div>
        <h2 class="section-title">${biText(`分野別練習（全12分野・${stats.total}問）`, `12大考点分类练习（全${stats.total}题）`, langMode)}</h2>
        <p class="section-subtitle">${uiLabel('各分野をクリックして即座に練習を開始できます（解説・日中対訳つき）', '点击任意考点分类立即开始刷题，每题均配精准中日双语解析', langMode)}</p>
      </div>
    </div>

    <div class="category-grid">
      ${catStats.map(cat => `
        <button type="button" class="cat-card" id="cat-${cat.id}" data-action="start-practice" data-type="category" data-category="${cat.id}">
          <div class="cat-top">
            <span class="cat-num">${cat.code}</span>
            <span class="cat-count">${cat.stats.mastered} / ${cat.stats.total}</span>
          </div>
          <div>
            ${langMode !== 'zh' ? `<div class="cat-name-ja" lang="ja">${escapeHtml(cat.ja)}</div>` : ''}
            ${langMode !== 'ja' ? `<div class="cat-name-zh" lang="zh-CN" ${langMode === 'zh' ? 'style="font-size:0.96rem;font-weight:700;color:var(--ink-primary);"' : ''}>${escapeHtml(cat.zh)}</div>` : ''}
          </div>
          <div class="progress-track">
            <div class="progress-fill ${cat.stats.pct === 100 ? 'complete' : ''}" style="width: ${cat.stats.pct}%"></div>
          </div>
          <div class="cat-foot">
            <span>${langMode === 'zh' ? `掌握 ${cat.stats.pct}%` : `習得 ${cat.stats.pct}%`}</span>
            ${cat.stats.mistakes > 0 ? `<span style="color:var(--batsu);font-weight:600;">${langMode === 'zh' ? `错题 ${cat.stats.mistakes}` : `誤答 ${cat.stats.mistakes}`}</span>` : `<span>${langMode === 'zh' ? `模拟占比 ${cat.weight}题` : `模擬配分 ${cat.weight}問`}</span>`}
          </div>
        </button>
      `).join('')}
    </div>
  `;
}

export function renderPractice(session, langMode) {
  if (!session || session.questions.length === 0) {
    return `
      <div class="empty-state">
        <h2>${biText('対象の問題がありません', '当前分类暂无题目', langMode)}</h2>
        <p>${uiLabel('ホーム画面から別の分野を選択してください。', '请返回首页选择其他题库分类。', langMode)}</p>
        <button type="button" class="btn btn-primary" data-action="nav" data-tab="home">${biText('ホームへ戻る', '返回首页', langMode)}</button>
      </div>
    `;
  }

  // Completed session summary
  if (session.finished) {
    const total = session.questions.length;
    const entries = Object.values(session.answersByIndex || {});
    const answeredCount = entries.length;
    const skippedCount = Math.max(0, total - answeredCount);
    const correct = entries.filter(r => r.correct).length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const wrongItems = entries.filter(r => !r.correct);

    return `
      <div class="result-banner ${pct >= 90 ? 'passed' : 'failed'}">
        <div class="result-status ${pct >= 90 ? 'passed' : 'failed'}">
          ${pct >= 90 ? biText('練習完了！素晴らしい正答率です', '练习完成！达到90%合格线', langMode) : biText('練習完了！誤答を復習しましょう', '练习完成！建议复盘错题', langMode)}
        </div>
        <div class="result-score">${correct} <span>/ ${total} (${pct}%)</span></div>
        <p class="section-subtitle">
          ${biText(session.titleJa, session.titleZh, langMode)}
          ${skippedCount > 0 ? ` · ${uiLabel(`スキップ ${skippedCount}問`, `跳过 ${skippedCount}题`, langMode)}` : ''}
        </p>
        <div class="hero-actions" style="justify-content:center;margin-top:20px;">
          <button type="button" class="btn btn-primary" data-action="restart-practice">${biText('もう一度練習する', '重新练习本组', langMode)}</button>
          ${wrongItems.length > 0 ? `<button type="button" class="btn btn-secondary" data-action="practice-session-wrongs">${biText(`今回の誤答(${wrongItems.length}問)のみ復習`, `仅重练本次错题(${wrongItems.length}题)`, langMode)}</button>` : ''}
          <button type="button" class="btn btn-ghost" data-action="nav" data-tab="home">${biText('ホームへ戻る', '返回首页', langMode)}</button>
        </div>
      </div>
    `;
  }

  const q = session.questions[session.index];
  const cat = CATEGORY_MAP[q.category];
  const sign = q.signId ? SIGN_MAP[q.signId] : null;
  const recorded = session.answersByIndex?.[session.index] || null;
  const answered = recorded !== null;
  const userAns = recorded ? recorded.userAnswer : null;
  const isCorrect = answered && recorded.correct;
  const bookmarked = store.isBookmarked(q.id);
  const inMistakes = store.isMistake(q.id);
  const pct = Math.round(((session.index + (answered ? 1 : 0)) / session.questions.length) * 100);

  return `
    <div class="study-topbar">
      <div class="study-meta-left">
        <button type="button" class="btn btn-ghost btn-sm" id="btn-practice-back" data-action="nav" data-tab="home">← ${langMode === 'zh' ? '返回' : '戻る'}</button>
        <span class="study-title">${biText(session.titleJa, session.titleZh, langMode)}</span>
      </div>
      <div class="study-progress-pill">${session.index + 1} / ${session.questions.length}</div>
    </div>

    <div class="progress-track" style="margin-bottom:18px;height:6px;">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <article class="question-card mode-${escapeHtml(langMode)}">
      <div class="q-header">
        <div class="q-badges">
          <span class="pill pill-id">${q.id}</span>
          <span class="pill pill-cat">${langMode === 'zh' ? escapeHtml(cat.zh) : escapeHtml(cat.ja)}</span>
          ${q.cnDiff ? `<span class="pill pill-diff">${uiLabel('日中ルール相違', '中日交规差异', langMode)}</span>` : ''}
          ${q.difficulty === 3 ? `<span class="pill pill-hard">${uiLabel('ひっかけ注意', '高频陷阱', langMode)}</span>` : ''}
        </div>
        <div class="q-tools">
          ${langMode !== 'bi' ? `
            <button type="button" id="btn-peek-lang" class="icon-btn ${session.peek ? 'active' : ''}" aria-pressed="${session.peek}" data-action="toggle-peek">
              ${langMode === 'ja' ? (session.peek ? '中国語を隠す' : '中国語を見る (T)') : (session.peek ? '隐藏日文原题' : '看日文原题 (T)')}
            </button>
          ` : ''}
          <button type="button" id="btn-bookmark" class="icon-btn ${bookmarked ? 'active' : ''}" aria-pressed="${bookmarked}" data-action="toggle-bookmark" data-qid="${q.id}">
            ${bookmarked ? '★' : '☆'} ${langMode === 'zh' ? (bookmarked ? '已收藏' : '收藏') : (bookmarked ? '保存済' : '保存')}
          </button>
        </div>
      </div>

      ${sign ? `<div class="q-sign-stage">${sign.svg}</div>` : ''}

      <div class="q-prompt">
        ${renderBilingualBlock(q.ja, q.zh, langMode, { peek: session.peek })}
      </div>

      <div class="answer-grid">
        <button type="button"
          id="btn-ans-true"
          class="ans-btn ans-true ${answered ? (q.answer === true ? 'state-correct' : userAns === true ? 'state-wrong' : 'state-dim') : ''}"
          data-action="answer-practice"
          data-val="true"
          ${answered ? 'disabled' : ''}>
          <span class="ans-symbol">○</span>
          <span class="ans-text">
            <span class="ans-main">${biText('正しい', '正确', langMode)}</span>
            <span class="ans-key">Key: O / ←</span>
          </span>
        </button>

        <button type="button"
          id="btn-ans-false"
          class="ans-btn ans-false ${answered ? (q.answer === false ? 'state-correct' : userAns === false ? 'state-wrong' : 'state-dim') : ''}"
          data-action="answer-practice"
          data-val="false"
          ${answered ? 'disabled' : ''}>
          <span class="ans-symbol">×</span>
          <span class="ans-text">
            <span class="ans-main">${biText('誤り', '错误', langMode)}</span>
            <span class="ans-key">Key: X / →</span>
          </span>
        </button>
      </div>

      ${answered ? `
        <div class="explanation-box ${isCorrect ? 'is-correct' : 'is-wrong'}">
          <div class="exp-verdict ${isCorrect ? 'correct' : 'wrong'}">
            <span>
              ${isCorrect ? '✓ ' + biText('正解！', '回答正确！', langMode) : '✕ ' + biText('不正解', '回答错误', langMode)}
              （${biText('正解', '正确答案', langMode)}: ${q.answer ? '○' : '×'}）
            </span>
            ${inMistakes && isCorrect ? `
              <button type="button" class="btn btn-secondary btn-sm" data-action="remove-mistake" data-qid="${q.id}">
                ${uiLabel('誤答から外す', '移出错题本', langMode)}
              </button>
            ` : ''}
          </div>
          <div class="exp-body">
            ${renderBilingualBlock(q.expJa, q.expZh, langMode, { peek: true })}
          </div>
          ${q.keywords && q.keywords.length > 0 ? `
            <div class="keyword-row">
              ${q.keywords.map(kw => `<span class="kw-chip">${escapeHtml(kw)}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      ` : ''}

      <div class="study-footer">
        <div class="kbd-hint">
          <span><kbd>O</kbd> ○</span>
          <span><kbd>X</kbd> ×</span>
          <span><kbd>Enter</kbd> ${langMode === 'zh' ? '下一题' : '次へ'}</span>
          <span><kbd>B</kbd> ${langMode === 'zh' ? '收藏' : '保存'}</span>
        </div>
        <div style="display:flex;gap:8px;">
          ${session.index > 0 ? `<button type="button" class="btn btn-secondary btn-sm" data-action="practice-prev">${langMode === 'zh' ? '上一题' : '前へ'}</button>` : ''}
          ${answered ? `
            <button type="button" id="btn-practice-next" class="btn btn-primary" data-action="practice-next">
              ${session.index + 1 < session.questions.length ? biText('次の問題へ', '下一题', langMode) + ' →' : biText('結果を見る', '查看练习结果', langMode)}
            </button>
          ` : `
            <button type="button" class="btn btn-ghost btn-sm" data-action="practice-skip">${langMode === 'zh' ? '跳过此题' : 'スキップ'}</button>
          `}
        </div>
      </div>
    </article>
  `;
}

export function renderMockLanding(langMode) {
  const exams = store.getState().exams;

  return `
    <div class="section-header">
      <div>
        <h1 class="section-title">${biText('模擬試験センター', '模拟考试中心', langMode)}</h1>
        <p class="section-subtitle">${uiLabel('2025年10月1日改正の「知識確認」本番フォーマットを完全再現', '严格按照2025年10月1日施行的新制「知识确认」考试规则出题与计分', langMode)}</p>
      </div>
    </div>

    <div class="cheat-grid" style="margin-bottom:28px;">
      <div class="card" style="padding:24px;">
        <span class="deck-tag">${uiLabel('公式本番形式', '官方标准全真模拟', langMode)}</span>
        <h2 style="margin:8px 0 8px;font-size:1.25rem;">${biText('本番模擬試験（50問・30分）', '全真模拟考试（50题・30分钟）', langMode)}</h2>
        <p class="section-subtitle" style="margin-bottom:18px;">
          ${langMode === 'zh'
            ? '按12大考点官方比例分层随机抽取50道○×题，限时30分钟，答对45题以上（90%）合格。答题期间可标记待复查题并随时跳转答题卡。'
            : '全12分野から出題配分に応じて50問を厳選。制限時間30分・45問以上正解（90%）で合格。本番同様、提出後に一括採点・誤答解説を確認できます。'}
        </p>
        <button type="button" id="btn-mock-launch-50" class="btn btn-primary" data-action="start-mock" data-mode="50">
          ${biText('50問 模擬試験をスタート', '开始50题全真模拟考', langMode)}
        </button>
      </div>

      <div class="card" style="padding:24px;">
        <span class="deck-tag warn">${uiLabel('スキマ時間対策', '碎片时间速测', langMode)}</span>
        <h2 style="margin:8px 0 8px;font-size:1.25rem;">${biText('ミニ模擬テスト（15問・10分）', '快速模拟测验（15题・10分钟）', langMode)}</h2>
        <p class="section-subtitle" style="margin-bottom:18px;">
          ${langMode === 'zh'
            ? '通勤或考前热身专用：随机抽取15题，限时10分钟，答对14题以上（93%）合格，快速检验薄弱环节。'
            : '通勤・試験直前の確認に最適な15問テスト。制限時間10分・14問以上正解で合格。短時間で実力をチェックできます。'}
        </p>
        <button type="button" id="btn-mock-launch-15" class="btn btn-secondary" data-action="start-mock" data-mode="15">
          ${biText('15問 ミニ模擬をスタート', '开始15题速测', langMode)}
        </button>
      </div>
    </div>

    <div class="section-header">
      <h2 class="section-title">${biText('過去の模擬試験履歴', '历史模拟考试成绩', langMode)}</h2>
    </div>

    ${exams.length === 0 ? `
      <div class="empty-state">
        <p>${uiLabel('まだ模擬試験の受験履歴がありません。まずは本番形式で実力を測ってみましょう！', '还没有模拟考记录，点击上方按钮开始你的第一次模拟测试吧！', langMode)}</p>
      </div>
    ` : `
      <div class="history-list">
        ${exams.slice(0, 10).map(e => {
          const total = Math.max(1, Number(e.total) || 1);
          const correct = Math.max(0, Math.min(total, Number(e.correct) || 0));
          const modeTag = total === 50
            ? (langMode === 'zh' ? '50题全真' : '50問本番')
            : (langMode === 'zh' ? '15题速测' : '15問ミニ');
          return `
            <div class="history-row">
              <div>
                <strong style="color:${e.passed ? 'var(--maru)' : 'var(--batsu)'};">
                  ${e.passed ? uiLabel('合格', '合格', langMode) : uiLabel('不合格', '未合格', langMode)}
                </strong>
                <span style="margin-left:10px;font-weight:700;">${correct} / ${total} (${Math.round((correct / total) * 100)}%)</span>
                <span style="margin-left:10px;color:var(--ink-muted);font-size:0.84rem;">${modeTag}</span>
              </div>
              <div style="font-size:0.84rem;color:var(--ink-secondary);display:flex;gap:14px;">
                <span>${langMode === 'zh' ? '用时' : '所要時間'} ${formatDuration(e.durationSec)}</span>
                <span>${escapeHtml(new Date(e.date).toLocaleString())}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

export function renderMockActive(exam, langMode) {
  const q = exam.questions[exam.index];
  const sign = q.signId ? SIGN_MAP[q.signId] : null;
  const userAns = exam.answers[q.id];
  const isFlagged = exam.flags.has(q.id);
  const answeredCount = Object.keys(exam.answers).length;
  const remaining = Math.max(0, exam.timeLimitSec - exam.elapsedSec);

  return `
    <div class="study-topbar">
      <div class="study-meta-left">
        <button type="button" id="btn-abort-mock" class="btn btn-ghost btn-sm" data-action="abort-mock">✕ ${langMode === 'zh' ? '退出模拟' : '中断'}</button>
        <span class="study-title">${biText(exam.titleJa, exam.titleZh, langMode)}</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="study-progress-pill">${exam.index + 1} / ${exam.questions.length}</span>
        <span id="exam-timer-display" class="exam-timer ${remaining <= 180 ? 'urgent' : ''}">⏱ ${formatDuration(remaining)}</span>
      </div>
    </div>

    <div class="exam-layout">
      <article class="question-card mode-${escapeHtml(langMode)}">
        <div class="q-header">
          <div class="q-badges">
            <span class="pill pill-id">Q${exam.index + 1} · ${q.id}</span>
            ${isFlagged ? `<span class="pill pill-diff">${uiLabel('要見直し', '已标记复查', langMode)}</span>` : ''}
          </div>
          <div class="q-tools">
            ${langMode !== 'bi' ? `
              <button type="button" class="icon-btn ${exam.peek ? 'active' : ''}" aria-pressed="${exam.peek}" data-action="toggle-mock-peek">
                ${langMode === 'ja' ? (exam.peek ? '中国語を隠す' : '中国語 (T)') : (exam.peek ? '隐藏日文' : '日文 (T)')}
              </button>
            ` : ''}
            <button type="button" class="icon-btn ${isFlagged ? 'active' : ''}" aria-pressed="${isFlagged}" data-action="toggle-mock-flag">
              ⚑ ${langMode === 'zh' ? (isFlagged ? '取消标记' : '标记复查 (F)') : (isFlagged ? 'フラグ解除' : '見直し (F)')}
            </button>
          </div>
        </div>

        ${sign ? `<div class="q-sign-stage">${sign.svg}</div>` : ''}

        <div class="q-prompt">
          ${renderBilingualBlock(q.ja, q.zh, langMode, { peek: exam.peek })}
        </div>

        <div class="answer-grid">
          <button type="button"
            class="ans-btn ans-true ${userAns === true ? 'selected' : ''}"
            aria-pressed="${userAns === true}"
            data-action="answer-mock"
            data-val="true">
            <span class="ans-symbol">○</span>
            <span class="ans-text">
              <span class="ans-main">${biText('正しい', '正确', langMode)}</span>
              <span class="ans-key">Key: O / 1</span>
            </span>
          </button>

          <button type="button"
            class="ans-btn ans-false ${userAns === false ? 'selected' : ''}"
            aria-pressed="${userAns === false}"
            data-action="answer-mock"
            data-val="false">
            <span class="ans-symbol">×</span>
            <span class="ans-text">
              <span class="ans-main">${biText('誤り', '错误', langMode)}</span>
              <span class="ans-key">Key: X / 2</span>
            </span>
          </button>
        </div>

        <div class="study-footer">
          <button type="button" class="btn btn-secondary btn-sm" data-action="mock-prev" ${exam.index === 0 ? 'disabled' : ''}>← ${langMode === 'zh' ? '上一题' : '前へ'}</button>
          <div class="kbd-hint">
            <span><kbd>O</kbd>/<kbd>1</kbd> ○</span>
            <span><kbd>X</kbd>/<kbd>2</kbd> ×</span>
            <span><kbd>←</kbd><kbd>→</kbd> ${langMode === 'zh' ? '切题' : '移動'}</span>
            <span><kbd>F</kbd> ${langMode === 'zh' ? '标记' : '見直し'}</span>
          </div>
          <div style="display:flex;gap:8px;">
            ${exam.index + 1 < exam.questions.length ? `
              <button type="button" class="btn btn-primary" data-action="mock-next">${langMode === 'zh' ? '下一题' : '次へ'} →</button>
            ` : `
              <button type="button" class="btn btn-primary" data-action="submit-mock">${biText('答案を提出して採点', '交卷并评分', langMode)}</button>
            `}
          </div>
        </div>
      </article>

      <aside class="exam-sheet">
        <div class="sheet-title">
          <span>${uiLabel('解答シート', '答题卡', langMode)}</span>
          <span style="color:var(--accent);">${answeredCount} / ${exam.questions.length}</span>
        </div>
        <div class="sheet-grid">
          ${exam.questions.map((item, idx) => {
            const isCur = idx === exam.index;
            const isAns = exam.answers[item.id] !== undefined;
            const isFlg = exam.flags.has(item.id);
            return `<button type="button" class="sheet-dot ${isCur ? 'current' : ''} ${isAns ? 'answered' : ''} ${isFlg ? 'flagged' : ''}" ${isCur ? 'aria-current="step"' : ''} data-action="mock-jump" data-idx="${idx}">${idx + 1}</button>`;
          }).join('')}
        </div>
        <button type="button" id="btn-submit-exam" class="btn btn-primary" style="width:100%;" data-action="submit-mock">
          ${biText('採点する（提出）', '交卷评分', langMode)}
        </button>
      </aside>
    </div>
  `;
}

export function renderMockResult(exam, langMode) {
  const { result } = exam;
  const reviewFilter = exam.reviewFilter || 'wrong';
  const items = exam.questions.map((q, idx) => {
    const userAns = exam.answers[q.id];
    const correct = userAns === q.answer;
    return { q, idx, userAns, correct };
  });

  const shown = reviewFilter === 'wrong' ? items.filter(i => !i.correct) : items;

  return `
    <div class="result-banner ${result.passed ? 'passed' : 'failed'}">
      <div class="result-status ${result.passed ? 'passed' : 'failed'}">
        ${result.passed
          ? biText('合格！おめでとうございます', '合格！恭喜通过模拟考', langMode)
          : biText('不合格（合格ライン：' + exam.passScore + '問以上）', '未达合格线（需答对 ' + exam.passScore + ' 题以上）', langMode)}
      </div>
      <div class="result-score">${result.correct} <span>/ ${result.total} (${Math.round((result.correct / result.total) * 100)}%)</span></div>
      <p class="section-subtitle">${uiLabel(`所要時間: ${formatDuration(result.durationSec)} / 合格基準: ${exam.passScore}問`, `用时 ${formatDuration(result.durationSec)} · 合格线 ${exam.passScore}题`, langMode)}</p>

      <div class="hero-actions" style="justify-content:center;margin-top:18px;">
        <button type="button" class="btn btn-primary" data-action="start-mock" data-mode="${exam.questions.length === 50 ? '50' : '15'}">
          ${biText('もう一度受験する', '再考一次', langMode)}
        </button>
        <button type="button" class="btn btn-secondary" data-action="nav" data-tab="home">
          ${biText('ホームへ戻る', '返回首页', langMode)}
        </button>
      </div>

      <div class="result-breakdown">
        ${Object.entries(result.categoryStats).map(([catId, st]) => {
          const cat = CATEGORY_MAP[catId];
          const pct = Math.round((st.correct / st.total) * 100);
          return `
            <div class="metric-box">
              <div style="font-size:0.78rem;color:var(--ink-secondary);font-weight:600;">${langMode === 'zh' ? escapeHtml(cat.zh) : escapeHtml(cat.ja)}</div>
              <div style="font-size:1.05rem;font-weight:800;margin-top:4px;color:${pct >= 90 ? 'var(--maru)' : pct < 70 ? 'var(--batsu)' : 'var(--ink-primary)'};">
                ${st.correct} / ${st.total} (${pct}%)
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="toolbar-row">
      <h2 class="section-title">${biText('解答・解説レビュー', '试卷逐题复盘', langMode)}</h2>
      <div class="filter-tabs">
        <button type="button" class="filter-tab ${reviewFilter === 'wrong' ? 'active' : ''}" aria-pressed="${reviewFilter === 'wrong'}" data-action="set-review-filter" data-filter="wrong">
          ${uiLabel(`誤答のみ (${result.total - result.correct})`, `仅看错题 (${result.total - result.correct})`, langMode)}
        </button>
        <button type="button" class="filter-tab ${reviewFilter === 'all' ? 'active' : ''}" aria-pressed="${reviewFilter === 'all'}" data-action="set-review-filter" data-filter="all">
          ${uiLabel(`全問表示 (${result.total})`, `全部题目 (${result.total})`, langMode)}
        </button>
      </div>
    </div>

    ${shown.length === 0 ? `
      <div class="empty-state">
        <p>${biText('全問正解です！誤答はありません。', '全对！没有任何错题！', langMode)}</p>
      </div>
    ` : `
      <div class="review-list">
        ${shown.map(({ q, idx, userAns, correct }) => {
          const sign = q.signId ? SIGN_MAP[q.signId] : null;
          const statusLabel = correct
            ? (langMode === 'zh' ? '○ 正确' : '○ 正解')
            : (langMode === 'zh' ? '× 错误' : '× 不正解');
          const unansLabel = langMode === 'zh' ? '未作答' : '未回答';
          const ansLabel = langMode === 'zh' ? '你的作答' : 'あなたの解答';
          const keyLabel = langMode === 'zh' ? '正确答案' : '正解';
          return `
            <div class="review-item ${correct ? 'correct' : 'wrong'} mode-${escapeHtml(langMode)}">
              <div class="q-header" style="margin-bottom:10px;">
                <div class="q-badges">
                  <span class="pill pill-id">Q${idx + 1} · ${q.id}</span>
                  <span class="pill" style="background:${correct ? 'var(--maru-soft)' : 'var(--batsu-soft)'};color:${correct ? 'var(--maru)' : 'var(--batsu)'};">
                    ${statusLabel}（${ansLabel}: ${userAns === undefined ? unansLabel : userAns ? '○' : '×'} / ${keyLabel}: ${q.answer ? '○' : '×'}）
                  </span>
                </div>
                <button type="button" class="icon-btn ${store.isBookmarked(q.id) ? 'active' : ''}" aria-pressed="${store.isBookmarked(q.id)}" data-action="toggle-bookmark" data-qid="${q.id}">
                  ${store.isBookmarked(q.id) ? '★' : '☆'}
                </button>
              </div>
              ${sign ? `<div style="width:72px;height:72px;margin-bottom:10px;">${sign.svg}</div>` : ''}
              <div style="margin-bottom:12px;">
                ${renderBilingualBlock(q.ja, q.zh, langMode, { peek: true })}
              </div>
              <div class="exp-body" style="padding-top:10px;border-top:1px solid var(--border-hairline);">
                ${renderBilingualBlock(q.expJa, q.expZh, langMode, { peek: true })}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

export function renderSignsGridHtml(group, queryRaw, langMode) {
  const query = (queryRaw || '').trim().toLowerCase();
  const filtered = SIGNS.filter(s => {
    if (group !== 'all' && s.group !== group) return false;
    if (!query) return true;
    return (
      s.ja.toLowerCase().includes(query) ||
      s.zh.toLowerCase().includes(query) ||
      s.descJa.toLowerCase().includes(query) ||
      s.descZh.toLowerCase().includes(query)
    );
  });

  if (filtered.length === 0) {
    return `
      <div class="empty-state" style="grid-column:1 / -1;">
        <p>${uiLabel('該当する標識が見つかりませんでした。検索語を変えてお試しください。', '未找到匹配的道路标志，请尝试其他关键词。', langMode)}</p>
      </div>
    `;
  }

  return filtered.map(s => `
    <article class="sign-card">
      <div class="sign-card-top">
        <div class="sign-svg-wrap">${s.svg}</div>
        <div>
          ${langMode !== 'zh' ? `<div class="sign-name-ja" lang="ja">${escapeHtml(s.ja)}</div>` : ''}
          ${langMode !== 'ja' ? `<div class="sign-name-zh" lang="zh-CN" ${langMode === 'zh' ? 'style="font-size:0.95rem;color:var(--ink-primary);"' : ''}>${escapeHtml(s.zh)}</div>` : ''}
        </div>
      </div>
      <div class="sign-desc">
        ${renderBilingualBlock(s.descJa, s.descZh, langMode, { peek: false })}
      </div>
      ${langMode !== 'ja' && s.tipZh ? `<div class="sign-tip" lang="zh-CN">💡 ${escapeHtml(s.tipZh)}</div>` : ''}
    </article>
  `).join('');
}

export function renderSignsView(uiState, langMode) {
  if (uiState.signQuiz) {
    return renderSignQuiz(uiState.signQuiz, langMode);
  }

  const group = uiState.signGroup || 'all';

  return `
    <div class="section-header">
      <div>
        <h1 class="section-title">${biText(`日本道路標識・標示図鑑（全${SIGNS.length}種）`, `日本道路标志与标线图鉴（全${SIGNS.length}种）`, langMode)}</h1>
        <p class="section-subtitle">${uiLabel('規制・指示・警戒標識と路面標示を日中対訳とひっかけポイント付きで整理', '按规制・指示・警戒・路面标线分类，附中日对照说明与考试易混提示', langMode)}</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" id="btn-start-sign-quiz" class="btn btn-primary" data-action="start-sign-quiz">
          ${biText('標識4択フラッシュテスト', '标志4选1快闪自测', langMode)}
        </button>
      </div>
    </div>

    <div class="toolbar-row">
      <div class="filter-tabs">
        <button type="button" class="filter-tab ${group === 'all' ? 'active' : ''}" aria-pressed="${group === 'all'}" data-action="set-sign-group" data-group="all">${uiLabel('すべて', '全部', langMode)} (${SIGNS.length})</button>
        ${SIGN_GROUPS.map(g => {
          const count = SIGNS.filter(s => s.group === g.id).length;
          return `<button type="button" class="filter-tab ${group === g.id ? 'active' : ''}" aria-pressed="${group === g.id}" data-action="set-sign-group" data-group="${g.id}">${langMode === 'zh' ? g.zh.split('（')[0] : g.ja} (${count})</button>`;
        }).join('')}
      </div>
      <input type="search" id="sign-search-input" class="search-input" value="${escapeHtml(uiState.signSearch || '')}" placeholder="${langMode === 'zh' ? '搜索标志名称或规则...' : '標識名・キーワードで検索...'}" data-action="search-signs" />
    </div>

    <div id="signs-grid-container" class="signs-grid">
      ${renderSignsGridHtml(group, uiState.signSearch, langMode)}
    </div>
  `;
}

function renderSignQuiz(quiz, langMode) {
  if (quiz.index >= quiz.items.length) {
    const pct = Math.round((quiz.score / quiz.items.length) * 100);
    return `
      <div class="result-banner ${pct >= 85 ? 'passed' : 'failed'}">
        <div class="result-status ${pct >= 85 ? 'passed' : 'failed'}">${biText('標識フラッシュテスト完了', '标志快闪自测完成', langMode)}</div>
        <div class="result-score">${quiz.score} <span>/ ${quiz.items.length} (${pct}%)</span></div>
        <div class="hero-actions" style="justify-content:center;margin-top:18px;">
          <button type="button" class="btn btn-primary" data-action="start-sign-quiz">${biText('もう一度挑戦', '再来一组', langMode)}</button>
          <button type="button" class="btn btn-secondary" data-action="close-sign-quiz">${biText('図鑑一覧に戻る', '返回标志图鉴', langMode)}</button>
        </div>
      </div>
    `;
  }

  const cur = quiz.items[quiz.index];
  const picked = quiz.pickedId;

  return `
    <div class="study-topbar">
      <div class="study-meta-left">
        <button type="button" class="btn btn-ghost btn-sm" data-action="close-sign-quiz">← ${langMode === 'zh' ? '返回图鉴' : '図鑑へ戻る'}</button>
        <span class="study-title">${biText('標識・標示 4択フラッシュテスト', '标志标线 4选1 快闪自测', langMode)}</span>
      </div>
      <span class="study-progress-pill">${quiz.index + 1} / ${quiz.items.length}</span>
    </div>

    <div class="question-card">
      <div class="q-sign-stage lg">
        ${cur.target.svg}
      </div>
      <p style="text-align:center;font-weight:700;margin:0 0 18px;font-size:1.05rem;">
        ${biText('この標識・標示の正しい意味はどれですか？', '这个日本道路标志/标线的正确含义是哪一项？', langMode)}
      </p>

      <div class="choice-list">
        ${cur.choices.map(c => {
          let cls = '';
          if (picked) {
            if (c.id === cur.target.id) cls = 'correct';
            else if (c.id === picked) cls = 'wrong';
          }
          return `
            <button type="button" class="choice-btn ${cls}" data-action="pick-sign-choice" data-id="${c.id}" ${picked ? 'disabled' : ''}>
              ${langMode !== 'zh' ? `<div class="sign-name-ja" lang="ja">${escapeHtml(c.ja)}</div>` : ''}
              ${langMode !== 'ja' ? `<div class="sign-name-zh" lang="zh-CN" ${langMode === 'zh' ? 'style="font-size:0.95rem;color:var(--ink-primary);"' : ''}>${escapeHtml(c.zh)}</div>` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${picked ? `
        <div class="explanation-box ${picked === cur.target.id ? 'is-correct' : 'is-wrong'}">
          <div class="exp-body">
            ${renderBilingualBlock(cur.target.descJa, cur.target.descZh, langMode, { peek: false })}
          </div>
          ${langMode !== 'ja' && cur.target.tipZh ? `<div style="margin-top:8px;font-size:0.86rem;color:var(--warn);font-weight:600;" lang="zh-CN">💡 ${escapeHtml(cur.target.tipZh)}</div>` : ''}
        </div>
        <div class="study-footer" style="justify-content:flex-end;">
          <button type="button" class="btn btn-primary" data-action="next-sign-quiz">${quiz.index + 1 < quiz.items.length ? biText('次へ', '下一题', langMode) + ' →' : biText('結果を見る', '查看得分', langMode)}</button>
        </div>
      ` : ''}
    </div>
  `;
}

export function renderGlossaryRowsHtml(queryRaw, langMode) {
  const q = (queryRaw || '').trim().toLowerCase();
  const rows = GLOSSARY_TERMS.filter(t => {
    if (!q) return true;
    return (
      t.ja.toLowerCase().includes(q) ||
      t.kana.toLowerCase().includes(q) ||
      t.zh.toLowerCase().includes(q) ||
      t.note.toLowerCase().includes(q)
    );
  });

  if (rows.length === 0) {
    return `
      <tr>
        <td colspan="3" style="text-align:center;padding:28px;color:var(--ink-secondary);">
          ${uiLabel('該当する用語が見つかりませんでした。', '未找到匹配的交通用语，请更换关键词。', langMode)}
        </td>
      </tr>
    `;
  }

  return rows.map(t => `
    <tr>
      <td><strong lang="ja">${escapeHtml(t.ja)}</strong><span class="glossary-kana" lang="ja">${escapeHtml(t.kana)}</span></td>
      <td lang="zh-CN" style="font-weight:600;color:var(--accent);">${escapeHtml(t.zh)}</td>
      <td lang="zh-CN" style="color:var(--ink-secondary);">${escapeHtml(t.note)}</td>
    </tr>
  `).join('');
}

export function renderCheatsheet(uiState, langMode) {
  const sub = uiState.cheatTab || 'numbers';

  return `
    <div class="section-header">
      <div>
        <h1 class="section-title">${biText('直前速査・日中用語・外免切替ガイド', '考前速查・中日交规对比・换证指南', langMode)}</h1>
        <p class="section-subtitle">${uiLabel('暗記必須の数字、中国の交通ルールとの決定的な違い、試験頻出日本語を網羅', '汇总所有必背距离/速度数字、中日交规差异避坑表、考试日语词典及2025/2026换照流程', langMode)}</p>
      </div>
    </div>

    <div class="toolbar-row">
      <div class="filter-tabs">
        <button type="button" id="cheat-tab-numbers" class="filter-tab ${sub === 'numbers' ? 'active' : ''}" aria-pressed="${sub === 'numbers'}" data-action="set-cheat-tab" data-sub="numbers">${uiLabel('重要数値まとめ', '必背数字表', langMode)}</button>
        <button type="button" id="cheat-tab-diffs" class="filter-tab ${sub === 'diffs' ? 'active' : ''}" aria-pressed="${sub === 'diffs'}" data-action="set-cheat-tab" data-sub="diffs">${uiLabel('日中ルール相違', '中日交规差异', langMode)}</button>
        <button type="button" id="cheat-tab-glossary" class="filter-tab ${sub === 'glossary' ? 'active' : ''}" aria-pressed="${sub === 'glossary'}" data-action="set-cheat-tab" data-sub="glossary">${uiLabel('交通用語辞典', '交规日语词典', langMode)}</button>
        <button type="button" id="cheat-tab-guide" class="filter-tab ${sub === 'guide' ? 'active' : ''}" aria-pressed="${sub === 'guide'}" data-action="set-cheat-tab" data-sub="guide">${uiLabel('2025/26外免切替ガイド', '换照与实技指南', langMode)}</button>
      </div>
    </div>

    ${sub === 'numbers' ? `
      <div class="cheat-grid">
        ${KEY_NUMBERS.map(g => `
          <div class="cheat-card">
            <h3>${biText(g.groupJa, g.groupZh, langMode)}</h3>
            ${g.items.map(it => `
              <div class="num-row">
                <div class="num-val">${escapeHtml(it.value)}</div>
                <div style="font-size:0.86rem;">
                  ${renderBilingualBlock(it.ja, it.zh, langMode)}
                </div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    ` : sub === 'diffs' ? `
      <div>
        ${CN_JP_DIFFS.map((d, i) => `
          <article class="diff-card">
            <h3 style="margin:0;font-size:1rem;">${String(i + 1).padStart(2, '0')}. ${biText(d.topicJa, d.topicZh, langMode)}</h3>
            <div class="diff-cols">
              <div class="diff-box cn">
                <strong style="display:block;margin-bottom:4px;color:var(--ink-secondary);">🇨🇳 中国习惯 / 中国ルール</strong>
                <span lang="zh-CN">${escapeHtml(d.cn)}</span>
              </div>
              <div class="diff-box jp">
                <strong style="display:block;margin-bottom:4px;color:var(--accent);">🇯🇵 日本法定规则 / 日本の道路交通法</strong>
                <span lang="zh-CN">${escapeHtml(d.jp)}</span>
              </div>
            </div>
            <div class="sign-tip" lang="zh-CN">⚠ 考试避坑：${escapeHtml(d.trapZh)}</div>
          </article>
        `).join('')}
      </div>
    ` : sub === 'glossary' ? `
      <div style="margin-bottom:14px;">
        <input type="search" id="glossary-search-input" class="search-input" value="${escapeHtml(uiState.glossSearch || '')}" placeholder="${langMode === 'zh' ? '搜索日语汉字、假名或中文释义...' : '用語・読み方・中国語で検索...'}" data-action="search-glossary" />
      </div>
      <div style="overflow-x:auto;">
        <table class="glossary-table">
          <thead>
            <tr>
              <th>日本語 / 読み方</th>
              <th>中国語訳</th>
              <th>試験ポイント / 考点提示</th>
            </tr>
          </thead>
          <tbody id="glossary-tbody">
            ${renderGlossaryRowsHtml(uiState.glossSearch, langMode)}
          </tbody>
        </table>
      </div>
    ` : `
      <div class="card" style="padding:24px;margin-bottom:20px;">
        <span class="deck-tag">${escapeHtml(EXAM_GUIDE.reformDateJa)}</span>
        <h2 style="margin:6px 0 16px;font-size:1.2rem;">${escapeHtml(EXAM_GUIDE.reformDateZh)}</h2>
        <div class="cheat-grid">
          ${EXAM_GUIDE.highlights.map(h => `
            <div class="metric-box" style="padding:16px;">
              <div style="font-size:0.8rem;font-weight:700;color:var(--accent);">${biText(h.labelJa, h.labelZh, langMode)}</div>
              <div style="font-size:1rem;font-weight:800;margin:6px 0;color:var(--ink-primary);">${escapeHtml(h.value)}</div>
              <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);line-height:1.65;" lang="zh-CN">${escapeHtml(h.detailZh)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card" style="padding:24px;">
        <h2 style="margin:0 0 14px;font-size:1.12rem;">${biText('技能確認（実技試験）合格チェックリスト', '技能确认（场内路考）通关要点清单', langMode)}</h2>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${EXAM_GUIDE.skillTips.map((tip, idx) => `
            <div style="padding:12px 14px;background:var(--bg-canvas);border:1px solid var(--border-hairline);border-radius:var(--radius-sm);">
              <strong style="color:var(--ink-primary);">${idx + 1}. <span lang="ja">${escapeHtml(tip.ja)}</span></strong>
              <p style="margin:4px 0 0;font-size:0.88rem;color:var(--ink-secondary);" lang="zh-CN">${escapeHtml(tip.zh)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `}
  `;
}

export function renderNotebook(uiState, langMode) {
  const state = store.getState();
  const sub = uiState.noteTab || 'mistakes';
  const mistakeQs = state.mistakes.map(id => QUESTION_MAP[id]).filter(Boolean);
  const bookmarkQs = state.bookmarks.map(id => QUESTION_MAP[id]).filter(Boolean);

  return `
    <div class="section-header">
      <div>
        <h1 class="section-title">${biText('誤答ノート・お気に入り・学習記録', '错题本・收藏夹・数据管理', langMode)}</h1>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary btn-sm" data-action="export-data">${uiLabel('バックアップ出力', '导出学习进度', langMode)}</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="import-data">${uiLabel('データ読込', '导入备份', langMode)}</button>
        <button type="button" class="btn btn-danger-outline btn-sm" data-action="reset-data">${uiLabel('記録リセット', '重置进度', langMode)}</button>
      </div>
    </div>

    <div class="toolbar-row">
      <div class="filter-tabs">
        <button type="button" class="filter-tab ${sub === 'mistakes' ? 'active' : ''}" aria-pressed="${sub === 'mistakes'}" data-action="set-note-tab" data-sub="mistakes">
          ${uiLabel('誤答ノート', '错题本', langMode)} (${mistakeQs.length})
        </button>
        <button type="button" class="filter-tab ${sub === 'bookmarks' ? 'active' : ''}" aria-pressed="${sub === 'bookmarks'}" data-action="set-note-tab" data-sub="bookmarks">
          ${uiLabel('お気に入り', '收藏夹', langMode)} (${bookmarkQs.length})
        </button>
      </div>
      ${sub === 'mistakes' && mistakeQs.length > 0 ? `
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-primary btn-sm" data-action="start-practice" data-type="mistakes">
            ${biText('誤答をまとめて練習', '一键重练全部错题', langMode)}
          </button>
          <button type="button" class="btn btn-danger-outline btn-sm" data-action="clear-mistakes">
            ${uiLabel('すべてクリア', '清空错题本', langMode)}
          </button>
        </div>
      ` : ''}
      ${sub === 'bookmarks' && bookmarkQs.length > 0 ? `
        <button type="button" class="btn btn-primary btn-sm" data-action="start-practice" data-type="bookmarks">
          ${biText('お気に入りを練習', '重练收藏题目', langMode)}
        </button>
      ` : ''}
    </div>

    ${sub === 'mistakes' ? renderQuestionList(mistakeQs, 'mistakes', langMode) : renderQuestionList(bookmarkQs, 'bookmarks', langMode)}
  `;
}

function renderQuestionList(list, mode, langMode) {
  if (list.length === 0) {
    return `
      <div class="empty-state">
        <p>${mode === 'mistakes'
          ? uiLabel('現在、誤答ノートは空です。間違えた問題はここに自動保存されます。', '目前错题本为空。刷题或模拟考答错的题目会自动收录在这里。', langMode)
          : uiLabel('お気に入り登録された問題はまだありません。練習画面の「☆」ボタンで保存できます。', '还没有收藏题目。做题时点击右上角「☆」或按 B 键即可加入收藏。', langMode)}
        </p>
      </div>
    `;
  }

  const keyLabel = langMode === 'zh' ? '正确答案' : '正解';

  return `
    <div class="review-list">
      ${list.map(q => {
        const cat = CATEGORY_MAP[q.category];
        const sign = q.signId ? SIGN_MAP[q.signId] : null;
        return `
          <div class="review-item ${mode === 'mistakes' ? 'wrong' : ''} mode-${escapeHtml(langMode)}">
            <div class="q-header" style="margin-bottom:10px;">
              <div class="q-badges">
                <span class="pill pill-id">${q.id}</span>
                <span class="pill pill-cat">${langMode === 'zh' ? escapeHtml(cat.zh) : escapeHtml(cat.ja)}</span>
                <span class="pill" style="background:var(--bg-subtle);color:var(--ink-primary);">${keyLabel}: ${q.answer ? '○' : '×'}</span>
              </div>
              <div class="q-tools">
                ${mode === 'mistakes'
                  ? `<button type="button" class="icon-btn" data-action="remove-mistake" data-qid="${q.id}">✓ ${langMode === 'zh' ? '移出错题' : 'マスター済み'}</button>`
                  : `<button type="button" class="icon-btn active" data-action="toggle-bookmark" data-qid="${q.id}">★ ${langMode === 'zh' ? '取消收藏' : '解除'}</button>`}
              </div>
            </div>
            ${sign ? `<div style="width:68px;height:68px;margin-bottom:10px;">${sign.svg}</div>` : ''}
            <div style="margin-bottom:10px;">
              ${renderBilingualBlock(q.ja, q.zh, langMode, { peek: true })}
            </div>
            <div class="exp-body" style="padding-top:10px;border-top:1px solid var(--border-hairline);">
              ${renderBilingualBlock(q.expJa, q.expZh, langMode, { peek: true })}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}
