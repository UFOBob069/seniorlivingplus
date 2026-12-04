import { MessagesSquare, PanelsTopLeft, UsersRound, Megaphone, ClipboardCheck, ChartNoAxesCombined, PhoneCall, Check } from 'lucide-react';
import { solutions } from '@/content/solutions';
import { faqs } from '@/content/faq';
import { planningCredit, planningPrice, prices, money, bundles, extraCommunity } from '@/content/pricing';
import { site } from '@/content/site';
export const icons = [MessagesSquare, PanelsTopLeft, UsersRound, Megaphone, ClipboardCheck, ChartNoAxesCombined, PhoneCall];
export function SolutionCards() {
  return <div className="solution-grid">{solutions.map((solution,i)=>{const Icon=icons[i];const price=prices[solution.slug];return <article className="solution-card" key={solution.slug}>
    <span className="icon-box"><Icon size={28} strokeWidth={1.6} aria-hidden="true" /></span><h3><a href={`/solutions/${solution.slug}`}>{solution.name}</a></h3>
    <dl><dt>The problem</dt><dd>{solution.problem}</dd><dt>What it does</dt><dd>{solution.does}</dd><dt>Why it matters</dt><dd>{solution.why}</dd></dl>
    <div className="card-bottom"><p className="price">{price ? <>{money(price.setup)} setup <span>· {money(price.monthly)}/month</span></> : 'Custom quote'}</p><p className="small">{solution.weeks ? `Ready in about ${solution.weeks} weeks` : 'Scope, timing and ongoing costs agreed before we build'}</p><a className="text-link" href={`/solutions/${solution.slug}`}>Explore this solution<span className="sr-only">: {solution.name}</span></a></div>
  </article>})}</div>;
}
export function BundleTable() {
  return <><table className="bundle-table"><caption>Prices for one community. The {money(planningPrice)} planning fee is credited toward any bundle signed within 30 days of receiving your software plan.</caption><thead><tr><th scope="col">Bundle</th><th scope="col">Includes</th><th scope="col">Setup</th><th scope="col">Monthly</th></tr></thead><tbody>{bundles.map(b=><tr key={b.name}><th scope="row">{b.name}</th><td>{b.includes}</td><td data-label="Setup">{money(b.setup)}</td><td data-label="Monthly">{money(b.monthly)}</td></tr>)}</tbody></table>
    <p className="table-note">More than one community? Each extra community under the same owner costs {extraCommunity.setupPercent}% of the setup and {extraCommunity.monthlyPercent}% of the monthly fee. Phone and texting fees are billed at cost.</p></>;
}
export function Credit() { return <div className="credit"><span className="credit-icon"><Check aria-hidden="true" size={24}/></span><p><strong>{planningCredit}</strong><span>Your planning session becomes part of your investment in the build.</span></p></div>; }
export function Support() {
  return <aside className="support-panel"><span className="icon-box"><MessagesSquare aria-hidden="true" /></span><div><p className="eyebrow">Help from a real team</p><h2>Monthly support, when you need it.</h2><p>Support whenever you need it by email at <a href={`mailto:${site.email}`}>{site.email}</a>, plus hosting, updates, fixes, small changes and a monthly check-in. Monthly plans are optional.</p></div></aside>;
}
export function FAQ({ compact = false }: { compact?: boolean }) {
  const render = (items: typeof faqs) => items.map(f=><details key={f.question}><summary>{f.question}<span className="faq-symbol" aria-hidden="true" /></summary><p>{f.answer}</p></details>);
  if (!compact) return <div className="faq-list">{render(faqs)}</div>;
  return <div><div className="faq-list">{render(faqs.filter((_, i)=>[0,1,2,4].includes(i)))}</div><details className="more-faq"><summary>More questions</summary><div className="faq-list">{render(faqs.filter((_,i)=>![0,1,2,4].includes(i)))}</div></details></div>;
}
