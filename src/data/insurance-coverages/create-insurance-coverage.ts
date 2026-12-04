import type { CreateInsuranceCoverageInput, InsuranceCoverage } from '../../model/insurance-coverage';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a InsuranceCoverage record.
 */
export const createInsuranceCoverage = async (
  client: CanonicalDataClient,
  input: CreateInsuranceCoverageInput,
): Promise<InsuranceCoverage> =>
  invokeCanonicalDataOperation<InsuranceCoverage>(client, 'createInsuranceCoverage', [input]);
