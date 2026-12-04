import type { CreateClinicalNoteInput, ClinicalNote } from '../../model/clinical-note';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a ClinicalNote by (source_system, source_entry_key).
 */
export const upsertClinicalNoteBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateClinicalNoteInput,
): Promise<ClinicalNote> =>
  invokeCanonicalDataOperation<ClinicalNote>(client, 'upsertClinicalNoteBySourceKey', [input]);
