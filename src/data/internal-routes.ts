export const internalRoutes = [
  '/',
  '/404/',
  '/about/',
  '/articles/',
  '/cases/',
  '/cases/application-scenario/',
  '/contact/',
  '/faq/',
  '/privacy/',
  '/products/',
  '/products/product-1/',
  '/products/product-2/',
  '/products/product-3/',
  '/products/product-4/',
  '/products/product-5/',
  '/products/product-6/',
  '/resources/',
  '/resources/download/',
  '/terms/',
] as const;

const routeLookup = new Map(
  internalRoutes.map((route) => [normalizeInternalRoutePathname(route), route] as const),
);

export function normalizeInternalRoutePathname(pathname: string) {
  let decoded = pathname.split(/[?#]/, 1)[0] || '/';
  try {
    decoded = decodeURI(decoded);
  } catch {
    // Keep the encoded path. An invalid value cannot match the generated map.
  }
  if (!decoded.startsWith('/')) decoded = '/' + decoded;
  decoded = decoded.replace(/\/{2,}/g, '/');
  if (decoded !== '/') {
    const clean = decoded.replace(/\/+$/, '');
    const lastSegment = clean.split('/').at(-1) ?? '';
    decoded = lastSegment.includes('.') ? clean : clean + '/';
  }
  return decoded.toLowerCase();
}

export function resolveInternalNavigation(raw: string) {
  const value = raw.trim();
  if (!value || value.startsWith('#')) return null;
  let parsed: URL;
  try {
    parsed = new URL(value, window.location.href);
  } catch {
    return null;
  }
  if (parsed.origin !== window.location.origin) return null;
  const route = routeLookup.get(normalizeInternalRoutePathname(parsed.pathname));
  return route ? route + parsed.search + parsed.hash : null;
}
