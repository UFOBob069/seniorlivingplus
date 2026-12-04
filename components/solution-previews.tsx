import { solutions } from '@/content/solutions';
import { money, prices } from '@/content/pricing';
import { icons } from './content-blocks';
const summaries = [
  'One list for your leads, a friendly text after a missed call, and an easier way to book a tour.',
  'A welcoming website with large text, clear information and simple tour booking.',
  'Reach opted-in staff with one text when a shift needs covering.',
  'Keep families in the loop with community news, newsletters and a private page.',
  'Keep staff due dates in one place, with reminders before renewals arrive.',
  'Bring occupancy, past-due balances and upcoming tours into one weekly view.',
  'A custom AI voice assistant for incoming calls, common questions, tour requests and handoffs to your team.',
];
export function SolutionPreviews() {
  return <div className="solution-preview-grid">{solutions.map((solution, index) => {
    const Icon = icons[index];
    const price = prices[solution.slug];
    return <article className={`solution-preview-card solution-tone-${index % 3}`} key={solution.slug}>
      <div className="solution-card-top"><span className="solution-art"><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span><span className="solution-category">{solution.slug === 'ai-answering-service' ? 'A helpful first response' : index < 2 ? 'Welcome families' : index < 4 ? 'Bring people together' : 'See the whole picture'}</span></div>
      <h3><a href={`/solutions/${solution.slug}`}>{solution.name}</a></h3><p className="solution-summary">{summaries[index]}</p>
      <div className="solution-preview-footer"><p>{price ? <><strong>{money(price.setup)}</strong> setup<span>{money(price.monthly)}/month · optional support</span></> : <><strong>Custom quote</strong><span>Built around your call flow and coverage needs</span></>}</p><a className="text-link" href={`/solutions/${solution.slug}`}>See how it works<span className="sr-only">: {solution.name}</span></a></div>
    </article>;
  })}</div>;
}
