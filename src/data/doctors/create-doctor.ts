import type { CreateDoctorInput, Doctor } from '../../model/doctor';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a doctor record.
 */
export const createDoctor = async (
  client: CanonicalDataClient,
  input: CreateDoctorInput,
): Promise<Doctor> =>
  invokeCanonicalDataOperation<Doctor>(client, 'createDoctor', [input]);
