import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllResearchNotes } from '../../data/research-notes/get-all-research-notes';
import type { ResearchNote } from '../../model/research-note';

/**
 * Loads all research notes.
 */
export const processGetAllResearchNotes = async (client: CanonicalDataClient): Promise<ResearchNote[]> =>
  getAllResearchNotes(client);
