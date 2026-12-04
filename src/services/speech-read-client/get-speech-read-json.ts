import { SPEECH_READ_ALLOWED_PATHS, type SpeechReadPath } from './allowed-paths';
import { readSpeechReadTarget, readSpeechReadTimeoutMs } from './config';

type Envelope<T> = { success: boolean; data?: T; error?: string };

/**
 * GETs one allowlisted speech API path (optionally with a query string) and returns its data.
 * Throws when speech reads are not configured, the path is not allowlisted, or the call fails.
 */
export const getSpeechReadJson = async <T>(path: SpeechReadPath, query = ''): Promise<T> => {
  if (!(SPEECH_READ_ALLOWED_PATHS as readonly string[]).includes(path)) {
    throw new Error(`Speech read path not allowed: ${path}`);
  }
  const target = readSpeechReadTarget();
  if (!target) {
    throw new Error('Speech reads not configured: set SPEECH_API_URL, or MAIN_GATEWAY_URL + DISPATCHER_GATE_SECRET');
  }

  const timeoutMs = readSpeechReadTimeoutMs();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (target.mode === 'gateway') headers['x-dispatcher-gate-secret'] = target.gateSecret;

  try {
    let response: Response;
    try {
      response = await fetch(`${target.baseUrl}${path}${query}`, { method: 'GET', headers, signal: controller.signal });
    } catch (error) {
      if (controller.signal.aborted) throw new Error(`Speech read timed out after ${timeoutMs}ms`);
      throw error instanceof Error ? error : new Error('Speech read failed');
    }
    let json: Envelope<T>;
    try {
      json = (await response.json()) as Envelope<T>;
    } catch {
      throw new Error(`Speech API returned non-JSON (${response.status})`);
    }
    if (!response.ok || !json.success) throw new Error(json.error ?? `Speech read failed (${response.status})`);
    return json.data as T;
  } finally {
    clearTimeout(timeout);
  }
};
