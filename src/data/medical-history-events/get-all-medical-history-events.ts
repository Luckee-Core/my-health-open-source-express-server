import type { MedicalHistoryEvent } from '../../model/medical-history-event';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all medical history events ordered by event date descending.
 */
export const getAllMedicalHistoryEvents = async (
  client: CanonicalDataClient,
): Promise<MedicalHistoryEvent[]> =>
  invokeCanonicalDataOperation<MedicalHistoryEvent[]>(client, 'getAllMedicalHistoryEvents', []);
