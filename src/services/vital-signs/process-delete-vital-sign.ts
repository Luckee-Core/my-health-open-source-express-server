import type { CanonicalDataClient } from '../canonical-data-client';
import { deleteVitalSignById } from '../../data/vital-signs/delete-vital-sign-by-id';

/**
 * Deletes a VitalSign by id.
 */
export const processDeleteVitalSign = async (client: CanonicalDataClient, id: string): Promise<void> => {
  await deleteVitalSignById(client, id);
};
