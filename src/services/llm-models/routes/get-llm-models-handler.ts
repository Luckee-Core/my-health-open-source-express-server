import type { Request, Response } from 'express';
import { processGetAllLlmModels } from '../process-get-all-llm-models';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/llm-models.
 */
export const getLlmModelsHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/llm-models');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processGetAllLlmModels(client);
    console.log('✅ GET /api/data/llm-models');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/llm-models');
  }
};
