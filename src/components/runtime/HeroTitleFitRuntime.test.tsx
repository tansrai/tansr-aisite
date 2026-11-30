import { cleanup, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import HeroTitleFitRuntime from './HeroTitleFitRuntime';

// jsdom reports no geometry at all, so the layout the runtime measures has to
// be stubbed. Descriptors are saved and restored rather than the methods
// themselves, which keeps every prototype reference a bound one.
const patched: { target: object; property: string; original?: PropertyDescriptor }[] = [];

function patch(target: object, property: string, descriptor: PropertyDescriptor) {
  patched.push({ target, property, original: Object.getOwnPropertyDescriptor(target, property) });
  Object.defineProperty(target, property, { configurable: true, ...descriptor });
}

function stubLayout(containerWidth: number, textWidth: number) {
  patch(HTMLElement.prototype, 'clientWidth', {
    get() {
      return containerWidth;
    },
  });
  patch(Element.prototype, 'getClientRects', {
    value: () => [{ width: containerWidth, height: 40 }] as unknown as DOMRectList,
  });
  patch(Range.prototype, 'getBoundingClientRect', {
    value: () => ({ width: textWidth, height: 40 }) as DOMRect,
  });
}

function restoreLayout() {
  while (patched.length > 0) {
    const entry = patched.pop();
    if (!entry) continue;
    // Every stubbed property is a real prototype member, so there is always a
    // descriptor to put back.
    if (entry.original) Object.defineProperty(entry.target, entry.property, entry.original);
  }
}

function renderHero() {
  document.body.setAttribute('data-template-id', 'geo-standard-enterprise-blue');
  return render(
    <MemoryRouter>
      <section className="hero" data-geo-hero-role="products">
        <h1 style={{ fontSize: '54px' }}>企业级智能制造整体解决方案与交付服务</h1>
      </section>
      <HeroTitleFitRuntime />
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  document.body.removeAttribute('data-template-id');
  restoreLayout();
});

describe('HeroTitleFitRuntime', () => {
  it('shrinks a menu hero title that would overflow one line', () => {
    stubLayout(600, 900);
    const { container } = renderHero();

    const title = container.querySelector('h1');
    const fitted = title?.style.getPropertyValue('--geo-hero-fit-size');
    expect(fitted).toBeTruthy();
    expect(Number.parseFloat(fitted ?? '0')).toBeLessThan(54);
  });

  it('leaves a title that already fits at its stylesheet size', () => {
    stubLayout(900, 600);
    const { container } = renderHero();

    const title = container.querySelector('h1');
    expect(title?.style.getPropertyValue('--geo-hero-fit-size')).toBe('');
  });
});
