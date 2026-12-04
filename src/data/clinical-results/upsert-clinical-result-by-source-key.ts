import type { CreateClinicalResultInput, ClinicalResult } from '../../model/clinical-result';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a ClinicalResult by (source_system, source_entry_key).
 */
export const upsertClinicalResultBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateClinicalResultInput,
): Promise<ClinicalResult> =>
  invokeCanonicalDataOperation<ClinicalResult>(client, 'upsertClinicalResultBySourceKey', [input]);
