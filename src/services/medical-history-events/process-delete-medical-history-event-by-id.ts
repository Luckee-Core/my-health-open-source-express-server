import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteMedicalHistoryEventById } from '../../data/medical-history-events/delete-medical-history-event-by-id';

/**
 * Deletes a medical history event by id.
 */
export const processDeleteMedicalHistoryEventById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<void> => {
  await deleteMedicalHistoryEventById(client, id);
};
