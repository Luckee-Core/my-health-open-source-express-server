import { getSpecialtyById } from '../../data/specialties';
import type { CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Validates that a specialty id exists.
 */
export const assertSpecialtyExists = async (
  client: CanonicalDataClient,
  specialtyId: string,
): Promise<void> => {
  try {
    const row = await getSpecialtyById(client, specialtyId);
    if (!row) {
      throw new Error('specialty not found');
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'specialty not found') {
      throw error;
    }
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to validate specialty: ${message}`);
  }
};
