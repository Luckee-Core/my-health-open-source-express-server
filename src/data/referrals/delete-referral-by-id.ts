import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a Referral by id.
 */
export const deleteReferralById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'deleteReferralById', [id]);
