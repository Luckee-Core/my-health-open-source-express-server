import type { Request, Response } from 'express';
import { processCreateReferral } from '../process-create-referral';
import type { CreateReferralInput } from '../../../model/referral';
import {
  requireDataClient,
  sendClientError,
  sendHandlerError,
  sendSuccess,
} from '../../../utils/http';

/**
 * Handles POST /api/data/referrals.
 */
export const postReferralHandler = async (req: Request, res: Response): Promise<void> => {
  console.log('📥 POST /api/data/referrals');
  const client = requireDataClient(res);
  if (!client) return;

  const body = req.body as CreateReferralInput;


  try {
    const created = await processCreateReferral(client, body);
    console.log('✅ POST /api/data/referrals');
    console.log('📤 POST /api/data/referrals');
    sendSuccess(res, created);
  } catch (error) {
    sendHandlerError(res, error, 'POST /api/data/referrals');
  }
};
