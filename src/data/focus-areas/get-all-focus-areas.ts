import type { FocusArea } from '../../model/focus-area';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all focus areas ordered by name ascending.
 */
export const getAllFocusAreas = async (
  client: CanonicalDataClient,
): Promise<FocusArea[]> =>
  invokeCanonicalDataOperation<FocusArea[]>(client, 'getAllFocusAreas', []);
