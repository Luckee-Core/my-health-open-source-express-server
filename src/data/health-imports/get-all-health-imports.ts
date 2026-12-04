import type { HealthImport } from '../../model/health-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Lists health imports newest first.
 */
export const getAllHealthImports = async (
  client: CanonicalDataClient,
): Promise<HealthImport[]> =>
  invokeCanonicalDataOperation<HealthImport[]>(client, 'getAllHealthImports', []);
