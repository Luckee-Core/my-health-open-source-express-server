import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllDailyEntries } from '../../data/daily-entries/get-all-daily-entries';
import type { DailyEntry } from '../../model/daily-entry';

/**
 * Loads all daily entries.
 */
export const processGetAllDailyEntries = async (client: CanonicalDataClient): Promise<DailyEntry[]> => {
  return getAllDailyEntries(client);
};
