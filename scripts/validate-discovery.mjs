import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import {
  dist,
  origin,
  publicPages,
  sitemapNamespace,
  maxURLs,
  maxBytes,
  xmlDocument,
  guideText,
  robotsText,
} from './discovery-lib.mjs';

const requireOrigin = process.argv.includes('--require-origin');
const requireArticleDates = requireOrigin || process.env.GEO_REACT_REQUIRE_ARTICLE_DATES === '1';
const pages = publicPages({ missingArticleDates: requireArticleDates ? undefined : new Map() });
if (requireOrigin && !origin) throw new Error('正式域名未配置，不能通过上线验收');
const expected = new Set(pages.map((page) => page.loc).filter(Boolean));
const actual = new Set();
const directFiles = [];
for (const name of readdirSync(dist).filter((name) =>
  /^sitemap(?:-pages-\d+|-index)?\.xml$/.test(name),
)) {
  if (!origin) throw new Error('Sitemap must not publish relative URLs without an official domain');
  const raw = readFileSync(join(dist, name), 'utf8');
  if (Buffer.byteLength(raw) >= maxBytes) throw new Error('Sitemap exceeds byte limit: ' + name);
  const dom = xmlDocument(raw);
  const element = dom.window.document.documentElement;
  if (element.namespaceURI !== sitemapNamespace) throw new Error('Invalid Sitemap namespace');
  if (element.localName === 'urlset') {
    directFiles.push(name);
    const urls = [...element.children];
    if (urls.length > maxURLs) throw new Error('Sitemap exceeds URL limit');
    for (const item of urls) {
      const locs = item.getElementsByTagNameNS(sitemapNamespace, 'loc');
      const loc = locs[0]?.textContent;
      if (
        item.localName !== 'url' ||
        locs.length !== 1 ||
        !loc ||
        !expected.has(loc) ||
        actual.has(loc)
      )
        throw new Error('Invalid or duplicate Sitemap URL: ' + loc);
      if (item.getElementsByTagNameNS(sitemapNamespace, 'lastmod').length)
        throw new Error('Unverified lastmod');
      actual.add(loc);
    }
  } else if (element.localName === 'sitemapindex') {
    for (const item of element.children) {
      const loc = item.getElementsByTagNameNS(sitemapNamespace, 'loc')[0]?.textContent;
      const url = new URL(loc);
      if (
        url.origin !== origin ||
        !/^\/sitemap-pages-\d+\.xml$/.test(url.pathname) ||
        !existsSync(join(dist, url.pathname.slice(1)))
      )
        throw new Error('Invalid Sitemap index reference');
    }
  } else throw new Error('Invalid Sitemap root');
  dom.window.close();
}
if (origin && (expected.size !== actual.size || [...expected].some((loc) => !actual.has(loc))))
  throw new Error('Sitemap does not match the indexable page set');
if (readFileSync(join(dist, 'robots.txt'), 'utf8') !== robotsText(directFiles.sort()))
  throw new Error('robots.txt differs from source policy or current Sitemaps');
if (readFileSync(join(dist, 'llms.txt'), 'utf8') !== guideText(pages))
  throw new Error('llms.txt is stale');
const mapDOM = new JSDOM(readFileSync(join(dist, 'sitemap.html'), 'utf8'));
const hrefs = [...mapDOM.window.document.querySelectorAll('main a')].map((link) =>
  link.getAttribute('href'),
);
if (
  hrefs.length !== pages.length ||
  pages.some((page, index) => hrefs[index] !== (page.loc || page.route))
)
  throw new Error('HTML Sitemap is stale');
mapDOM.window.close();
const errorDOM = new JSDOM(readFileSync(join(dist, '404.html'), 'utf8'));
if (
  !errorDOM.window.document.querySelector('h1') ||
  !errorDOM.window.document.querySelector('meta[name="robots"]')?.content.includes('noindex')
)
  throw new Error('Missing real 404 document');
errorDOM.window.close();
console.log(
  'Discovery validation passed for ' +
    pages.length +
    ' page(s)' +
    (origin ? '.' : '; 正式域名待配置，公网验收未执行。'),
);
