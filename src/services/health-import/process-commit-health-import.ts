import type { CanonicalDataClient } from '../canonical-data-client';
import {
  commitHealthImport,
  getHealthImportDraftJson,
  updateHealthImportById,
} from '../../data/health-imports';
import type { HealthImport } from '../../model/health-import';
import { buildHealthImportSummary } from './parse';
import { SOURCE_SYSTEM, type HealthImportFullDraft } from './types';

export type CommitHealthImportResult = {
  import: HealthImport;
  counts: Record<string, number>;
};

const isFullDraft = (value: unknown): value is HealthImportFullDraft => {
  if (!value || typeof value !== 'object') return false;
  const draft = value as HealthImportFullDraft;
  return Array.isArray(draft.hospitals) && Array.isArray(draft.allergies);
};

/**
 * Commits a previewed health import draft into clinical tables. The summary is built here; the
 * upserts run in one storage transaction (commitHealthImport, storage ADR 014). On failure the
 * import is marked failed and the error rethrown.
 */
export const processCommitHealthImport = async (
  client: CanonicalDataClient,
  previewId: string,
): Promise<CommitHealthImportResult> => {
  console.log(`🚀 processCommitHealthImport: ${previewId}`);
  try {
    const draftJson = await getHealthImportDraftJson(client, previewId);
    if (!isFullDraft(draftJson)) {
      throw new Error('already committed or not found');
    }

    const summary = buildHealthImportSummary(draftJson);
    const committed = await commitHealthImport(client, previewId, summary, SOURCE_SYSTEM);

    console.log(`✅ processCommitHealthImport: ${previewId}`);
    return {
      import: committed,
      counts: summary.counts,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    try {
      await updateHealthImportById(client, previewId, {
        status: 'failed',
        error: message,
      });
    } catch (updateError) {
      console.error('❌ Failed to mark health import as failed:', updateError);
    }
    throw error;
  }
};
