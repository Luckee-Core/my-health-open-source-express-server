import type { FocusArea } from '../../model/focus-area';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Fetches one focus area by id; null when it does not exist.
 */
export const getFocusAreaById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<FocusArea | null> =>
  invokeCanonicalDataOperation<FocusArea | null>(client, 'getFocusAreaById', [id]);
