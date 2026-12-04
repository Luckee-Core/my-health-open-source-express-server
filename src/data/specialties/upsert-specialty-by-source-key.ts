import type { CreateSpecialtyInput, Specialty } from '../../model/specialty';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a specialty by (source_system, source_entry_key), or attaches provenance
 * to an existing row matched by lower(name) when that row has no source key yet.
 */
export const upsertSpecialtyBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateSpecialtyInput,
): Promise<Specialty> =>
  invokeCanonicalDataOperation<Specialty>(client, 'upsertSpecialtyBySourceKey', [input]);
