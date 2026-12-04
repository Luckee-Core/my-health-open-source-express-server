import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllConditions } from '../../data/conditions/get-all-conditions';
import type { Condition } from '../../model/condition';

/**
 * Lists all conditions.
 */
export const processListConditions = async (client: CanonicalDataClient): Promise<Condition[]> => {
  return getAllConditions(client);
};
