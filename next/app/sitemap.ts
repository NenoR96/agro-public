import type { MetadataRoute } from 'next';
import { locales, routes } from '@/lib/routes';
import { siteUrl } from '@/lib/metadata';
export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.SITE_INDEXABLE !== 'true') return [];
  return locales.flatMap(locale => ['',...Object.values(routes)].map(path=>({url:`${siteUrl()}/${locale}${path}`,alternates:{languages:{en:`${siteUrl()}/en${path}`,'sr-Latn':`${siteUrl()}/sr-Latn${path}`}}})));
}
