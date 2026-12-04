import type { CreateFocusAreaInput, FocusArea } from '../../model/focus-area';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a focus area record.
 */
export const createFocusArea = async (
  client: CanonicalDataClient,
  input: CreateFocusAreaInput,
): Promise<FocusArea> =>
  invokeCanonicalDataOperation<FocusArea>(client, 'createFocusArea', [input]);
