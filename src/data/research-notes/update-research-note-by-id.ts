import type { ResearchNote, UpdateResearchNoteInput } from '../../model/research-note';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a research note by id.
 */
export const updateResearchNoteById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateResearchNoteInput,
): Promise<ResearchNote> =>
  invokeCanonicalDataOperation<ResearchNote>(client, 'updateResearchNoteById', [id, input]);
