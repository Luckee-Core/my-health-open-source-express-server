import type { Appointment } from '../../model/appointment';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all appointments ordered by scheduled_at ascending.
 */
export const getAllAppointments = async (
  client: CanonicalDataClient,
): Promise<Appointment[]> =>
  invokeCanonicalDataOperation<Appointment[]>(client, 'getAllAppointments', []);
