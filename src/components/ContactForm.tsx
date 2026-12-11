import { useState, type SubmitEvent } from 'react';
import styles from './ContactForm.module.css';

type Status = 'idle' | 'sending' | 'ok' | 'error';

const ACCESS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;

/**
 * Formulario de contacto (isla de React).
 * Envía a Web3Forms, que reenvía el mensaje por email. No hace falta backend.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ACCESS_KEY) {
      console.warn('Falta PUBLIC_WEB3FORMS_KEY en .env');
      setStatus('error');
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('access_key', ACCESS_KEY);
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
    <form className={styles.form} onSubmit={handleSubmit} aria-busy={status === 'sending'}>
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

      <p className={styles.status} role="status" aria-live="polite">
        {status === 'ok' && '> Mensaje recibido. Te respondemos por email.'}
        {status === 'error' && '> No se pudo enviar. Probá de nuevo o escribinos por email.'}
      </p>
    </form>
  );
}
