import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteClinicalResultById } from '../../data/clinical-results/delete-clinical-result-by-id';

/**
 * Deletes a ClinicalResult by id.
 */
export const processDeleteClinicalResult = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteClinicalResultById(client, id);
};
