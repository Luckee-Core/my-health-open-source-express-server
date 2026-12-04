import type { CanonicalDataClient } from '../canonical-data-client';
import { getAllLlmModels } from '../../data/llm-models';
import type { LlmModel } from '../../model/llm-model';
/**
 * Loads LLM model pricing rows.
 */
export const processGetAllLlmModels = async (client: CanonicalDataClient): Promise<LlmModel[]> => {
  return getAllLlmModels(client);
};
