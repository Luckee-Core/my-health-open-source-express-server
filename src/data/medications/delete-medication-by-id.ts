import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a Medication by id.
 */
export const deleteMedicationById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'deleteMedicationById', [id]);
