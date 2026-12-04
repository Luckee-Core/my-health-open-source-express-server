const normalizeBaseUrl = (url: string): string => url.replace(/\/$/, '');

export type SpeechReadTarget =
  | { mode: 'direct'; baseUrl: string }
  | { mode: 'gateway'; baseUrl: string; gateSecret: string };

/**
 * Where to read speech data from:
 * - SPEECH_API_URL set → that speech API directly (local dev, e.g. http://127.0.0.1:3011)
 * - else MAIN_GATEWAY_URL + SPEECH_GATEWAY_PROJECT_ID (default speech-therapy-tracker) + DISPATCHER_GATE_SECRET
 * Returns null when neither is configured.
 */
export const readSpeechReadTarget = (): SpeechReadTarget | null => {
  const direct = process.env.SPEECH_API_URL?.trim();
  if (direct) return { mode: 'direct', baseUrl: normalizeBaseUrl(direct) };

  const gateway = process.env.MAIN_GATEWAY_URL?.trim();
  const gateSecret = process.env.DISPATCHER_GATE_SECRET?.trim();
  const projectId = process.env.SPEECH_GATEWAY_PROJECT_ID?.trim() || 'speech-therapy-tracker';
  if (!gateway || !gateSecret) return null;
  let origin = normalizeBaseUrl(gateway);
  try {
    const parsed = new URL(gateway);
    origin = `${parsed.protocol}//${parsed.host}`;
  } catch {
    // keep the raw value
  }
  return { mode: 'gateway', baseUrl: `${origin}/${projectId}`, gateSecret };
};

/** Speech reads may wake the speech dispatcher's workers, so allow longer than a storage call. */
export const readSpeechReadTimeoutMs = (): number => {
  const parsed = Number(process.env.SPEECH_READ_TIMEOUT_MS?.trim() || 30_000);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 30_000;
};
