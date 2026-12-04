import type { CanonicalDataClient } from '../canonical-data-client';
import { updateConditionById } from '../../data/conditions/update-condition-by-id';
import type { Condition, UpdateConditionInput } from '../../model/condition';

/**
 * Updates a Condition by id.
 */
export const processUpdateCondition = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateConditionInput,
): Promise<Condition> => {
  return updateConditionById(client, id, input);
};
