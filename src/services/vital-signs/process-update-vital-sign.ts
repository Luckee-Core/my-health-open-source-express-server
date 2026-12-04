import type { CanonicalDataClient } from '../canonical-data-client';
import { updateVitalSignById } from '../../data/vital-signs/update-vital-sign-by-id';
import type { VitalSign, UpdateVitalSignInput } from '../../model/vital-sign';

/**
 * Updates a VitalSign by id.
 */
export const processUpdateVitalSign = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateVitalSignInput,
): Promise<VitalSign> => {
  return updateVitalSignById(client, id, input);
};
