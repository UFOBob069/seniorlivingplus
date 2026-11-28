'use client';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';
export function ContactForm({ deliveryEnabled = false }: { deliveryEnabled?: boolean }) {
  const [status,setStatus]=useState('');
  const [busy,setBusy]=useState(false);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  useEffect(()=>setReady(true),[]);
  return <form className="contact-form" aria-busy={busy} onSubmit={async event=>{
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    if (!deliveryEnabled) {
      const subject = `Website inquiry: ${payload.community}`;
      const body = `Name: ${payload.name}\nCommunity: ${payload.community}\nEmail: ${payload.email}\n\n${payload.message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setFailed(false);
      setStatus('Your email app will open with your message ready to review. Press Send there to deliver it. If no app opens, email hello@seniorlivingplus.com directly.');
      return;
    }
    setBusy(true); setStatus(''); setFailed(false);
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Your message could not be sent. Please try again or email us directly.');
      form.reset();
      setStatus('Thanks! Your message has been sent to our team. We’ll reply to the email address you provided.');
    } catch (error) {
      setFailed(true);
      setStatus(error instanceof Error && error.message !== 'Failed to fetch' ? error.message : 'Your message could not be sent. Please try again or email us directly.');
    } finally { setBusy(false); }
  }}>
    <h2>Send us a message</h2><p className="form-notice">Tell us what could work better at your community. {deliveryEnabled ? 'Your message goes directly to our team at' : 'Write your message below, then review and send it in your email app. You can also email'} <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    <div className="form-grid"><label>Name <span>(required)</span><input name="name" autoComplete="name" maxLength={120} required /></label><label>Community <span>(required)</span><input name="community" autoComplete="organization" maxLength={180} required /></label><label>Email <span>(required)</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label></div>
    <div aria-hidden="true" style={{position:'absolute',left:'-10000px',width:1,height:1,overflow:'hidden'}}><label>Leave this blank<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
    <label>Message <span>(required)</span><textarea name="message" rows={5} maxLength={5000} required aria-describedby="health-note" /></label><p className="small" id="health-note">Please don’t include resident health information.</p>
    <button type="submit" className="button secondary" disabled={!ready || busy}>{busy?'Sending…':deliveryEnabled?'Send message':'Open email to send'}</button>
    <div role="status" aria-live="polite">{status && <p className="form-status">{status} {failed && <a href={`mailto:${site.email}`}>{site.email}</a>}</p>}</div>
  </form>;
}
