import type { CanonicalDataClient } from '../canonical-data-client';
import { createVitalSign } from '../../data/vital-signs/create-vital-sign';
import type { CreateVitalSignInput, VitalSign } from '../../model/vital-sign';

/**
 * Creates a VitalSign after light validation.
 */
export const processCreateVitalSign = async (
  client: CanonicalDataClient,
  input: CreateVitalSignInput,
): Promise<VitalSign> => {
  return createVitalSign(client, input);
};
