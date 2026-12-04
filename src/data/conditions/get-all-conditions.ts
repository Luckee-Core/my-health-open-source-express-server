import type { Condition } from '../../model/condition';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all conditions.
 */
export const getAllConditions = async (
  client: CanonicalDataClient,
): Promise<Condition[]> =>
  invokeCanonicalDataOperation<Condition[]>(client, 'getAllConditions', []);
