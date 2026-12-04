import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteResearchNoteById } from '../../data/research-notes/delete-research-note-by-id';

/**
 * Deletes a research note by id.
 */
export const processDeleteResearchNoteById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteResearchNoteById(client, id);
};
