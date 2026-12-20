'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/lib/routes';
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const suffix = pathname.replace(/^\/(en|sr-Latn)(?=\/|$)/, '');
  return <nav className="language-switch" aria-label={label}>
    <Link href={`/en${suffix}`} lang="en" hrefLang="en" aria-current={locale === 'en' ? 'page' : undefined}>EN<span className="sr-only"> — English</span></Link>
    <span aria-hidden="true">/</span>
    <Link href={`/sr-Latn${suffix}`} lang="sr-Latn" hrefLang="sr-Latn" aria-current={locale === 'sr-Latn' ? 'page' : undefined}>SR<span className="sr-only"> — Srpski</span></Link>
  </nav>;
}
