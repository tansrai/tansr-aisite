import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { siteRuntime } from '../../config/site-runtime';
import { reportSiteContactClick } from './AnalyticsBeacon';
import './site-contact-runtime.css';

type ContactPalette = { readonly accent: string; readonly ink: string; readonly strong: string };
type ContactClickType = 'consult_cta' | 'phone';
type ContactDialog = { readonly display: string; readonly palette: ContactPalette };

declare global {
  interface Window {
    __geoSiteContactRuntime?: string;
  }
}

const defaultPalette: ContactPalette = { accent: '#1468f2', ink: '#ffffff', strong: '#0b4ea8' };
const palettes: Readonly<Partial<Record<string, ContactPalette>>> = {
  'geo-standard-enterprise-blue': defaultPalette,
  'geo-business-service-green': { accent: '#23b83b', ink: '#ffffff', strong: '#178f2c' },
  'geo-local-life-teal': { accent: '#278d83', ink: '#ffffff', strong: '#1f766e' },
  'geo-eastern-editorial': { accent: '#831c28', ink: '#ffffff', strong: '#831c28' },
};
const intentTTL = 15000;
const settleDelays = [80, 260, 600];

let memoryIntent = 0;

function intentKey() {
  return 'geo_consult_intent_' + String(siteRuntime.siteId);
}

function isEmbeddedContactFrame() {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function optedIn() {
  return document.querySelector('[data-geo-consult-cta], [data-geo-contact-phone]') !== null;
}

function templateId() {
  return document.body.getAttribute('data-template-id') ?? '';
}

function canReport() {
  if (
    isEmbeddedContactFrame() ||
    siteRuntime.siteId <= 0 ||
    window.location.pathname.startsWith('/preview/')
  )
    return false;
  if (navigator.webdriver) return false;
  if (/HeadlessChrome/i.test(navigator.userAgent)) return false;
  const host = window.location.hostname.toLowerCase();
  return host !== '::1' && !host.startsWith('127.');
}

function report(clickType: ContactClickType, position: string, phone: string) {
  if (!canReport()) return;
  if (
    clickType === 'phone' &&
    (window as Window & { __geoAnalyticsLoaded?: boolean }).__geoAnalyticsLoaded
  )
    return;
  reportSiteContactClick(clickType, position, phone);
}

function setIntent() {
  memoryIntent = Date.now();
  try {
    window.sessionStorage.setItem(intentKey(), String(memoryIntent));
  } catch {
    // The in-memory intent still covers client-side navigation.
  }
}

function hasIntent() {
  let at = memoryIntent;
  try {
    at = Math.max(at, Number(window.sessionStorage.getItem(intentKey()) ?? 0));
  } catch {
    // Use the in-memory intent.
  }
  return at > 0 && Date.now() - at < intentTTL;
}

function clearIntent() {
  memoryIntent = 0;
  try {
    window.sessionStorage.removeItem(intentKey());
  } catch {
    // Nothing persisted.
  }
}

function visible(element: Element) {
  return element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';
}

function leadTarget() {
  return (
    Array.from(document.querySelectorAll<HTMLElement>('[data-geo-lead-anchor]')).find(visible) ??
    null
  );
}

function headerOffset() {
  const header =
    document.querySelector<HTMLElement>('header.site-header') ??
    document.querySelector<HTMLElement>('header');
  if (!header) return 0;
  const position = getComputedStyle(header).position;
  return position === 'fixed' || position === 'sticky' ? header.offsetHeight : 0;
}

function scrollToLead(target: HTMLElement) {
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset() - 16;
  window.scrollTo(0, Math.max(0, Math.round(top)));
}

function isDesktop() {
  try {
    const preview = window.frameElement?.closest('[data-editor-preview-device]');
    const device = preview?.getAttribute('data-editor-preview-device');
    if (device === 'mobile') return false;
    if (device === 'desktop') return true;
  } catch {
    // Cross-origin frames use the visitor's input capability.
  }
  try {
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  } catch {
    return false;
  }
}

function dialFromHref(link: HTMLAnchorElement) {
  const raw = (link.getAttribute('href') ?? '').slice(4);
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}

function isEditingPreview() {
  try {
    const panel = window.frameElement?.closest('[data-editor-preview-device]');
    return Boolean(
      panel?.parentElement?.querySelector(
        '[data-editor-preview-mode-tab="edit"][aria-selected="true"]',
      ),
    );
  } catch {
    return false;
  }
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

export default function SiteContactRuntime() {
  const { pathname } = useLocation();
  const requestSettle = useRef<() => void>(() => {});
  const [dialog, setDialog] = useState<ContactDialog | null>(null);
  const [status, setStatus] = useState('');
  const copyButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const toastTimer = useRef(0);
  const copyGeneration = useRef({ value: 0 });

  useEffect(() => {
    if (window.__geoSiteContactRuntime !== undefined) return;
    window.__geoSiteContactRuntime = 'react';
    const copyState = copyGeneration.current;
    const applyPhoneStyle = () => {
      if (!optedIn()) return;
      const palette = palettes[templateId()] ?? defaultPalette;
      document.body.dataset.geoContactEnabled = 'true';
      document.body.style.setProperty('--geo-contact-accent', palette.accent);
      document.body.style.setProperty('--geo-contact-ink', palette.ink);
      document.body.style.setProperty('--geo-contact-strong', palette.strong);
    };
    // Each mounted instance owns its queued work, including the CTA delay.
    let active = true;
    let settlePending = false;
    let settleTimers: number[] = [];
    const timers = new Set<number>();
    const schedule = (callback: () => void, delay: number) => {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (active) callback();
      }, delay);
      timers.add(timer);
      return timer;
    };
    function settle() {
      if (!hasIntent()) return;
      const target = leadTarget();
      if (!target) return;
      clearIntent();
      scrollToLead(target);
      settleTimers.forEach((timer) => {
        window.clearTimeout(timer);
        timers.delete(timer);
      });
      // Route rendering may reset the scroll position; keep the lead form in view.
      settleTimers = settleDelays.map((delay) =>
        schedule(() => {
          const current = leadTarget();
          if (!current) return;
          const offset = current.getBoundingClientRect().top - headerOffset();
          if (offset < 0 || offset > 48) scrollToLead(current);
        }, delay),
      );
    }

    function settleSoon() {
      if (!active || settlePending) return;
      settlePending = true;
      schedule(() => {
        settlePending = false;
        settle();
      }, 30);
    }
    requestSettle.current = settleSoon;
    applyPhoneStyle();
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !optedIn()) return;
      const entry = event.target.closest<HTMLAnchorElement>('a[data-geo-consult-cta]');
      if (entry) {
        setIntent();
        report('consult_cta', entry.dataset.geoConsultCta ?? 'other', '');
        schedule(settleSoon, 50);
        return;
      }
      const link = event.target.closest<HTMLAnchorElement>('a[href^="tel:"]');
      if (!link || link.closest('[data-geo-contact-dialog]') || event.defaultPrevented) return;
      if (isEditingPreview()) {
        event.preventDefault();
        return;
      }
      const dial = dialFromHref(link);
      report('phone', link.dataset.geoContactPhone ?? 'other', dial);
      if (!isDesktop()) return;
      event.preventDefault();
      const text = (link.textContent ?? '').trim();
      returnFocus.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      copyGeneration.current.value++;
      window.clearTimeout(toastTimer.current);
      setStatus('');
      setDialog({
        display: text === '' ? dial : text,
        palette: palettes[templateId()] ?? defaultPalette,
      });
    };
    const observer = new MutationObserver(() => {
      applyPhoneStyle();
      if (hasIntent()) settleSoon();
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['hidden'],
    });
    document.addEventListener('click', click);
    window.addEventListener('hashchange', settleSoon);
    window.addEventListener('popstate', settleSoon);
    settleSoon();
    return () => {
      copyState.value++;
      window.clearTimeout(toastTimer.current);
      observer.disconnect();
      document.removeEventListener('click', click);
      window.removeEventListener('hashchange', settleSoon);
      window.removeEventListener('popstate', settleSoon);
      active = false;
      requestSettle.current = () => {};
      timers.forEach((timer) => {
        window.clearTimeout(timer);
      });
      timers.clear();
      if (window.__geoSiteContactRuntime === 'react') delete window.__geoSiteContactRuntime;
    };
  }, []);

  useEffect(() => {
    requestSettle.current();
  }, [pathname]);

  useEffect(() => {
    if (dialog) copyButton.current?.focus();
  }, [dialog]);

  if (!dialog) return null;

  const close = () => {
    copyGeneration.current.value++;
    window.clearTimeout(toastTimer.current);
    setStatus('');
    setDialog(null);
    returnFocus.current?.focus();
  };
  const copy = () => {
    const generation = ++copyGeneration.current.value;
    const notify = (message: string) => {
      if (generation !== copyGeneration.current.value) return;
      window.clearTimeout(toastTimer.current);
      setStatus(message);
      toastTimer.current = window.setTimeout(() => {
        setStatus('');
      }, 2000);
    };
    const done = () => {
      notify('号码已复制');
    };
    const manual = () => {
      notify('请手动复制号码');
    };
    try {
      navigator.clipboard.writeText(dialog.display).then(done, manual);
    } catch {
      manual();
    }
  };
  const keyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    if (event.shiftKey && document.activeElement === closeButton.current) {
      event.preventDefault();
      copyButton.current?.focus();
    } else if (!event.shiftKey && document.activeElement === copyButton.current) {
      event.preventDefault();
      closeButton.current?.focus();
    }
  };

  return (
    <div
      className="geo-contact-dialog"
      data-geo-contact-dialog="true"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      onKeyDown={keyDown}
    >
      <div
        className="geo-contact-dialog__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="geo-contact-dialog-title"
        aria-describedby="geo-contact-dialog-description"
      >
        <button
          ref={closeButton}
          type="button"
          className="geo-contact-dialog__close"
          aria-label="关闭"
          onClick={close}
        >
          ×
        </button>
        <h2 id="geo-contact-dialog-title">电话咨询</h2>
        <p id="geo-contact-dialog-description" className="geo-contact-dialog__description">
          欢迎致电，了解产品、解决方案及合作事宜。
        </p>
        <div className="geo-contact-dialog__phone-card">
          <span
            className="geo-contact-dialog__icon"
            aria-hidden="true"
            style={{ background: dialog.palette.accent, color: dialog.palette.ink }}
          >
            <PhoneIcon />
          </span>
          <div className="geo-contact-dialog__details">
            <p className="geo-contact-dialog__label">咨询热线</p>
            <strong
              className="geo-contact-dialog__number"
              data-geo-contact-dialog-number="true"
              style={{ color: dialog.palette.accent }}
            >
              {dialog.display}
            </strong>
          </div>
        </div>
        <button
          ref={copyButton}
          type="button"
          className="geo-contact-dialog__copy"
          style={{ background: dialog.palette.accent, color: dialog.palette.ink }}
          onClick={copy}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="8" y="8" width="12" height="13" rx="2" />
            <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" />
          </svg>
          复制号码
        </button>
      </div>
      {status && (
        <div
          className="geo-contact-copy-toast"
          data-geo-contact-copy-toast="true"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {status}
        </div>
      )}
    </div>
  );
}
