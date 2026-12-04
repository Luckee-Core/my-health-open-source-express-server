import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteDoctorById } from '../../data/doctors/delete-doctor-by-id';

/**
 * Deletes a doctor by id.
 */
export const processDeleteDoctorById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteDoctorById(client, id);
};
