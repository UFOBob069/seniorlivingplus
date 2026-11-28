import { PageArt } from '@/components/page-art';
import { Workflow, MessagesSquare, ClipboardList, ListChecks, Clock3 } from 'lucide-react';
import { BookingButton } from '@/components/booking-button';
import { Credit } from '@/components/content-blocks';
import { planningPrice, money } from '@/content/pricing';
import { pageMetadata } from '@/content/metadata';

export const metadata = pageMetadata('Software Planning Session', `A ${money(planningPrice)} planning session for senior living companies. Understand your workflows, define a custom software solution and get a fixed-price proposal.`, '/planning-session');

export default function PlanningSession() {
  return <>
    <section className="page-hero"><div className="wrap planning-hero"><div>
      <p className="eyebrow">A clear plan for better software</p>
      <h1>Software<br />{' '}<span>Planning Session</span></h1>
      <p className="hero-description">Let’s look at how your team works, where time gets lost and what software could make easier. Together, we turn your priorities into a practical scope for a custom solution.</p>
      <BookingButton kind="planning" /><p className="intro-alternative">Not sure yet? <a href="/contact">Start with a free 15-minute intro call.</a></p>
    </div><aside className="planning-ticket"><PageArt /><p className="eyebrow">Session & written plan</p><p className="planning-price">{money(planningPrice)}</p><p className="ticket-time"><Clock3 size={20} aria-hidden="true" /> Plan within two weeks</p><hr /><p>Your priorities.<br />A defined scope.<br />A fixed-price proposal.</p></aside></div></section>
    <section className="section"><div className="wrap"><div className="section-heading"><p className="eyebrow">Start with how your business works</p><h2>What we work through together</h2></div><div className="planning-grid">{[
      {Icon:MessagesSquare,title:'Understand your workflows',body:'Walk us through the tasks your team handles every day, the systems you use and the places where work gets held up.'},
      {Icon:Workflow,title:'Identify what software can simplify',body:'Look for repetitive entry, manual follow-up, disconnected information and other steps a tailored solution could make easier.'},
      {Icon:ClipboardList,title:'Define the right solution',body:'Agree on the priorities, who will use the solution, how it fits your existing systems and what the first version should include.'},
      {Icon:ListChecks,title:'Get a written scope and fixed quote',body:'Receive a practical software plan within two weeks of the session, with a defined scope and a fixed-price proposal. You decide what to build.'},
    ].map(({Icon,title,body})=><article className="planning-feature" key={title}><span className="icon-box"><Icon size={28} aria-hidden="true" /></span><h3>{title}</h3><p>{body}</p></article>)}</div><Credit /><div className="centered-cta"><h2>Let’s make your team’s work easier.</h2><BookingButton kind="planning" /></div></div></section>
  </>;
}
