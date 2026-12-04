import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllClinicalNotes } from '../../data/clinical-notes/get-all-clinical-notes';
import type { ClinicalNote } from '../../model/clinical-note';

/**
 * Lists all clinical-notes.
 */
export const processListClinicalNotes = async (client: CanonicalDataClient): Promise<ClinicalNote[]> => {
  return getAllClinicalNotes(client);
};
