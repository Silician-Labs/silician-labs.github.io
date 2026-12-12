import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import styles from './ContactForm.module.css';
import type { ContactFormStrings } from '../i18n/ui';

type Status = 'idle' | 'sending' | 'ok' | 'error';

interface Props {
  /** Fallback address shown when the form cannot send. */
  email: string;
  /** Copy in the page language (src/i18n/ui.ts). */
  strings: ContactFormStrings;
}

/** Need chosen in the hero (window.silicianNeed), or the first option. */
function pickedNeed(options: string[]): string {
  if (typeof window === 'undefined') return options[0];
  const index = (window as Window & { silicianNeed?: number }).silicianNeed;
  return (index !== undefined && options[index]) || options[0];
}

const ACCESS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;

/**
 * Formulario de contacto (isla de React).
 * Envía a Web3Forms, que reenvía el mensaje por email. No hace falta backend.
 */
export default function ContactForm({ email, strings: t }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  // The server-rendered HTML stays disabled until React hydrates, so a submit can
  // never fall back to a native request that would put the message in the URL.
  const [hydrated, setHydrated] = useState(false);

  // The hero's pick form chooses the need before this island may hydrate.
  const [need, setNeed] = useState(t.needOptions[0]);
  const nameRef = useRef<HTMLInputElement>(null);

  // The hero asked for focus before the fields were enabled: take it now.
  useEffect(() => {
    const w = window as Window & { silicianFocusName?: boolean };
    if (hydrated && w.silicianFocusName) {
      w.silicianFocusName = false;
      nameRef.current?.focus({ preventScroll: true });
    }
  }, [hydrated]);

  useEffect(() => {
    setHydrated(true);
    setNeed(pickedNeed(t.needOptions));
    const onPick = (event: Event) => {
      const index = Number((event as CustomEvent<number>).detail);
      setNeed(t.needOptions[index] ?? t.needOptions[0]);
    };
    window.addEventListener('silician:need', onPick);
    return () => window.removeEventListener('silician:need', onPick);
  }, [t.needOptions]);

  const mailto = <a href={`mailto:${email}`}>{email}</a>;

  // Without a Web3Forms key the form can never send: show the email instead.
  if (!ACCESS_KEY) {
    return (
      <p className={styles.fallback}>
        {t.fallbackBefore} {mailto} {t.fallbackAfter}
      </p>
    );
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('access_key', ACCESS_KEY as string);
    data.append('subject', t.subject);

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      if (json.success) {
        form.reset();
        setNeed(t.needOptions[0]);
        setStatus('ok');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form
      className={styles.form}
      method="post"
      onSubmit={handleSubmit}
      aria-busy={status === 'sending'}
    >
      <fieldset className={styles.fields} disabled={!hydrated}>
        <label className={styles.field}>
          <span>{t.name}</span>
          <input ref={nameRef} name="name" type="text" autoComplete="name" required />
        </label>

        <label className={styles.field}>
          <span>{t.email}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>

        <label className={styles.field}>
          <span>{t.need}</span>
          <select name="tipo" value={need} onChange={(e) => setNeed(e.target.value)}>
            {t.needOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span>{t.message}</span>
          <textarea name="message" rows={5} maxLength={2000} required />
        </label>

        {/* Honeypot anti-spam de Web3Forms: los humanos no lo ven */}
        <input
          type="checkbox"
          name="botcheck"
          className={styles.honeypot}
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
        />

        <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t.sending : t.submit}
        </button>
      </fieldset>

      <p className={styles.status} data-status={status} role="status" aria-live="polite">
        {status === 'ok' && t.ok}
        {status === 'error' && (
          <>
            {t.errorBefore} {mailto}.
          </>
        )}
      </p>
    </form>
  );
}
