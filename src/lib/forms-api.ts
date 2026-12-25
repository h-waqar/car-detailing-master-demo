export const TURNSTILE_EXPECTED_ACTION = 'form_submit' as const;
const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const TURNSTILE_SCRIPT_ATTR = 'data-cf-turnstile-script';
const REF_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
// Matches backend Zod v4 `z.email()` + `normalizeSingleEmail` lowercase single-address rules
const SINGLE_EMAIL_PATTERN =
  /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/;
// eslint-disable-next-line no-control-regex
const CONTROL_CHAR_PATTERN = /[\x00-\x1f\x7f]/;

interface TurnstileRenderOptions {
  sitekey: string;
  action?: string;
  theme?: 'light' | 'dark' | 'auto';
  size?: 'normal' | 'compact' | 'flexible';
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
  'timeout-callback'?: () => void;
}

interface CloudflareTurnstileApi {
  render(container: HTMLElement, options: TurnstileRenderOptions): string;
  reset(widgetId?: string): void;
  remove?(widgetId: string): void;
}

declare global {
  interface Window {
    turnstile?: CloudflareTurnstileApi;
  }
}

export interface Step2SubmissionFields {
  formType: string;
  customerName: string;
  customerContact: string;
  customerEmail: string | null;
  notes: string | null;
  sourceUrl: string | null;
  payload: Record<string, unknown>;
}

export interface IdempotencyManager {
  getKey(fields: Step2SubmissionFields): string;
  clear(): void;
}

export interface TurnstileController {
  ensureRendered(): void;
  getToken(): string;
  clearToken(): void;
  isMounted(): boolean;
  reset(): void;
  hasLoadError(): boolean;
}

export type SubmitStep2Result =
  | {
      ok: true;
      referenceId: string;
    }
  | {
      ok: false;
      status: number;
      message: string;
      isConflict: boolean;
      isTimeout: boolean;
      isNetworkError: boolean;
    };

/**
 * Resolves the Step 2 `POST /v1/forms/:siteSlug/submissions` endpoint URL from
 * either an explicit `PUBLIC_FORMS_API_URL` or a base `PUBLIC_FORMS_API_BASE_URL`.
 * Returns `''` when unconfigured (enabling clean browser-only demo preview mode).
 * Rejects retired v1 `/leads` URLs to prevent accidental 404 cutover regressions.
 */
export function resolveFormsApiEndpoint(
  siteSlug: string,
  explicitUrl?: string,
  baseUrl?: string,
): string {
  const cleanSlug = siteSlug.trim();
  const explicit = (explicitUrl || '').trim();
  if (explicit) {
    try {
      const parsed = new URL(explicit);
      if (
        (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
        !/\/leads\/?$/i.test(parsed.pathname)
      ) {
        return parsed.toString();
      }
    } catch {
      return '';
    }
    return '';
  }

  const base = (baseUrl || '').trim();
  if (!base || !cleanSlug) return '';

  try {
    const parsed = new URL(base);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return '';
    }
    const basePath = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.origin}${basePath}/v1/forms/${encodeURIComponent(cleanSlug)}/submissions`;
  } catch {
    return '';
  }
}

/**
 * Generates a bare reference ID (no leading `#`) matching the backend format
 * `PREFIX-YYYY-XXXX` for browser-only demo preview receipts.
 */
export function generateBareReferenceId(prefix: string): string {
  const cleanPrefix = prefix.trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'REF';
  const year = new Date().getUTCFullYear();
  const bytes = new Uint8Array(4);
  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const suffix = Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join('');
  return `${cleanPrefix}-${year}-${suffix}`;
}

/**
 * Normalizes a backend or preview reference ID to always be bare (never prefixed with `#`).
 */
export function formatBareReferenceId(raw: string | undefined, fallbackPrefix: string): string {
  const clean = (raw || '').trim().replace(/^#+/, '');
  return clean || generateBareReferenceId(fallbackPrefix);
}

/**
 * Extracts a strict single normalized email address matching backend `normalizeSingleEmail`,
 * returning `null` when empty, invalid, or non-email (e.g. phone numbers).
 */
export function extractOptionalEmail(raw: string | undefined | null): string | null {
  if (typeof raw !== 'string') return null;
  if (CONTROL_CHAR_PATTERN.test(raw)) return null;
  const normalized = raw.trim().toLowerCase();
  if (
    normalized.length === 0 ||
    normalized.length > 254 ||
    normalized.includes('..') ||
    !SINGLE_EMAIL_PATTERN.test(normalized)
  ) {
    return null;
  }
  return normalized;
}

/**
 * Validates `sourceUrl` as an `http(s)://` URL <= 1000 chars without control chars.
 */
export function sanitizeSourceUrl(raw: string | undefined | null): string | null {
  if (typeof raw !== 'string') return null;
  if (CONTROL_CHAR_PATTERN.test(raw)) return null;
  const trimmed = raw.trim();
  if (trimmed.length === 0 || trimmed.length > 1000) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return trimmed;
  } catch {
    return null;
  }
}

function canonicalizeForKey(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(canonicalizeForKey);
  }
  if (value !== null && typeof value === 'object') {
    const sorted: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
      a < b ? -1 : a > b ? 1 : 0,
    )) {
      if (v !== undefined) {
        sorted[k] = canonicalizeForKey(v);
      }
    }
    return sorted;
  }
  return value;
}

function generateIdempotencyKey(siteSlug: string): string {
  const safeSlug = siteSlug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24) || 'site';
  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.randomUUID === 'function') {
    return `${safeSlug}-${globalThis.crypto.randomUUID()}`;
  }
  const bytes = new Uint8Array(16);
  if (typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${safeSlug}-${hex}`;
}

/**
 * Maintains one `Idempotency-Key` per unchanged draft payload so retries after
 * timeouts/network blips hit Step 2's pre-Turnstile replay path, while any field edit
 * or form reset rotates to a fresh key to avoid 409 payload conflicts.
 */
export function createIdempotencyManager(siteSlug: string): IdempotencyManager {
  let lastSignature: string | null = null;
  let currentKey: string | null = null;

  return {
    getKey(fields: Step2SubmissionFields): string {
      const signature = JSON.stringify(canonicalizeForKey(fields));
      if (currentKey && lastSignature === signature) {
        return currentKey;
      }
      lastSignature = signature;
      currentKey = generateIdempotencyKey(siteSlug);
      return currentKey;
    },
    clear(): void {
      lastSignature = null;
      currentKey = null;
    },
  };
}

const scriptLoadCallbacks: Array<(loaded: boolean) => void> = [];
let scriptLoadState: 'idle' | 'loading' | 'loaded' | 'failed' = 'idle';

function ensureTurnstileScriptLoaded(cb: (loaded: boolean) => void): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    cb(false);
    return;
  }
  if (window.turnstile) {
    scriptLoadState = 'loaded';
    cb(true);
    return;
  }
  if (scriptLoadState === 'loaded') {
    cb(Boolean(window.turnstile));
    return;
  }
  if (scriptLoadState === 'failed') {
    // Remove stale failed script element so retry injects a fresh load attempt
    document.querySelector<HTMLScriptElement>(`script[${TURNSTILE_SCRIPT_ATTR}]`)?.remove();
    scriptLoadState = 'idle';
  }

  scriptLoadCallbacks.push(cb);
  if (scriptLoadState === 'loading') {
    return;
  }

  scriptLoadState = 'loading';
  const finish = (ok: boolean) => {
    scriptLoadState = ok ? 'loaded' : 'failed';
    const queue = scriptLoadCallbacks.splice(0);
    for (const listener of queue) {
      listener(ok);
    }
  };

  let script = document.querySelector<HTMLScriptElement>(`script[${TURNSTILE_SCRIPT_ATTR}]`);
  if (!script) {
    script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.setAttribute(TURNSTILE_SCRIPT_ATTR, 'true');
    document.head.appendChild(script);
  }

  script.addEventListener('load', () => finish(Boolean(window.turnstile)), { once: true });
  script.addEventListener('error', () => finish(false), { once: true });
}

export interface MountTurnstileOptions {
  container: HTMLElement | null;
  siteKey: string;
  theme: 'light' | 'dark';
  action?: string;
  deferInitialRender?: boolean;
  onToken?: (token: string) => void;
  onExpired?: () => void;
  onError?: () => void;
}

/**
 * Dynamically mounts a Cloudflare Turnstile widget configured with
 * `action: 'form_submit'` (matching Step 2 `TURNSTILE_EXPECTED_ACTION`).
 * Never loads Turnstile when `siteKey` is blank.
 */
export function mountTurnstileWidget(options: MountTurnstileOptions): TurnstileController {
  const siteKey = options.siteKey.trim();
  const action = options.action ?? TURNSTILE_EXPECTED_ACTION;
  let widgetId: string | null = null;
  let token = '';
  let loadError = false;
  let renderPending = false;

  const renderNow = () => {
    if (!siteKey || !options.container || widgetId !== null || renderPending) {
      return;
    }
    renderPending = true;
    ensureTurnstileScriptLoaded((loaded) => {
      renderPending = false;
      if (!loaded || !window.turnstile || !options.container) {
        loadError = true;
        token = '';
        options.onError?.();
        return;
      }
      if (widgetId !== null) return;
      try {
        loadError = false;
        widgetId = window.turnstile.render(options.container, {
          sitekey: siteKey,
          action,
          theme: options.theme,
          size: 'flexible',
          callback: (nextToken: string) => {
            token = nextToken.trim();
            loadError = false;
            options.onToken?.(token);
          },
          'expired-callback': () => {
            token = '';
            options.onExpired?.();
          },
          'timeout-callback': () => {
            token = '';
            options.onExpired?.();
          },
          'error-callback': () => {
            token = '';
            loadError = true;
            options.onError?.();
          },
        });
      } catch {
        loadError = true;
        token = '';
        options.onError?.();
      }
    });
  };

  if (siteKey && options.container && !options.deferInitialRender) {
    renderNow();
  }

  return {
    ensureRendered(): void {
      if (widgetId !== null && loadError && typeof window !== 'undefined' && window.turnstile) {
        token = '';
        loadError = false;
        try {
          window.turnstile.reset(widgetId);
        } catch {
          // Ignore widget reset errors if DOM was detached
        }
        return;
      }
      renderNow();
    },
    getToken(): string {
      return token;
    },
    clearToken(): void {
      token = '';
    },
    isMounted(): boolean {
      return widgetId !== null;
    },
    reset(): void {
      token = '';
      if (widgetId !== null && typeof window !== 'undefined' && window.turnstile) {
        loadError = false;
        try {
          window.turnstile.reset(widgetId);
        } catch {
          // Ignore widget reset errors if DOM was detached
        }
      } else if (siteKey && options.container && !options.deferInitialRender) {
        renderNow();
      }
    },
    hasLoadError(): boolean {
      return loadError;
    },
  };
}

export interface SubmitStep2FormOptions {
  url: string;
  idempotencyKey: string;
  fields: Step2SubmissionFields;
  turnstileToken: string;
  honeypot?: string;
  fallbackPrefix: string;
  timeoutMs?: number;
}

export async function submitStep2Form(options: SubmitStep2FormOptions): Promise<SubmitStep2Result> {
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 12_000;
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(options.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'Idempotency-Key': options.idempotencyKey,
      },
      body: JSON.stringify({
        formType: options.fields.formType,
        customerName: options.fields.customerName,
        customerContact: options.fields.customerContact,
        customerEmail: options.fields.customerEmail,
        notes: options.fields.notes,
        sourceUrl: options.fields.sourceUrl,
        payload: options.fields.payload,
        turnstileToken: options.turnstileToken,
        honeypot: options.honeypot ?? '',
      }),
      signal: controller.signal,
    });

    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      referenceId?: string;
      message?: string;
    };

    if (res.ok && data.ok === true) {
      return {
        ok: true,
        referenceId: formatBareReferenceId(data.referenceId, options.fallbackPrefix),
      };
    }

    return {
      ok: false,
      status: res.status,
      message: data.message || `Unable to deliver your request right now (HTTP ${res.status}).`,
      isConflict: res.status === 409,
      isTimeout: false,
      isNetworkError: false,
    };
  } catch (err) {
    const isTimeout = err instanceof DOMException && err.name === 'AbortError';
    return {
      ok: false,
      status: 0,
      message: isTimeout
        ? 'The server took too long to respond.'
        : 'A network error interrupted your submission.',
      isConflict: false,
      isTimeout,
      isNetworkError: true,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
