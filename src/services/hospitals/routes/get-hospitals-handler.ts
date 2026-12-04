import type { Request, Response } from 'express';
import { processGetAllHospitals } from '../process-get-all-hospitals';
import {
  requireDataClient,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles GET /api/data/hospitals.
 */
export const getHospitalsHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/hospitals');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllHospitals(client);
    console.log('✅ GET /api/data/hospitals');
    console.log('📤 GET /api/data/hospitals');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/hospitals');
  }
};
