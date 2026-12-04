import type { Hospital } from '../../model/hospital';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all hospitals ordered by name.
 */
export const getAllHospitals = async (
  client: CanonicalDataClient,
): Promise<Hospital[]> =>
  invokeCanonicalDataOperation<Hospital[]>(client, 'getAllHospitals', []);
