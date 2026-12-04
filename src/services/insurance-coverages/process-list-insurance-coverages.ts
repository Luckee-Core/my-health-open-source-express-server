import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllInsuranceCoverages } from '../../data/insurance-coverages/get-all-insurance-coverages';
import type { InsuranceCoverage } from '../../model/insurance-coverage';

/**
 * Lists all insurance-coverages.
 */
export const processListInsuranceCoverages = async (client: CanonicalDataClient): Promise<InsuranceCoverage[]> => {
  return getAllInsuranceCoverages(client);
};
