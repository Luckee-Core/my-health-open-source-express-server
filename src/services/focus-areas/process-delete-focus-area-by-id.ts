import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteFocusAreaById } from '../../data/focus-areas/delete-focus-area-by-id';

/**
 * Deletes a focus area by id.
 */
export const processDeleteFocusAreaById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteFocusAreaById(client, id);
};
