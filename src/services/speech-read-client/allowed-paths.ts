/**
 * The only speech API paths My Health may read. They match the GET rows the speech storage
 * exposes to the main gateway (speech storage migration 010); nothing here can write.
 */
export const SPEECH_READ_ALLOWED_PATHS = [
  '/api/data/therapy-exercises',
  '/api/data/therapy-exercise-logs',
  '/api/data/feed-logs',
  '/api/data/feed-formulas',
] as const;

export type SpeechReadPath = (typeof SPEECH_READ_ALLOWED_PATHS)[number];
