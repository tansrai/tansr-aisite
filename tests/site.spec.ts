import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

type ManifestHeadElement = { tag: 'meta' | 'link'; attributes: Record<string, string> };
type ManifestPage = {
  route: string;
  title: string;
  description?: string;
  canonical?: string;
  body_attributes?: Record<string, string>;
  head_elements?: ManifestHeadElement[];
  structured_data?: string[];
  header_text?: string;
  footer_text?: string;
  page_type?: string;
};

const manifest = JSON.parse(
  readFileSync(new URL('../public/route-manifest.json', import.meta.url), 'utf8'),
) as { pages: ManifestPage[] };

function normalizeRoute(pathname: string) {
  let decoded = pathname || '/';
  try {
    decoded = decodeURI(decoded);
  } catch {
    /* invalid paths cannot match */
  }
  const clean = decoded.replace(/\/{2,}/g, '/');
  if (clean === '/') return '/';
  const withoutTrailing = clean.replace(/\/+$/, '');
  const last = withoutTrailing.split('/').at(-1) ?? '';
  return (last.includes('.') ? withoutTrailing : withoutTrailing + '/').toLowerCase();
}

const discoveryPaths = ['/robots.txt', '/llms.txt', '/sitemap.html', '/sitemap.xml'].filter(
  (path) => existsSync(new URL('../dist' + path, import.meta.url)),
);
const knownRoutes = new Set([
  ...manifest.pages.map((page) => normalizeRoute(page.route)),
  ...discoveryPaths,
]);

test('serves the generated discovery files', async ({ request }) => {
  expect(discoveryPaths).toEqual(
    expect.arrayContaining(['/robots.txt', '/llms.txt', '/sitemap.html']),
  );
  for (const path of discoveryPaths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const contentType = response.headers()['content-type'] ?? '';
    expect(contentType, path).toMatch(
      path.endsWith('.html') ? /text\/html/i : path.endsWith('.xml') ? /xml/i : /text\/plain/i,
    );
    expect((await response.text()).trim().length, path).toBeGreaterThan(0);
  }
});

for (const page of manifest.pages.filter((page) => page.page_type !== 'error')) {
  test('renders ' + page.route, async ({ page: browserPage, baseURL }) => {
    if (!baseURL) throw new Error('Preview baseURL is required');
    const localOrigin = new URL(baseURL).origin;
    const runtimeErrors: string[] = [];
    const failedResources: string[] = [];
    browserPage.on('console', (message) => {
      if (message.type() === 'error') runtimeErrors.push(message.text());
    });
    browserPage.on('pageerror', (error) => runtimeErrors.push(error.message));
    browserPage.on('response', (response) => {
      const target = new URL(response.url());
      if (target.origin === localOrigin && response.status() >= 400) {
        failedResources.push(String(response.status()) + ' ' + target.pathname);
      }
    });
    await browserPage.route('**/api/**', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"data":[]}' });
    });
    const response = await browserPage.goto(page.route, { waitUntil: 'domcontentloaded' });
    expect(response?.ok()).toBe(true);
    await expect(browserPage.locator('html')).toHaveAttribute('data-react-hydrated', 'true');
    expect(await browserPage.locator('main:visible').count()).toBe(1);
    expect(await browserPage.locator('h1:visible').count()).toBe(1);
    await expect(browserPage.locator('main:visible h1:visible')).toBeVisible();
    await expect(browserPage).toHaveTitle(page.title);
    await expect(browserPage.locator('body')).not.toContainText('页面内容暂不可用');
    await expect(browserPage.locator('body')).toHaveAttribute('data-site-route', page.route);
    const faqTabs = browserPage.locator('[data-geo-faq-tab]');
    if ((await faqTabs.count()) > 1) {
      const lastTab = faqTabs.last();
      const category = await lastTab.getAttribute('data-geo-faq-tab');
      await lastTab.click();
      await expect(lastTab).toHaveAttribute('aria-selected', 'true');
      const selectedPanel = browserPage.locator('[data-geo-faq-panel]:not([hidden])');
      await expect(selectedPanel).toHaveCount(1);
      await expect(selectedPanel).toHaveAttribute('data-geo-faq-panel', category ?? '');
      await expect(selectedPanel.locator('details').first()).toBeVisible();
    }
    if (await browserPage.locator('body').getAttribute('data-geo-standard-contract')) {
      const visualContractErrors = await browserPage.evaluate(() => {
        const errors: string[] = [];
        const visible = (element: Element) => {
          const box = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return (
            style.display !== 'none' &&
            style.visibility !== 'hidden' &&
            box.width > 0 &&
            box.height > 0
          );
        };
        const header = document.querySelector<HTMLElement>('#root > header');
        const main = document.querySelector<HTMLElement>('#root > main');
        const footer = document.querySelector<HTMLElement>('#root > footer');
        if (!header || !main || !footer)
          return ['fixed template is missing header/main/footer landmarks'];
        const headerHeight = header.getBoundingClientRect().height;
        if (headerHeight < 32 || headerHeight > 320)
          errors.push('header height is unstyled: ' + String(headerHeight));
        const heading = main.querySelector<HTMLElement>('h1');
        if (!heading) errors.push('fixed template is missing a main heading');
        else if (Number.parseFloat(getComputedStyle(heading).fontSize) < 20)
          errors.push('main heading font is unstyled');
        for (const selector of ['.container', '.hero', '.section', '.button']) {
          const element = document.querySelector<HTMLElement>(selector);
          if (!element) continue;
          if (!visible(element)) errors.push('required visual landmark is hidden: ' + selector);
        }
        for (const icon of document.querySelectorAll<SVGElement>('svg')) {
          if (
            !visible(icon) ||
            icon.closest('[data-geo-media-slot], .visual, [role="img"], .service-sprite')
          )
            continue;
          const box = icon.getBoundingClientRect();
          if (box.width > 128 || box.height > 128)
            errors.push(
              'unbounded svg icon: ' +
                String(Math.round(box.width)) +
                'x' +
                String(Math.round(box.height)),
            );
        }
        for (const summary of document.querySelectorAll<HTMLElement>('.faq-item summary')) {
          if (!visible(summary)) continue;
          const question = summary.querySelector<HTMLElement>(':scope > strong');
          if (!question || (question.textContent ?? '').trim().length < 8) continue;
          const box = question.getBoundingClientRect();
          const fontSize = Number.parseFloat(getComputedStyle(question).fontSize);
          if (box.width < 40 && box.height > fontSize * 2.5) {
            errors.push(
              'FAQ question is constrained to the icon column: ' + String(Math.round(box.width)),
            );
          }
          const answer = summary.parentElement?.querySelector<HTMLElement>(':scope > .faq-answer');
          if (summary.children.length === 1 && answer && visible(answer)) {
            const answerLeft =
              answer.getBoundingClientRect().left +
              (Number.parseFloat(getComputedStyle(answer).paddingLeft) || 0);
            if (Math.abs(answerLeft - box.left) > 3)
              errors.push('FAQ answer is not aligned with its iconless question');
          }
        }
        if (document.body.dataset.siteRoute === '/') {
          const maximumHeight = Math.max(12_000, window.innerHeight * 18);
          if (document.documentElement.scrollHeight > maximumHeight) {
            errors.push(
              'homepage height is unbounded: ' + String(document.documentElement.scrollHeight),
            );
          }
        }
        return errors;
      });
      expect(visualContractErrors).toEqual([]);
    }
    if (page.header_text) {
      await expect(browserPage.locator('#root > header').first()).toContainText(page.header_text);
    }
    if (page.footer_text) {
      await expect(browserPage.locator('#root > footer').first()).toContainText(page.footer_text);
    }
    if (
      (await browserPage.locator('body').getAttribute('data-geo-css-selector-fixture')) === 'true'
    ) {
      const selectorStyles = await browserPage.evaluate(() => {
        const header = document.querySelector<HTMLElement>('#root > header');
        const main = document.querySelector<HTMLElement>('#root > main');
        if (!header || !main) throw new Error('CSS selector fixture is missing route landmarks');
        const headerStyle = getComputedStyle(header);
        const mainStyle = getComputedStyle(main);
        return {
          header: headerStyle.getPropertyValue('--geo-header-direct').trim(),
          main: mainStyle.getPropertyValue('--geo-main-direct').trim(),
          document: mainStyle.getPropertyValue('--geo-document-variable').trim(),
          root: mainStyle.getPropertyValue('--geo-root-variable').trim(),
          documentCondition: headerStyle.getPropertyValue('--geo-html-body-condition').trim(),
          bodyCondition: mainStyle.getPropertyValue('--geo-body-condition').trim(),
          bodyClassOnly: mainStyle.getPropertyValue('--geo-body-class-only').trim(),
        };
      });
      expect(selectorStyles).toEqual({
        header: 'header-ok',
        main: 'main-ok',
        document: 'document-ok',
        root: 'root-ok',
        documentCondition: 'condition-ok',
        bodyCondition: 'body-condition-ok',
        bodyClassOnly: 'class-only-ok',
      });
    }
    expect(await browserPage.locator('head title').count()).toBe(1);
    if (page.description)
      expect(await browserPage.locator('head meta[name="description"]').count()).toBe(1);
    if (page.canonical)
      expect(await browserPage.locator('head link[rel="canonical"]').count()).toBe(1);
    expect(await browserPage.locator('head script[type="application/ld+json"]').count()).toBe(
      page.structured_data?.length ?? 0,
    );
    for (const element of page.head_elements ?? []) {
      if (element.tag !== 'link') continue;
      const matches = await browserPage
        .locator('head link')
        .evaluateAll(
          (nodes, attributes) =>
            nodes.filter((node) =>
              Object.entries(attributes).every(
                ([name, value]) => node.getAttribute(name) === value,
              ),
            ).length,
          element.attributes,
        );
      expect(matches).toBe(1);
    }
    const internalLinkErrors = await browserPage.locator('a[href]').evaluateAll(
      (anchors, routes) => {
        const known = new Set(routes);
        const errors: string[] = [];
        for (const anchor of anchors) {
          const raw = anchor.getAttribute('href') ?? '';
          if (!raw || raw.startsWith('#') || raw.startsWith('tel:') || raw.startsWith('mailto:'))
            continue;
          const target = new URL(raw, window.location.href);
          if (target.origin !== window.location.origin) continue;
          let path = target.pathname;
          try {
            path = decodeURI(path);
          } catch {
            /* invalid paths cannot match */
          }
          path = path.replace(/\/{2,}/g, '/');
          if (path !== '/') {
            const clean = path.replace(/\/+$/, '');
            const last = clean.split('/').at(-1) ?? '';
            path = (last.includes('.') ? clean : clean + '/').toLowerCase();
          }
          if (
            !known.has(path) &&
            !/^\/(?:api|assets|site-assets|site-replica-assets|generated-assets|uploads)(?:\/|$)/.test(
              path,
            )
          ) {
            errors.push(raw);
          }
        }
        return errors;
      },
      [...knownRoutes],
    );
    expect(internalLinkErrors).toEqual([]);
    const images = browserPage.locator('img');
    for (let index = 0; index < (await images.count()); index += 1) {
      await images.nth(index).evaluate((image) => image.scrollIntoView({ block: 'center' }));
    }
    // Lazy and large images can be served successfully but still need more than
    // one arbitrary event-loop delay to finish decoding. Poll the observable DOM
    // state instead: real 404/corrupt resources still fail closed, while a valid
    // local asset is not misclassified merely because it missed a 100 ms window.
    await expect
      .poll(
        () =>
          images.evaluateAll((nodes) =>
            nodes
              .map((node) => node as HTMLImageElement)
              .filter((node) => !node.complete || node.naturalWidth < 1)
              .map((node) => node.currentSrc || node.src),
          ),
        { message: 'all rendered images should load and decode', timeout: 10_000 },
      )
      .toEqual([]);
    expect(
      await browserPage.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1,
      ),
    ).toBe(true);
    const optionalErrors = await browserPage.locator('input,textarea').evaluateAll((controls) =>
      controls
        .map((control) => control as HTMLInputElement | HTMLTextAreaElement)
        .filter((control) => /选填|optional/i.test(control.placeholder) && control.required)
        .map((control) => control.name || control.placeholder),
    );
    expect(optionalErrors).toEqual([]);
    if (page.route === '/') {
      await browserPage.setViewportSize({ width: 390, height: 844 });
      await browserPage.reload({ waitUntil: 'domcontentloaded' });
      await expect(browserPage.locator('html')).toHaveAttribute('data-react-hydrated', 'true');
      expect(
        await browserPage.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      ).toBe(true);
      const menuButton = browserPage.locator('[data-geo-menu-button]:visible').first();
      if (await menuButton.count()) {
        const navigation = browserPage.locator('.nav-shell nav').first();
        await menuButton.click();
        await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
        await expect(navigation).toHaveClass(/open/);
        await menuButton.click();
        await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
      }
    }
    await browserPage.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    expect(runtimeErrors).toEqual([]);
    expect(failedResources).toEqual([]);
  });
}

for (const route of [
  '/404',
  '/404/',
  '/404.html',
  '/404/index.html',
  '/acceptance-route-does-not-exist',
]) {
  test('returns a real error document for ' + route, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const response = await page.goto(route, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(404);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    expect(await page.locator('link[rel="canonical"]').count()).toBe(0);
    expect(errors).toEqual([]);
  });
}
