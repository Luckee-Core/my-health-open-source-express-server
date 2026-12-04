import type { Response } from 'express';
import {
  describeCanonicalDataConfigGap,
  getManagedCanonicalDataClient,
  type CanonicalDataClient,
} from '../../services/canonical-data-client';

/**
 * Returns the storage client, or sends a 500 and returns null when it is not configured.
 */
export const requireDataClient = (res: Response): CanonicalDataClient | null => {
  const client = getManagedCanonicalDataClient();
  if (!client) {
    const gap = describeCanonicalDataConfigGap();
    console.error(`❌ Storage client unavailable${gap ? `: ${gap}` : ''}`);
    res.status(500).json({ success: false, error: gap ?? 'Storage client is not configured' });
    return null;
  }
  return client;
};
