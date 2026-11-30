import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { adaptedSearchEntries, adaptedTemplateId } from '../../data/adapted-template-search';
import './adapted-template.css';

const enabled = [
  'geo-business-service-green',
  'geo-local-life-teal',
  'geo-eastern-editorial',
].includes(adaptedTemplateId);

function applyFilters(kind: string) {
  const grid = document.querySelector<HTMLElement>('[data-geo-items="' + kind + '"]');
  const section = grid?.closest<HTMLElement>('section');
  if (!grid || !section) return;
  const category =
    section.querySelector<HTMLSelectElement>('[data-geo-filter="' + kind + '"]')?.value ?? '';
  const term = (
    section.querySelector<HTMLInputElement>('[data-geo-search="' + kind + '"]')?.value ?? ''
  )
    .trim()
    .toLowerCase();
  const sort =
    section.querySelector<HTMLSelectElement>('[data-geo-sort="' + kind + '"]')?.value ?? '';
  const color =
    section.querySelector<HTMLElement>('[data-geo-color-value].active')?.dataset.geoColorValue ??
    '';
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('.geo-adapted-card'));
  cards.sort((a, b) =>
    sort === 'title'
      ? (a.querySelector('h3')?.textContent ?? '').localeCompare(
          b.querySelector('h3')?.textContent ?? '',
          'zh-CN',
        )
      : Number(a.dataset.order ?? 0) - Number(b.dataset.order ?? 0),
  );
  cards.forEach((card) => grid.appendChild(card));
  let visible = 0;
  cards.forEach((card) => {
    const matches =
      (!category || card.dataset.category === category) &&
      (!term || (card.dataset.search ?? '').toLowerCase().includes(term)) &&
      (!color || (card.dataset.colors ?? '').split('|').includes(color));
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  const empty = section.querySelector<HTMLElement>('[data-geo-no-results="' + kind + '"]');
  if (empty) empty.hidden = visible > 0;
}

function applyBusinessFilter(kind: string, value: string, scope: Element) {
  const grid = scope.querySelector<HTMLElement>('[data-business-items="' + kind + '"]');
  if (!grid) return;
  let visible = 0;
  grid.querySelectorAll<HTMLElement>('[data-business-category]').forEach((item) => {
    const shown = !value || item.dataset.businessCategory === value;
    item.hidden = !shown;
    if (shown) visible += 1;
  });
  const empty = scope.querySelector<HTMLElement>('[data-business-empty="' + kind + '"]');
  if (empty) empty.hidden = visible > 0;
  if (kind === 'faq') {
    const title = scope.querySelector<HTMLElement>('[data-business-faq-title]');
    const count = scope.querySelector<HTMLElement>('[data-business-faq-count]');
    const selected = Array.from(
      scope.querySelectorAll<HTMLButtonElement>('[data-business-faq-filter]'),
    ).find((button) => button.dataset.businessFaqFilter === value);
    const label = value ? (selected?.textContent ?? value) : '全部问题';
    if (title) title.textContent = label;
    if (count) count.textContent = String(visible) + ' 个问题';
  }
}

export default function AdaptedTemplateRuntime() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.remove('menu-open');
    document
      .querySelectorAll<HTMLButtonElement>('.geo-adapted-menu')
      .forEach((button) => button.setAttribute('aria-expanded', 'false'));
    if (adaptedTemplateId === 'geo-business-service-green')
      applyBusinessFilter('faq', '', document.body);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (adaptedTemplateId !== 'geo-eastern-editorial') return;
    const updateTop = () => {
      document
        .querySelector<HTMLElement>('[data-geo-top]')
        ?.classList.toggle('show', window.scrollY > 650);
    };
    updateTop();
    window.addEventListener('scroll', updateTop, { passive: true });
    window.addEventListener('hashchange', updateTop);
    return () => {
      window.removeEventListener('scroll', updateTop);
      window.removeEventListener('hashchange', updateTop);
    };
  }, [pathname]);

  useEffect(() => {
    if (!enabled) return;
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const menu = event.target.closest<HTMLButtonElement>('.geo-adapted-menu');
      if (menu) {
        const open = document.body.classList.toggle('menu-open');
        menu.setAttribute('aria-expanded', String(open));
        menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
        return;
      }
      if (event.target.closest('.mobile-nav a')) {
        document.body.classList.remove('menu-open');
        document
          .querySelectorAll<HTMLButtonElement>('.geo-adapted-menu')
          .forEach((button) => button.setAttribute('aria-expanded', 'false'));
        return;
      }
      const easternHomeColor = event.target.closest<HTMLButtonElement>('[data-eastern-home-color]');
      if (easternHomeColor) {
        const showcase = easternHomeColor.closest<HTMLElement>('.color-showcase');
        easternHomeColor.parentElement
          ?.querySelectorAll('[data-eastern-home-color]')
          .forEach((button) => {
            button.classList.toggle('selected', button === easternHomeColor);
          });
        const title = showcase?.querySelector<HTMLElement>('[data-eastern-home-color-title]');
        if (title?.firstChild)
          title.firstChild.nodeValue = easternHomeColor.dataset.easternHomeTitle ?? '';
        const summary = showcase?.querySelector<HTMLElement>('[data-eastern-home-color-summary]');
        if (summary) summary.textContent = easternHomeColor.dataset.easternHomeSummary ?? '';
        const photo = easternHomeColor.dataset.easternHomePhoto;
        const image = showcase?.querySelector<HTMLImageElement>('.color-photo img');
        if (photo && image) image.src = photo;
        return;
      }
      const easternCategory = event.target.closest<HTMLButtonElement>(
        '[data-eastern-category-kind]',
      );
      if (easternCategory) {
        const kind = easternCategory.dataset.easternCategoryKind ?? '';
        const scope = easternCategory.closest<HTMLElement>('section');
        const select = scope?.querySelector<HTMLSelectElement>('[data-geo-filter="' + kind + '"]');
        if (select) select.value = easternCategory.dataset.easternCategory ?? '';
        easternCategory.parentElement
          ?.querySelectorAll<HTMLButtonElement>('[data-eastern-category-kind]')
          .forEach((button) => {
            button.classList.toggle('on', button === easternCategory);
          });
        applyFilters(kind);
        return;
      }
      const color = event.target.closest<HTMLButtonElement>('[data-geo-color-value]');
      if (color) {
        color.parentElement
          ?.querySelectorAll('button')
          .forEach((button) => button.classList.toggle('active', button === color));
        applyFilters('product');
        return;
      }
      const businessFilter = event.target.closest<HTMLButtonElement>('[data-business-filter-kind]');
      if (businessFilter) {
        const scope = businessFilter.closest('[data-page]') ?? document.body;
        const kind = businessFilter.dataset.businessFilterKind ?? '';
        scope
          .querySelectorAll<HTMLButtonElement>('[data-business-filter-kind="' + kind + '"]')
          .forEach((button) => {
            const active = button === businessFilter;
            button.classList.toggle('selected', active);
            button.setAttribute('aria-pressed', String(active));
          });
        applyBusinessFilter(kind, businessFilter.dataset.businessFilter ?? '', scope);
        return;
      }
      const businessFAQ = event.target.closest<HTMLButtonElement>('[data-business-faq-filter]');
      if (businessFAQ) {
        const scope = businessFAQ.closest('[data-page]') ?? document.body;
        scope
          .querySelectorAll<HTMLButtonElement>('[data-business-faq-filter]')
          .forEach((button) => {
            const active = button === businessFAQ;
            button.classList.toggle('selected', active);
            button.setAttribute('aria-selected', String(active));
          });
        applyBusinessFilter('faq', businessFAQ.dataset.businessFaqFilter ?? '', scope);
        return;
      }
      const localFilter = event.target.closest<HTMLButtonElement>(
        '[data-local-filters] [data-local-filter]',
      );
      if (localFilter) {
        const filters = localFilter.closest<HTMLElement>('[data-local-filters]');
        const page = localFilter.closest<HTMLElement>('[data-page]');
        const category = localFilter.dataset.localFilter ?? '';
        filters
          ?.querySelectorAll('button')
          .forEach((button) => button.classList.toggle('active', button === localFilter));
        const kind = filters?.dataset.localFilters;
        const selector =
          kind === 'case' ? '.case-row' : kind === 'article' ? '.news-card' : '.faq-item';
        page?.querySelectorAll<HTMLElement>(selector + '[data-local-category]').forEach((item) => {
          item.hidden = !!category && item.dataset.localCategory !== category;
        });
        return;
      }
      if (event.target.closest('[data-geo-top]')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (event.target.closest('[data-geo-search-open]')) {
        setSearchOpen(true);
        return;
      }
      const copy = event.target.closest<HTMLButtonElement>('[data-geo-copy]');
      const result = copy?.closest<HTMLElement>('[data-geo-inquiry-result]');
      const output = result?.querySelector<HTMLTextAreaElement>('textarea');
      if (copy && output) {
        const status = result?.querySelector<HTMLElement>('[data-geo-copy-status]');
        if ('clipboard' in navigator) {
          void navigator.clipboard.writeText(output.value).then(
            () => {
              if (status) status.textContent = '已复制';
            },
            () => {
              output.select();
              if (status) status.textContent = '请复制选中的内容';
            },
          );
        } else {
          output.select();
          if (status) status.textContent = '请复制选中的内容';
        }
      }
    };
    const change = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      const kind =
        event.target.getAttribute('data-geo-filter') ||
        event.target.getAttribute('data-geo-sort') ||
        event.target.getAttribute('data-geo-search');
      if (kind) applyFilters(kind);
    };
    const submit = (event: SubmitEvent) => {
      if (!(event.target instanceof HTMLFormElement) || !event.target.matches('[data-geo-inquiry]'))
        return;
      event.preventDefault();
      const form = event.target;
      if (form.matches('[data-lead-form]')) return;
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const formText = (key: string): string => {
        const value = data.get(key);
        return typeof value === 'string' ? value : '';
      };
      const result = form.querySelector<HTMLElement>('[data-geo-inquiry-result]');
      const output = result?.querySelector<HTMLTextAreaElement>('textarea');
      if (!result || !output) return;
      output.value =
        '称呼：' +
        formText('name') +
        (data.has('company') ? '\n公司：' + formText('company') : '') +
        '\n邮箱：' +
        formText('email') +
        '\n电话：' +
        formText('phone') +
        '\n咨询内容：' +
        formText('message');
      result.hidden = false;
    };
    document.addEventListener('click', click);
    document.addEventListener('change', change);
    document.addEventListener('input', change);
    document.addEventListener('submit', submit);
    return () => {
      document.removeEventListener('click', click);
      document.removeEventListener('change', change);
      document.removeEventListener('input', change);
      document.removeEventListener('submit', submit);
    };
  }, []);

  if (!enabled || String(adaptedTemplateId) !== 'geo-eastern-editorial') return null;
  const term = query.trim().toLowerCase();
  const matches = term
    ? adaptedSearchEntries.filter((item) =>
        (item.title + ' ' + item.description).toLowerCase().includes(term),
      )
    : [];
  return (
    <div
      className="geo-adapted-search-overlay"
      data-geo-search-overlay
      hidden={!searchOpen}
      role="dialog"
      aria-modal="true"
      aria-label="搜索作品与文章"
      onClick={(event) => {
        if (event.target === event.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="geo-adapted-search-panel">
        <div className="geo-adapted-search-head">
          <h2>搜索作品与文章</h2>
          <button type="button" aria-label="关闭搜索" onClick={() => setSearchOpen(false)}>
            ×
          </button>
        </div>
        <label>
          关键词
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="输入作品、服务或文章关键词"
          />
        </label>
        <div data-geo-search-results role="status">
          {!term
            ? '输入关键词后开始搜索。'
            : matches.length === 0
              ? '没有找到匹配内容。'
              : matches.map((item) => (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(event) => {
                      event.preventDefault();
                      navigate(item.route);
                      setSearchOpen(false);
                    }}
                  >
                    {item.title}
                  </a>
                ))}
        </div>
      </div>
    </div>
  );
}
