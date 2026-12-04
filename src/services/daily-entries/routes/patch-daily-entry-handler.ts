import type { Request, Response } from 'express';
import { processUpdateDailyEntryById } from '../process-update-daily-entry-by-id';
import type { UpdateDailyEntryInput } from '../../../model/daily-entry';
import {
  parseRouteId,
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles PATCH /api/data/daily-entries/:id.
 */
export const patchDailyEntryHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 PATCH /api/data/daily-entries/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = parseRouteId(req.params.id);
  if (!id) {
    sendClientError(res, 'Invalid id');
    return;
  }

  try {
    const updated = await processUpdateDailyEntryById(client, id, req.body as UpdateDailyEntryInput);
    console.log('✅ PATCH /api/data/daily-entries/:id');
    console.log('📤 PATCH /api/data/daily-entries/:id');
    sendSuccess(res, updated);
  } catch (error) {
    sendHandlerError(res, error, 'PATCH /api/data/daily-entries/:id');
  }
};
