import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllSymptomLogs } from '../../data/symptom-logs/get-all-symptom-logs';
import type { SymptomLog } from '../../model/symptom-log';

/**
 * Loads all symptom logs.
 */
export const processGetAllSymptomLogs = async (client: CanonicalDataClient): Promise<SymptomLog[]> =>
  getAllSymptomLogs(client);
