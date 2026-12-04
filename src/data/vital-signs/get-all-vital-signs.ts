import type { VitalSign } from '../../model/vital-sign';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all vital-signs.
 */
export const getAllVitalSigns = async (
  client: CanonicalDataClient,
): Promise<VitalSign[]> =>
  invokeCanonicalDataOperation<VitalSign[]>(client, 'getAllVitalSigns', []);
