import { notFound } from 'next/navigation';
import { isLocale, locales, pageKey, routes } from '@/lib/routes';
import { getContent, pageTitle } from '@/lib/content';
import { metadata } from '@/lib/metadata';
import { ContentPage } from '@/components/content-page';
import { Registration } from '@/components/registration';

export const generateStaticParams = () => locales.flatMap(locale => Object.values(routes).filter(path => path !== '/register').map(path => ({locale, slug: path.slice(1).split('/')})));
export async function generateMetadata({params}: {params: Promise<{locale: string; slug: string[]}>}) {
  const {locale, slug} = await params, path = '/'+slug.join('/'), key = pageKey(path);
  if (!isLocale(locale) || !key) return {};
  const c = await getContent(locale), title = pageTitle(c, key);
  return metadata(locale, path, title, `${title} · AGROSYM 2026. ${c.navigation.header.text1}.`);
}
export default async function Page({params}: {params: Promise<{locale: string; slug: string[]}>}) {
  const {locale, slug} = await params, key = pageKey('/'+slug.join('/'));
  if (!isLocale(locale) || !key) notFound();
  const c = await getContent(locale), title = pageTitle(c,key);
  return <><section className="page-hero"><div className="container"><h1>{title}</h1></div></section><div className="container page-layout"><div className="page-main">{key==='register' ? <Registration locale={locale} labels={c.importantInfo.registration}/> : <ContentPage locale={locale} content={c} page={key}/>}</div></div></>;
}
