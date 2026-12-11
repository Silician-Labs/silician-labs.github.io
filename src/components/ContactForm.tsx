import { useEffect, useState, type SubmitEvent } from 'react';
import styles from './ContactForm.module.css';

type Status = 'idle' | 'sending' | 'ok' | 'error';

interface Props {
  /** Fallback address shown when the form cannot send. */
  email: string;
}

const ACCESS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;

/**
 * Formulario de contacto (isla de React).
 * Envía a Web3Forms, que reenvía el mensaje por email. No hace falta backend.
 */
export default function ContactForm({ email }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  // The server-rendered HTML stays disabled until React hydrates, so a submit can
  // never fall back to a native request that would put the message in the URL.
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const mailto = <a href={`mailto:${email}`}>{email}</a>;

  // Without a Web3Forms key the form can never send: show the email instead.
  if (!ACCESS_KEY) {
    return <p className={styles.fallback}>Escribinos a {mailto} y te respondemos a la brevedad.</p>;
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('access_key', ACCESS_KEY as string);
    data.append('subject', 'Nuevo contacto desde silician-labs');

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      if (json.success) {
        form.reset();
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
          <span>Nombre (obligatorio)</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>

        <label className={styles.field}>
          <span>Email (obligatorio)</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>

        <label className={styles.field}>
          <span>¿Qué necesitás?</span>
          <select name="tipo" defaultValue="App móvil">
            <option>App móvil</option>
            <option>Aplicación web</option>
            <option>Sitio o landing</option>
            <option>Todavía no sé</option>
          </select>
        </label>

        <label className={styles.field}>
          <span>Contanos el proyecto (obligatorio)</span>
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
          {status === 'sending' ? '[ Enviando… ]' : '[ Enviar ]'}
        </button>
      </fieldset>

      <p className={styles.status} role="status" aria-live="polite">
        {status === 'ok' && '> Mensaje recibido. Te respondemos por email.'}
        {status === 'error' && <>&gt; No se pudo enviar. Probá de nuevo o escribinos a {mailto}.</>}
      </p>
    </form>
  );
}
