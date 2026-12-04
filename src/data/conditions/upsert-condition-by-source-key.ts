import type { CreateConditionInput, Condition } from '../../model/condition';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a Condition by (source_system, source_entry_key).
 */
export const upsertConditionBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateConditionInput,
): Promise<Condition> =>
  invokeCanonicalDataOperation<Condition>(client, 'upsertConditionBySourceKey', [input]);
