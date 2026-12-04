import type { Request, Response } from 'express';
import { processGetAllAppointments } from '../process-get-all-appointments';
import {
  requireDataClient,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles GET /api/data/appointments.
 */
export const getAppointmentsHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/appointments');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllAppointments(client);
    console.log('✅ GET /api/data/appointments');
    console.log('📤 GET /api/data/appointments');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/appointments');
  }
};
