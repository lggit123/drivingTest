import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const orderedModules = [
  'src/data/categories.js',
  'src/data/signs.js',
  'src/data/glossary.js',
  'src/data/questions/signals.js',
  'src/data/questions/signs.js',
  'src/data/questions/lanes.js',
  'src/data/questions/intersections.js',
  'src/data/questions/pedestrians.js',
  'src/data/questions/speed.js',
  'src/data/questions/parking.js',
  'src/data/questions/railway_emergency.js',
  'src/data/questions/night_weather.js',
  'src/data/questions/expressway.js',
  'src/data/questions/licensing_rules.js',
  'src/data/questions/accidents_safety.js',
  'src/data/questions/index.js',
  'src/js/store.js',
  'src/js/i18n.js',
  'src/js/quiz-engine.js',
  'src/js/render-views.js',
  'src/js/app.js'
];

function stripImportsExports(code) {
  return code
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*export\s+(?=(const|let|var|function|class)\b)/gm, '');
}

const css = fs.readFileSync(path.join(rootDir, 'src/css/style.css'), 'utf8');
const bundledJs = orderedModules
  .map(rel => `// --- ${rel} ---\n` + stripImportsExports(fs.readFileSync(path.join(rootDir, rel), 'utf8')))
  .join('\n\n');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>外免切替 知識確認 練習ツール｜日本驾照换证 50题新制 日中双语题库</title>
  <meta name="description" content="适配2025年10月日本外免切替（外国免許切替）50题30分钟新制知识确认的日中双语练习工具。内置250道道路交通法精选题库、46种日本道路标志SVG图鉴、全真模拟考试、中日交规差异速查与错题本。" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700;800&family=Noto+Sans+SC:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <style>
${css}
  </style>
</head>
<body>
  <header class="site-header" id="site-header"></header>
  <main id="app-root" class="main-container"></main>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <div id="modal-root"></div>
  <input type="file" id="import-file-input" accept=".json,application/json" hidden />
  <script>
(() => {
${bundledJs.replace(/<\/script>/gi, '<\\/script>')}
})();
  </script>
</body>
</html>
`;

const outPath = process.argv[2] || path.join(rootDir, 'dist/gaimen-kirikae-standalone.html');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Built standalone HTML (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB) -> ${outPath}`);
