import type { MedicalHistoryEvent, UpdateMedicalHistoryEventInput } from '../../model/medical-history-event';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a medical history event by id.
 */
export const updateMedicalHistoryEventById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateMedicalHistoryEventInput,
): Promise<MedicalHistoryEvent> =>
  invokeCanonicalDataOperation<MedicalHistoryEvent>(client, 'updateMedicalHistoryEventById', [id, input]);
