import { PageArt } from './page-art';
import { Mail } from 'lucide-react';
import { MobileMenu } from './mobile-menu';
import { site, sources } from '@/content/site';
import { planningPrice, money, planningCredit } from '@/content/pricing';
import { BookingButton } from './booking-button';
export function Brand() {
  return <a href="/" className="brand"><span className="wordmark">Senior Living <span className="logo-plus">Plus<svg viewBox="0 0 80 10" aria-hidden="true"><path d="M3 6 Q38 0 77 5" /></svg></span></span><span className="tagline">{site.tagline}</span></a>;
}
const links = [['/#solutions','Solutions'],['/pricing','Pricing'],['/planning-session','Software planning'],['/about','About'],['/contact','Contact']];
export function Header() {
  return <header className="site-header"><div className="wrap header-inner"><Brand />
    <nav className="desktop-nav" aria-label="Main navigation">{links.filter((_,i)=>[0,1,3].includes(i)).map(([url,label])=><a key={url} href={url}>{label}</a>)}</nav>
    <div className="header-booking"><BookingButton /></div>
    <MobileMenu links={links}/>
  </div></header>;
}
export function BookingDock() {
  return <aside className="booking-dock" aria-label="Book a planning session"><div><strong>A clear place to start.</strong><span>A clear scope. A fixed quote.</span></div><BookingButton /></aside>;
}
export function Footer() {
  return <footer className="site-footer"><div className="wrap"><div className="footer-top"><Brand /><div><a className="contact-link" href={`mailto:${site.email}`}><Mail size={20} aria-hidden="true" />{site.email}</a></div></div>
    <nav className="footer-nav" aria-label="Footer navigation"><a href="/pricing">Solutions & prices</a><a href="/planning-session">Software planning</a><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a></nav>
    <p className="source-note">{sources}</p><p className="footer-line">Senior Living Plus is a service of Eagan Digital LLC · {site.address}</p>
  </div></footer>;
}
export function FinalCTA() {
  return <section className="final-cta"><div className="wrap final-inner"><div className="final-copy"><p className="eyebrow">A clear place to start</p><h2>Start with a software plan</h2><p>Understand your workflows. Define your solution. Get a fixed quote.</p><p className="small">{planningCredit}</p><BookingButton /></div><PageArt kind="people" /></div></section>;
}
