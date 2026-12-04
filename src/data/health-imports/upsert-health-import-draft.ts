import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts the full import draft JSON for a health import id.
 */
export const upsertHealthImportDraft = async (
  client: CanonicalDataClient,
  healthImportId: string,
  draftJson: unknown,
): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'upsertHealthImportDraft', [healthImportId, draftJson]);
