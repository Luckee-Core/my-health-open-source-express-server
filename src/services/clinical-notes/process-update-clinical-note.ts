import type { CanonicalDataClient } from '../canonical-data-client';
import { updateClinicalNoteById } from '../../data/clinical-notes/update-clinical-note-by-id';
import type { ClinicalNote, UpdateClinicalNoteInput } from '../../model/clinical-note';

/**
 * Updates a ClinicalNote by id.
 */
export const processUpdateClinicalNote = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateClinicalNoteInput,
): Promise<ClinicalNote> => {
  return updateClinicalNoteById(client, id, input);
};
