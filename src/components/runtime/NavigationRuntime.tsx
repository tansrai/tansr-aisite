import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  normalizeInternalRoutePathname,
  resolveInternalNavigation,
} from '../../data/internal-routes';

const menuButtonSelector = '[data-geo-menu-button]';
const routeCardSelector = '[data-geo-card-href]';

function menuForButton(button: HTMLElement) {
  const header = button.closest('header');
  return header?.querySelector<HTMLElement>('.nav-shell nav, nav') ?? null;
}

function setMenuOpen(button: HTMLElement, open: boolean) {
  const navigation = menuForButton(button);
  if (!navigation) return;
  navigation.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
}

function closeMenus() {
  document.querySelectorAll<HTMLElement>(menuButtonSelector).forEach((button) => {
    setMenuOpen(button, false);
  });
}

function cardRoute(card: HTMLElement) {
  return resolveInternalNavigation(card.dataset.geoCardHref ?? '');
}

function synchronizeActiveNavigation(pathname: string) {
  const current = normalizeInternalRoutePathname(pathname);
  document.querySelectorAll<HTMLAnchorElement>('a[data-nav-page-id][href]').forEach((anchor) => {
    const route = resolveInternalNavigation(anchor.getAttribute('href') ?? '');
    const active = Boolean(route && normalizeInternalRoutePathname(route) === current);
    anchor.classList.toggle('active', active);
    if (active) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
}

export default function NavigationRuntime() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    closeMenus();
    synchronizeActiveNavigation(location.pathname);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (!(event.target instanceof Element)) return;

      const menuButton = event.target.closest<HTMLElement>(menuButtonSelector);
      if (menuButton) {
        event.preventDefault();
        const navigation = menuForButton(menuButton);
        setMenuOpen(menuButton, !navigation?.classList.contains('open'));
        return;
      }

      const anchor = event.target.closest<HTMLAnchorElement>('a[href]');
      if (
        anchor &&
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey &&
        !anchor.download &&
        (!anchor.target || anchor.target === '_self')
      ) {
        const route = resolveInternalNavigation(anchor.getAttribute('href') ?? '');
        if (route) {
          event.preventDefault();
          navigate(route);
          return;
        }
      }

      const card = event.target.closest<HTMLElement>(routeCardSelector);
      if (!card || event.target.closest('a,button,input,textarea,select,summary')) return;
      const route = cardRoute(card);
      if (!route) return;
      event.preventDefault();
      navigate(route);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (!(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(routeCardSelector);
      if (!card) return;
      const route = cardRoute(card);
      if (!route) return;
      event.preventDefault();
      navigate(route);
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate]);

  return null;
}
