import type { CanonicalDataClient } from '../canonical-data-client';
import { createAllergy } from '../../data/allergies/create-allergy';
import type { CreateAllergyInput, Allergy } from '../../model/allergy';

/**
 * Creates a Allergy after light validation.
 */
export const processCreateAllergy = async (
  client: CanonicalDataClient,
  input: CreateAllergyInput,
): Promise<Allergy> => {
  return createAllergy(client, input);
};
