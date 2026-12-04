import type { Request, Response } from 'express';
import { processUpdateCondition } from '../process-update-condition';
import type { UpdateConditionInput } from '../../../model/condition';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles PATCH /api/data/conditions/:id.
 */
export const patchConditionHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 PATCH /api/data/conditions/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = String(req.params.id ?? '');
  if (!id) {
    sendClientError(res, 'id is required');
    return;
  }

  try {
    const updated = await processUpdateCondition(client, id, req.body as UpdateConditionInput);
    console.log('✅ PATCH /api/data/conditions/:id');
    console.log('📤 PATCH /api/data/conditions/:id');
    sendSuccess(res, updated);
  } catch (error) {
    sendHandlerError(res, error, 'PATCH /api/data/conditions/:id');
  }
};
