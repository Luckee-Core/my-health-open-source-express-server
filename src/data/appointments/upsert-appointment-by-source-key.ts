import type { Appointment, CreateAppointmentInput } from '../../model/appointment';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts an appointment by (source_system, source_entry_key).
 */
export const upsertAppointmentBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateAppointmentInput,
): Promise<Appointment> =>
  invokeCanonicalDataOperation<Appointment>(client, 'upsertAppointmentBySourceKey', [input]);
