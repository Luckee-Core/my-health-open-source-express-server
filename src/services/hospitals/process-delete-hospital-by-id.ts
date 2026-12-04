import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteHospitalById } from '../../data/hospitals/delete-hospital-by-id';

/**
 * Deletes a hospital by id.
 */
export const processDeleteHospitalById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteHospitalById(client, id);
};
