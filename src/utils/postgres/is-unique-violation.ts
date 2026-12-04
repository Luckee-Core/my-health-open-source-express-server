/**
 * Returns true when an error is a unique-constraint violation on the given index. Storage errors
 * arrive as messages only (no pg code), so this matches the index name in the message.
 */
export const isUniqueViolation = (error: unknown, indexName: string): boolean => {
  if (!error || typeof error !== 'object') return false;
  const err = error as { code?: string; message?: string };
  const message = err.message ?? '';
  return message.includes(indexName) && (err.code === '23505' || message.includes('unique constraint'));
};
