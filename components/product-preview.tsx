'use client';
import { useState } from 'react';
import { CalendarDays, Check, ClipboardList, Mail, MessageCircle, Phone, UsersRound } from 'lucide-react';
const examples = [
  { label: 'Family inquiries', title: 'A missed call becomes a tour.', Icon: MessageCircle, steps: [ ['Saturday, 6:40 p.m.', 'Family calls after hours'], ['A friendly text back', 'A visit is easy to arrange'], ['Monday, 10:00 a.m.', 'Tour booked. Team reminded.'] ] },
  { label: 'Shift cover', title: 'A callout. A clear next step.', Icon: UsersRound, steps: [ ['5:10 a.m.', 'A caregiver calls out'], ['One message', 'Sent to opted-in staff'], ['The first “yes”', 'Shift confirmed with the director'] ] },
  { label: 'Owner overview', title: 'Monday starts with a clear view.', Icon: ClipboardList, steps: [ ['Monday, 7:00 a.m.', 'Your weekly email arrives'], ['The numbers together', 'Occupancy and past-due balances'], ['The week ahead', 'Tours, all in one place'] ] },
];
export function ProductPreview() {
  const [active, setActive] = useState(0);
  const example = examples[active]; const Icon = example.Icon;
  return <div className="product-preview">
    <div className="preview-controls" role="group" aria-label="Explore an example">{examples.map((item, index) => <button key={item.label} type="button" aria-pressed={index === active} aria-controls="product-example" onClick={() => setActive(index)}>{item.label}</button>)}</div>
    <div className="preview-panel" id="product-example" aria-live="polite" aria-atomic="true"><div className="preview-title"><span><Icon size={20} aria-hidden="true" /></span><h2>{example.title}</h2></div><div className="preview-events" key={active}>{example.steps.map(([label, detail], index) => <div className="preview-event" key={label}><span className={`event-icon event-${index}`} aria-hidden="true">{index === 0 ? (active === 2 ? <Mail size={15} /> : <Phone size={15} />) : index === 1 ? <MessageCircle size={15} /> : active === 0 ? <CalendarDays size={15} /> : <Check size={15} />}</span><p><strong>{label}</strong><span>{detail}</span></p>{index === 2 && <Check className="event-check" size={16} aria-hidden="true" />}</div>)}</div></div>
    <p className="preview-caption">Illustrative examples · Built around your process</p>
  </div>;
}
