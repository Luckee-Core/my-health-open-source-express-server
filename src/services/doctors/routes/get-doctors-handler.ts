import type { Request, Response } from 'express';
import { processGetAllDoctors } from '../process-get-all-doctors';
import {
  requireDataClient,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles GET /api/data/doctors.
 */
export const getDoctorsHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/doctors');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllDoctors(client);
    console.log('✅ GET /api/data/doctors');
    console.log('📤 GET /api/data/doctors');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/doctors');
  }
};
