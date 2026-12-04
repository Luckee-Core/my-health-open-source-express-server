import { getHospitalById } from '../../data/hospitals';
import type { CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Validates that a hospital id exists.
 */
export const assertHospitalExists = async (
  client: CanonicalDataClient,
  hospitalId: string,
): Promise<void> => {
  try {
    const row = await getHospitalById(client, hospitalId);
    if (!row) {
      throw new Error('hospital not found');
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'hospital not found') {
      throw error;
    }
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to validate hospital: ${message}`);
  }
};
