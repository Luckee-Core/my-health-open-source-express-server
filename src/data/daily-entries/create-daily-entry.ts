import type { CreateDailyEntryInput, DailyEntry } from '../../model/daily-entry';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a daily entry record.
 */
export const createDailyEntry = async (
  client: CanonicalDataClient,
  input: CreateDailyEntryInput,
): Promise<DailyEntry> =>
  invokeCanonicalDataOperation<DailyEntry>(client, 'createDailyEntry', [input]);
