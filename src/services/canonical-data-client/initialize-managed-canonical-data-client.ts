import { readCanonicalDataAccessMode } from './config';
import { getManagedCanonicalDataClient } from './get-managed-canonical-data-client';

/**
 * Builds the storage client once at startup and logs which mode is active. Never throws:
 * handlers return 500 through requireDataClient while it is not configured.
 */
export const initializeManagedCanonicalDataClient = (): void => {
  const client = getManagedCanonicalDataClient();
  if (!client) return;
  if (readCanonicalDataAccessMode() === 'gateway') {
    console.log(`✅ Storage via main gateway: ${client.gatewayUrl}/${client.gatewayProjectId}`);
  } else {
    console.log(`✅ Storage direct: ${client.directUrl}`);
  }
};
