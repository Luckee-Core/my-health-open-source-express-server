import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads the full draft JSON for a health import.
 */
export const getHealthImportDraftJson = async (
  client: CanonicalDataClient,
  healthImportId: string,
): Promise<unknown | null> =>
  invokeCanonicalDataOperation<unknown | null>(client, 'getHealthImportDraftJson', [healthImportId]);
