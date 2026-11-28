import { PageArt } from '@/components/page-art';
import { BookingButton } from '@/components/booking-button';
import { ContactForm } from '@/components/contact-form';
import { money, planningPrice } from '@/content/pricing';
import { site } from '@/content/site';
import { pageMetadata } from '@/content/metadata';
export const metadata=pageMetadata('Contact us',`Get in touch about simple technology solutions for your senior living community, or book a ${money(planningPrice)} Software Planning Session.`,'/contact');
export default function Contact(){return <><section className="page-hero"><div className="wrap illustrated-hero"><div className="interior-hero-copy"><p className="eyebrow">We’re here to help</p><h1>Let’s find<br/>{' '}<span>your next step.</span></h1><p className="hero-description">Tell us what your team needs to work more efficiently, or book a Software Planning Session.</p></div><PageArt kind="people" /></div></section><section className="section"><div className="wrap contact-layout"><aside className="contact-info"><h2>Start a conversation</h2><p>Email</p><a className="text-link" href={`mailto:${site.email}`}>{site.email}</a><hr/><h3>Ready for a clear plan?</h3><p>Tell us where work slows down. We’ll help define the right software solution.</p><BookingButton/></aside><ContactForm/></div></section></>;}
