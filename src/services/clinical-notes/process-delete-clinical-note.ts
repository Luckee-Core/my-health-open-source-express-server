import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteClinicalNoteById } from '../../data/clinical-notes/delete-clinical-note-by-id';

/**
 * Deletes a ClinicalNote by id.
 */
export const processDeleteClinicalNote = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteClinicalNoteById(client, id);
};
