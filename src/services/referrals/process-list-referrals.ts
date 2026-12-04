import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllReferrals } from '../../data/referrals/get-all-referrals';
import type { Referral } from '../../model/referral';

/**
 * Lists all referrals.
 */
export const processListReferrals = async (client: CanonicalDataClient): Promise<Referral[]> => {
  return getAllReferrals(client);
};
