import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SiteContactRuntime from './SiteContactRuntime';

function stubDesktop(matches: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
}

// Beacons are declined so the report falls back to fetch, whose JSON body is
// directly observable in jsdom.
function stubReporting() {
  Object.defineProperty(window.navigator, 'sendBeacon', {
    configurable: true,
    value: vi.fn(() => false),
  });
  const fetchMock = vi.fn(() => Promise.resolve(new Response(null, { status: 204 })));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function sentPayloads(fetchMock: ReturnType<typeof stubReporting>) {
  return (fetchMock.mock.calls as unknown as [string, RequestInit][]).map(([url, request]) => {
    if (typeof request.body !== 'string') throw new Error('expected JSON request body');
    return {
      url,
      payload: JSON.parse(request.body) as {
        event_type: string;
        payload: { click_type: string; position: string; phone: string; click_count: number };
      },
    };
  });
}

function renderSite() {
  return render(
    <MemoryRouter>
      <header className="site-header">
        <a href="/contact" data-geo-consult-cta="header">
          立即咨询
        </a>
      </header>
      <main>
        <a href="tel:400-886-1975" data-geo-contact-phone="contact">
          400-886-1975
        </a>
      </main>
      <SiteContactRuntime />
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  window.sessionStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('SiteContactRuntime', () => {
  it('cancels initial and CTA work on unmount and permits a clean remount', () => {
    vi.useFakeTimers();
    stubDesktop(true);
    stubReporting();
    vi.stubGlobal('self', {});
    const view = renderSite();
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    click.preventDefault();
    view.getByText('立即咨询').dispatchEvent(click);
    // Flush jsdom's storage event without advancing runtime work (30/50ms).
    React.act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
    const next = renderSite();
    expect(vi.getTimerCount()).toBeGreaterThan(0);
    next.unmount();
    expect(vi.getTimerCount()).toBe(0);
    React.act(() => {
      vi.runAllTimers();
    });
  });

  it('keeps delayed lead scrolling in StrictMode and cancels all retries', () => {
    vi.useFakeTimers();
    stubDesktop(true);
    stubReporting();
    vi.stubGlobal('self', {});
    const scroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const rect = {
      top: 160,
      bottom: 200,
      left: 0,
      right: 100,
      width: 100,
      height: 40,
      x: 0,
      y: 160,
      toJSON() {},
    };
    const view = render(
      <React.StrictMode>
        <MemoryRouter>
          <a href="#lead" data-geo-consult-cta="header">
            咨询
          </a>
          <div data-geo-lead-anchor="true">表单</div>
          <SiteContactRuntime />
        </MemoryRouter>
      </React.StrictMode>,
    );
    const lead = view.getByText('表单');
    vi.spyOn(lead, 'getClientRects').mockReturnValue([rect] as unknown as DOMRectList);
    vi.spyOn(lead, 'getBoundingClientRect').mockReturnValue(rect);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    click.preventDefault();
    view.getByText('咨询').dispatchEvent(click);
    React.act(() => {
      vi.advanceTimersByTime(80);
    });
    expect(scroll).toHaveBeenCalled();
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
    React.act(() => {
      vi.runAllTimers();
    });
  });

  it('enlarges the dialed number on desktop and reports one phone click', async () => {
    stubDesktop(true);
    const fetchMock = stubReporting();
    const { getByText } = renderSite();
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    getByText('400-886-1975', { selector: 'a' }).dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    await waitFor(() =>
      expect(document.querySelector('[data-geo-contact-dialog]')).toBeInTheDocument(),
    );
    expect(document.querySelector('[data-geo-contact-dialog-number]')).toHaveTextContent(
      '400-886-1975',
    );
    const sent = sentPayloads(fetchMock);
    expect(sent).toHaveLength(1);
    expect(sent[0]?.url).toContain('/api/public/c/e');
    expect(sent[0]?.payload).toMatchObject({
      event_type: 'click_phone',
      payload: { click_type: 'phone', position: 'contact', phone: '4008861975', click_count: 1 },
    });
    fireEvent.keyDown(document.querySelector('[data-geo-contact-dialog]') as HTMLElement, {
      key: 'Escape',
    });
    await waitFor(() => expect(document.querySelector('[data-geo-contact-dialog]')).toBeNull());
  });

  it('lets mobile visitors dial directly', () => {
    stubDesktop(false);
    stubReporting();
    const { getByText } = renderSite();
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    getByText('400-886-1975', { selector: 'a' }).dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(document.querySelector('[data-geo-contact-dialog]')).toBeNull();
  });

  it('opens the desktop dialog in preview frames without recording a production click', async () => {
    stubDesktop(true);
    const fetchMock = stubReporting();
    vi.stubGlobal('self', {});
    const { getByText } = renderSite();
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    getByText('400-886-1975', { selector: 'a' }).dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    await waitFor(() =>
      expect(document.querySelector('[data-geo-contact-dialog]')).toBeInTheDocument(),
    );
    expect(document.querySelector('.geo-contact-dialog__phone-card')).toBeInTheDocument();
    expect(document.querySelector('[data-geo-contact-dialog-number]')).toHaveTextContent(
      '400-886-1975',
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('respects clicks prevented by the visual editor', () => {
    stubDesktop(true);
    const fetchMock = stubReporting();
    const { getByText } = renderSite();
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    event.preventDefault();
    getByText('400-886-1975', { selector: 'a' }).dispatchEvent(event);
    expect(document.querySelector('[data-geo-contact-dialog]')).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('remembers a consult intent and reports the header entry', () => {
    stubDesktop(true);
    const fetchMock = stubReporting();
    const { getByText } = renderSite();
    fireEvent.click(getByText('立即咨询'));
    expect(sentPayloads(fetchMock)[0]?.payload).toMatchObject({
      event_type: 'click_phone',
      payload: {
        click_type: 'consult_cta',
        position: 'header',
        phone: '4008861975',
        click_count: 1,
      },
    });
    expect(
      Object.keys(window.sessionStorage).some((key) => key.startsWith('geo_consult_intent_')),
    ).toBe(true);
  });
  it('shows copy success as an auto dismissing toast and resets repeated feedback', async () => {
    vi.useFakeTimers();
    stubDesktop(true);
    const reporting = stubReporting();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    const view = renderSite();
    fireEvent.click(view.getByText('400-886-1975', { selector: 'a' }));
    const copy = view.getByRole('button', { name: /^复制号码$/ });
    await act(async () => {
      fireEvent.click(copy);
      await Promise.resolve();
    });
    const toast = view.getByRole('status');
    expect(toast).toHaveTextContent('号码已复制');
    expect(toast).toHaveAttribute('data-geo-contact-copy-toast', 'true');
    expect(toast.closest('.geo-contact-dialog__panel')).toBeNull();
    expect(writeText).toHaveBeenCalledWith('400-886-1975');
    expect(reporting).toHaveBeenCalledTimes(1);
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    await act(async () => {
      fireEvent.click(copy);
      await Promise.resolve();
    });
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(view.getByRole('status')).toHaveTextContent('号码已复制');
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(view.queryByRole('status')).toBeNull();
  });

  it('uses a toast for copy failure and ignores late results after closing', async () => {
    vi.useFakeTimers();
    stubDesktop(true);
    stubReporting();
    const writeText = vi.fn().mockRejectedValue(new Error('clipboard unavailable'));
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    const view = renderSite();
    const phone = view.getByText('400-886-1975', { selector: 'a' });
    fireEvent.click(phone);
    await act(async () => {
      fireEvent.click(view.getByRole('button', { name: /^复制号码$/ }));
      await Promise.resolve();
    });
    expect(view.getByRole('status')).toHaveTextContent('请手动复制号码');
    act(() => {
      vi.advanceTimersByTime(2100);
    });
    expect(view.queryByRole('status')).toBeNull();
    let finish: (() => void) | undefined;
    writeText.mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    fireEvent.click(view.getByRole('button', { name: /^复制号码$/ }));
    fireEvent.click(view.getByRole('button', { name: /^关闭$/ }));
    fireEvent.click(phone);
    await act(async () => {
      finish?.();
      await Promise.resolve();
    });
    expect(view.queryByRole('status')).toBeNull();
  });
});
