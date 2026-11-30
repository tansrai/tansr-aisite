import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import GeneratedImageRuntime from './GeneratedImageRuntime';

describe('GeneratedImageRuntime', () => {
  it('preserves a real source image and removes its generated prompt', () => {
    const { container } = render(
      <MemoryRouter>
        <div data-geo-image2-prompt="/api/v1/ai/images2?slot=hero">
          <img src="/site-assets/real.jpg" alt="真实图片" />
          <span className="template-hero-fallback" />
        </div>
        <GeneratedImageRuntime />
      </MemoryRouter>,
    );
    const root = container.querySelector<HTMLElement>('[data-geo-generated-visual-ready="source"]');
    expect(root).toBeInTheDocument();
    expect(root).not.toHaveAttribute('data-geo-image2-prompt');
    expect(root?.querySelector('.template-hero-fallback')).not.toBeInTheDocument();
  });
});
