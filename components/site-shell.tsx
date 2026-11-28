import { PageArt } from './page-art';
import { Mail } from 'lucide-react';
import { MobileMenu } from './mobile-menu';
import { site, sources } from '@/content/site';
import { BookingButton } from './booking-button';
export function Brand() {
  return <a href="/" className="brand"><span className="wordmark">Senior Living <span className="logo-plus">Plus<svg viewBox="0 0 80 10" aria-hidden="true"><path d="M3 6 Q38 0 77 5" /></svg></span></span><span className="tagline">{site.tagline}</span></a>;
}
const links = [['/#solutions','Solutions'],['/pricing','Pricing'],['/planning-session','Software planning'],['/about','About'],['/contact','Contact'],['/faq','FAQ']];
export function Header() {
  return <header className="site-header"><div className="wrap header-inner"><Brand />
    <nav className="desktop-nav" aria-label="Main navigation">{links.filter((_,i)=>[0,1,3].includes(i)).map(([url,label])=><a key={url} href={url}>{label}</a>)}</nav>
    <div className="header-booking"><BookingButton /></div>
    <MobileMenu links={links}/>
  </div></header>;
}
export function BookingDock() {
  return <aside className="booking-dock" aria-label="Book a free intro call"><div><strong>Let’s talk about your team.</strong><span>15 minutes. Free. No commitment.</span></div><BookingButton /></aside>;
}
export function Footer() {
  return <footer className="site-footer"><div className="wrap"><div className="footer-top"><Brand /><div><a className="contact-link" href={`mailto:${site.email}`}><Mail size={20} aria-hidden="true" />{site.email}</a></div></div>
    <nav className="footer-nav" aria-label="Footer navigation"><a href="/pricing">Solutions & prices</a><a href="/planning-session">Software planning</a><a href="/about">About</a><a href="/contact">Contact</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a></nav>
    <nav className="footer-nav" aria-label="Senior living software guides"><a href="/custom-software-for-senior-living">Software for boutique communities</a><a href="/senior-living-workflow-automation">Workflow automation guide</a></nav>
    <p className="source-note">{sources}</p><p className="footer-line">Senior Living Plus is a service of Eagan Digital LLC{site.address && <> · {site.address}</>}</p>
  </div></footer>;
}
export function FinalCTA() {
  return <section className="final-cta"><div className="wrap final-inner"><div className="final-copy"><p className="eyebrow">Start with a conversation</p><h2>What could work better for your team?</h2><p>Tell us in a free 15-minute intro call. We’ll talk through your priorities and see whether we can help.</p><p className="small">No preparation needed. No purchase required.</p><BookingButton /></div><PageArt kind="people" /></div></section>;
}
