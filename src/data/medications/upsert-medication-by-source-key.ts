import type { CreateMedicationInput, Medication } from '../../model/medication';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a Medication by (source_system, source_entry_key).
 */
export const upsertMedicationBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateMedicationInput,
): Promise<Medication> =>
  invokeCanonicalDataOperation<Medication>(client, 'upsertMedicationBySourceKey', [input]);
