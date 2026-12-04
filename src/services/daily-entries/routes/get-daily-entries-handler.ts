import type { Request, Response } from 'express';
import { processGetAllDailyEntries } from '../process-get-all-daily-entries';
import {
  requireDataClient,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles GET /api/data/daily-entries.
 */
export const getDailyEntriesHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/daily-entries');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllDailyEntries(client);
    console.log('✅ GET /api/data/daily-entries');
    console.log('📤 GET /api/data/daily-entries');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/daily-entries');
  }
};
