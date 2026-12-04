import type { HealthImport } from '../../model/health-import';
import type { HealthImportSummary } from '../../services/health-import/types';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Commits a previewed health import draft in one storage transaction (storage ADR 014); throws
 * 'already committed or not found' when the draft is gone.
 */
export const commitHealthImport = async (
  client: CanonicalDataClient,
  previewId: string,
  summary: HealthImportSummary,
  sourceSystem: string,
): Promise<HealthImport> =>
  invokeCanonicalDataOperation<HealthImport>(client, 'commitHealthImport', [previewId, summary, sourceSystem]);
