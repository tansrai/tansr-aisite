import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import NavigationRuntime from './NavigationRuntime';

afterEach(cleanup);

function LocationProbe() {
  return <output aria-label="current route">{useLocation().pathname}</output>;
}

describe('NavigationRuntime', () => {
  it('opens and closes the responsive navigation accessibly', () => {
    render(
      <MemoryRouter>
        <header>
          <div className="nav-shell">
            <button data-geo-menu-button>菜单</button>
            <nav />
          </div>
        </header>
        <NavigationRuntime />
      </MemoryRouter>,
    );
    const button = screen.getByRole('button', { name: '菜单' });
    const navigation = screen.getByRole('navigation');
    fireEvent.click(button);
    expect(navigation).toHaveClass('open');
    expect(button).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(button);
    expect(navigation).not.toHaveClass('open');
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps anchors and whole-card keyboard navigation inside the React router', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <a href="/404/">目标页面</a>
        <article role="link" tabIndex={0} data-geo-card-href="/404/">
          整卡入口
        </article>
        <LocationProbe />
        <NavigationRuntime />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('link', { name: '目标页面' }));
    expect(screen.getByLabelText('current route')).toHaveTextContent('/404/');
    fireEvent.keyDown(screen.getByRole('link', { name: '整卡入口' }), { key: 'Enter' });
    expect(screen.getByLabelText('current route')).toHaveTextContent('/404/');
  });
});
