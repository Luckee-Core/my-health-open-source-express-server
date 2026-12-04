import type { Referral, UpdateReferralInput } from '../../model/referral';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a Referral by id.
 */
export const updateReferralById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateReferralInput,
): Promise<Referral> =>
  invokeCanonicalDataOperation<Referral>(client, 'updateReferralById', [id, input]);
