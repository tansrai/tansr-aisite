import { siteRuntime } from '../config/site-runtime';

export type RuntimeLocation = {
  origin: string;
  host: string;
  hostname: string;
  port: string;
};

export type SiteVisitorIdentity = {
  sessionId: string;
  visitorId: string;
};

function isLocalPreviewHost(hostname: string) {
  return ['localhost', '127.0.0.1', 'local.binke.qihoo.net', 'local.binke.okjianzhan.cn'].includes(
    hostname,
  );
}

function browserLocation(location: Location): RuntimeLocation {
  return {
    origin: location.origin === 'null' ? '' : location.origin,
    host: location.host,
    hostname: location.hostname,
    port: location.port,
  };
}

function trustedConfiguredAPIBase(configuredBase: string, current: RuntimeLocation) {
  const configured = configuredBase.trim().replace(/\/$/, '');
  if (!configured) return '';
  try {
    const parsed = new URL(configured);
    if (!['http:', 'https:'].includes(parsed.protocol)) return '';
    if (!parsed.hostname || parsed.username || parsed.password || parsed.search || parsed.hash)
      return '';
    if (current.origin.startsWith('https://') && parsed.protocol !== 'https:') return '';
    return configured;
  } catch {
    return '';
  }
}

export function resolveRuntimeAPIBaseForLocations(
  configuredBase: string,
  current: RuntimeLocation,
  parent?: RuntimeLocation,
) {
  if (parent && (isLocalPreviewHost(parent.hostname) || parent.port === '8080')) {
    return 'http://localhost:8001';
  }
  if (isLocalPreviewHost(current.hostname) || current.port === '8080') {
    return current.port === '8001' ? current.origin : 'http://localhost:8001';
  }

  const configured = trustedConfiguredAPIBase(configuredBase, current);
  if (configured && !configured.includes('.local') && !/jianzhan\.local/i.test(configured)) {
    return configured;
  }
  return parent?.origin || current.origin || '';
}

export function resolveRuntimeAPIBase(configuredBase = siteRuntime.apiBase) {
  const current = browserLocation(window.location);
  let parent: RuntimeLocation | undefined;
  try {
    if (window.parent !== window) parent = browserLocation(window.parent.location);
  } catch {
    parent = undefined;
  }
  return resolveRuntimeAPIBaseForLocations(configuredBase, current, parent);
}

export function runtimeAPIURL(path: string, configuredBase = siteRuntime.apiBase) {
  return resolveRuntimeAPIBase(configuredBase).replace(/\/$/, '') + path;
}

export function runtimeOperationId(prefix: string) {
  const random = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : String(Date.now());
  return prefix + '-' + random;
}

function validIdentity(value: string | null) {
  return Boolean(value && /^[A-Za-z0-9_-]{4,80}$/.test(value));
}

function storedIdentity(key: string, prefix: string) {
  try {
    const existing = window.localStorage.getItem(key);
    if (validIdentity(existing)) return existing as string;
    const created = runtimeOperationId(prefix);
    window.localStorage.setItem(key, created);
    return created;
  } catch {
    return runtimeOperationId(prefix);
  }
}

export function siteVisitorIdentity(): SiteVisitorIdentity {
  return {
    // A customer-service conversation belongs only to the current page visit.
    // Do not revive a prior chat when a visitor re-enters the website.
    sessionId: runtimeOperationId('session'),
    visitorId: storedIdentity('geo_visitor_id_' + String(siteRuntime.siteId), 'visitor'),
  };
}

export function persistSiteSessionId(value: string) {
  // Kept as a no-op for generated-project compatibility. Visitor chat sessions
  // are deliberately ephemeral and must not be written to localStorage.
  void value;
}

export function dispatchLeadCreated() {
  window.dispatchEvent(new CustomEvent('geo:lead-created'));
  try {
    if (window.parent !== window) {
      window.parent.dispatchEvent(new CustomEvent('geo:lead-created'));
    }
  } catch {
    // Cross-origin preview parents can reject direct event dispatch.
  }
}

export async function runtimeRequestJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(runtimeAPIURL(path), init);
  if (!response.ok) throw new Error('HTTP ' + String(response.status));
  const payload = (await response.json()) as { data: T } | T;
  if (
    typeof payload === 'object' &&
    payload !== null &&
    'code' in payload &&
    typeof payload.code === 'number' &&
    payload.code !== 0
  )
    throw new Error('API ' + String(payload.code));
  if (typeof payload === 'object' && payload !== null && 'data' in payload) return payload.data;
  return payload;
}
