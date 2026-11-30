import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const projectRoot = resolve(process.cwd());
const distRoot = join(projectRoot, 'dist');
const serverRoot = join(projectRoot, '.ssr');
const template = readFileSync(join(distRoot, 'index.html'), 'utf8');
const manifest = JSON.parse(
  readFileSync(join(projectRoot, 'public', 'route-manifest.json'), 'utf8'),
);
const serverEntry = await import(pathToFileURL(join(serverRoot, 'entry-server.js')).href);

function renderedAttributes(value) {
  const attributes = String(value ?? '').trim();
  return attributes ? ' ' + attributes : '';
}

function routeStyleLinks(styleEntry) {
  const seenEntries = new Set();
  const seenStyles = new Set();
  const visit = (entryKey) => {
    if (!entryKey || seenEntries.has(entryKey)) return;
    seenEntries.add(entryKey);
    const entry = clientManifest[entryKey];
    if (!entry) throw new Error('missing Vite manifest entry: ' + entryKey);
    for (const imported of entry.imports ?? []) visit(imported);
    for (const stylesheet of entry.css ?? []) seenStyles.add(stylesheet);
  };
  visit(styleEntry);
  return [...seenStyles]
    .map(
      (stylesheet) =>
        '<link rel="stylesheet" data-geo-route-style="true" href="/' + stylesheet + '">',
    )
    .join('\n    ');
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
    throw new Error('unsafe prerender route: ' + String(route));
  }
  if (/%(?:00|2e|2f|5c)/i.test(route)) {
    throw new Error('encoded path separator, dot, or NUL is forbidden: ' + route);
  }
  let decodedRoute;
  try {
    decodedRoute = decodeURIComponent(route);
  } catch {
    throw new Error('invalid encoded prerender route: ' + route);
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
    throw new Error('non-canonical prerender route: ' + route);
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
    throw new Error('prerender route escaped dist: ' + route);
  }
  return destination;
}

// Validate the complete route set before touching build artifacts so an
// unsafe manifest cannot hide behind an unrelated missing-file error.
for (const page of manifest.pages) outputPath(page.route);
const clientManifest = JSON.parse(readFileSync(join(distRoot, '.vite', 'manifest.json'), 'utf8'));

for (const page of manifest.pages) {
  const destination = outputPath(page.route);
  const rendered = serverEntry.renderSite(page.route);
  if (!rendered || typeof rendered.appHtml !== 'string' || typeof rendered.headHtml !== 'string') {
    throw new Error('invalid SSR result for route: ' + page.route);
  }
  const routeStyles = routeStyleLinks(page.style_entry);
  const routeHead = [routeStyles, rendered.headHtml].filter(Boolean).join('\n    ');
  const html = template
    .replace(/<html[^>]*>/i, '<html' + renderedAttributes(rendered.htmlAttributes) + '>')
    .replace(/<body[^>]*>/i, '<body' + renderedAttributes(rendered.bodyAttributes) + '>')
    .replace(/\s*<title\b[^>]*>[\s\S]*?<\/title>/i, '')
    .replace('</head>', '\n    ' + routeHead + '\n  </head>')
    .replace('<div id="root"></div>', '<div id="root">' + rendered.appHtml + '</div>');
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, html);
}

rmSync(serverRoot, { recursive: true, force: true });
