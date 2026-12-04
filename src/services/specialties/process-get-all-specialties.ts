import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllSpecialties } from '../../data/specialties/get-all-specialties';
import type { Specialty } from '../../model/specialty';

/**
 * Loads all specialties.
 */
export const processGetAllSpecialties = async (client: CanonicalDataClient): Promise<Specialty[]> => {
  return getAllSpecialties(client);
};
