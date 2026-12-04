import type { DailyEntry } from '../../model/daily-entry';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all daily entries ordered by entry_date descending.
 */
export const getAllDailyEntries = async (
  client: CanonicalDataClient,
): Promise<DailyEntry[]> =>
  invokeCanonicalDataOperation<DailyEntry[]>(client, 'getAllDailyEntries', []);
