import type { Specialty, UpdateSpecialtyInput } from '../../model/specialty';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a specialty by id.
 */
export const updateSpecialtyById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateSpecialtyInput,
): Promise<Specialty> =>
  invokeCanonicalDataOperation<Specialty>(client, 'updateSpecialtyById', [id, input]);
