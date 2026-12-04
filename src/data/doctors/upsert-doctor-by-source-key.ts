import type { CreateDoctorInput, Doctor } from '../../model/doctor';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a doctor by (source_system, source_entry_key).
 */
export const upsertDoctorBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateDoctorInput,
): Promise<Doctor> =>
  invokeCanonicalDataOperation<Doctor>(client, 'upsertDoctorBySourceKey', [input]);
