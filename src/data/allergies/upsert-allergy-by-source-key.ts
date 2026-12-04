import type { CreateAllergyInput, Allergy } from '../../model/allergy';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a Allergy by (source_system, source_entry_key).
 */
export const upsertAllergyBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateAllergyInput,
): Promise<Allergy> =>
  invokeCanonicalDataOperation<Allergy>(client, 'upsertAllergyBySourceKey', [input]);
