import type { Allergy, UpdateAllergyInput } from '../../model/allergy';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a Allergy by id.
 */
export const updateAllergyById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateAllergyInput,
): Promise<Allergy> =>
  invokeCanonicalDataOperation<Allergy>(client, 'updateAllergyById', [id, input]);
