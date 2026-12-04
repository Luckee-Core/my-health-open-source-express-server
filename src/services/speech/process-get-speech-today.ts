import type { FeedFormula } from '../../model/feed-formula';
import type { FeedLog } from '../../model/feed-log';
import type { TherapyExercise } from '../../model/therapy-exercise';
import type { TherapyExerciseLog } from '../../model/therapy-exercise-log';
import { getSpeechReadJson } from '../speech-read-client';
import type { SpeechTodayResult } from './types';

/**
 * Reads today's speech rows from the speech tracker (read-only, through the gateway or
 * SPEECH_API_URL). Never throws: an unreachable speech project becomes `unavailable`.
 */
export const processGetSpeechToday = async (date: string): Promise<SpeechTodayResult> => {
  console.log(`🚀 processGetSpeechToday: ${date}`);
  try {
    const [exercises, logs, feedLogs, feedFormulas] = await Promise.all([
      getSpeechReadJson<TherapyExercise[]>('/api/data/therapy-exercises'),
      getSpeechReadJson<TherapyExerciseLog[]>('/api/data/therapy-exercise-logs', `?log_date=${encodeURIComponent(date)}`),
      getSpeechReadJson<FeedLog[]>('/api/data/feed-logs'),
      getSpeechReadJson<FeedFormula[]>('/api/data/feed-formulas'),
    ]);
    console.log(`✅ processGetSpeechToday: ${exercises.length} exercises, ${logs.length} logs`);
    return { data: { date, exercises, logs, feedLogs, feedFormulas }, unavailable: false, reason: null };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.error(`❌ processGetSpeechToday unavailable: ${reason}`);
    return { data: null, unavailable: true, reason };
  }
};
