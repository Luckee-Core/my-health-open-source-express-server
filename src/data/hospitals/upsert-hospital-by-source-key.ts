import type { CreateHospitalInput, Hospital } from '../../model/hospital';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a hospital by (source_system, source_entry_key), or attaches provenance
 * to an existing row matched by lower(name) when that row has no source key yet.
 */
export const upsertHospitalBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateHospitalInput,
): Promise<Hospital> =>
  invokeCanonicalDataOperation<Hospital>(client, 'upsertHospitalBySourceKey', [input]);
