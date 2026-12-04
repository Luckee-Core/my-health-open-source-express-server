import type { Request, Response } from 'express';
import { processGetAllFocusAreas } from '../process-get-all-focus-areas';
import {
  requireDataClient,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles GET /api/data/focus-areas.
 */
export const getFocusAreasHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/focus-areas');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllFocusAreas(client);
    console.log('✅ GET /api/data/focus-areas');
    console.log('📤 GET /api/data/focus-areas');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/focus-areas');
  }
};
