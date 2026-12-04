import type { HealthImport, UpdateHealthImportInput } from '../../model/health-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Updates a health import by id.
 */
export const updateHealthImportById = async (
  client: CanonicalDataClient,
  id: string,
  input: UpdateHealthImportInput,
): Promise<HealthImport> =>
  invokeCanonicalDataOperation<HealthImport>(client, 'updateHealthImportById', [id, input]);
