import type { Request, Response } from 'express';
import { processCreateMedicalHistoryEvent } from '../process-create-medical-history-event';
import type { CreateMedicalHistoryEventInput } from '../../../model/medical-history-event';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles POST /api/data/medical-history-events.
 */
export const postMedicalHistoryEventHandler = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log('📥 POST /api/data/medical-history-events');
  const client = requireDataClient(res);
  if (!client) return;

  const body = req.body as CreateMedicalHistoryEventInput;
  if (!body?.event_date?.trim()) {
    sendClientError(res, 'event_date is required');
    return;
  }
  if (!body?.title?.trim()) {
    sendClientError(res, 'title is required');
    return;
  }

  try {
    const created = await processCreateMedicalHistoryEvent(client, body);
    console.log('✅ POST /api/data/medical-history-events');
    console.log('📤 POST /api/data/medical-history-events');
    sendSuccess(res, created);
  } catch (error) {
    sendHandlerError(res, error, 'POST /api/data/medical-history-events');
  }
};
