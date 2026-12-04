import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllMedicalHistoryEvents } from '../../data/medical-history-events/get-all-medical-history-events';
import type { MedicalHistoryEvent } from '../../model/medical-history-event';

/**
 * Loads all medical history events.
 */
export const processGetAllMedicalHistoryEvents = async (
  client: CanonicalDataClient,
): Promise<MedicalHistoryEvent[]> => getAllMedicalHistoryEvents(client);
