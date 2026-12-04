import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a ClinicalNote by id.
 */
export const deleteClinicalNoteById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'deleteClinicalNoteById', [id]);
