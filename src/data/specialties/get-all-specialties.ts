import type { Specialty } from '../../model/specialty';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all specialties ordered by name.
 */
export const getAllSpecialties = async (
  client: CanonicalDataClient,
): Promise<Specialty[]> =>
  invokeCanonicalDataOperation<Specialty[]>(client, 'getAllSpecialties', []);
