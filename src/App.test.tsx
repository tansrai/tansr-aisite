import { fireEvent, render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { describe, expect, it } from 'vitest';
import HomePage from './pages/HomePage';

describe('generated home page', () => {
  it('renders its primary content without an iframe', () => {
    const { container } = render(
      <HelmetProvider>
        <HomePage />
      </HelmetProvider>,
    );

    expect(
      container.querySelector('iframe[data-legacy-site], iframe[src$="/site.html"]'),
    ).not.toBeInTheDocument();
    expect(container.textContent?.trim().length).toBeGreaterThan(0);
    expect(screen.queryByText('页面内容暂不可用')).not.toBeInTheDocument();
  });

  it('keeps migrated static form controls editable', () => {
    const { container } = render(
      <HelmetProvider>
        <HomePage />
      </HelmetProvider>,
    );
    const textInput = container.querySelector<HTMLInputElement>(
      'input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([disabled]):not([readonly])',
    );
    if (textInput) {
      const values: Record<string, string> = {
        date: '2027-01-02',
        month: '2027-01',
        week: '2027-W02',
        time: '10:30',
        'datetime-local': '2027-01-02T10:30',
        number: '2',
        range: '2',
        color: '#123456',
        email: 'visitor@example.test',
        url: 'https://example.test',
      };
      const value = values[textInput.type] || '访客修改后的内容';
      fireEvent.change(textInput, { target: { value } });
      expect(textInput).toHaveValue(
        ['number', 'range'].includes(textInput.type) ? Number(value) : value,
      );
    }
    const checkbox = container.querySelector<HTMLInputElement>(
      'input[type="checkbox"]:not([disabled])',
    );
    if (checkbox) {
      const initialChecked = checkbox.checked;
      fireEvent.click(checkbox);
      expect(checkbox.checked).toBe(!initialChecked);
    }
    const textarea = container.querySelector<HTMLTextAreaElement>('textarea:not([disabled])');
    if (textarea) {
      fireEvent.change(textarea, { target: { value: '访客补充后的需求' } });
      expect(textarea).toHaveValue('访客补充后的需求');
    }
  });
});
