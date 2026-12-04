import type { Request, Response } from 'express';
import { processGetAllSpecialties } from '../process-get-all-specialties';
import {
  requireDataClient,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles GET /api/data/specialties.
 */
export const getSpecialtiesHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/specialties');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllSpecialties(client);
    console.log('✅ GET /api/data/specialties');
    console.log('📤 GET /api/data/specialties');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/specialties');
  }
};
