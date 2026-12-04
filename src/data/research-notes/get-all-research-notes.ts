import type { ResearchNote } from '../../model/research-note';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all research notes ordered by created_at descending.
 */
export const getAllResearchNotes = async (
  client: CanonicalDataClient,
): Promise<ResearchNote[]> =>
  invokeCanonicalDataOperation<ResearchNote[]>(client, 'getAllResearchNotes', []);
