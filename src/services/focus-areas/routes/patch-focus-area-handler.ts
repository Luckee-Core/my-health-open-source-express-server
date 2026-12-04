import type { Request, Response } from 'express';
import { processUpdateFocusAreaById } from '../process-update-focus-area-by-id';
import type { UpdateFocusAreaInput } from '../../../model/focus-area';
import {
  parseRouteId,
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles PATCH /api/data/focus-areas/:id.
 */
export const patchFocusAreaHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 PATCH /api/data/focus-areas/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = parseRouteId(req.params.id);
  if (!id) {
    sendClientError(res, 'Invalid id');
    return;
  }

  try {
    const updated = await processUpdateFocusAreaById(client, id, req.body as UpdateFocusAreaInput);
    console.log('✅ PATCH /api/data/focus-areas/:id');
    console.log('📤 PATCH /api/data/focus-areas/:id');
    sendSuccess(res, updated);
  } catch (error) {
    sendHandlerError(res, error, 'PATCH /api/data/focus-areas/:id');
  }
};
