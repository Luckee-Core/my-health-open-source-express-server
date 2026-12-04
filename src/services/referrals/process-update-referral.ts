import type { CanonicalDataClient } from '../canonical-data-client';
import { updateReferralById } from '../../data/referrals/update-referral-by-id';
import type { Referral, UpdateReferralInput } from '../../model/referral';

/**
 * Updates a Referral by id.
 */
export const processUpdateReferral = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateReferralInput,
): Promise<Referral> => {
  return updateReferralById(client, id, input);
};
