import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { format, resolveConfig } from 'prettier';
import {
  config,
  dist,
  root,
  origin,
  publicPages,
  sitemapXML,
  maxURLs,
  maxBytes,
  escapeHTML,
  guideText,
  robotsText,
} from './discovery-lib.mjs';

const missingArticleDates = new Map();
const pages = publicPages({ missingArticleDates });
// Remove obsolete generator-owned files after page deletion, changed origin,
// or a smaller route set. Other public files, including verification, survive.
for (const name of readdirSync(dist)) {
  if (/^sitemap(?:-pages-\d+|-index)?\.xml$/.test(name)) rmSync(join(dist, name));
}
const sitemapFiles = [];
if (origin && pages.length) {
  const chunks = [];
  let chunk = [];
  let bytes = Buffer.byteLength(sitemapXML([]));
  for (const page of pages) {
    const size = Buffer.byteLength(sitemapXML([page])) - Buffer.byteLength(sitemapXML([]));
    if (size >= maxBytes) throw new Error('Sitemap URL exceeds byte limit: ' + page.route);
    if (chunk.length && (chunk.length >= maxURLs || bytes + size >= maxBytes)) {
      chunks.push(chunk);
      chunk = [];
      bytes = Buffer.byteLength(sitemapXML([]));
    }
    chunk.push(page);
    bytes += size;
  }
  if (chunk.length) chunks.push(chunk);
  for (const [index, entries] of chunks.entries()) {
    const name =
      chunks.length === 1
        ? 'sitemap.xml'
        : 'sitemap-pages-' + String(index + 1).padStart(3, '0') + '.xml';
    writeFileSync(join(dist, name), sitemapXML(entries));
    sitemapFiles.push(name);
  }
  if (chunks.length > 1) {
    const index = sitemapXML(
      sitemapFiles.map((name) => ({ loc: origin + '/' + name })),
      true,
    );
    writeFileSync(join(dist, 'sitemap-index.xml'), index);
    writeFileSync(join(dist, 'sitemap.xml'), index);
  }
}
writeFileSync(join(dist, 'robots.txt'), robotsText(sitemapFiles));
writeFileSync(join(dist, 'llms.txt'), guideText(pages));
const title = escapeHTML(config.title || pages[0]?.title || '网站');
const links = pages
  .map(
    (page) =>
      '<li><a href="' +
      escapeHTML(page.loc || page.route) +
      '">' +
      escapeHTML(page.title) +
      '</a></li>',
  )
  .join('\n');
writeFileSync(
  join(dist, 'sitemap.html'),
  '<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>网站地图｜' +
    title +
    '</title></head><body><main><h1>网站地图</h1><ul>' +
    links +
    '</ul></main></body></html>\n',
);
mkdirSync(join(root, 'handoff'), { recursive: true });
const buildReportPath = join(root, 'handoff/discovery-build.json');
writeFileSync(
  buildReportPath,
  await format(
    JSON.stringify({
      status: origin ? 'generated' : 'pending_domain',
      siteOrigin: origin || null,
      publicPageCount: pages.length,
      missingArticleDates: Array.from(missingArticleDates, ([route, fields]) => ({
        route,
        fields,
      })),
      sitemapFiles,
      publicFiles: ['robots.txt', 'llms.txt', 'sitemap.html', '404.html', ...sitemapFiles],
      liveVerified: false,
    }),
    { ...(await resolveConfig(buildReportPath)), parser: 'json' },
  ),
);
console.log(
  origin
    ? 'Generated discovery files for ' + pages.length + ' public page(s).'
    : '正式域名待配置：已生成相对路径导览，未发布无效 XML Sitemap；上线前必须完成 validate:discovery -- --require-origin。',
);
