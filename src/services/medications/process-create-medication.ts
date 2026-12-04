import type { CanonicalDataClient } from '../canonical-data-client';
import { createMedication } from '../../data/medications/create-medication';
import type { CreateMedicationInput, Medication } from '../../model/medication';

/**
 * Creates a Medication after light validation.
 */
export const processCreateMedication = async (
  client: CanonicalDataClient,
  input: CreateMedicationInput,
): Promise<Medication> => {
  return createMedication(client, input);
};
