import type { ClinicalResult, UpdateClinicalResultInput } from '../../model/clinical-result';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a ClinicalResult by id.
 */
export const updateClinicalResultById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateClinicalResultInput,
): Promise<ClinicalResult> =>
  invokeCanonicalDataOperation<ClinicalResult>(client, 'updateClinicalResultById', [id, input]);
