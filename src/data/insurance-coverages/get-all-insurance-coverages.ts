import type { InsuranceCoverage } from '../../model/insurance-coverage';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all insurance-coverages.
 */
export const getAllInsuranceCoverages = async (
  client: CanonicalDataClient,
): Promise<InsuranceCoverage[]> =>
  invokeCanonicalDataOperation<InsuranceCoverage[]>(client, 'getAllInsuranceCoverages', []);
