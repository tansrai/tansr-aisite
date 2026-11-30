import { existsSync, readFileSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { JSDOM } from 'jsdom';

export const root = resolve(process.cwd());
export const dist = join(root, 'dist');
export const sitemapNamespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
export const maxURLs = 50000;
// Leave room below the conservative 10 MB platform limit.
export const maxBytes = 9 * 1024 * 1024;
export const config = JSON.parse(readFileSync(join(root, 'content/discovery.json'), 'utf8'));
export const manifest = JSON.parse(readFileSync(join(root, 'public/route-manifest.json'), 'utf8'));

export function officialOrigin(value) {
  if (!value) return '';
  const url = new URL(value);
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== '/' ||
    /^(localhost|127\..*|0\.0\.0\.0|\[::1\])$/i.test(url.hostname) ||
    /(^|\.)(example\.(com|org|net)|localhost|invalid|test)$/i.test(url.hostname)
  ) {
    throw new Error('Configure a real HTTP or HTTPS siteOrigin before release');
  }
  return url.origin;
}

export const origin = officialOrigin(config.siteOrigin);

export function outputPath(route) {
  if (
    typeof route !== 'string' ||
    !route.startsWith('/') ||
    route.startsWith('//') ||
    /[\\?#\0]/.test(route) ||
    /%(?:00|2e|2f|5c)/i.test(route)
  ) {
    throw new Error('Unsafe discovery route: ' + route);
  }
  const decoded = decodeURIComponent(route);
  if (
    /[\\\0]/.test(decoded) ||
    /%(?:00|2e|2f|5c)/i.test(decoded) ||
    decoded.split('/').some((part) => part === '.' || part === '..')
  ) {
    throw new Error('Unsafe discovery route: ' + route);
  }
  const clean = decoded.replace(/^\/+|\/+$/g, '');
  const target = join(
    dist,
    !clean ? 'index.html' : /\.[a-z0-9]+$/i.test(clean) ? clean : clean + '/index.html',
  );
  const path = relative(dist, target);
  if (isAbsolute(path) || path === '..' || path.startsWith('..' + sep))
    throw new Error('Route escaped dist');
  return target;
}

export function xmlDocument(source) {
  const dom = new JSDOM(source, { contentType: 'application/xml' });
  return dom;
}

export function sitemapXML(entries, index = false) {
  const dom = xmlDocument(
    '<' + (index ? 'sitemapindex' : 'urlset') + ' xmlns="' + sitemapNamespace + '"/>',
  );
  const document = dom.window.document;
  for (const entry of entries) {
    const item = document.createElementNS(sitemapNamespace, index ? 'sitemap' : 'url');
    const loc = document.createElementNS(sitemapNamespace, 'loc');
    loc.textContent = entry.loc;
    item.append(loc);
    // Dates are deliberately omitted: the route manifest does not own verified
    // per-page content timestamps. A build date is not a content change date.
    document.documentElement.append(item);
  }
  const result =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    new dom.window.XMLSerializer().serializeToString(document) +
    '\n';
  dom.window.close();
  return result;
}

function validateArticleDates(value, route, missingDates) {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) {
    value.forEach((item) => validateArticleDates(item, route, missingDates));
    return;
  }
  const types = Array.isArray(value['@type']) ? value['@type'] : [value['@type']];
  const referenceOnly =
    typeof value['@id'] === 'string' &&
    value['@id'].trim() &&
    Object.keys(value).every((key) => ['@id', '@type', '@context'].includes(key));
  if (
    !referenceOnly &&
    types.some((type) => ['Article', 'NewsArticle', 'BlogPosting'].includes(type))
  ) {
    const calendar = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const today = calendar.format(new Date());
    const date = (field) => {
      if (missingDates && !Object.hasOwn(value, field)) {
        missingDates.add(field);
        return undefined;
      }
      const raw = value[field];
      if (
        typeof raw !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(raw) ||
        !Number.isFinite(Date.parse(raw))
      ) {
        throw new Error('Article ' + field + ' 日期缺失或格式错误：' + route);
      }
      const dayOnly = raw.length === 10;
      if (new Date(raw.slice(0, 10) + 'T00:00:00Z').toISOString().slice(0, 10) !== raw.slice(0, 10))
        throw new Error('Article ' + field + ' 日期无效：' + route);
      if ((dayOnly && raw > today) || (!dayOnly && Date.parse(raw) > Date.now()))
        throw new Error('Article ' + field + ' 为未来日期：' + route);
      return raw;
    };
    const published = date('datePublished'),
      modified = date('dateModified');
    if (published && modified) {
      const precise = published.length > 10 && modified.length > 10;
      const day = (raw) => (raw.length === 10 ? raw : calendar.format(new Date(raw)));
      if (precise ? Date.parse(modified) < Date.parse(published) : day(modified) < day(published)) {
        throw new Error('Article 修改日期早于发布日期：' + route);
      }
    }
  }
  Object.values(value).forEach((child) => validateArticleDates(child, route, missingDates));
}

export function publicPages({ missingArticleDates } = {}) {
  const pages = [];
  const seen = new Set();
  for (const page of manifest.pages) {
    const path = outputPath(page.route);
    if (!existsSync(path)) throw new Error('Missing prerendered page: ' + page.route);
    const dom = new JSDOM(readFileSync(path, 'utf8'));
    const document = dom.window.document;
    const noindex = [...document.querySelectorAll('meta[name]')].some(
      (meta) =>
        /^(robots|baiduspider|360spider|bingbot|googlebot)$/i.test(meta.name) &&
        /\b(noindex|none)\b/i.test(meta.content),
    );
    if (
      page.indexable === false ||
      page.publish_status === 'draft' ||
      page.status === 'draft' ||
      page.page_type === 'error' ||
      /^\/404(?:\/|\.html)?$/.test(page.route) ||
      noindex
    ) {
      dom.window.close();
      continue;
    }
    const canonicalLinks = document.querySelectorAll('link[rel="canonical"]');
    if (canonicalLinks.length > 1) throw new Error('Duplicate canonical: ' + page.route);
    const canonical = canonicalLinks[0]?.getAttribute('href') || '';
    const title = document.title.trim();
    if (
      !title ||
      !document.documentElement.lang ||
      !document.querySelector('meta[charset]') ||
      !document.querySelector('meta[name="description"]')?.content.trim() ||
      !document.querySelector('main, article')?.textContent.trim()
    )
      throw new Error('Missing page metadata or readable content: ' + page.route);
    const missingDates = missingArticleDates && page.page_type !== 'case' ? new Set() : undefined;
    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
      validateArticleDates(JSON.parse(script.textContent), page.route, missingDates);
    }
    if (missingDates?.size) missingArticleDates.set(page.route, [...missingDates]);
    let loc = '';
    if (origin) {
      const expected = new URL(page.route, origin);
      // Canonicals must agree with the rendered React source. Changing only
      // a postbuild tag would be undone during hydration.
      const actual = new URL(canonical, origin);
      const samePath = actual.pathname === expected.pathname;
      if (
        !canonical ||
        !/^https?:\/\//i.test(canonical) ||
        actual.origin !== origin ||
        actual.search ||
        actual.hash ||
        !samePath
      ) {
        throw new Error('Canonical does not match siteOrigin and route: ' + page.route);
      }
      loc = actual.href;
    }
    const identity = loc || page.route;
    if (seen.has(identity)) throw new Error('Duplicate discovery URL: ' + identity);
    seen.add(identity);
    pages.push({ route: page.route, title, loc });
    dom.window.close();
  }
  return pages;
}

export function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character],
  );
}

export function guideText(pages) {
  const safe = (value) => value.replace(/[\r\n[\]<>]/g, ' ').trim();
  return (
    '# ' +
    safe(config.title || pages[0]?.title || '网站') +
    '\n\n## 网站内容\n\n' +
    pages
      .slice(0, 30)
      .map((page) => '- [' + safe(page.title) + '](' + encodeURI(page.loc || page.route) + ')')
      .join('\n') +
    '\n'
  );
}

export function robotsText(sitemaps) {
  // Public exports allow crawling. Private resources require authorization.
  const path = join(root, 'public/robots.txt');
  const source = existsSync(path) ? readFileSync(path, 'utf8') : 'User-agent: *\nAllow: /\n';
  const lines = source
    .split(/\r?\n/)
    .filter((line) => !/^\s*Sitemap\s*:/i.test(line) && !/^\s*Disallow\s*:\s*[^#\s]/i.test(line));
  return (
    lines.join('\n').trimEnd() +
    '\n' +
    sitemaps.map((name) => 'Sitemap: ' + origin + '/' + name + '\n').join('')
  );
}
