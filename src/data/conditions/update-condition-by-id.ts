import type { Condition, UpdateConditionInput } from '../../model/condition';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a Condition by id.
 */
export const updateConditionById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateConditionInput,
): Promise<Condition> =>
  invokeCanonicalDataOperation<Condition>(client, 'updateConditionById', [id, input]);
