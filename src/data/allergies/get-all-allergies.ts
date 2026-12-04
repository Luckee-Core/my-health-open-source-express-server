import type { Allergy } from '../../model/allergy';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all allergies.
 */
export const getAllAllergies = async (
  client: CanonicalDataClient,
): Promise<Allergy[]> =>
  invokeCanonicalDataOperation<Allergy[]>(client, 'getAllAllergies', []);
