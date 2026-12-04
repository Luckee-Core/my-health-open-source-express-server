import type { CreateVitalSignInput, VitalSign } from '../../model/vital-sign';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Upserts a VitalSign by (source_system, source_entry_key).
 */
export const upsertVitalSignBySourceKey = async (
  client: CanonicalDataClient,
  input: CreateVitalSignInput,
): Promise<VitalSign> =>
  invokeCanonicalDataOperation<VitalSign>(client, 'upsertVitalSignBySourceKey', [input]);
