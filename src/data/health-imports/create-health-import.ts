import type { CreateHealthImportInput, HealthImport } from '../../model/health-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Inserts a health import batch row.
 */
export const createHealthImport = async (
  client: CanonicalDataClient,
  input: CreateHealthImportInput,
): Promise<HealthImport> =>
  invokeCanonicalDataOperation<HealthImport>(client, 'createHealthImport', [input]);
