import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllAllergies } from '../../data/allergies/get-all-allergies';
import type { Allergy } from '../../model/allergy';

/**
 * Lists all allergies.
 */
export const processListAllergies = async (client: CanonicalDataClient): Promise<Allergy[]> => {
  return getAllAllergies(client);
};
