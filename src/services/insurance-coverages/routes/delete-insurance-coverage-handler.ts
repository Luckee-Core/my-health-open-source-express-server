import type { Request, Response } from 'express';
import { processDeleteInsuranceCoverage } from '../process-delete-insurance-coverage';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/insurance-coverages/:id.
 */
export const deleteInsuranceCoverageHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 DELETE /api/data/insurance-coverages/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    await processDeleteInsuranceCoverage(client, id);
    console.log('✅ DELETE /api/data/insurance-coverages/:id');
    console.log('📤 DELETE /api/data/insurance-coverages/:id');
    sendSuccess(res, null);
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/insurance-coverages/:id');
  }
};
