import type { CreateInsuranceCoverageInput, InsuranceCoverage } from '../../model/insurance-coverage';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a InsuranceCoverage by (source_system, source_entry_key).
 */
export const upsertInsuranceCoverageBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateInsuranceCoverageInput,
): Promise<InsuranceCoverage> =>
  invokeCanonicalDataOperation<InsuranceCoverage>(client, 'upsertInsuranceCoverageBySourceKey', [input]);
