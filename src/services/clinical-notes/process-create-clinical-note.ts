import type { CanonicalDataClient } from '../canonical-data-client';
import { createClinicalNote } from '../../data/clinical-notes/create-clinical-note';
import type { CreateClinicalNoteInput, ClinicalNote } from '../../model/clinical-note';

/**
 * Creates a ClinicalNote after light validation.
 */
export const processCreateClinicalNote = async (
  client: CanonicalDataClient,
  input: CreateClinicalNoteInput,
): Promise<ClinicalNote> => {
  return createClinicalNote(client, input);
};
