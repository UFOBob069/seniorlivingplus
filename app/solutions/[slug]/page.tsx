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
  return pageMetadata(solution.name,`${solution.name} for senior living communities. ${money(prices[slug].setup)} setup and ${money(prices[slug].monthly)}/month. Ready in about ${solution.weeks} weeks.`,`/solutions/${slug}`);
}
export default async function SolutionPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const index=solutions.findIndex(t=>t.slug===slug); if(index<0) notFound(); const solution=solutions[index]; const Icon=icons[index]; const price=prices[slug];
  return <><section className="page-hero"><div className="wrap illustrated-hero"><div className="interior-hero-copy"><a className="breadcrumb" href="/#solutions">All solutions</a><span className="icon-box"><Icon size={32} aria-hidden="true"/></span><p className="eyebrow">Simple solutions. Clear prices.</p><h1>{solution.name}</h1><p className="hero-description">{solution.does}</p></div><PageArt kind={index === 0 || index === 3 ? "people" : "workspace"} /></div></section>
  <section className="section"><div className="wrap solution-detail-layout"><div className="solution-story">
    <section><p className="eyebrow">The problem</p><h2>A familiar challenge.</h2><p>{solution.problem}</p></section>
    <section><p className="eyebrow">What it does</p><h2>A simpler way to work.</h2><p>{solution.does}</p></section>
    <section><p className="eyebrow">Why it matters</p><h2>More time for what matters.</h2><p>{solution.why}</p></section>
    <section className="example-panel"><p className="eyebrow">Example</p><h2>What this could look like</h2><p>{solution.example}</p><p className="small">An illustration of how the solution works, not a client result.</p></section>
  </div><aside className="price-panel"><p className="eyebrow">One clear, fixed price</p><h2>{money(price.setup)}<span>setup</span></h2><p className="monthly-price">{money(price.monthly)}<span> / month</span></p><p>Ready in about {solution.weeks} weeks</p><hr/><p>Shaped around your community and how your team already works.</p>{slug==='family-updates'&&<p>As a bundle add-on: <strong>{money(bundles[3].setup)} setup · {money(bundles[3].monthly)}/month.</strong></p>}<BookingButton/><p className="small">Start with the planning session. Choose your build after you have a clear plan.</p><a className="text-link" href="/pricing">Compare all prices</a></aside></div>
  <div className="wrap"><Credit/><Support/></div></section></>;
}
