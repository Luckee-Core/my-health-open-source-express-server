import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteDailyEntryById } from '../../data/daily-entries/delete-daily-entry-by-id';

/**
 * Deletes a daily entry by id.
 */
export const processDeleteDailyEntryById = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteDailyEntryById(client, id);
};
