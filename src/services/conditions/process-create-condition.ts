import type { CanonicalDataClient } from '../canonical-data-client';
import { createCondition } from '../../data/conditions/create-condition';
import type { CreateConditionInput, Condition } from '../../model/condition';

/**
 * Creates a Condition after light validation.
 */
export const processCreateCondition = async (
  client: CanonicalDataClient,
  input: CreateConditionInput,
): Promise<Condition> => {
  return createCondition(client, input);
};
