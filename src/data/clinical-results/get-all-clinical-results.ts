import type { ClinicalResult } from '../../model/clinical-result';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all clinical-results.
 */
export const getAllClinicalResults = async (
  client: CanonicalDataClient,
): Promise<ClinicalResult[]> =>
  invokeCanonicalDataOperation<ClinicalResult[]>(client, 'getAllClinicalResults', []);
