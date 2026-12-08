import { ALL_QUESTIONS } from '../src/data/questions/index.js';
import { CATEGORIES, CATEGORY_MAP } from '../src/data/categories.js';
import { SIGNS, SIGN_MAP } from '../src/data/signs.js';
import { KEY_NUMBERS, CN_JP_DIFFS, GLOSSARY_TERMS } from '../src/data/glossary.js';

let errors = 0;
const seenIds = new Set();
const seenJa = new Set();

for (const q of ALL_QUESTIONS) {
  if (!q.id || seenIds.has(q.id)) {
    console.error(`[ERROR] Duplicate or missing id: ${q.id}`);
    errors++;
  }
  seenIds.add(q.id);

  if (!CATEGORY_MAP[q.category]) {
    console.error(`[ERROR] Invalid category "${q.category}" in ${q.id}`);
    errors++;
  }

  if (typeof q.answer !== 'boolean') {
    console.error(`[ERROR] Non-boolean answer in ${q.id}`);
    errors++;
  }

  for (const field of ['ja', 'zh', 'expJa', 'expZh']) {
    if (!q[field] || typeof q[field] !== 'string' || q[field].trim().length < 8) {
      console.error(`[ERROR] Missing or too short "${field}" in ${q.id}`);
      errors++;
    }
  }

  if (q.signId && !SIGN_MAP[q.signId]) {
    console.error(`[ERROR] Invalid signId "${q.signId}" in ${q.id}`);
    errors++;
  }

  if (seenJa.has(q.ja.trim())) {
    console.error(`[ERROR] Duplicate Japanese text in ${q.id}`);
    errors++;
  }
  seenJa.add(q.ja.trim());
}

const trueCount = ALL_QUESTIONS.filter(q => q.answer).length;
const falseCount = ALL_QUESTIONS.length - trueCount;
const cnDiffCount = ALL_QUESTIONS.filter(q => q.cnDiff).length;
const signLinkedCount = ALL_QUESTIONS.filter(q => q.signId).length;
const weightSum = CATEGORIES.reduce((s, c) => s + c.weight, 0);

if (weightSum !== 50) {
  console.error(`[ERROR] Category mock exam weights sum to ${weightSum}, expected 50`);
  errors++;
}

console.log('=== Question Bank Validation Summary ===');
console.log(`Total Questions : ${ALL_QUESTIONS.length}`);
console.log(`○ (True) / × (False): ${trueCount} (${((trueCount / ALL_QUESTIONS.length) * 100).toFixed(1)}%) / ${falseCount} (${((falseCount / ALL_QUESTIONS.length) * 100).toFixed(1)}%)`);
console.log(`CN-JP Diff Flag : ${cnDiffCount}`);
console.log(`Sign-Linked Qs  : ${signLinkedCount}`);
console.log(`Total SVG Signs : ${SIGNS.length}`);
console.log(`Glossary Terms  : ${GLOSSARY_TERMS.length}`);
console.log(`CN-JP Diff Cards: ${CN_JP_DIFFS.length}`);
console.log(`Number Groups   : ${KEY_NUMBERS.length}`);
console.log(`Mock Weight Sum : ${weightSum}`);
console.log('\nPer-category counts:');
for (const c of CATEGORIES) {
  const count = ALL_QUESTIONS.filter(q => q.category === c.id).length;
  console.log(`  ${c.code} ${c.ja.padEnd(18, '　')} : ${count}問 (mock weight: ${c.weight})`);
}

if (errors > 0) {
  console.error(`\nValidation FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('\nValidation PASSED with 0 errors!');
