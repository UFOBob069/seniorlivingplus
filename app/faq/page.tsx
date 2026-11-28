import { FAQ } from '@/components/content-blocks';
import { FinalCTA } from '@/components/site-shell';
import { pageMetadata } from '@/content/metadata';
export const metadata = pageMetadata('Frequently asked questions', 'Answers about free intro calls, software planning, fixed prices, support and how we work with senior living companies.', '/faq');
export default function FAQPage() { return <><section className="page-hero"><div className="wrap"><p className="eyebrow">Plain answers</p><h1>Your questions,<br/><span>answered.</span></h1><p className="hero-description">What to expect from our first conversation through your finished software.</p></div></section><section className="section"><div className="wrap faq-page"><FAQ /></div></section><FinalCTA /></>; }
