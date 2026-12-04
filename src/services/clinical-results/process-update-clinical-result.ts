import type { CanonicalDataClient } from '../canonical-data-client';
import { updateClinicalResultById } from '../../data/clinical-results/update-clinical-result-by-id';
import type { ClinicalResult, UpdateClinicalResultInput } from '../../model/clinical-result';

/**
 * Updates a ClinicalResult by id.
 */
export const processUpdateClinicalResult = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateClinicalResultInput,
): Promise<ClinicalResult> => {
  return updateClinicalResultById(client, id, input);
};
