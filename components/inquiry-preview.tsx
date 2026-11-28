'use client';
import { useState } from 'react';
import { CalendarDays, Check, ClipboardList } from 'lucide-react';

const inquiries = [
  { name: 'Morgan family', initials: 'MF', interest: 'Assisted living', status: 'Tour booked', action: 'Tour tomorrow, 10:00 a.m.', owner: 'Admissions team', note: 'Visit confirmed. A reminder is ready for the family and your team.', steps: ['Inquiry received', 'Family contacted', 'Tour scheduled'] },
  { name: 'Rivera family', initials: 'RF', interest: 'Independent living', status: 'Follow-up due', action: 'Follow up today', owner: 'Community director', note: 'One clear next step, with an owner, so this conversation keeps moving.', steps: ['Inquiry received', 'Needs discussed', 'Follow-up assigned'] },
  { name: 'Lee family', initials: 'LF', interest: 'Assisted living', status: 'New inquiry', action: 'Make the first connection', owner: 'Admissions team', note: 'Contact details and the family’s interests are together in one place.', steps: ['Inquiry received', 'Team notified', 'First reply assigned'] },
];
export function InquiryPreview() {
  const [active, setActive] = useState(0);
  const inquiry = inquiries[active];
  return <section className="inquiry-demo" aria-label="Interactive inquiry tracker concept">
    <div className="inquiry-demo-header"><span className="inquiry-demo-logo"><ClipboardList size={21} aria-hidden="true" /></span><div><strong>Inquiry tracker</strong><span>A clear next step for every family</span></div><span className="demo-badge">Demo</span></div>
    <div className="inquiry-demo-body"><div className="inquiry-overview"><h2>Every inquiry. One clear view.</h2><span>3 example inquiries</span></div>
      <div className="inquiry-list" role="group" aria-label="Choose an example inquiry">{inquiries.map((item, index) => <button type="button" className="inquiry-row" key={item.name} aria-pressed={index === active} aria-controls="inquiry-detail" onClick={() => setActive(index)}><span className="inquiry-avatar" aria-hidden="true">{item.initials}</span><span className="inquiry-person"><strong>{item.name}</strong><span>{item.interest}</span></span><span className={`inquiry-status status-${index}`}>{item.status}</span></button>)}</div>
      <div id="inquiry-detail" className="inquiry-detail" aria-live="polite" aria-atomic="true"><p className="inquiry-next"><CalendarDays size={21} aria-hidden="true" /><strong>{inquiry.action}</strong></p><p>{inquiry.note}</p><ol>{inquiry.steps.map(step => <li key={step}><Check size={16} aria-hidden="true" />{step}</li>)}</ol><p className="inquiry-owner">Assigned to <strong>{inquiry.owner}</strong></p></div>
    </div><p className="inquiry-demo-caption">Interactive concept · Fictional example data · Built around your workflow</p>
  </section>;
}
