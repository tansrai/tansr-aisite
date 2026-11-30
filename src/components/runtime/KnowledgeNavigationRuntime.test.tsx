import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import KnowledgeNavigationRuntime from './KnowledgeNavigationRuntime';

afterEach(cleanup);

describe('KnowledgeNavigationRuntime', () => {
  it('switches FAQ categories after hydration and supports keyboard navigation', () => {
    const { getByRole, getByText } = render(
      <section className="faq-center-section">
        <div role="tablist" data-geo-faq-tabs="true">
          <button role="tab" aria-selected="true" data-geo-faq-tab="concept">
            概念定义类
          </button>
          <button role="tab" aria-selected="false" data-geo-faq-tab="delivery">
            <span>规格与交付类</span>
          </button>
        </div>
        <div role="tabpanel" data-geo-faq-panel="concept">
          概念问答正文
        </div>
        <div role="tabpanel" data-geo-faq-panel="delivery" hidden>
          交付问答正文
        </div>
        <KnowledgeNavigationRuntime />
      </section>,
    );
    const first = getByRole('tab', { name: '概念定义类' });
    const second = getByRole('tab', { name: '规格与交付类' });
    fireEvent.click(getByText('规格与交付类'));
    expect(second).toHaveAttribute('aria-selected', 'true');
    expect(second).toHaveClass('active');
    expect(first).toHaveAttribute('aria-selected', 'false');
    expect(getByRole('tabpanel')).toHaveTextContent('交付问答正文');
    fireEvent.keyDown(second, { key: 'ArrowLeft' });
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute('aria-selected', 'true');
    expect(getByRole('tabpanel')).toHaveTextContent('概念问答正文');
    fireEvent.keyDown(first, { key: 'End' });
    expect(second).toHaveFocus();
    expect(getByRole('tabpanel')).toHaveTextContent('交付问答正文');
  });

  it('switches a generated knowledge list through accessible tab state', () => {
    const { getByRole } = render(
      <div data-knowledge-list-tabs="capabilities">
        <div role="tablist">
          <button role="tab" aria-selected="true" data-knowledge-list-tab="0">
            能力一
          </button>
          <button role="tab" aria-selected="false" data-knowledge-list-tab="1">
            能力二
          </button>
        </div>
        <article role="tabpanel" data-knowledge-list-panel="0">
          详情一
        </article>
        <article role="tabpanel" data-knowledge-list-panel="1" hidden>
          详情二
        </article>
        <KnowledgeNavigationRuntime />
      </div>,
    );

    fireEvent.click(getByRole('tab', { name: '能力二' }));

    expect(getByRole('tab', { name: '能力一' })).toHaveAttribute('aria-selected', 'false');
    expect(getByRole('tab', { name: '能力二' })).toHaveAttribute('aria-selected', 'true');
    expect(getByRole('tabpanel', { name: '' })).toHaveTextContent('详情二');
  });

  it('reveals all overflow child cards and retires the more button', () => {
    const { getByRole, getByText } = render(
      <section data-kb-child-navigation="inline_cards">
        <a href="/one">栏目一</a>
        <a href="/two" data-kb-child-overflow="true" hidden>
          栏目二
        </a>
        <button type="button" data-kb-child-more aria-expanded="false">
          查看更多
        </button>
        <KnowledgeNavigationRuntime />
      </section>,
    );

    const button = getByRole('button', { name: '查看更多' });
    fireEvent.click(button);

    expect(getByText('栏目二')).not.toHaveAttribute('hidden');
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveAttribute('hidden');
  });
});
