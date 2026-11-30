import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';

const projectRoot = resolve(process.cwd());
const distRoot = join(projectRoot, 'dist');
const discoveryFiles = new Set(
  ['/robots.txt', '/llms.txt', '/sitemap.html', '/sitemap.xml'].filter((name) => {
    const path = join(distRoot, name.slice(1));
    return existsSync(path) && statSync(path).isFile();
  }),
);
const sourceRoot = join(projectRoot, 'src');
const manifest = JSON.parse(
  readFileSync(join(projectRoot, 'public', 'route-manifest.json'), 'utf8'),
);
const clientManifest = JSON.parse(readFileSync(join(distRoot, '.vite', 'manifest.json'), 'utf8'));
const errors = [];

function normalizeRoute(pathname) {
  let decoded = String(pathname || '/');
  try {
    decoded = decodeURI(decoded);
  } catch {
    /* invalid paths cannot match */
  }
  const clean = decoded.replace(/\/{2,}/g, '/');
  if (clean === '/') return '/';
  const withoutTrailing = clean.replace(/\/+$/, '');
  const last = withoutTrailing.split('/').at(-1) || '';
  return (last.includes('.') ? withoutTrailing : withoutTrailing + '/').toLowerCase();
}

const knownRoutes = new Set(manifest.pages.map((page) => normalizeRoute(page.route)));

function escapeAttribute(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function validateDocumentAttributes(html, tag, attributes, route) {
  const openingTag = html.match(new RegExp('<' + tag + '\\b[^>]*>', 'i'))?.[0] ?? '';
  for (const [name, value] of Object.entries(attributes ?? {})) {
    if (!openingTag.includes(' ' + name + '="' + escapeAttribute(value) + '"')) {
      errors.push('missing ' + tag + ' attribute ' + name + ': ' + route);
    }
  }
}

function validateHeadElements(html, elements, route) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  for (const element of elements ?? []) {
    const tags = head.match(new RegExp('<' + element.tag + '\\b[^>]*>', 'gi')) ?? [];
    const matched = tags.filter((tag) =>
      Object.entries(element.attributes ?? {}).every(([name, value]) => {
        const normalizedTag = tag.replace(
          /(\s)([A-Za-z_:][A-Za-z0-9_.:-]*)(\s*=)/g,
          (_match, space, attributeName, equals) => space + attributeName.toLowerCase() + equals,
        );
        return normalizedTag.includes(
          ' ' + name.toLowerCase() + '="' + escapeAttribute(value) + '"',
        );
      }),
    );
    if (matched.length === 0)
      errors.push('missing safe head element ' + element.tag + ': ' + route);
    if (matched.length > 1)
      errors.push('duplicate safe head element ' + element.tag + ': ' + route);
  }
}

function headTagCount(html, pattern) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  return (head.match(pattern) ?? []).length;
}

function walk(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function routeStyles(styleEntry) {
  const seenEntries = new Set();
  const styles = new Set();
  const visit = (entryKey) => {
    if (!entryKey || seenEntries.has(entryKey)) return;
    seenEntries.add(entryKey);
    const entry = clientManifest[entryKey];
    if (!entry) {
      errors.push('missing Vite manifest entry: ' + entryKey);
      return;
    }
    for (const imported of entry.imports ?? []) visit(imported);
    for (const stylesheet of entry.css ?? []) styles.add('/' + stylesheet);
  };
  visit(styleEntry);
  return [...styles];
}

function outputPath(route) {
  if (
    typeof route !== 'string' ||
    !route.startsWith('/') ||
    route.includes('\\') ||
    route.includes('?') ||
    route.includes('#') ||
    route.includes('\0')
  ) {
    throw new Error('unsafe validation route: ' + String(route));
  }
  if (/%(?:00|2e|2f|5c)/i.test(route)) {
    throw new Error('encoded path separator, dot, or NUL is forbidden: ' + route);
  }
  let decodedRoute;
  try {
    decodedRoute = decodeURIComponent(route);
  } catch {
    throw new Error('invalid encoded validation route: ' + route);
  }
  if (
    decodedRoute.includes('\\') ||
    decodedRoute.includes('\0') ||
    /%(?:00|2e|2f|5c)/i.test(decodedRoute)
  ) {
    throw new Error('nested encoded path separator, dot, or NUL is forbidden: ' + route);
  }
  const segments = decodedRoute.split('/');
  if (
    segments.some(
      (segment, index) =>
        segment === '.' ||
        segment === '..' ||
        (segment === '' && index > 0 && index < segments.length - 1),
    )
  ) {
    throw new Error('non-canonical validation route: ' + route);
  }
  let destination;
  if (decodedRoute === '/') destination = join(distRoot, 'index.html');
  const clean = decodedRoute.replace(/^\/+|\/+$/g, '');
  if (!destination)
    destination = /\.[a-z0-9]+$/i.test(clean)
      ? join(distRoot, clean)
      : join(distRoot, clean, 'index.html');
  const relativePath = relative(distRoot, resolve(destination));
  if (relativePath === '..' || relativePath.startsWith('..' + sep) || isAbsolute(relativePath)) {
    throw new Error('validation route escaped dist: ' + route);
  }
  return destination;
}

const forbidden = [
  ['dangerouslySetInnerHTML', /dangerouslySetInnerHTML/],
  ['innerHTML assignment', /\.innerHTML\s*=/],
  ['script injection', /createElement\(\s*['"]script['"]\s*\)/],
  ['eval', /\beval\s*\(/],
];

for (const file of walk(sourceRoot).filter((path) => /\.[cm]?[jt]sx?$/.test(path))) {
  const content = readFileSync(file, 'utf8');
  for (const [label, pattern] of forbidden) {
    if (pattern.test(content)) errors.push(file + ': forbidden ' + label);
  }
}

for (const page of manifest.pages) {
  const target = outputPath(page.route);
  if (!existsSync(target)) {
    errors.push('missing prerendered route: ' + page.route);
    continue;
  }
  const html = readFileSync(target, 'utf8');
  for (const match of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
    const raw = match[1];
    if (!raw || raw.startsWith('#') || raw.startsWith('tel:') || raw.startsWith('mailto:'))
      continue;
    let parsed;
    try {
      parsed = new URL(raw, 'https://generated-site.invalid' + page.route);
    } catch {
      errors.push('invalid href ' + raw + ': ' + page.route);
      continue;
    }
    const route = normalizeRoute(parsed.pathname);
    const runtimeResource =
      /^\/(?:api|assets|site-assets|site-replica-assets|generated-assets|uploads)(?:\/|$)/.test(
        parsed.pathname,
      );
    if (
      parsed.origin === 'https://generated-site.invalid' &&
      !runtimeResource &&
      !discoveryFiles.has(parsed.pathname) &&
      !knownRoutes.has(route)
    ) {
      errors.push('unresolved internal href ' + raw + ': ' + page.route);
    }
    if (parsed.origin !== 'https://generated-site.invalid' && knownRoutes.has(route)) {
      errors.push('absolute origin used for internal href ' + raw + ': ' + page.route);
    }
  }
  for (const match of html.matchAll(
    /<(?:img|source|video)\b[^>]*\b(?:src|poster)=["']([^"']+)["']/gi,
  )) {
    const raw = match[1];
    if (!raw || raw.startsWith('data:') || raw.startsWith('//')) continue;
    const parsed = new URL(raw, 'https://generated-site.invalid' + page.route);
    if (parsed.origin !== 'https://generated-site.invalid') continue;
    const assetPath = join(distRoot, decodeURIComponent(parsed.pathname).replace(/^\/+/, ''));
    if (!existsSync(assetPath))
      errors.push('missing local media ' + parsed.pathname + ': ' + page.route);
  }
  for (const stylesheet of routeStyles(page.style_entry)) {
    if (!html.includes('data-geo-route-style="true" href="' + stylesheet + '"')) {
      errors.push('missing prerendered route stylesheet ' + stylesheet + ': ' + page.route);
    }
  }
  validateDocumentAttributes(html, 'html', page.html_attributes, page.route);
  validateDocumentAttributes(html, 'body', page.body_attributes, page.route);
  validateHeadElements(html, page.head_elements, page.route);
  if (!html.includes('<div id="root">') || !/<h1\b/i.test(html)) {
    errors.push('incomplete prerendered route: ' + page.route);
  }
  const titleCount = headTagCount(html, /<title\b[^>]*>[^<]+<\/title>/gi);
  if (titleCount !== 1) errors.push('expected one title: ' + page.route);
  if (page.description) {
    const descriptionCount = headTagCount(html, /<meta\b[^>]*name=["']description["'][^>]*>/gi);
    if (descriptionCount !== 1) errors.push('expected one description: ' + page.route);
  }
  if (page.canonical) {
    const canonicalCount = headTagCount(html, /<link\b[^>]*rel=["']canonical["'][^>]*>/gi);
    if (canonicalCount !== 1) errors.push('expected one canonical: ' + page.route);
  }
  if (Array.isArray(page.structured_data) && page.structured_data.length > 0) {
    const jsonLDCount = (html.match(/<script\b[^>]*type=["']application\/ld\+json["']/gi) || [])
      .length;
    if (jsonLDCount !== page.structured_data.length) {
      errors.push('expected unique prerendered JSON-LD: ' + page.route);
    }
  }
}

const notFoundPath = join(distRoot, '404.html');
if (!existsSync(notFoundPath)) {
  errors.push('missing real 404 document');
} else {
  const notFoundHTML = readFileSync(notFoundPath, 'utf8');
  if (
    !/<h1\b[^>]*>\s*页面未找到\s*<\/h1>/i.test(notFoundHTML) ||
    !/name=["']robots["'][^>]*noindex/i.test(notFoundHTML)
  ) {
    errors.push('invalid real 404 document');
  }
}

for (const stylesheet of walk(distRoot).filter((file) => file.endsWith('.css'))) {
  const css = readFileSync(stylesheet, 'utf8');
  if (/data:image\/[^;]+;base64,/i.test(css))
    errors.push('inline base64 image remained in ' + stylesheet);
  for (const match of css.matchAll(/url\(\s*["']?(\/generated-assets\/[^"')\s]+)["']?\s*\)/gi)) {
    const assetPath = join(distRoot, match[1].replace(/^\/+/, ''));
    if (!existsSync(assetPath)) errors.push('missing generated CSS asset ' + match[1]);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(
  'Validated ' + manifest.pages.length + ' React route(s) with no forbidden source patterns.',
);
