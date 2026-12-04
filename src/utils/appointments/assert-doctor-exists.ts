import { getDoctorById } from '../../data/doctors';
import type { CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Validates that a doctor id exists.
 */
export const assertDoctorExists = async (
  client: CanonicalDataClient,
  doctorId: string,
): Promise<void> => {
  try {
    const row = await getDoctorById(client, doctorId);
    if (!row) {
      throw new Error('doctor not found');
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'doctor not found') {
      throw error;
    }
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to validate doctor: ${message}`);
  }
};
