import { ArrowUpRight, CalendarCheck, PhoneCall, Check, Sparkles } from 'lucide-react';
import { BookingButton } from '@/components/booking-button';
import { SolutionFeed } from '@/components/solution-feed';
import { PageArt } from '@/components/page-art';
import { pageMetadata } from '@/content/metadata';
import './home-feed.css';

export const metadata = pageMetadata('Custom software for senior living companies', 'Custom software for boutique senior living communities in Florida. Explore AI answering, inquiry tracking and everyday operations solutions. Start with a free intro.', '/');

export default function Home() {
  return <div className="home-feed">
    <section className="feed-hero wrap">
      <div className="feed-hero-copy"><p className="eyebrow">Built for senior living</p><h1>Less busywork.<br/><span>More living.</span></h1><p className="feed-intro">Custom software for boutique senior living communities in Florida.</p><div className="feed-hero-actions"><BookingButton/><a className="text-link" href="#solutions">Find your solution <ArrowUpRight size={20} aria-hidden="true"/></a></div><p className="feed-note">Free. 15 minutes. No commitment.</p></div>
      <div className="day-preview" aria-label="Illustrative workflow preview"><div className="day-preview-heading"><Sparkles size={24} aria-hidden="true"/><span>A little less on your plate.</span></div><div className="day-preview-stack"><div className="day-event"><span className="day-icon"><PhoneCall aria-hidden="true"/></span><div><strong>A call answered.</strong><span>A warm first hello.</span></div><Check aria-hidden="true"/></div><div className="day-event"><span className="day-icon"><CalendarCheck aria-hidden="true"/></span><div><strong>A tour requested.</strong><span>A clear next step.</span></div><Check aria-hidden="true"/></div></div><p className="feed-note">Example workflows. Built around you.</p><span className="day-orbit" aria-hidden="true"/></div>
    </section>
    <SolutionFeed/>
    <section className="feed-how wrap" id="how"><div><p className="eyebrow">Your idea. Your software.</p><h2>Start small.<br/>{' '}Make the day easier.</h2></div><div><ol><li><span>01</span> Tell us what slows you down.</li><li><span>02</span> Agree on a plan and price.</li><li><span>03</span> Build it around your team.</li></ol><a className="text-link" href="/planning-session">How planning works <ArrowUpRight size={20} aria-hidden="true"/></a></div></section>
    <section className="feed-close"><div className="wrap feed-close-inner"><div><h2>What’s on your wish list?</h2><p>Bring one task you’d love to make easier.</p><BookingButton/><a href="/faq" className="text-link">A few quick answers <ArrowUpRight size={20} aria-hidden="true"/></a></div><PageArt kind="people"/></div></section>
  </div>;
}
