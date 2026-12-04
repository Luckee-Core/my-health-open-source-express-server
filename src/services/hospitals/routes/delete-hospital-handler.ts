import type { Request, Response } from 'express';
import { processDeleteHospitalById } from '../process-delete-hospital-by-id';
import {
  parseRouteId,
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/hospitals/:id.
 */
export const deleteHospitalHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 DELETE /api/data/hospitals/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = parseRouteId(req.params.id);
  if (!id) {
    sendClientError(res, 'Invalid id');
    return;
  }

  try {
    await processDeleteHospitalById(client, id);
    console.log('✅ DELETE /api/data/hospitals/:id');
    console.log('📤 DELETE /api/data/hospitals/:id');
    sendSuccess(res, null);
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/hospitals/:id');
  }
};
