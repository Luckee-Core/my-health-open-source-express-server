import type { HealthImport } from '../../model/health-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads one health import by id.
 */
export const getHealthImportById = async (
  client: CanonicalDataClient,
  id: string,
): Promise<HealthImport | null> =>
  invokeCanonicalDataOperation<HealthImport | null>(client, 'getHealthImportById', [id]);
