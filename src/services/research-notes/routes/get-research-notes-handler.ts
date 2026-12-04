import type { Request, Response } from 'express';
import { processGetAllResearchNotes } from '../process-get-all-research-notes';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/research-notes.
 */
export const getResearchNotesHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/research-notes');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllResearchNotes(client);
    console.log('✅ GET /api/data/research-notes');
    console.log('📤 GET /api/data/research-notes');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/research-notes');
  }
};
