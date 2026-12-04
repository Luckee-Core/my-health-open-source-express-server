import type { CreateClinicalNoteInput, ClinicalNote } from '../../model/clinical-note';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a ClinicalNote record.
 */
export const createClinicalNote = async (
  client: CanonicalDataClient,
  input: CreateClinicalNoteInput,
): Promise<ClinicalNote> =>
  invokeCanonicalDataOperation<ClinicalNote>(client, 'createClinicalNote', [input]);
