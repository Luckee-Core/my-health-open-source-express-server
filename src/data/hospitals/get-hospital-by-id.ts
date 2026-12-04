import type { Hospital } from '../../model/hospital';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Fetches one hospital by id; null when it does not exist.
 */
export const getHospitalById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<Hospital | null> =>
  invokeCanonicalDataOperation<Hospital | null>(client, 'getHospitalById', [id]);
