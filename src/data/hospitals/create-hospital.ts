import type { CreateHospitalInput, Hospital } from '../../model/hospital';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a hospital / medical facility record.
 */
export const createHospital = async (
  client: CanonicalDataClient,
  input: CreateHospitalInput,
): Promise<Hospital> =>
  invokeCanonicalDataOperation<Hospital>(client, 'createHospital', [input]);
