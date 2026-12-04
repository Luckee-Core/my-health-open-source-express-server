import type { CanonicalDataClient } from '../canonical-data-client';
import { createSpecialty } from '../../data/specialties/create-specialty';
import type { CreateSpecialtyInput, Specialty } from '../../model/specialty';

/**
 * Creates a specialty after validating input.
 */
export const processCreateSpecialty = async (
  client: CanonicalDataClient,
  input: CreateSpecialtyInput,
): Promise<Specialty> => {
  const name = input.name?.trim() ?? '';
  if (!name) {
    throw new Error('name is required');
  }

  return createSpecialty(client, { name });
};
