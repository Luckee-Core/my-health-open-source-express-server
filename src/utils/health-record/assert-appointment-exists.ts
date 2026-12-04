import { getAppointmentById } from '../../data/appointments';
import type { CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Validates that an appointment id exists when provided.
 */
export const assertAppointmentExists = async (
  client: CanonicalDataClient,
  appointmentId: string,
): Promise<void> => {
  try {
    const row = await getAppointmentById(client, appointmentId);
    if (!row) {
      throw new Error('appointment not found');
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'appointment not found') {
      throw error;
    }
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to validate appointment: ${message}`);
  }
};
