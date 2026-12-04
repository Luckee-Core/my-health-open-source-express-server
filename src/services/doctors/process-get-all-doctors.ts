import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllDoctors } from '../../data/doctors/get-all-doctors';
import type { Doctor } from '../../model/doctor';

/**
 * Loads all doctors.
 */
export const processGetAllDoctors = async (client: CanonicalDataClient): Promise<Doctor[]> => {
  return getAllDoctors(client);
};
