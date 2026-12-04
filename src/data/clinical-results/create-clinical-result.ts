import type { CreateClinicalResultInput, ClinicalResult } from '../../model/clinical-result';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a ClinicalResult record.
 */
export const createClinicalResult = async (
  client: CanonicalDataClient,
  input: CreateClinicalResultInput,
): Promise<ClinicalResult> =>
  invokeCanonicalDataOperation<ClinicalResult>(client, 'createClinicalResult', [input]);
