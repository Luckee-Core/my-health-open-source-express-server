import type { CreateMedicalHistoryEventInput, MedicalHistoryEvent } from '../../model/medical-history-event';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a medical history event by (source_system, source_entry_key).
 */
export const upsertMedicalHistoryEventBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateMedicalHistoryEventInput,
): Promise<MedicalHistoryEvent> =>
  invokeCanonicalDataOperation<MedicalHistoryEvent>(client, 'upsertMedicalHistoryEventBySourceKey', [input]);
