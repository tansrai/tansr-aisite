import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteRuntime } from '../../config/site-runtime';
import { runtimeAPIURL } from '../../lib/runtime-api';

type AnalyticsEventType =
  | 'session_start'
  | 'session_end'
  | 'page_view'
  | 'click_phone'
  | 'click_email'
  | 'submit_form';

type AnalyticsPayload = Readonly<Record<string, string | number>>;

type VisitorSession = {
  id: string;
  started: boolean;
};

const botPattern =
  /GPTBot|ChatGPT-User|ClaudeBot|Claude-User|PerplexityBot|Google-Extended|Bytespider|Applebot-Extended|CCBot|Kimi|DeepSeek|ChatGLM/i;

function createId() {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
    const random = Math.floor(Math.random() * 16);
    const value = character === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

function persistentVisitorId() {
  const storageKey = 'geo_anon_id';
  try {
    const existing = window.localStorage.getItem(storageKey);
    if (existing) return existing;
    const created = createId();
    window.localStorage.setItem(storageKey, created);
    return created;
  } catch {
    return createId();
  }
}

function currentSession(): VisitorSession {
  const now = Date.now();
  try {
    const raw = window.sessionStorage.getItem('geo_session');
    const stored = raw ? (JSON.parse(raw) as { id?: unknown; at?: unknown }) : null;
    if (
      typeof stored?.id === 'string' &&
      typeof stored.at === 'number' &&
      now - stored.at < 30 * 60 * 1000
    ) {
      window.sessionStorage.setItem('geo_session', JSON.stringify({ id: stored.id, at: now }));
      return { id: stored.id, started: false };
    }
    const created = { id: createId(), at: now };
    window.sessionStorage.setItem('geo_session', JSON.stringify(created));
    return { id: created.id, started: true };
  } catch {
    return { id: createId(), started: true };
  }
}

function trafficScope() {
  const host = window.location.hostname.toLowerCase();
  if (window.location.pathname.startsWith('/preview/' + String(siteRuntime.siteId))) {
    return 'preview';
  }
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    /(^|\.)(local|test|localhost)$/.test(host) ||
    host.includes('staging') ||
    host.includes('sandbox')
  ) {
    return 'sandbox';
  }
  return 'production';
}

function deviceType() {
  const userAgent = navigator.userAgent;
  if (
    /iPad|Tablet|Nexus 7|Nexus 10|SM-T/i.test(userAgent) ||
    (/Macintosh/.test(userAgent) && navigator.maxTouchPoints > 1) ||
    (/Android/i.test(userAgent) && !/Mobile/i.test(userAgent))
  )
    return 'tablet';
  if (/Mobi|Android|iPhone|iPod/i.test(userAgent)) return 'mobile';
  return 'desktop';
}

function browserName() {
  const userAgent = navigator.userAgent;
  if (/Edg\/|EdgA\/|EdgiOS\//.test(userAgent)) return 'Edge';
  if (/OPR\/|Opera/.test(userAgent)) return 'Opera';
  if (/SamsungBrowser\//.test(userAgent)) return 'Samsung Internet';
  if (/UCBrowser\//.test(userAgent)) return 'UC Browser';
  if (/MicroMessenger/i.test(userAgent)) return 'WeChat';
  if (/QQBrowser\//.test(userAgent)) return 'QQ Browser';
  if (/FxiOS\/|Firefox\//.test(userAgent)) return 'Firefox';
  if (/CriOS\/|Chrome\//.test(userAgent)) return 'Chrome';
  return /Safari\//.test(userAgent) ? 'Safari' : 'Other';
}

function operatingSystem() {
  const userAgent = navigator.userAgent;
  if (/Android/i.test(userAgent)) return 'Android';
  if (
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (/Macintosh/.test(userAgent) && navigator.maxTouchPoints > 1)
  )
    return 'iOS';
  if (/Windows/i.test(userAgent)) return 'Windows';
  if (/Mac OS X|Macintosh/i.test(userAgent)) return 'macOS';
  return /Linux/i.test(userAgent) ? 'Linux' : 'Other';
}

function contactPayload(clickType: string, position: string, rawPhone: string): AnalyticsPayload {
  const link = document.querySelector<HTMLAnchorElement>(
    'a[data-geo-contact-phone][href^="tel:"], a[href^="tel:"]',
  );
  let phone = rawPhone || link?.getAttribute('href') || '';
  try {
    phone = decodeURIComponent(phone);
  } catch {
    /* Keep original. */
  }
  phone = (phone.replace(/^tel:/i, '').split(';')[0] ?? '').replace(/[^0-9+]/g, '');
  return { entry_source: 'AI官网', click_count: 1, click_type: clickType, position, phone };
}

export function reportSiteContactClick(clickType: string, position: string, rawPhone: string) {
  const visitorId = persistentVisitorId();
  const session = currentSession();
  const body = JSON.stringify({
    site_id: siteRuntime.siteId,
    public_key: siteRuntime.analyticsPublicKey,
    event_id: createId(),
    event_type: 'click_phone',
    event_time: new Date().toISOString(),
    visitor_id: visitorId,
    anonymous_id: visitorId,
    session_id: session.id,
    url: window.location.href,
    path: window.location.pathname,
    title: document.title,
    referrer: document.referrer,
    device_type: deviceType(),
    browser: browserName(),
    os: operatingSystem(),
    traffic_scope: trafficScope(),
    payload: contactPayload(clickType, position, rawPhone),
  });
  const endpoint = runtimeAPIURL('/api/public/c/e', siteRuntime.contactApiBase);
  try {
    if (navigator.sendBeacon(endpoint, new Blob([body], { type: 'text/plain;charset=UTF-8' })))
      return;
  } catch {
    /* Fall back to fetch. */
  }
  void fetch(endpoint, {
    method: 'POST',
    body,
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    keepalive: true,
    credentials: 'omit',
  }).catch(() => undefined);
}

export default function AnalyticsBeacon() {
  const location = useLocation();

  useEffect(() => {
    if (!siteRuntime.analyticsEnabled || botPattern.test(navigator.userAgent)) return;
    // 与平台在部署产物边界统一注入的 /sdk/i.js 共享全局加载标记：二者谁先执行谁上报、
    // 后者早退，天然防双计（PV/UV 不翻倍）。守卫放在真正注册上报副作用之前抢占标记。
    const loadedFlag = window as unknown as { __geoAnalyticsLoaded?: boolean };
    if (loadedFlag.__geoAnalyticsLoaded) return;
    // 内部渲染守卫：headless（质量审计/生成预览，navigator.webdriver=true）与
    // 回环地址（127.x/::1，平台以 127.0.0.1 渲染构建产物）不是真实访客，不上报。
    if (navigator.webdriver || /HeadlessChrome/i.test(navigator.userAgent || '')) return;
    const guardHost = (window.location.hostname || '').toLowerCase();
    if (guardHost === '127.0.0.1' || guardHost === '::1' || guardHost.indexOf('127.') === 0) return;

    loadedFlag.__geoAnalyticsLoaded = true;
    const endpoint = runtimeAPIURL('/api/public/c/e', siteRuntime.contactApiBase);
    const visitorId = persistentVisitorId();
    const session = currentSession();
    const startedAt = Date.now();

    const send = (eventType: AnalyticsEventType, payload: AnalyticsPayload = {}) => {
      const query = new URLSearchParams(window.location.search);
      const body = JSON.stringify({
        site_id: siteRuntime.siteId,
        public_key: siteRuntime.analyticsPublicKey,
        event_id: createId(),
        event_type: eventType,
        event_time: new Date().toISOString(),
        visitor_id: visitorId,
        anonymous_id: visitorId,
        session_id: session.id,
        url: window.location.href,
        path: window.location.pathname,
        title: document.title,
        referrer: document.referrer,
        utm_source: query.get('utm_source') ?? '',
        utm_medium: query.get('utm_medium') ?? '',
        utm_campaign: query.get('utm_campaign') ?? '',
        device_type: deviceType(),
        browser: browserName(),
        os: operatingSystem(),
        traffic_scope: trafficScope(),
        payload,
      });
      void fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => undefined);
    };

    if (session.started) send('session_start');
    send('page_view');

    const handlePageHide = () => {
      send('session_end', { duration_seconds: Math.round((Date.now() - startedAt) / 1000) });
    };
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href]');
      const href = link?.getAttribute('href') ?? '';
      if (href.startsWith('tel:'))
        send('click_phone', {
          href,
          ...contactPayload('phone', link?.getAttribute('data-geo-contact-phone') || 'other', href),
        });
      if (href.startsWith('mailto:')) send('click_email', { href });
    };
    const handleSubmit = () => send('submit_form');

    window.addEventListener('pagehide', handlePageHide);
    document.addEventListener('click', handleClick, true);
    document.addEventListener('submit', handleSubmit, true);
    return () => {
      loadedFlag.__geoAnalyticsLoaded = false;
      window.removeEventListener('pagehide', handlePageHide);
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('submit', handleSubmit, true);
    };
  }, [location.pathname, location.search]);

  return null;
}
