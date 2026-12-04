import type { Request, Response } from 'express';
import { sendClientError, sendHandlerError, sendSuccess } from '../../../utils/http';
import { processGetSpeechToday } from '../process-get-speech-today';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const localDateKey = (): string => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

/**
 * Handles GET /api/data/speech/today?date=YYYY-MM-DD (date defaults to the server's local day).
 * Always 200 when the input is valid; check `data.unavailable` for speech reachability.
 */
export const getSpeechTodayHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/speech/today');
  const raw = typeof req.query.date === 'string' ? req.query.date.trim() : '';
  if (raw && !DATE_PATTERN.test(raw)) {
    sendClientError(res, 'date must be YYYY-MM-DD');
    return;
  }

  try {
    const result = await processGetSpeechToday(raw || localDateKey());
    sendSuccess(res, result);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/speech/today');
  }
};
