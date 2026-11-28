import Image from 'next/image';
import { Check, SearchCheck, Wrench, HeartHandshake, ChevronDown } from 'lucide-react';
import { BookingButton } from '@/components/booking-button';
import { BundleTable, FAQ } from '@/components/content-blocks';
import { SolutionPreviews } from '@/components/solution-previews';
import { ProductPreview } from '@/components/product-preview';
import { FinalCTA } from '@/components/site-shell';
import { money, planningPrice, planningCredit } from '@/content/pricing';
import { pageMetadata } from '@/content/metadata';

export const metadata = pageMetadata('Custom software for senior living companies', `Custom software solutions that help senior living companies reduce repetitive work and improve daily operations. Start with a ${money(planningPrice)} Software Planning Session.`, '/');

export default function Home() {
  return <div className="home-refresh">
    <section className="new-hero"><div className="wrap new-hero-grid">
      <div className="new-hero-copy"><p className="eyebrow">Software solutions for senior living companies</p><h1>Less busywork.<br />More time for<br />{' '}<span>your community.</span></h1><p className="hero-description">We build custom software that cuts repetitive work, connects your systems and helps your team run more efficiently.</p><div className="hero-actions"><BookingButton /><a className="text-link" href="#solutions">Explore solutions</a></div><p className="hero-reassurance"><Check size={17} aria-hidden="true" /> Start with a plan. Choose what to build afterward.</p></div>
      <div className="community-stage"><div className="stage-label">Your community. Connected.</div><div className="community-portrait"><Image src="/images/community-friends.webp" alt="Three smiling older friends chatting together on a garden bench, in a warm clay-style illustration." width={1200} height={800} sizes="(max-width: 800px) 100vw, 55vw" preload className="community-image" /></div><ProductPreview /></div>
    </div></section>
    <section id="how" className="planning-intro"><div className="wrap planning-intro-inner">
      <div className="planning-intro-copy"><p className="eyebrow">A useful first step</p><h2>Better software starts with<br />understanding your business.</h2><p>Our Software Planning Session maps how your team works, identifies time-consuming steps and turns your priorities into a clear software scope.</p><a className="text-link" href="/planning-session">See how software planning works</a></div>
      <div className="planning-start-card"><span className="planning-card-icon"><SearchCheck size={32} strokeWidth={1.5} aria-hidden="true" /></span><div><p className="planning-card-price">{money(planningPrice)} <span>· session & written plan</span></p><p className="planning-card-credit">{planningCredit}</p><BookingButton /></div></div>
    </div></section>
    <section id="solutions" className="section compact-solutions"><div className="wrap">
      <div className="section-heading solutions-heading"><div><p className="eyebrow">Built for the way you work</p><h2>Practical solutions.<br /><span>A better working day.</span></h2></div><p>Choose one solution or bring a few together. Every build is shaped around your team.</p></div>
      <SolutionPreviews /><div className="pricing-next"><p>Want a few solutions working together?</p><a className="text-link" href="/pricing">Compare all prices and bundles</a></div>
      <details id="bundles" className="bundle-disclosure"><summary>See bundle prices <ChevronDown size={20} aria-hidden="true" /></summary><div className="bundle-disclosure-content"><BundleTable /></div></details>
    </div></section>
    <section id="custom" className="working-together"><div className="wrap"><div className="working-heading"><p className="eyebrow">Built with you. Supported by us.</p><h2>Simple from the first conversation.</h2></div><div className="working-steps">
      <article><SearchCheck size={28} aria-hidden="true" /><h3>Find the right next step</h3><p>Start with the planning session. Get a clear plan before choosing a build.</p></article>
      <article><Wrench size={28} aria-hidden="true" /><h3>Make it your own</h3><p>Every build is custom. We work around your team and the solutions you already use.</p></article>
      <article><HeartHandshake size={28} aria-hidden="true" /><h3>Have a team behind you</h3><p>Optional monthly support for updates, fixes and the small changes that keep things working.</p></article>
    </div></div></section>
    <section id="faq" className="section home-faq"><div className="wrap faq-layout"><div className="section-heading"><p className="eyebrow">A few things you might wonder</p><h2>Plain answers.</h2><a className="text-link" href="/contact">Ask us a question</a></div><FAQ compact /></div></section>
    <FinalCTA />
  </div>;
}
