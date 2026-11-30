import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import KnowledgeLeadFormsRuntime from './KnowledgeLeadFormsRuntime';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('KnowledgeLeadFormsRuntime', () => {
  it('keeps submission notices and nested consent copy consistent with live forms', () => {
    const { container } = render(
      <>
        <form>
          <input name="name" />
          <input name="phone" type="tel" />
          <p className="form-note">填写内容只在当前浏览器中整理，不会自动发送或保存。</p>
          <label className="consent">
            <input type="checkbox" required />
            <span>联系咨询</span>
          </label>
        </form>
        <KnowledgeLeadFormsRuntime />
      </>,
    );
    expect(container.querySelector('.form-note')).toHaveTextContent('提交后信息将发送给企业');
    expect(container.querySelector('.consent span')).toHaveTextContent('我已阅读隐私说明');
    expect(container.querySelector('input[type="checkbox"]')).toBeRequired();
  });
  it('submits an unnamed authored consultation form before its demo handler', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ code: 0, data: { id: 1 } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const demo = vi.fn();
    const { container } = render(
      <>
        <section>
          <h2>在线咨询</h2>
          <form onSubmit={demo}>
            <label>
              姓名
              <input defaultValue="原生表单访客" />
            </label>
            <label>
              联系电话
              <input type="tel" defaultValue="13800000000" />
            </label>
            <label>
              电子邮箱
              <input type="email" defaultValue="visitor@example.test" />
            </label>
            <label>
              咨询类型
              <select defaultValue="product">
                <option value="product">产品咨询</option>
              </select>
            </label>
            <label>
              需求描述
              <textarea defaultValue="希望了解产品规格" />
            </label>
            <label>
              <input type="checkbox" required defaultChecked />
              同意信息使用说明
            </label>
            <button>提交</button>
            <p className="form-status" />
          </form>
        </section>
        <KnowledgeLeadFormsRuntime />
      </>,
    );
    fireEvent.submit(container.querySelector('form') as HTMLFormElement);
    await waitFor(() =>
      expect(container.querySelector('.form-status')).toHaveTextContent('提交成功'),
    );
    expect(demo).not.toHaveBeenCalled();
    const [, request] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    if (typeof request.body !== 'string') throw new Error('expected JSON request body');
    const payload = JSON.parse(request.body);
    expect(payload.name).toBe('原生表单访客');
    expect(payload.phone).toBe('13800000000');
    expect(payload.form_name).toBe('在线咨询');
    expect(payload.form_id).toBeTruthy();
    expect(payload.fields).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ label: '咨询类型', value: 'product' }),
        expect.objectContaining({ label: '需求描述', value: '希望了解产品规格' }),
      ]),
    );
    expect(container.querySelector('.form-status')?.className).toBe('form-status');
  });
  it('shows a toast after the server succeeds, refreshes the bell, and blocks duplicate submissions', async () => {
    let complete!: (value: Response) => void;
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          complete = resolve;
        }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const created = vi.fn();
    window.addEventListener('geo:lead-created', created);
    const { container } = render(
      <>
        <form data-knowledge-form="true" data-lead-toast="true">
          <input name="name" defaultValue="访客" />
          <input name="phone" type="tel" />
          <input name="email" type="email" defaultValue="visitor@example.test" />
          <textarea name="message" defaultValue="需求说明" />
          <button type="submit">提交</button>
          <div data-geo-contact-toast="true">
            <span data-geo-contact-toast-message="true" />
          </div>
        </form>
        <KnowledgeLeadFormsRuntime />
      </>,
    );
    const form = container.querySelector('form') as HTMLFormElement;
    fireEvent.submit(form);
    fireEvent.submit(form);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(container.querySelector('[data-geo-contact-toast-message]')).toHaveTextContent(
      '正在提交',
    );
    complete(
      new Response(JSON.stringify({ code: 0, data: { id: 1 } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );
    await waitFor(() =>
      expect(container.querySelector('[data-geo-contact-toast-message]')).toHaveTextContent(
        '提交成功',
      ),
    );
    expect(created).toHaveBeenCalledOnce();
    expect(form).not.toHaveAttribute('aria-busy');
    window.removeEventListener('geo:lead-created', created);
  });
  it.each([500, 200])(
    'retains input and reports failure without dispatching success (HTTP %s)',
    async (status) => {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValue(
          new Response(JSON.stringify({ code: 500 }), {
            status,
            headers: { 'content-type': 'application/json' },
          }),
        ),
      );
      const created = vi.fn();
      window.addEventListener('geo:lead-created', created);
      const { container } = render(
        <>
          <form data-knowledge-form="true" data-lead-toast="true">
            <input name="name" defaultValue="访客" />
            <input name="phone" type="tel" defaultValue="13812345678" />
            <textarea name="message" defaultValue="需要保留的输入" />
            <button type="submit">提交</button>
            <div data-geo-contact-toast="true">
              <span data-geo-contact-toast-message="true" />
            </div>
          </form>
          <KnowledgeLeadFormsRuntime />
        </>,
      );
      fireEvent.submit(container.querySelector('form') as HTMLFormElement);
      await waitFor(() =>
        expect(container.querySelector('[data-geo-contact-toast-message]')).toHaveTextContent(
          '提交失败',
        ),
      );
      expect(container.querySelector('textarea')).toHaveValue('需要保留的输入');
      expect(created).not.toHaveBeenCalled();
      window.removeEventListener('geo:lead-created', created);
    },
  );

  it('submits generated knowledge forms through the typed lead pipeline', async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({ data: { id: 1 } }) }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const currentEvent = vi.fn();
    window.addEventListener('geo:lead-created', currentEvent);
    const { container } = render(
      <>
        <form
          data-knowledge-form="true"
          data-lead-source="product-demo"
          data-form-id="demo-cta"
          data-form-name="预约演示"
        >
          <div
            data-form-field-id="contact"
            data-form-field-name="contactName"
            data-form-field-label="联系人"
            data-form-field-type="text"
          >
            <input name="contactName" defaultValue="张三" required />
          </div>
          <input type="email" name="email" defaultValue="hello@example.com" required />
          <input name="companyName" defaultValue="示例公司" />
          <textarea name="requirement" defaultValue="预约演示" />
          <button type="submit">提交</button>
          <p data-knowledge-form-status="true" />
        </form>
        <KnowledgeLeadFormsRuntime />
      </>,
    );

    fireEvent.submit(container.querySelector('form') as HTMLFormElement);

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, request] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain('/api/v1/leads/submit');
    expect(request.headers).toMatchObject({ 'X-Idempotency-Key': expect.any(String) });
    if (typeof request.body !== 'string') throw new Error('expected a JSON request body');
    expect(JSON.parse(request.body)).toMatchObject({
      name: '张三',
      phone: 'hello@example.com',
      company: '示例公司',
      source: 'product-demo',
      session_id: expect.any(String),
      visitor_id: expect.any(String),
      form_id: 'demo-cta',
      form_name: '预约演示',
      fields: [{ key: 'contactName', label: '联系人', type: 'text', value: '张三' }],
    });
    await waitFor(() =>
      expect(container.querySelector('[data-knowledge-form-status]')).toHaveTextContent(
        '提交成功，顾问会尽快联系您',
      ),
    );
    expect(currentEvent).toHaveBeenCalledTimes(1);
    window.removeEventListener('geo:lead-created', currentEvent);
  });
});
