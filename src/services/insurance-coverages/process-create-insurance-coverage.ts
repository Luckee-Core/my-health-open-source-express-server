import type { CanonicalDataClient } from '../canonical-data-client';
import { createInsuranceCoverage } from '../../data/insurance-coverages/create-insurance-coverage';
import type { CreateInsuranceCoverageInput, InsuranceCoverage } from '../../model/insurance-coverage';

/**
 * Creates a InsuranceCoverage after light validation.
 */
export const processCreateInsuranceCoverage = async (
  client: CanonicalDataClient,
  input: CreateInsuranceCoverageInput,
): Promise<InsuranceCoverage> => {
  return createInsuranceCoverage(client, input);
};
