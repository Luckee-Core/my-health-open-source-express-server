import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllAppointments } from '../../data/appointments/get-all-appointments';
import type { Appointment } from '../../model/appointment';

/**
 * Loads all appointments.
 */
export const processGetAllAppointments = async (client: CanonicalDataClient): Promise<Appointment[]> => {
  return getAllAppointments(client);
};
