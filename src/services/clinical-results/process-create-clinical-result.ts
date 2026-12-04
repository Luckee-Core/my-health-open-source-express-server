import type { CanonicalDataClient } from '../canonical-data-client';
import { createClinicalResult } from '../../data/clinical-results/create-clinical-result';
import type { CreateClinicalResultInput, ClinicalResult } from '../../model/clinical-result';

/**
 * Creates a ClinicalResult after light validation.
 */
export const processCreateClinicalResult = async (
  client: CanonicalDataClient,
  input: CreateClinicalResultInput,
): Promise<ClinicalResult> => {
  return createClinicalResult(client, input);
};
