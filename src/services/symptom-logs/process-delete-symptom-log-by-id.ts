import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteSymptomLogById } from '../../data/symptom-logs/delete-symptom-log-by-id';

/**
 * Deletes a symptom log by id.
 */
export const processDeleteSymptomLogById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteSymptomLogById(client, id);
};
