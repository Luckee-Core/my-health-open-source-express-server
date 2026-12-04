import type { Doctor } from '../../model/doctor';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Fetches one doctor by id; null when it does not exist.
 */
export const getDoctorById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<Doctor | null> =>
  invokeCanonicalDataOperation<Doctor | null>(client, 'getDoctorById', [id]);
