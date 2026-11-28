import type { MetadataRoute } from 'next';
import { solutions } from '@/content/solutions';
import { site } from '@/content/site';
export default function sitemap():MetadataRoute.Sitemap { return ['', '/pricing','/planning-session','/about','/contact','/privacy','/faq','/custom-software-for-senior-living','/senior-living-workflow-automation',...solutions.map(t=>`/solutions/${t.slug}`)].map(path=>({url:site.url+path,changeFrequency:'monthly',priority:path===''?1:0.7})); }
