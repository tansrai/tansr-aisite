import { useEffect } from 'react';

const listRootSelector = '[data-knowledge-list-tabs]';
const listTabSelector = '[data-knowledge-list-tab]';
const listPanelSelector = '[data-knowledge-list-panel]';
const childNavigationSelector = '[data-kb-child-navigation]';
const childMoreSelector = '[data-kb-child-more]';
const faqTabSelector = '[data-geo-faq-tab]';
const faqRootSelector = '.faq-center-section';

function activateFAQTab(root: HTMLElement, tab: HTMLElement) {
  const active = tab.dataset.geoFaqTab;
  if (!active) return;
  root.querySelectorAll<HTMLElement>(faqTabSelector).forEach((candidate) => {
    const selected = candidate === tab;
    candidate.setAttribute('aria-selected', String(selected));
    candidate.classList.toggle('active', selected);
    candidate.tabIndex = selected ? 0 : -1;
  });
  root.querySelectorAll<HTMLElement>('[data-geo-faq-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.geoFaqPanel !== active;
  });
}

function activateKnowledgeTab(root: HTMLElement, tab: HTMLElement) {
  const active = tab.dataset.knowledgeListTab;
  if (active === undefined) return;

  root.querySelectorAll<HTMLElement>(listTabSelector).forEach((candidate) => {
    const selected = candidate === tab;
    candidate.setAttribute('aria-selected', String(selected));
    if (candidate instanceof HTMLButtonElement) candidate.tabIndex = selected ? 0 : -1;
  });
  root.querySelectorAll<HTMLElement>(listPanelSelector).forEach((panel) => {
    panel.hidden = panel.dataset.knowledgeListPanel !== active;
  });
}

function expandChildNavigation(root: HTMLElement, button: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-kb-child-overflow]').forEach((card) => {
    card.hidden = false;
  });
  button.setAttribute('aria-expanded', 'true');
  button.hidden = true;
}

export default function KnowledgeNavigationRuntime() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const faqTab = event.target.closest<HTMLElement>(faqTabSelector);
      const faqRoot = faqTab?.closest<HTMLElement>(faqRootSelector);
      if (faqTab && faqRoot) {
        activateFAQTab(faqRoot, faqTab);
        return;
      }

      const tab = event.target.closest<HTMLElement>(listTabSelector);
      const listRoot = tab?.closest<HTMLElement>(listRootSelector);
      if (tab && listRoot) {
        activateKnowledgeTab(listRoot, tab);
        return;
      }

      const moreButton = event.target.closest<HTMLElement>(childMoreSelector);
      const childRoot = moreButton?.closest<HTMLElement>(childNavigationSelector);
      if (moreButton && childRoot) expandChildNavigation(childRoot, moreButton);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        !(event.target instanceof Element) ||
        !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
      )
        return;
      const tab = event.target.closest<HTMLElement>(faqTabSelector);
      const root = tab?.closest<HTMLElement>(faqRootSelector);
      if (!tab || !root) return;
      const tabs = Array.from(root.querySelectorAll<HTMLElement>(faqTabSelector));
      const index = tabs.indexOf(tab);
      if (index < 0 || tabs.length === 0) return;
      const nextIndex =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? tabs.length - 1
            : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      const next = tabs[nextIndex];
      if (!next) return;
      event.preventDefault();
      activateFAQTab(root, next);
      next.focus();
    };
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}
