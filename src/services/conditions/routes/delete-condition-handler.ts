import type { Request, Response } from 'express';
import { processDeleteCondition } from '../process-delete-condition';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/conditions/:id.
 */
export const deleteConditionHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 DELETE /api/data/conditions/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    await processDeleteCondition(client, id);
    console.log('✅ DELETE /api/data/conditions/:id');
    console.log('📤 DELETE /api/data/conditions/:id');
    sendSuccess(res, null);
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/conditions/:id');
  }
};
