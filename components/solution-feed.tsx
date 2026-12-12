import { ArrowUpRight, PhoneCall, MessagesSquare, UsersRound, PanelsTopLeft, Megaphone, ClipboardCheck, ChartNoAxesCombined, Check, CalendarDays } from 'lucide-react';

const stories = [
  { slug: 'ai-answering-service', label: 'AI answering', title: 'A friendly hello. Even after hours.', caption: 'Custom call flows, helpful answers and handoffs to your team.', Icon: PhoneCall, tone: 'peach', kind: 'voice' },
  { slug: 'inquiry-tracker', label: 'Inquiry tracking', title: 'Keep the conversation moving.', caption: 'Every family inquiry. One clear next step.', Icon: MessagesSquare, tone: 'mint', kind: 'inquiry' },
  { slug: 'staffing-callouts', label: 'Shift coverage', title: 'Less calling around. More clarity.', caption: 'Reach opted-in staff and coordinate open shifts.', Icon: UsersRound, tone: 'lavender', kind: 'shift' },
  { slug: 'website', label: 'Websites', title: 'Make a lovely first impression.', caption: 'Clear information and an easier way to request a tour.', Icon: PanelsTopLeft, tone: 'sand', kind: 'website' },
  { slug: 'family-updates', label: 'Family updates', title: 'Keep families in the loop.', caption: 'Community news and everyday moments, all in one place.', Icon: Megaphone, tone: 'peach', kind: 'family' },
  { slug: 'compliance-tracker', label: 'Staff reminders', title: 'Stay a step ahead of due dates.', caption: 'Staff training and renewal reminders in one shared view.', Icon: ClipboardCheck, tone: 'mint', kind: 'reminders' },
  { slug: 'owner-dashboard', label: 'Owner dashboard', title: 'See the day. Skip the digging.', caption: 'Your key operational numbers, brought together.', Icon: ChartNoAxesCombined, tone: 'lavender', kind: 'dashboard' },
];

function MiniScene({kind}: {kind:string}) {
  return <div className={`mini-scene scene-${kind}`} aria-hidden="true">
    {kind==='voice' && <><div className="voice-disc"><PhoneCall size={32}/></div><div className="voice-wave">{[16,30,46,28,54,36,22,42,18].map((height,i)=><i key={i} style={{height}}/>)}</div><div className="scene-pill"><span className="scene-dot"/> How can I help?</div></>}
    {kind==='inquiry' && <div className="mini-window"><div className="mini-window-top"><MessagesSquare size={22}/> Next up</div><div className="mini-task"><span className="mini-avatar">MF</span><div><strong>Morgan family</strong><span>Tour requested</span></div></div><div className="scene-pill"><CalendarDays size={18}/> Follow-up assigned <Check size={18}/></div></div>}
    {kind==='shift' && <><div className="scene-bubble">Evening shift available</div><div className="scene-bubble reply">I can help <Check size={20}/></div><div className="scene-pill"><UsersRound size={20}/> Ready for manager review</div></>}
    {kind==='website' && <div className="mini-window mini-web"><div className="mini-browser"><i/><i/><i/></div><div className="mini-web-art"><span/><span/><span/></div><strong>A place to feel at home.</strong><span className="mini-yellow">Plan a visit <ArrowUpRight size={18}/></span></div>}
    {kind==='family' && <div className="mini-window"><div className="mini-window-top"><Megaphone size={22}/> Around the community</div><div className="mini-calendar"><span>FRI<strong>12</strong></span><div><strong>Garden afternoon</strong><span>A little fresh air, together.</span></div></div><div className="scene-pill"><Check size={18}/> Update ready to share</div></div>}
    {kind==='reminders' && <div className="mini-window"><div className="mini-window-top"><ClipboardCheck size={22}/> Coming up</div><div className="mini-check"><Check size={19}/> Training complete</div><div className="mini-check"><CalendarDays size={19}/> Renewal in 30 days</div><div className="scene-pill">A reminder, right on time.</div></div>}
    {kind==='dashboard' && <div className="mini-window"><div className="mini-window-top"><ChartNoAxesCombined size={22}/> Your weekly view</div><div className="mini-bars">{[42,68,54,82,64,94].map((h,i)=><i key={i} style={{height:h}}/>)}</div><div className="mini-legend"><span>Occupancy</span><span>Tours</span></div></div>}
  </div>;
}

export function SolutionFeed() {
  return <section className="feed-solutions" id="solutions" aria-labelledby="feed-heading">
    <div className="wrap"><div className="feed-heading"><div><p className="eyebrow">Made for your community</p><h2 id="feed-heading">See what’s possible.</h2></div><a className="text-link" href="/pricing">All prices <ArrowUpRight size={20} aria-hidden="true"/></a></div>
      <div className="service-feed">
        {stories.map(({slug,label,title,caption,Icon,tone,kind},index)=><article className="feed-post" key={slug} aria-label={`${label}, solution ${index+1} of ${stories.length}`}><div className={`post-picture tone-${tone}`}><div className="post-label"><Icon size={20} aria-hidden="true"/>{label}</div><MiniScene kind={kind}/><span className="post-example">Concept preview</span></div><div className="post-caption"><h3><a href={`/solutions/${slug}`}>{title}</a></h3><p>{caption}</p><a className="post-open" href={`/solutions/${slug}`} aria-label={`Learn more about ${label}`}>Learn more <ArrowUpRight size={21} aria-hidden="true"/></a></div></article>)}
      </div>
      <p className="feed-fiction">Illustrative concepts, not live activity.</p>
    </div>
  </section>;
}
