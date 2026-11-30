import { describe, expect, it, vi } from 'vitest';
import { siteRuntime } from '../config/site-runtime';
import {
  dispatchLeadCreated,
  persistSiteSessionId,
  resolveRuntimeAPIBaseForLocations,
  siteVisitorIdentity,
} from './runtime-api';

const configured = 'https://builder.example.com';

describe('runtime API base resolution', () => {
  it('uses the local backend for a Vite or embedded local preview', () => {
    expect(
      resolveRuntimeAPIBaseForLocations(configured, {
        origin: 'http://localhost:5173',
        host: 'localhost:5173',
        hostname: 'localhost',
        port: '5173',
      }),
    ).toBe('http://localhost:8001');
  });

  it('uses the trusted configured API for a statically published custom domain', () => {
    expect(
      resolveRuntimeAPIBaseForLocations(configured, {
        origin: 'https://www.customer.example',
        host: 'www.customer.example',
        hostname: 'www.customer.example',
        port: '',
      }),
    ).toBe(configured);
  });

  it('never accepts an executable configured API URL', () => {
    expect(
      resolveRuntimeAPIBaseForLocations('javascript:alert(1)', {
        origin: 'https://www.customer.example',
        host: 'www.customer.example',
        hostname: 'www.customer.example',
        port: '',
      }),
    ).toBe('https://www.customer.example');
  });

  it('rejects an insecure configured API on an HTTPS website', () => {
    expect(
      resolveRuntimeAPIBaseForLocations('http://api.example.com', {
        origin: 'https://www.customer.example',
        host: 'www.customer.example',
        hostname: 'www.customer.example',
        port: '',
      }),
    ).toBe('https://www.customer.example');
  });

  it('keeps the configured API when the page already runs on that host', () => {
    expect(
      resolveRuntimeAPIBaseForLocations(configured, {
        origin: configured,
        host: 'builder.example.com',
        hostname: 'builder.example.com',
        port: '',
      }),
    ).toBe(configured);
  });

  it('starts a fresh chat session while keeping only the visitor identity site scoped', () => {
    window.localStorage.clear();
    const first = siteVisitorIdentity();
    const second = siteVisitorIdentity();
    expect(first.sessionId).toMatch(/^session-/);
    expect(second.sessionId).not.toBe(first.sessionId);
    expect(first.visitorId).toMatch(/^visitor-/);
    expect(second.visitorId).toBe(first.visitorId);
    expect(window.localStorage.getItem('geo_cs_session_' + String(siteRuntime.siteId))).toBeNull();
    expect(window.localStorage.getItem('geo_visitor_id_' + String(siteRuntime.siteId))).toBe(
      first.visitorId,
    );

    persistSiteSessionId('server_session_1234');
    expect(window.localStorage.getItem('geo_cs_session_' + String(siteRuntime.siteId))).toBeNull();
  });

  it('notifies both the rendered page and a same-origin preview parent after lead creation', () => {
    const originalParent = window.parent;
    const parentTarget = new EventTarget();
    const currentListener = vi.fn();
    const parentListener = vi.fn();
    window.addEventListener('geo:lead-created', currentListener);
    parentTarget.addEventListener('geo:lead-created', parentListener);
    Object.defineProperty(window, 'parent', { configurable: true, value: parentTarget });
    try {
      dispatchLeadCreated();
      expect(currentListener).toHaveBeenCalledTimes(1);
      expect(parentListener).toHaveBeenCalledTimes(1);
    } finally {
      window.removeEventListener('geo:lead-created', currentListener);
      Object.defineProperty(window, 'parent', { configurable: true, value: originalParent });
    }
  });
});
