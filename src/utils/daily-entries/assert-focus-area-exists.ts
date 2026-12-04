import { getFocusAreaById } from '../../data/focus-areas';
import type { CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Validates that a focus area id exists.
 */
export const assertFocusAreaExists = async (
  client: CanonicalDataClient,
  focusAreaId: string,
): Promise<void> => {
  try {
    const row = await getFocusAreaById(client, focusAreaId);
    if (!row) {
      throw new Error('focus area not found');
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'focus area not found') {
      throw error;
    }
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to validate focus area: ${message}`);
  }
};
