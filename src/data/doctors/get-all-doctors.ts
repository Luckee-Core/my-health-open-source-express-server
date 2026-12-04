import type { Doctor } from '../../model/doctor';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all doctors ordered by name.
 */
export const getAllDoctors = async (
  client: CanonicalDataClient,
): Promise<Doctor[]> =>
  invokeCanonicalDataOperation<Doctor[]>(client, 'getAllDoctors', []);
