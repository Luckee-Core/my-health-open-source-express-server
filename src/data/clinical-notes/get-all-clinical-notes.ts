import type { ClinicalNote } from '../../model/clinical-note';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all clinical-notes.
 */
export const getAllClinicalNotes = async (
  client: CanonicalDataClient,
): Promise<ClinicalNote[]> =>
  invokeCanonicalDataOperation<ClinicalNote[]>(client, 'getAllClinicalNotes', []);
