import type { Medication } from '../../model/medication';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all medications.
 */
export const getAllMedications = async (
  client: CanonicalDataClient,
): Promise<Medication[]> =>
  invokeCanonicalDataOperation<Medication[]>(client, 'getAllMedications', []);
