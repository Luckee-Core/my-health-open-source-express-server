import type { InsuranceCoverage, UpdateInsuranceCoverageInput } from '../../model/insurance-coverage';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a InsuranceCoverage by id.
 */
export const updateInsuranceCoverageById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateInsuranceCoverageInput,
): Promise<InsuranceCoverage> =>
  invokeCanonicalDataOperation<InsuranceCoverage>(client, 'updateInsuranceCoverageById', [id, input]);
