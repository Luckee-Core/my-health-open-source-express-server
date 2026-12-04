import type { SymptomLog, UpdateSymptomLogInput } from '../../model/symptom-log';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a symptom log by id.
 */
export const updateSymptomLogById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateSymptomLogInput,
): Promise<SymptomLog> =>
  invokeCanonicalDataOperation<SymptomLog>(client, 'updateSymptomLogById', [id, input]);
