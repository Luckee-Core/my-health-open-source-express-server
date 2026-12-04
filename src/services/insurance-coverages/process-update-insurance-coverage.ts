import type { CanonicalDataClient } from '../canonical-data-client';
import { updateInsuranceCoverageById } from '../../data/insurance-coverages/update-insurance-coverage-by-id';
import type { InsuranceCoverage, UpdateInsuranceCoverageInput } from '../../model/insurance-coverage';

/**
 * Updates a InsuranceCoverage by id.
 */
export const processUpdateInsuranceCoverage = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateInsuranceCoverageInput,
): Promise<InsuranceCoverage> => {
  return updateInsuranceCoverageById(client, id, input);
};
