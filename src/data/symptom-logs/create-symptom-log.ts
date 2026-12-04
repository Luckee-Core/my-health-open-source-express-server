import type { CreateSymptomLogInput, SymptomLog } from '../../model/symptom-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a symptom log record.
 */
export const createSymptomLog = async (
  client: CanonicalDataClient,
  input: CreateSymptomLogInput,
): Promise<SymptomLog> =>
  invokeCanonicalDataOperation<SymptomLog>(client, 'createSymptomLog', [input]);
