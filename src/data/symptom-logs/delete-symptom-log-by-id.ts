import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Deletes a symptom log by id.
 */
export const deleteSymptomLogById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'deleteSymptomLogById', [id]);
