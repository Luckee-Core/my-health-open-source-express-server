import type { CreateAllergyInput, Allergy } from '../../model/allergy';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a Allergy record.
 */
export const createAllergy = async (
  client: CanonicalDataClient,
  input: CreateAllergyInput,
): Promise<Allergy> =>
  invokeCanonicalDataOperation<Allergy>(client, 'createAllergy', [input]);
