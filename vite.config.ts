import { readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const requestedWorkers = Number(process.env.GEO_REACT_QUALITY_WORKERS ?? '');
const qualityWorkers =
  Number.isInteger(requestedWorkers) && requestedWorkers >= 1 && requestedWorkers <= 4
    ? requestedWorkers
    : 1;

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'static-public-routes',
      configurePreviewServer(server) {
        const manifest = JSON.parse(
          readFileSync(resolve('public/route-manifest.json'), 'utf8'),
        ) as {
          pages: { route: string; page_type?: string }[];
        };
        const routes = new Map(manifest.pages.map((page) => [page.route, page.page_type]));
        const errorHTML = readFileSync(resolve('dist/404.html'));
        server.middlewares.use((request, response, next) => {
          if (request.method !== 'GET' && request.method !== 'HEAD') return next();
          let requested: URL;
          let pathname: string;
          try {
            requested = new URL(request.url ?? '/', 'http://preview.invalid');
            pathname = decodeURI(requested.pathname);
          } catch {
            response.statusCode = 400;
            response.end();
            return;
          }
          if (pathname.startsWith('/api/')) return next();
          const canonical = pathname === '/index.html' ? '/' : pathname.replace(/index\.html$/, '');
          const route =
            canonical === '/' || canonical.endsWith('/') || extname(canonical)
              ? canonical
              : canonical + '/';
          const errorRoute =
            /^\/404(?:\/index\.html|\.html|\/)?$/.test(pathname) || routes.get(route) === 'error';
          if (!errorRoute && routes.has(route)) {
            if (pathname !== route) {
              response.statusCode = 301;
              response.setHeader('Location', encodeURI(route) + requested.search);
              response.end();
              return;
            }
            return next();
          }
          if (
            !errorRoute &&
            (pathname === '/sitemap.html' || (extname(pathname) && extname(pathname) !== '.html'))
          )
            return next();
          response.statusCode = 404;
          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.setHeader('X-Robots-Tag', 'noindex, follow');
          response.end(request.method === 'HEAD' ? undefined : errorHTML);
        });
      },
    },
  ],
  cacheDir: '.cache/vite',
  build: { manifest: true, sourcemap: false },
  ssr: { noExternal: ['react-helmet-async'] },
  server: { host: '0.0.0.0' },
  test: {
    minWorkers: 1,
    maxWorkers: qualityWorkers,
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
  },
});
