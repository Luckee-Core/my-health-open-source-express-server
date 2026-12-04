import type { Appointment, UpdateAppointmentInput } from '../../model/appointment';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates an appointment by id.
 */
export const updateAppointmentById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateAppointmentInput,
): Promise<Appointment> =>
  invokeCanonicalDataOperation<Appointment>(client, 'updateAppointmentById', [id, input]);
