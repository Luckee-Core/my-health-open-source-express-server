import type { CreateMedicationInput, Medication } from '../../model/medication';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a Medication record.
 */
export const createMedication = async (
  client: CanonicalDataClient,
  input: CreateMedicationInput,
): Promise<Medication> =>
  invokeCanonicalDataOperation<Medication>(client, 'createMedication', [input]);
