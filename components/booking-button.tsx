'use client';
import { useRef } from 'react';
import { site } from '@/content/site';
import { planningPrice, money } from '@/content/pricing';
export function BookingButton({ className = '' }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <><a className={`button ${className}`} href={site.booking} onClick={(event) => {
    if (site.booking === '[booking link]') { event.preventDefault(); dialog.current?.showModal(); }
  }}>Book a {money(planningPrice)} session</a>
    <dialog ref={dialog} className="booking-dialog" aria-label="Book your planning session">
      <p className="eyebrow">Let’s find your next step</p>
      <h2>Book your {money(planningPrice)} session</h2>
      <p>Online booking is not available yet. Please email us to arrange your planning session.</p>
      <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>
      <form method="dialog"><button className="button secondary">Close</button></form>
    </dialog></>;
}
