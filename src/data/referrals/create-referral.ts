import type { CreateReferralInput, Referral } from '../../model/referral';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a Referral record.
 */
export const createReferral = async (
  client: CanonicalDataClient,
  input: CreateReferralInput,
): Promise<Referral> =>
  invokeCanonicalDataOperation<Referral>(client, 'createReferral', [input]);
