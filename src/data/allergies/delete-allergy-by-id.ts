import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a Allergy by id.
 */
export const deleteAllergyById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'deleteAllergyById', [id]);
