import type { CreateVitalSignInput, VitalSign } from '../../model/vital-sign';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Creates a VitalSign record.
 */
export const createVitalSign = async (
  client: CanonicalDataClient,
  input: CreateVitalSignInput,
): Promise<VitalSign> =>
  invokeCanonicalDataOperation<VitalSign>(client, 'createVitalSign', [input]);
