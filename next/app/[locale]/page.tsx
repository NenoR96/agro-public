import Link from 'next/link';
import { FacebookEmbed } from '@/components/facebook-embed';
import Image from 'next/image';
import { HomeSlideshow, TravelMap } from '@/components/home-media';
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/lib/routes';
import { getContent } from '@/lib/content';
import { metadata } from '@/lib/metadata';

export const generateStaticParams = () => locales.map(locale => ({ locale }));
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) return {};
  const c = await getContent(locale);
  return metadata(locale, '', `AGROSYM 2026 · ${c.navigation.header.heading}`, `${c.navigation.header.heading}. ${c.navigation.header.text1}.`);
}
export default async function Home({ params }: { params: Promise<{locale: string}> }) {
 const {locale}=await params; if(!isLocale(locale)) notFound();
 const c=await getContent(locale), href=(p:string)=>'/'+locale+p;
 return <div className="container classic-home"><HomeSlideshow label={c.navigation.header.heading}/><div className="home-tiles">{[[0,'andric.jpg','/visit/excursion'],[2,'hrana.jpg','/fair'],[1,'sarajevo.jpg','/visit/tourist-information']].map(([index,img,path])=><Link className="home-tile" href={href(String(path))} key={path}><Image src={'/assets/images/home/'+img} alt="" width={600} height={360}/><span>{c.home.carousel[Number(index)]}</span></Link>)}</div><div className="home-columns"><section><h1>{c.home.headers[0]}</h1><p>{c.home.body}</p></section><aside className="home-sidebar">{[[1,'/posters'],[2,'/visit/practical-information'],[4,'/sponsorship'],[3,'/gallery']].map(([index,path])=><Link href={href(String(path))} key={path}>{c.home.sidebar[Number(index)]}</Link>)}</aside></div><div className="home-columns home-map"><section><h2>{c.home.headers[1]}</h2><TravelMap label={c.home.headers[1]}/></section><aside><FacebookEmbed/></aside></div></div>;
}
