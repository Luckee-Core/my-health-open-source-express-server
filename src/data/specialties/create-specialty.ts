import type { CreateSpecialtyInput, Specialty } from '../../model/specialty';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a specialty record.
 */
export const createSpecialty = async (
  client: CanonicalDataClient,
  input: CreateSpecialtyInput,
): Promise<Specialty> =>
  invokeCanonicalDataOperation<Specialty>(client, 'createSpecialty', [input]);
