'use client';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';
export function ContactForm() {
  const [status,setStatus]=useState('');
  const [busy,setBusy]=useState(false);
  const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  return <form className="contact-form" onSubmit={async event=>{
    event.preventDefault(); setBusy(true); setStatus('');
    try {
      // This endpoint deliberately receives no form contents until a service is connected.
      await fetch('/api/contact', { method: 'POST' });
      setStatus('Your message has not been sent. This form is not connected yet. Please email us instead.');
    } catch { setStatus('Your message has not been sent. Please email us instead.'); }
    finally { setBusy(false); }
  }}>
    <h2>Send us a message</h2><p className="form-notice">This form is not connected yet. Please email <a href={`mailto:${site.email}`}>{site.email}</a> to reach us.</p>
    <div className="form-grid"><label>Name <span>(required)</span><input name="name" autoComplete="name" required /></label><label>Community <span>(required)</span><input name="community" autoComplete="organization" required /></label><label>Email <span>(required)</span><input name="email" type="email" autoComplete="email" required /></label></div>
    <label>Message <span>(required)</span><textarea name="message" rows={5} required aria-describedby="health-note" /></label><p className="small" id="health-note">Please don’t include resident health information.</p>
    <button type="submit" className="button secondary" disabled={!ready || busy}>{busy?'Checking…':'Continue to email'}</button>
    <div role="status" aria-live="polite">{status && <p className="form-status">{status} <a href={`mailto:${site.email}`}>{site.email}</a></p>}</div>
  </form>;
}
