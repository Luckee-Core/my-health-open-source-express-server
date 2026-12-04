import type { Referral } from '../../model/referral';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all referrals.
 */
export const getAllReferrals = async (
  client: CanonicalDataClient,
): Promise<Referral[]> =>
  invokeCanonicalDataOperation<Referral[]>(client, 'getAllReferrals', []);
