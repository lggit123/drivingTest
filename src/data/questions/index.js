import { SIGNALS_QUESTIONS } from './signals.js';
import { SIGNS_QUESTIONS } from './signs.js';
import { LANES_QUESTIONS } from './lanes.js';
import { INTERSECTIONS_QUESTIONS } from './intersections.js';
import { PEDESTRIANS_QUESTIONS } from './pedestrians.js';
import { SPEED_QUESTIONS } from './speed.js';
import { PARKING_QUESTIONS } from './parking.js';
import { RAILWAY_EMERGENCY_QUESTIONS } from './railway_emergency.js';
import { NIGHT_WEATHER_QUESTIONS } from './night_weather.js';
import { EXPRESSWAY_QUESTIONS } from './expressway.js';
import { LICENSING_RULES_QUESTIONS } from './licensing_rules.js';
import { ACCIDENTS_SAFETY_QUESTIONS } from './accidents_safety.js';

/**
 * 全12分野・全249問 総合問題バンク
 */
export const ALL_QUESTIONS = [
  ...SIGNALS_QUESTIONS,
  ...SIGNS_QUESTIONS,
  ...LANES_QUESTIONS,
  ...INTERSECTIONS_QUESTIONS,
  ...PEDESTRIANS_QUESTIONS,
  ...SPEED_QUESTIONS,
  ...PARKING_QUESTIONS,
  ...RAILWAY_EMERGENCY_QUESTIONS,
  ...NIGHT_WEATHER_QUESTIONS,
  ...EXPRESSWAY_QUESTIONS,
  ...LICENSING_RULES_QUESTIONS,
  ...ACCIDENTS_SAFETY_QUESTIONS
];

export const QUESTION_MAP = Object.fromEntries(ALL_QUESTIONS.map(q => [q.id, q]));

export function getQuestionsByCategory(categoryId) {
  return ALL_QUESTIONS.filter(q => q.category === categoryId);
}
