import type { Appointment } from '../../model/appointment';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Fetches one appointment row by id.
 */
export const getAppointmentById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<Appointment | null> =>
  invokeCanonicalDataOperation<Appointment | null>(client, 'getAppointmentById', [id]);
