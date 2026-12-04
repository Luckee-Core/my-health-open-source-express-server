import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllVitalSigns } from '../../data/vital-signs/get-all-vital-signs';
import type { VitalSign } from '../../model/vital-sign';

/**
 * Lists all vital-signs.
 */
export const processListVitalSigns = async (client: CanonicalDataClient): Promise<VitalSign[]> => {
  return getAllVitalSigns(client);
};
