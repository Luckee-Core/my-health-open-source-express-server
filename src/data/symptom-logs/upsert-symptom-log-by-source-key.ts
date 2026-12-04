import type { CreateSymptomLogInput, SymptomLog } from '../../model/symptom-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a symptom log by (source_system, source_entry_key).
 */
export const upsertSymptomLogBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateSymptomLogInput,
): Promise<SymptomLog> =>
  invokeCanonicalDataOperation<SymptomLog>(client, 'upsertSymptomLogBySourceKey', [input]);
