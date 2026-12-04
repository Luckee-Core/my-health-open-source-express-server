import type { Specialty } from '../../model/specialty';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Fetches one specialty by id; null when it does not exist.
 */
export const getSpecialtyById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<Specialty | null> =>
  invokeCanonicalDataOperation<Specialty | null>(client, 'getSpecialtyById', [id]);
