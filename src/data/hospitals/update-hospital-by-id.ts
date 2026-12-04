import type { Hospital, UpdateHospitalInput } from '../../model/hospital';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a hospital by id.
 */
export const updateHospitalById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateHospitalInput,
): Promise<Hospital> =>
  invokeCanonicalDataOperation<Hospital>(client, 'updateHospitalById', [id, input]);
