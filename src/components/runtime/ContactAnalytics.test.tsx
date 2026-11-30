import { cleanup, fireEvent, render } from '@testing-library/react';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { siteRuntime } from '../../config/site-runtime';
import AnalyticsBeacon from './AnalyticsBeacon';
import SiteContactRuntime from './SiteContactRuntime';

const loaded = window as Window & { __geoAnalyticsLoaded?: boolean };
function Fixture() {
  const navigate = useNavigate();
  return (
    <>
      <a href="tel:0571-8698%203266" data-geo-contact-phone="footer">
        电话
      </a>
      <a href="#contact" data-geo-consult-cta="header">
        咨询
      </a>
      <button onClick={() => navigate('/contact')}>下一页</button>
      <AnalyticsBeacon />
      <SiteContactRuntime />
    </>
  );
}
const initial = { ...siteRuntime };
beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  delete loaded.__geoAnalyticsLoaded;
  Object.assign(siteRuntime, {
    analyticsEnabled: true,
    analyticsPublicKey: 'fixture-public-key',
    contactApiBase: 'https://public-collector.example.com',
  });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  Object.defineProperty(navigator, 'sendBeacon', { configurable: true, value: () => false });
});
afterEach(() => {
  cleanup();
  Object.assign(siteRuntime, initial);
  delete loaded.__geoAnalyticsLoaded;
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
function capture() {
  const requests: {
    url: string;
    body: {
      event_type: string;
      public_key: string;
      visitor_id: string;
      session_id: string;
      os: string;
      browser: string;
      device_type: string;
      payload: Record<string, unknown>;
    };
  }[] = [];
  vi.stubGlobal('fetch', (url: string, init: RequestInit) => {
    requests.push({
      url,
      body: JSON.parse(
        typeof init.body === 'string' ? init.body : '',
      ) as (typeof requests)[number]['body'],
    });
    return Promise.resolve(new Response(null, { status: 200 }));
  });
  return requests;
}
describe('old contact analytics integration', () => {
  it('collects once per click before and after SPA navigation', () => {
    const requests = capture();
    const view = render(
      <MemoryRouter>
        <Fixture />
      </MemoryRouter>,
    );
    fireEvent.click(view.getByRole('link', { name: /^电话$/ }));
    fireEvent.click(view.getByText('下一页'));
    fireEvent.click(view.getByRole('link', { name: /^电话$/ }));
    const phones = requests.filter((r) => r.body.event_type === 'click_phone');
    expect(phones).toHaveLength(2);
    expect(new Set(phones.map((r) => r.body.visitor_id)).size).toBe(1);
    expect(new Set(phones.map((r) => r.body.session_id)).size).toBe(1);
    expect(phones.every((r) => r.url.endsWith('/api/public/c/e'))).toBe(true);
    expect(phones[0]?.body.payload).toMatchObject({
      phone: '057186983266',
      click_count: 1,
      entry_source: 'AI官网',
    });
  });
  it('keeps phone and CTA reporting when page-view collection is disabled', () => {
    siteRuntime.analyticsEnabled = false;
    const requests = capture();
    const view = render(
      <MemoryRouter>
        <Fixture />
      </MemoryRouter>,
    );
    fireEvent.click(view.getByRole('link', { name: /^电话$/ }));
    fireEvent.click(view.getByText('咨询'));
    expect(requests.map((r) => r.body.event_type)).toEqual(['click_phone', 'click_phone']);
    expect(requests.every((r) => r.body.public_key === 'fixture-public-key')).toBe(true);
  });
  it('reports iPhone Chrome accurately rather than macOS Safari', () => {
    siteRuntime.analyticsEnabled = false;
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 CriOS/130.0.0.0 Mobile/15E148 Safari/604.1',
    );
    const requests = capture();
    const view = render(
      <MemoryRouter>
        <Fixture />
      </MemoryRouter>,
    );
    fireEvent.click(view.getByRole('link', { name: /^电话$/ }));
    expect(requests[0]?.body).toMatchObject({
      device_type: 'mobile',
      browser: 'Chrome',
      os: 'iOS',
    });
  });
});
