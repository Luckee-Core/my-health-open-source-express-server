import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllFocusAreas } from '../../data/focus-areas/get-all-focus-areas';
import type { FocusArea } from '../../model/focus-area';

/**
 * Loads all focus areas.
 */
export const processGetAllFocusAreas = async (client: CanonicalDataClient): Promise<FocusArea[]> => {
  return getAllFocusAreas(client);
};
