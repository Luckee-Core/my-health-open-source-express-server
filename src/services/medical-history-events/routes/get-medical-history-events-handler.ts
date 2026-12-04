import type { Request, Response } from 'express';
import { processGetAllMedicalHistoryEvents } from '../process-get-all-medical-history-events';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/medical-history-events.
 */
export const getMedicalHistoryEventsHandler = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 GET /api/data/medical-history-events');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllMedicalHistoryEvents(client);
    console.log('✅ GET /api/data/medical-history-events');
    console.log('📤 GET /api/data/medical-history-events');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/medical-history-events');
  }
};
