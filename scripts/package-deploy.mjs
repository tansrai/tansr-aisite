import { createHash } from 'node:crypto';
import {
  copyFileSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { zipSync } from 'fflate';
import { dist, origin, publicPages, root } from './discovery-lib.mjs';

const project = JSON.parse(readFileSync(join(root, 'project/site-project.json'), 'utf8'));
const pages = publicPages();
const digest = (data) => createHash('sha256').update(data).digest('hex');
const files = {};
const inventory = [];
let totalBytes = 0;
const maxFileBytes = 256 * 1024 * 1024;
const maxArchiveBytes = 256 * 1024 * 1024;
const maxReadBytes = 512 * 1024 * 1024;

function collect(directory) {
  if (lstatSync(directory).isSymbolicLink()) throw new Error('Deployment contains a symbolic link');
  for (const entry of readdirSync(directory, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    const path = join(directory, entry.name);
    const name = relative(dist, path).split(sep).join('/');
    if (entry.isSymbolicLink()) throw new Error('Deployment contains a symbolic link: ' + name);
    if (
      name === '.vite' ||
      name === 'route-manifest.json' ||
      entry.name === '.DS_Store' ||
      entry.name.startsWith('._')
    )
      continue;
    if (entry.name.startsWith('.env') || entry.name === '.git')
      throw new Error('Private configuration in deployment: ' + name);
    if (entry.isDirectory()) {
      collect(path);
      continue;
    }
    if (!entry.isFile()) throw new Error('Deployment contains a non-regular file: ' + name);
    if (lstatSync(path).size > maxFileBytes)
      throw new Error('Deployment file exceeds 256 MB: ' + name);
    const data = readFileSync(path);
    totalBytes += data.length;
    if (totalBytes > maxReadBytes || inventory.length >= 10000)
      throw new Error('Deployment exceeds the supported artifact limits');
    files[name] = [new Uint8Array(data), { mtime: new Date('1980-01-01T00:00:00Z') }];
    inventory.push({ path: name, bytes: data.length, sha256: digest(data) });
  }
}

collect(dist);
if (!files['index.html'] || !files['404.html'])
  throw new Error('Deployment is missing its homepage or error document');
const release = resolve(root, 'release');
mkdirSync(release, { recursive: true });
const siteId =
  Number.isSafeInteger(project.site_id) && project.site_id > 0 ? project.site_id : 'site';
const filename = 'site-' + siteId + '-static.zip';
const archive = zipSync(files, { level: 6 });
if (archive.length > maxArchiveBytes)
  throw new Error(
    'Deployment ZIP exceeds 256 MB; split or optimize verified assets before release',
  );
writeFileSync(join(release, filename + '.tmp'), archive);
renameSync(join(release, filename + '.tmp'), join(release, filename));
writeFileSync(join(release, filename + '.sha256'), digest(archive) + '  ' + filename + '\n');
copyFileSync(join(root, 'deploy/nginx.conf'), join(release, 'nginx.conf'));
copyFileSync(join(root, 'handoff/deployment.md'), join(release, 'deployment.md'));
copyFileSync(join(root, 'handoff/missing-information.md'), join(release, 'missing-information.md'));
writeFileSync(
  join(release, 'acceptance-summary.json'),
  JSON.stringify(
    {
      siteId,
      siteOrigin: origin || null,
      sourceHash: project.source_hash,
      archive: filename,
      archiveSHA256: digest(archive),
      bytes: archive.length,
      indexableRoutes: pages.map((page) => page.route),
      files: inventory,
    },
    null,
    2,
  ) + '\n',
);
console.log('Created ' + filename + ' with ' + inventory.length + ' public-root files.');
