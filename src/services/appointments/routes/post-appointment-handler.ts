import type { Request, Response } from 'express';
import { processCreateAppointment } from '../process-create-appointment';
import type { CreateAppointmentInput } from '../../../model/appointment';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles POST /api/data/appointments.
 */
export const postAppointmentHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 POST /api/data/appointments');
  const client = requireDataClient(res);
  if (!client) return;

  const body = req.body as CreateAppointmentInput;
  if (!body?.doctor_id?.trim()) {
    sendClientError(res, 'doctor_id is required');
    return;
  }
  if (!body?.scheduled_at?.trim()) {
    sendClientError(res, 'scheduled_at is required');
    return;
  }

  try {
    const created = await processCreateAppointment(client, body);
    console.log('✅ POST /api/data/appointments');
    console.log('📤 POST /api/data/appointments');
    sendSuccess(res, created);
  } catch (error) {
    sendHandlerError(res, error, 'POST /api/data/appointments');
  }
};
