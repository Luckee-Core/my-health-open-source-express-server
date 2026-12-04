import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteMedicationById } from '../../data/medications/delete-medication-by-id';

/**
 * Deletes a Medication by id.
 */
export const processDeleteMedication = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteMedicationById(client, id);
};
