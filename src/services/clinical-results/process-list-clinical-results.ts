import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllClinicalResults } from '../../data/clinical-results/get-all-clinical-results';
import type { ClinicalResult } from '../../model/clinical-result';

/**
 * Lists all clinical-results.
 */
export const processListClinicalResults = async (client: CanonicalDataClient): Promise<ClinicalResult[]> => {
  return getAllClinicalResults(client);
};
