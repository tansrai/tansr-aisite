import { useEffect } from 'react';
import { siteRuntime } from '../../config/site-runtime';
import {
  dispatchLeadCreated,
  runtimeOperationId,
  runtimeRequestJSON,
  siteVisitorIdentity,
} from '../../lib/runtime-api';

const nameAliases = ['name', 'contact_name', 'contactName', '姓名', '联系人'];
const phoneAliases = ['phone', 'mobile', 'tel', 'telephone', '手机号', '电话', '联系方式'];
const companyAliases = ['company', 'company_name', 'companyName', '公司', '企业名称'];

type ConsultationControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function consultationControls(form: HTMLFormElement) {
  return Array.from(form.querySelectorAll<ConsultationControl>('input,select,textarea')).filter(
    (control) =>
      !control.disabled &&
      !control.closest('[data-geo-inquiry-result]') &&
      !['hidden', 'button', 'submit', 'reset', 'file'].includes(control.type),
  );
}

function consultationLabel(control: ConsultationControl) {
  return (
    Array.from(control.labels ?? [])
      .map((label) => {
        const copy = label.cloneNode(true) as HTMLElement;
        copy
          .querySelectorAll('input,select,textarea,button,svg')
          .forEach((child) => child.remove());
        return copy.textContent?.trim() ?? '';
      })
      .filter(Boolean)
      .join(' ') ||
    control.getAttribute('aria-label') ||
    control.getAttribute('placeholder') ||
    control.name ||
    control.id
  )
    .replace(/\s*[*＊]\s*$/, '')
    .trim();
}

function consultationRole(control: ConsultationControl) {
  const identity = [control.name, control.id, control.autocomplete, consultationLabel(control)]
    .join(' ')
    .toLowerCase();
  if (control.type === 'email' || /email|邮箱|电子邮件/.test(identity)) return 'email';
  if (
    control.type === 'tel' ||
    /phone|mobile|telephone|\btel\b|手机|联系电话|联系方式/.test(identity)
  )
    return 'phone';
  if (/company|organization|企业名称|公司名称/.test(identity)) return 'company';
  if (/\bname\b|contactname|contact_name|姓名|联系人|称呼/.test(identity)) return 'name';
  if (control instanceof HTMLTextAreaElement) return 'message';
  return control.type === 'checkbox' ? 'consent' : '';
}

function isConsultationForm(form: HTMLFormElement) {
  if (
    form.matches(
      '[data-knowledge-form="true"],[data-lead-form="true"],[data-geo-contact-form="true"]',
    )
  )
    return true;
  if (
    form.matches('[role="search"],.search-form,[data-query-form],.newsletter-form') ||
    form.querySelector('input[type="password"]')
  )
    return false;
  const controls = consultationControls(form);
  return (
    controls.some((control) => ['phone', 'email'].includes(consultationRole(control))) &&
    (controls.length > 1 ||
      form.matches(
        '[data-contact-form],[data-demo-form],.contact-form,.inquiry-form,.demo-form,#contact-form',
      ))
  );
}

function prepareConsultationForm(form: HTMLFormElement) {
  const controls = consultationControls(form);
  const used = new Set(controls.map((control) => control.name).filter(Boolean));
  controls.forEach((control, index) => {
    if (control.name) return;
    const base = control.id || consultationRole(control) || 'field_' + String(index + 1);
    let key = base;
    for (let suffix = 2; used.has(key); suffix++) key = base + '_' + String(suffix);
    control.name = key;
    used.add(key);
  });
  return controls;
}

function firstFormValue(formData: FormData, names: readonly string[]) {
  for (const name of names) {
    const value = formData.get(name);
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

function fallbackContact(form: HTMLFormElement) {
  const typedContact = Array.from(
    form.querySelectorAll<HTMLInputElement>('input[type="tel"], input[type="email"]'),
  ).find((input) => input.value.trim());
  if (typedContact?.value.trim()) return typedContact.value.trim();
  return form.querySelector<HTMLInputElement>('input[name*="contact" i]')?.value.trim() ?? '';
}

function formDataText(value: FormDataEntryValue) {
  return (typeof value === 'string' ? value : value.name).trim();
}

function submittedFormFields(form: HTMLFormElement, formData: FormData) {
  const roots = Array.from(form.querySelectorAll<HTMLElement>('[data-form-field-id]'));
  if (roots.length > 0) {
    return roots.map((root, index) => {
      const key =
        root.dataset.formFieldName || root.dataset.formFieldId || 'field_' + String(index + 1);
      return {
        key,
        label: root.dataset.formFieldLabel || key,
        type: root.dataset.formFieldType || 'text',
        value: formData.getAll(key).map(formDataText).filter(Boolean).join('、'),
      };
    });
  }
  const fields: Array<{ key: string; label: string; type: string; value: string }> = [];
  const seen = new Set<string>();
  formData.forEach((_value, key) => {
    if (seen.has(key)) return;
    seen.add(key);
    const control = Array.from(form.elements).find(
      (element) => element.getAttribute('name') === key,
    );
    fields.push({
      key,
      label:
        control instanceof HTMLInputElement ||
        control instanceof HTMLTextAreaElement ||
        control instanceof HTMLSelectElement
          ? consultationLabel(control) || key
          : key,
      type:
        control instanceof HTMLInputElement
          ? control.type
          : control instanceof HTMLTextAreaElement
            ? 'textarea'
            : control instanceof HTMLSelectElement
              ? 'select'
              : 'text',
      value: formData.getAll(key).map(formDataText).filter(Boolean).join('、'),
    });
  });
  return fields;
}

function updateStatus(form: HTMLFormElement, state: 'idle' | 'success' | 'error', message: string) {
  if (form.hasAttribute('data-lead-toast')) {
    const toast = form.querySelector<HTMLElement>('[data-geo-contact-toast]');
    const text = toast?.querySelector<HTMLElement>('[data-geo-contact-toast-message]');
    if (toast && text) {
      const timer = Number(toast.dataset.timer ?? 0);
      window.clearTimeout(timer);
      text.textContent = message;
      toast.dataset.state = state;
      toast.classList.add('visible');
      if (state !== 'idle')
        toast.dataset.timer = String(
          window.setTimeout(() => toast.classList.remove('visible'), 3200),
        );
    }
    return;
  }
  let status = form.querySelector<HTMLElement>(
    '[data-knowledge-form-status="true"],[data-form-state],[data-form-status],.form-status,.form-state',
  );
  if (!status) {
    status = document.createElement('p');
    status.dataset.knowledgeFormStatus = 'true';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    form.append(status);
  }
  status.dataset.state = state;
  if (form.matches('[data-knowledge-form="true"]')) {
    status.classList.remove('text-slate-500', 'text-red-600', 'text-emerald-600');
    status.classList.add(
      state === 'success'
        ? 'text-emerald-600'
        : state === 'error'
          ? 'text-red-600'
          : 'text-slate-500',
    );
  }
  status.textContent = message;
}

async function submitKnowledgeForm(form: HTMLFormElement) {
  if (form.getAttribute('aria-busy') === 'true') return;
  if (!Number.isInteger(siteRuntime.siteId) || siteRuntime.siteId <= 0) {
    updateStatus(form, 'error', '站点尚未完成配置，请稍后再试');
    return;
  }
  if (!form.reportValidity()) return;
  const controls = prepareConsultationForm(form);
  const roleValue = (role: string) =>
    controls
      .find((control) => consultationRole(control) === role && control.value.trim())
      ?.value.trim() ?? '';
  const formData = new FormData(form);
  const name = firstFormValue(formData, nameAliases) || roleValue('name') || '官网访客';
  const phone =
    firstFormValue(formData, phoneAliases) ||
    roleValue('phone') ||
    roleValue('email') ||
    fallbackContact(form);
  if (!phone) {
    updateStatus(form, 'error', '请填写手机号、邮箱或其他联系方式');
    return;
  }

  const submit = form.querySelector<HTMLButtonElement | HTMLInputElement>(
    '[type="submit"],button:not([type])',
  );
  const details: string[] = [];
  formData.forEach((value, key) => {
    if (typeof value === 'string' && value.trim()) details.push(key + '：' + value.trim());
  });
  const identity = siteVisitorIdentity();
  if (submit) submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  updateStatus(form, 'idle', '正在提交…');

  try {
    const receipt = await runtimeRequestJSON<{ id?: number } | null>('/api/v1/leads/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Idempotency-Key': runtimeOperationId('knowledge-lead-' + String(siteRuntime.siteId)),
      },
      body: JSON.stringify({
        site_id: siteRuntime.siteId,
        name,
        phone,
        company: firstFormValue(formData, companyAliases) || roleValue('company') || null,
        intent: details.join('\n') || '官网表单咨询',
        source:
          form.dataset.leadSource ||
          (form.matches('[data-knowledge-form="true"]') ? 'website-knowledge' : 'website-contact'),
        session_id: identity.sessionId,
        visitor_id: identity.visitorId,
        form_id:
          form.dataset.formId ||
          'website-' +
            window.location.pathname.replace(/[^A-Za-z0-9_-]+/g, '-') +
            '-form-' +
            String(Array.from(document.forms).indexOf(form) + 1),
        form_name:
          form.dataset.formName ||
          form.querySelector('h1,h2,h3')?.textContent?.trim() ||
          form.closest('section')?.querySelector('h1,h2,h3')?.textContent?.trim() ||
          '官网在线咨询',
        fields: submittedFormFields(form, formData),
      }),
    });
    if (!receipt?.id) throw new Error('lead was not saved');
    form.reset();
    updateStatus(
      form,
      'success',
      form.hasAttribute('data-lead-toast') ? '提交成功' : '提交成功，顾问会尽快联系您',
    );
    dispatchLeadCreated();
  } catch {
    updateStatus(form, 'error', '提交失败，请稍后再试');
  } finally {
    form.removeAttribute('aria-busy');
    if (submit) submit.disabled = false;
  }
}

export default function KnowledgeLeadFormsRuntime() {
  useEffect(() => {
    const prepareForms = () => {
      document.querySelectorAll<HTMLFormElement>('form').forEach((form) => {
        if (!isConsultationForm(form)) return;
        form.querySelectorAll('.form-note,.consent,[data-form-note]').forEach((note) => {
          const walker = document.createTreeWalker(note, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const node = walker.currentNode;
            const before = node.nodeValue || '';
            const after = before.replace(
              /填写内容只在当前浏览器中整理，不会自动发送或保存。|本页仅在浏览器中整理信息，不会直接发送。/g,
              '提交后信息将发送给企业，用于本次咨询联系。',
            );
            if (before !== after) node.nodeValue = after;
          }
        });
        form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((control) => {
          const label = control.closest('label');
          if (label?.textContent?.trim() !== '联系咨询') return;
          const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.nodeValue?.trim() === '联系咨询')
              node.nodeValue =
                '我已阅读隐私说明，同意工作人员使用以上信息与我联系。提交后信息将发送给企业，用于本次咨询联系。';
          }
        });
      });
    };
    const observer = new MutationObserver(prepareForms);
    observer.observe(document.body, { childList: true, subtree: true });
    prepareForms();
    const handleSubmit = (event: SubmitEvent) => {
      if (!(event.target instanceof HTMLFormElement)) return;
      const form = event.target;
      if (!isConsultationForm(form)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      void submitKnowledgeForm(form);
    };
    window.addEventListener('submit', handleSubmit, true);
    return () => {
      observer.disconnect();
      window.removeEventListener('submit', handleSubmit, true);
    };
  }, []);

  return null;
}
