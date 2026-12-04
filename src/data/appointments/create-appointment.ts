import type { Appointment, CreateAppointmentInput } from '../../model/appointment';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates an appointment record.
 */
export const createAppointment = async (
  client: CanonicalDataClient,
  input: CreateAppointmentInput,
): Promise<Appointment> =>
  invokeCanonicalDataOperation<Appointment>(client, 'createAppointment', [input]);
