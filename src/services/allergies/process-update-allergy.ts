import type { CanonicalDataClient } from '../canonical-data-client';
import { updateAllergyById } from '../../data/allergies/update-allergy-by-id';
import type { Allergy, UpdateAllergyInput } from '../../model/allergy';

/**
 * Updates a Allergy by id.
 */
export const processUpdateAllergy = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateAllergyInput,
): Promise<Allergy> => {
  return updateAllergyById(client, id, input);
};
