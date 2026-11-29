import { useContent } from '@/context/ContentContext';

export default function ContactForm() {
  const { site, home } = useContent();
  const { form, formTitle } = home.contact;

  return (
    <form action={site.formAction} method="post">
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
        {form.programLabel}
        <select name="programa" required>
          <option value="">{form.programPlaceholder}</option>
          {form.programOptions.map((o) => (
            <option key={o}>{o}</option>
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
      <input className="hp" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-c" type="submit">
        {form.submitLabel}
      </button>
      <p className="note">
        {form.privacyNote} <a href="/aviso-de-privacidad/">{form.privacyLinkLabel}</a>.
      </p>
    </form>
  );
}
