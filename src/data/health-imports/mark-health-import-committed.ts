import type { HealthImport } from '../../model/health-import';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Marks a previewed import as committed. Returns null if not previewed (race).
 */
export const markHealthImportCommitted = async (
  client: CanonicalDataClient,
  id: string,
  summaryJson: Record<string, unknown>,
): Promise<HealthImport | null> =>
  invokeCanonicalDataOperation<HealthImport | null>(client, 'markHealthImportCommitted', [id, summaryJson]);
