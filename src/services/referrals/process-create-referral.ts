import type { CanonicalDataClient } from '../canonical-data-client';
import { createReferral } from '../../data/referrals/create-referral';
import type { CreateReferralInput, Referral } from '../../model/referral';

/**
 * Creates a Referral after light validation.
 */
export const processCreateReferral = async (
  client: CanonicalDataClient,
  input: CreateReferralInput,
): Promise<Referral> => {
  return createReferral(client, input);
};
