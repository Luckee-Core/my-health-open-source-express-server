import type { Medication, UpdateMedicationInput } from '../../model/medication';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a Medication by id.
 */
export const updateMedicationById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateMedicationInput,
): Promise<Medication> =>
  invokeCanonicalDataOperation<Medication>(client, 'updateMedicationById', [id, input]);
