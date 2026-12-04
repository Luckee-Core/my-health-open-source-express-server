import type { FocusArea, UpdateFocusAreaInput } from '../../model/focus-area';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a focus area by id.
 */
export const updateFocusAreaById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateFocusAreaInput,
): Promise<FocusArea> =>
  invokeCanonicalDataOperation<FocusArea>(client, 'updateFocusAreaById', [id, input]);
