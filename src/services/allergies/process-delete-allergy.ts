import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteAllergyById } from '../../data/allergies/delete-allergy-by-id';

/**
 * Deletes a Allergy by id.
 */
export const processDeleteAllergy = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteAllergyById(client, id);
};
