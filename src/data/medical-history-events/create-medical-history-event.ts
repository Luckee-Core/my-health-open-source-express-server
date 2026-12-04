import type { CreateMedicalHistoryEventInput, MedicalHistoryEvent } from '../../model/medical-history-event';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a medical history event record.
 */
export const createMedicalHistoryEvent = async (
  client: CanonicalDataClient,
  input: CreateMedicalHistoryEventInput,
): Promise<MedicalHistoryEvent> =>
  invokeCanonicalDataOperation<MedicalHistoryEvent>(client, 'createMedicalHistoryEvent', [input]);
