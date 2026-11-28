import { site } from '@/content/site';
import { planningPrice, money } from '@/content/pricing';
export function BookingButton({ className = '', kind = 'intro' }: { className?: string; kind?: 'intro' | 'planning' }) {
  return <a className={`button ${className}`} href={kind === 'planning' ? site.planningBooking : site.booking}>{kind === 'planning' ? `Book a ${money(planningPrice)} session` : 'Book a free 15-minute intro call'}</a>;
}
