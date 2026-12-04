import type { Request, Response } from 'express';
import { processUpdateHospitalById } from '../process-update-hospital-by-id';
import type { UpdateHospitalInput } from '../../../model/hospital';
import {
  parseRouteId,
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles PATCH /api/data/hospitals/:id.
 */
export const patchHospitalHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 PATCH /api/data/hospitals/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = parseRouteId(req.params.id);
  if (!id) {
    sendClientError(res, 'Invalid id');
    return;
  }

  try {
    const updated = await processUpdateHospitalById(client, id, req.body as UpdateHospitalInput);
    console.log('✅ PATCH /api/data/hospitals/:id');
    console.log('📤 PATCH /api/data/hospitals/:id');
    sendSuccess(res, updated);
  } catch (error) {
    sendHandlerError(res, error, 'PATCH /api/data/hospitals/:id');
  }
};
