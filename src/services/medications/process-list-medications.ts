import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllMedications } from '../../data/medications/get-all-medications';
import type { Medication } from '../../model/medication';

/**
 * Lists all medications.
 */
export const processListMedications = async (client: CanonicalDataClient): Promise<Medication[]> => {
  return getAllMedications(client);
};
