import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteReferralById } from '../../data/referrals/delete-referral-by-id';

/**
 * Deletes a Referral by id.
 */
export const processDeleteReferral = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteReferralById(client, id);
};
