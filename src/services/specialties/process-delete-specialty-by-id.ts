import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteSpecialtyById } from '../../data/specialties/delete-specialty-by-id';

/**
 * Deletes a specialty by id.
 */
export const processDeleteSpecialtyById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteSpecialtyById(client, id);
};
