import type { VitalSign, UpdateVitalSignInput } from '../../model/vital-sign';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a VitalSign by id.
 */
export const updateVitalSignById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateVitalSignInput,
): Promise<VitalSign> =>
  invokeCanonicalDataOperation<VitalSign>(client, 'updateVitalSignById', [id, input]);
