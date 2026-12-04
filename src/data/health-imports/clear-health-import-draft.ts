import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Clears draft JSON after successful commit (keeps import metadata row).
 */
export const clearHealthImportDraft = async (
  client: CanonicalDataClient,
  healthImportId: string,
): Promise<void> =>
  invokeCanonicalDataOperation<void>(client, 'clearHealthImportDraft', [healthImportId]);
