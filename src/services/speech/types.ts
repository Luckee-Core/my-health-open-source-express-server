import type { FeedFormula } from '../../model/feed-formula';
import type { FeedLog } from '../../model/feed-log';
import type { TherapyExercise } from '../../model/therapy-exercise';
import type { TherapyExerciseLog } from '../../model/therapy-exercise-log';

/** Raw speech rows for one day; the web derives progress and tube-feed numbers from them. */
export type SpeechTodayData = {
  date: string;
  exercises: TherapyExercise[];
  logs: TherapyExerciseLog[];
  feedLogs: FeedLog[];
  feedFormulas: FeedFormula[];
};

/** `data` is null and `unavailable` true when the speech project cannot be reached. */
export type SpeechTodayResult = {
  data: SpeechTodayData | null;
  unavailable: boolean;
  reason: string | null;
};
