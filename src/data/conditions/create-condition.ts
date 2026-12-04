import type { CreateConditionInput, Condition } from '../../model/condition';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a Condition record.
 */
export const createCondition = async (
  client: CanonicalDataClient,
  input: CreateConditionInput,
): Promise<Condition> =>
  invokeCanonicalDataOperation<Condition>(client, 'createCondition', [input]);
