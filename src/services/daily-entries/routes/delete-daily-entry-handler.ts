import type { Request, Response } from 'express';
import { processDeleteDailyEntryById } from '../process-delete-daily-entry-by-id';
import {
  parseRouteId,
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/daily-entries/:id.
 */
export const deleteDailyEntryHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 DELETE /api/data/daily-entries/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = parseRouteId(req.params.id);
  if (!id) {
    sendClientError(res, 'Invalid id');
    return;
  }

  try {
    await processDeleteDailyEntryById(client, id);
    console.log('✅ DELETE /api/data/daily-entries/:id');
    console.log('📤 DELETE /api/data/daily-entries/:id');
    sendSuccess(res, null);
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/daily-entries/:id');
  }
};
