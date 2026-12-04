import type { CanonicalDataClient } from '../canonical-data-client';
import { updateMedicationById } from '../../data/medications/update-medication-by-id';
import type { Medication, UpdateMedicationInput } from '../../model/medication';

/**
 * Updates a Medication by id.
 */
export const processUpdateMedication = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateMedicationInput,
): Promise<Medication> => {
  return updateMedicationById(client, id, input);
};
