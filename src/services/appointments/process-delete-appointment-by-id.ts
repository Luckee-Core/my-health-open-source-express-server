import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteAppointmentById } from '../../data/appointments/delete-appointment-by-id';

/**
 * Deletes an appointment by id.
 */
export const processDeleteAppointmentById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteAppointmentById(client, id);
};
