/**
 * 日中バイリンガル表示ユーティリティ
 * モード: 'bi' (日中对照) | 'ja' (日本語のみ) | 'zh' (中文のみ)
 */

export function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * 渲染双语块（用于题目、解析、说明）
 */
export function renderBilingualBlock(ja, zh, langMode, { peek = false, primaryClass = '', secondaryClass = '' } = {}) {
  const jaHtml = `<span class="txt-ja ${primaryClass}" lang="ja">${escapeHtml(ja)}</span>`;
  const zhHtml = `<span class="txt-zh ${secondaryClass}" lang="zh-CN">${escapeHtml(zh)}</span>`;

  if (langMode === 'bi') {
    return `<div class="bi-block">${jaHtml}${zhHtml}</div>`;
  }
  if (langMode === 'ja') {
    return `<div class="bi-block">${jaHtml}${peek ? `<div class="peek-reveal">${zhHtml}</div>` : ''}</div>`;
  }
  // 'zh'
  return `<div class="bi-block">${zhHtml}${peek ? `<div class="peek-reveal">${jaHtml}</div>` : ''}</div>`;
}

/**
 * 渲染简洁内联双语文本（用于按钮、标签、标题）
 */
export function biText(ja, zh, langMode) {
  if (langMode === 'ja') return `<span lang="ja">${escapeHtml(ja)}</span>`;
  if (langMode === 'zh') return `<span lang="zh-CN">${escapeHtml(zh)}</span>`;
  return `<span lang="ja">${escapeHtml(ja)}</span><span class="bi-sep"> / </span><span lang="zh-CN">${escapeHtml(zh)}</span>`;
}

/**
 * 短标签专用（保持UI紧凑不臃肿）
 */
export function uiLabel(ja, zh, langMode) {
  if (langMode === 'ja') return escapeHtml(ja);
  if (langMode === 'zh') return escapeHtml(zh);
  return `${escapeHtml(ja)} · ${escapeHtml(zh)}`;
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
