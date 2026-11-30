import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const heroTitleSelector =
  'body[data-template-id="geo-standard-enterprise-blue"] .hero[data-geo-hero-role]:not([data-geo-hero-role$="_detail"]) h1';

function fitHeroTitle(title: HTMLElement) {
  // Measure against the unconstrained size, or a previous pass would compound
  // its own reduction on every resize.
  title.style.removeProperty('--geo-hero-fit-size');
  if (title.getClientRects().length === 0) return;

  const available = title.clientWidth - 1;
  if (available <= 0) return;

  const size = Number.parseFloat(getComputedStyle(title).fontSize);
  if (!Number.isFinite(size) || size <= 0) return;

  const range = document.createRange();
  range.selectNodeContents(title);
  const width = range.getBoundingClientRect().width;
  if (width <= available) return;

  const fitted = Math.floor(((size * available) / width) * 100) / 100;
  title.style.setProperty('--geo-hero-fit-size', String(fitted) + 'px');
}

export default function HeroTitleFitRuntime() {
  const { pathname } = useLocation();

  useEffect(() => {
    const titles = Array.from(document.querySelectorAll<HTMLElement>(heroTitleSelector));
    if (titles.length === 0) return;

    let frame = 0;
    const fitAll = () => {
      frame = 0;
      titles.forEach(fitHeroTitle);
    };
    const schedule = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(fitAll);
    };

    const resizes = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;
    const edits = new MutationObserver(schedule);
    titles.forEach((title) => {
      if (resizes && title.parentElement) resizes.observe(title.parentElement);
      edits.observe(title, { childList: true, characterData: true, subtree: true });
    });
    window.addEventListener('resize', schedule);
    // jsdom and other non-browser hosts do not implement FontFaceSet, so this
    // really can be absent even though the DOM types declare it as present.
    const fonts = document.fonts as FontFaceSet | undefined;
    if (fonts) void fonts.ready.then(schedule);

    // Run once synchronously so the first paint after a route change already
    // carries the fitted size.
    fitAll();

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      resizes?.disconnect();
      edits.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  return null;
}
