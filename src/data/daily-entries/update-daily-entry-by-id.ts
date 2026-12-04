import type { DailyEntry, UpdateDailyEntryInput } from '../../model/daily-entry';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a daily entry by id.
 */
export const updateDailyEntryById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateDailyEntryInput,
): Promise<DailyEntry> =>
  invokeCanonicalDataOperation<DailyEntry>(client, 'updateDailyEntryById', [id, input]);
