import type { Metadata } from 'next';
import type { Locale } from './routes';
export const siteUrl = () => process.env.SITE_URL || 'http://localhost:3000';
export function metadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const canonical = `/${locale}${path}`;
  return {
    title, description,
    alternates: { canonical, languages: { en: `/en${path}`, 'sr-Latn': `/sr-Latn${path}`, 'x-default': `/en${path}` } },
    openGraph: { title, description, url: canonical, siteName: 'AGROSYM', type: 'website',
      images: [{ url: '/assets/images/header/logo2026.png', width: 1652, height: 1022, alt: 'AGROSYM 2026' }] },
  };
}
