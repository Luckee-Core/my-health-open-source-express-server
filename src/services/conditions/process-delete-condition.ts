import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteConditionById } from '../../data/conditions/delete-condition-by-id';

/**
 * Deletes a Condition by id.
 */
export const processDeleteCondition = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteConditionById(client, id);
};
