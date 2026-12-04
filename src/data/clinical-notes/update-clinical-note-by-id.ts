import type { ClinicalNote, UpdateClinicalNoteInput } from '../../model/clinical-note';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a ClinicalNote by id.
 */
export const updateClinicalNoteById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateClinicalNoteInput,
): Promise<ClinicalNote> =>
  invokeCanonicalDataOperation<ClinicalNote>(client, 'updateClinicalNoteById', [id, input]);
