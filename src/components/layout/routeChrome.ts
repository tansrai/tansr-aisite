import type { ComponentType } from 'react';
import SiteHeader603CCEF3C0 from './chrome/SiteHeader603CCEF3C0';
import SiteFooter493B742839 from './chrome/SiteFooter493B742839';

export type RouteChrome = {
  Header: ComponentType;
  Footer: ComponentType;
};

export function normalizeRouteChromePathname(pathname: string) {
  const source = pathname.split(/[?#]/, 1)[0] || '/';
  let decoded = source;
  try {
    decoded = decodeURI(source);
  } catch {
    decoded = source;
  }
  if (!decoded.startsWith('/')) decoded = '/' + decoded;
  decoded = decoded.replace(/\/{2,}/g, '/');
  if (decoded !== '/') decoded = decoded.replace(/\/+$/, '') + '/';
  return decoded.toLowerCase();
}

const routeChromeEntries: readonly (readonly [string, RouteChrome])[] = [
  ['/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/404/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/about/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/articles/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/cases/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/cases/application-scenario/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/contact/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/faq/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/privacy/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/products/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/products/product-1/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/products/product-2/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/products/product-3/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/products/product-4/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/products/product-5/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/products/product-6/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/resources/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/resources/download/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
  ['/terms/', { Header: SiteHeader603CCEF3C0, Footer: SiteFooter493B742839 }],
];

const routeChromeByPath = new Map(
  routeChromeEntries.map(([route, chrome]) => [normalizeRouteChromePathname(route), chrome]),
);
const fallbackChrome = routeChromeByPath.get('/') ?? routeChromeEntries[0]?.[1];

export function routeChromeForPathname(pathname: string): RouteChrome {
  const chrome = routeChromeByPath.get(normalizeRouteChromePathname(pathname)) ?? fallbackChrome;
  if (!chrome) throw new Error('The generated site does not define route chrome');
  return chrome;
}
