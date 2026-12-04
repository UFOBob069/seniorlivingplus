import { PageArt } from '@/components/page-art';
import { notFound } from 'next/navigation';
import { solutions } from '@/content/solutions';
import { prices, money, bundles } from '@/content/pricing';
import { pageMetadata } from '@/content/metadata';
import { icons, Credit, Support } from '@/components/content-blocks';
import { BookingButton } from '@/components/booking-button';
export const dynamicParams=false;
export function generateStaticParams() { return solutions.map(solution=>({slug:solution.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const solution=solutions.find(t=>t.slug===slug); if(!solution) return {};
  const price=prices[slug];
  return pageMetadata(solution.name, price ? `${solution.name} for senior living communities. ${money(price.setup)} setup and ${money(price.monthly)}/month. Ready in about ${solution.weeks} weeks.` : "Custom AI answering for senior living communities: incoming calls, approved answers, tour requests and staff handoffs. Start with a free intro call.", `/solutions/${slug}`);
}
export default async function SolutionPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const index=solutions.findIndex(t=>t.slug===slug); if(index<0) notFound(); const solution=solutions[index]; const Icon=icons[index]; const price=prices[slug];
  return <><section className="page-hero"><div className="wrap illustrated-hero"><div className="interior-hero-copy"><a className="breadcrumb" href="/#solutions">All solutions</a><span className="icon-box"><Icon size={32} aria-hidden="true"/></span><p className="eyebrow">Simple solutions. Clear prices.</p><h1>{solution.name}</h1><p className="hero-description">{solution.does}</p></div><PageArt kind={index === 0 || index === 3 ? "people" : "workspace"} /></div></section>
  <section className="section"><div className="wrap solution-detail-layout"><div className="solution-story">
    <section><p className="eyebrow">The problem</p><h2>A familiar challenge.</h2><p>{solution.problem}</p></section>
    <section><p className="eyebrow">What it does</p><h2>A simpler way to work.</h2><p>{solution.does}</p></section>
    <section><p className="eyebrow">Why it matters</p><h2>More time for what matters.</h2><p>{solution.why}</p></section>
    {solution.features && <section><p className="eyebrow">Built around your team</p><h2>What we can include.</h2>{solution.features.map(feature=><div key={feature.title}><h3>{feature.title}</h3><p>{feature.text}</p></div>)}</section>}
    <section className="example-panel"><p className="eyebrow">Example</p><h2>What this could look like</h2><p>{solution.example}</p><p className="small">An illustration of how the solution works, not a client result.</p></section>
  </div><aside className="price-panel"><p className="eyebrow">{price ? "One clear, fixed price" : "Custom scoped for your community"}</p>{price ? <><h2>{money(price.setup)}<span>setup</span></h2><p className="monthly-price">{money(price.monthly)}<span> / month</span></p><p>Ready in about {solution.weeks} weeks</p></> : <><h2>Custom quote</h2><p>We agree on a fixed setup price and delivery timeline after defining your call flow, coverage hours and integrations.</p><p>Ongoing AI voice, phone usage and any support costs are explained in your proposal before you commit. Phone usage is billed at cost.</p></>}<hr/><p>Shaped around your community and how your team already works.</p>{slug==='family-updates'&&<p>As a bundle add-on: <strong>{money(bundles[3].setup)} setup · {money(bundles[3].monthly)}/month.</strong></p>}<BookingButton/><p className="small">Start with a free intro call. The planning session comes next if we’re a fit.</p><a className="text-link" href="/pricing">Compare all prices</a></aside></div>
  <div className="wrap"><Credit/><Support/></div></section></>;
}
