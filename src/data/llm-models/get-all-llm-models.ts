import type { LlmModel } from '../../model/llm-model';
import { invokeCanonicalDataOperation, type CanonicalDataClient } from '../../services/canonical-data-client';

/**
 * Loads all LLM model pricing rows.
 */
export const getAllLlmModels = async (
  client: CanonicalDataClient,
): Promise<LlmModel[]> =>
  invokeCanonicalDataOperation<LlmModel[]>(client, 'getAllLlmModels', []);
