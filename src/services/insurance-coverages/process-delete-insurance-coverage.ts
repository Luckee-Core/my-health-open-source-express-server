import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteInsuranceCoverageById } from '../../data/insurance-coverages/delete-insurance-coverage-by-id';

/**
 * Deletes a InsuranceCoverage by id.
 */
export const processDeleteInsuranceCoverage = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteInsuranceCoverageById(client, id);
};
