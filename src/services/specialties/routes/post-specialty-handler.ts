import type { Request, Response } from 'express';
import { processCreateSpecialty } from '../process-create-specialty';
import type { CreateSpecialtyInput } from '../../../model/specialty';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles POST /api/data/specialties.
 */
export const postSpecialtyHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 POST /api/data/specialties');
  const client = requireDataClient(res);
  if (!client) return;

  const body = req.body as CreateSpecialtyInput;
  if (!body?.name?.trim()) {
    sendClientError(res, 'name is required');
    return;
  }

  try {
    const created = await processCreateSpecialty(client, body);
    console.log('✅ POST /api/data/specialties');
    console.log('📤 POST /api/data/specialties');
    sendSuccess(res, created);
  } catch (error) {
    sendHandlerError(res, error, 'POST /api/data/specialties');
  }
};
