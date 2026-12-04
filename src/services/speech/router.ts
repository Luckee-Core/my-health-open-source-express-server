import { Router } from 'express';
import { getSpeechTodayHandler } from './routes/get-speech-today-handler';

/**
 * Factory for the read-only speech router (mounted at /api/data/speech).
 */
export const createSpeechRouter = (): Router => {
  const router = Router();
  router.get('/today', getSpeechTodayHandler);
  return router;
};
