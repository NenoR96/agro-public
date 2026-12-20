import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/routes';
import { getContent } from '@/lib/content';
import { siteUrl } from '@/lib/metadata';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import '../globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: 'AGROSYM 2026', template: '%s | AGROSYM 2026' },
  robots: { index: process.env.SITE_INDEXABLE === 'true', follow: process.env.SITE_INDEXABLE === 'true' },
  icons: { icon: '/assets/images/header/logo2026.png' },
};
export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{locale: string}> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = await getContent(locale);
  return <html lang={locale}><body><Header locale={locale} content={content}/><main id="main" tabIndex={-1}>{children}</main><Footer locale={locale} content={content}/></body></html>;
}
