import type { Request, Response } from 'express';
import { processDeleteFocusAreaById } from '../process-delete-focus-area-by-id';
import {
  parseRouteId,
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles DELETE /api/data/focus-areas/:id.
 */
export const deleteFocusAreaHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 DELETE /api/data/focus-areas/:id');
  const client = requireDataClient(res);
  if (!client) return;

  const id = parseRouteId(req.params.id);
  if (!id) {
    sendClientError(res, 'Invalid id');
    return;
  }

  try {
    await processDeleteFocusAreaById(client, id);
    console.log('✅ DELETE /api/data/focus-areas/:id');
    console.log('📤 DELETE /api/data/focus-areas/:id');
    sendSuccess(res, null);
  } catch (error) {
    sendHandlerError(res, error, 'DELETE /api/data/focus-areas/:id');
  }
};
