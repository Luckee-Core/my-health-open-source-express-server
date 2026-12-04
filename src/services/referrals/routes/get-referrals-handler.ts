import type { Request, Response } from 'express';
import { processListReferrals } from '../process-list-referrals';
import { requireDataClient, sendHandlerError, sendSuccess } from '../../../utils/http';

/**
 * Handles GET /api/data/referrals.
 */
export const getReferralsHandler = async (_req: Request, res: Response): Promise<void> => {
  console.log('📥 GET /api/data/referrals');
  const client = requireDataClient(res);
  if (!client) return;

  try {
    const rows = await processListReferrals(client);
    console.log('✅ GET /api/data/referrals');
    console.log('📤 GET /api/data/referrals');
    sendSuccess(res, rows);
  } catch (error) {
    sendHandlerError(res, error, 'GET /api/data/referrals');
  }
};
