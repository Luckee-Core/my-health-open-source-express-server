import type { Request, Response } from 'express';
import { processDeleteSymptomLogById } from '../process-delete-symptom-log-by-id';
import {
  parseRouteId,
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/symptom-logs/:id.
 */
export const deleteSymptomLogHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 DELETE /api/data/symptom-logs/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = parseRouteId(req.params.id);
  if (!id) {
    sendClientError(res, 'Invalid id');
    return;
  }

  try {
    await processDeleteSymptomLogById(client, id);
    console.log('✅ DELETE /api/data/symptom-logs/:id');
    console.log('📤 DELETE /api/data/symptom-logs/:id');
    sendSuccess(res, null);
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/symptom-logs/:id');
  }
};
