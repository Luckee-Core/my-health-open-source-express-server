import type { CreateResearchNoteInput, ResearchNote } from '../../model/research-note';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a research note record.
 */
export const createResearchNote = async (
  client: CanonicalDataClient,
  input: CreateResearchNoteInput,
): Promise<ResearchNote> =>
  invokeCanonicalDataOperation<ResearchNote>(client, 'createResearchNote', [input]);
