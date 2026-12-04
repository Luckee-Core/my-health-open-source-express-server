import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllHospitals } from '../../data/hospitals/get-all-hospitals';
import type { Hospital } from '../../model/hospital';

/**
 * Loads all hospitals.
 */
export const processGetAllHospitals = async (client: CanonicalDataClient): Promise<Hospital[]> => {
  return getAllHospitals(client);
};
