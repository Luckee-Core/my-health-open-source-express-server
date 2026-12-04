import type { SymptomLog } from '../../model/symptom-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all symptom logs ordered by recorded_at descending.
 */
export const getAllSymptomLogs = async (
  client: CanonicalDataClient,
): Promise<SymptomLog[]> =>
  invokeCanonicalDataOperation<SymptomLog[]>(client, 'getAllSymptomLogs', []);
