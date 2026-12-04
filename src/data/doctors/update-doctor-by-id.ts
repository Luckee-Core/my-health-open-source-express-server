import type { Doctor, UpdateDoctorInput } from '../../model/doctor';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a doctor by id.
 */
export const updateDoctorById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateDoctorInput,
): Promise<Doctor> =>
  invokeCanonicalDataOperation<Doctor>(client, 'updateDoctorById', [id, input]);
