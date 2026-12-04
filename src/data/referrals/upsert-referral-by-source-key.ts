import type { CreateReferralInput, Referral } from '../../model/referral';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a Referral by (source_system, source_entry_key).
 */
export const upsertReferralBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateReferralInput,
): Promise<Referral> =>
  invokeCanonicalDataOperation<Referral>(client, 'upsertReferralBySourceKey', [input]);
