import { useState, type FormEvent } from 'react';
import { useContent } from '@/context/ContentContext';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const FORM_NAME = 'contacto';

export default function ContactForm() {
  const { site, home } = useContent();
  const { form, formTitle } = home.contact;
  const [status, setStatus] = useState<SubmitStatus>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;

    const formEl = event.currentTarget;
    const rawData = new FormData(formEl);
    const params = new URLSearchParams();
    rawData.forEach((value, key) => {
      if (typeof value === 'string') params.append(key, value);
    });
    if (!params.has('form-name')) params.set('form-name', FORM_NAME);

    setStatus('submitting');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      formEl.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form
      name={FORM_NAME}
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input
        type="hidden"
        name="subject"
        value={`Nueva solicitud de clase muestra — ${site.short}`}
      />
      {formTitle && <h3>{formTitle}</h3>}
      <label>
        {form.nameLabel}
        <input name="nombre" autoComplete="name" required />
      </label>
      <label>
        {form.phoneLabel}
        <input name="telefono" type="tel" autoComplete="tel" required />
      </label>
      <label>
        {form.emailLabel}
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {form.programLabel}
        <select name="programa" required>
          <option value="">{form.programPlaceholder}</option>
          {form.programOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </label>
      <label>
        {form.ageLabel}
        <input name="edad" inputMode="numeric" maxLength={3} />
      </label>
      <label>
        {form.messageLabel}
        <textarea name="mensaje" rows={3} />
      </label>
      <input className="hp" name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-c" type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Enviando…' : form.submitLabel}
      </button>
      {status === 'success' && (
        <p className="form-feedback form-feedback--ok" role="status">
          ¡Gracias! Recibimos tu solicitud. Recepción se pondrá en contacto contigo muy pronto.
        </p>
      )}
      {status === 'error' && (
        <p className="form-feedback form-feedback--err" role="alert">
          No pudimos enviar tu solicitud en este momento. Intenta de nuevo o escríbenos directo por{' '}
          <a href={site.waLink} rel="noopener">
            WhatsApp
          </a>
          .
        </p>
      )}
      <p className="note">
        {form.privacyNote} <a href="/aviso-de-privacidad/">{form.privacyLinkLabel}</a>.
      </p>
    </form>
  );
}
