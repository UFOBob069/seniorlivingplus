import type { Metadata } from 'next';
import { Atkinson_Hyperlegible } from 'next/font/google';
import { Header, Footer, BookingDock } from '@/components/site-shell';
import { site } from '@/content/site';
import './globals.css';
import './refresh.css';
import './site-theme.css';
import './conversion.css';
const font = Atkinson_Hyperlegible({ subsets:['latin'], weight:['400','700'], display:'swap', fallback:['Arial','sans-serif'] });
export const metadata: Metadata = { metadataBase: new URL(site.url), title:{default:site.name,template:`%s | ${site.name}`}, description:'Custom software solutions that help senior living companies reduce repetitive work, connect systems and run more efficiently.', openGraph:{siteName:site.name,locale:'en_US',type:'website'}, twitter:{card:'summary_large_image'} };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" className={font.className}><body><a className="skip-link" href="#main">Skip to main content</a><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/><BookingDock/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:site.name,url:site.url,email:site.email,description:site.tagline})}} />
    {/* TODO: Add Vercel Analytics only if requested. */}
  </body></html>;
}
