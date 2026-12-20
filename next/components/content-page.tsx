import Image from 'next/image';
import { ContactPage } from './contact-page';
import type { ReactNode } from 'react';
import { RichText } from './rich-text';
import { FileText, ArrowUpRight } from './icons';
import { assetUrl, documentUrl, pageTitle, type Content } from '@/lib/content';
import type { Locale, PageKey } from '@/lib/routes';
import { ui } from '@/lib/ui';
import { plainText, safeHref } from '@/lib/html';
import { FeesPage, AccommodationPage } from './participation-pages';

function Documents({items}: {items: {title: string; pdf: string; icon?: string}[]}) {
  return <ul className="document-list">{items.map(item => <li key={item.pdf}><a href={documentUrl(item.pdf)}><span className="document-label">{item.icon && <Image className="document-flag" src={`/assets/images/flags/${item.icon}.png`} width={24} height={24} alt=""/>}{item.title}</span><span className="document-format"><FileText size={18}/><small>PDF</small></span></a></li>)}</ul>;
}
function TableRegion({children, label}: {children: ReactNode; label: string}) {
  return <div className="table-wrap" role="region" aria-label={label} tabIndex={0}>{children}</div>;
}
function Rows({ rows }: { rows: {row: string[]}[] }) {
  return <tbody>{rows.map((item, i) => <tr key={i}>{item.row.map((cell, j) => <td key={j}><RichText html={cell}/></td>)}</tr>)}</tbody>;
}
export function ContentPage({page, content: c, locale}: {page: PageKey; content: Content; locale: Locale}) {
  const t = ui(locale);
  switch (page) {
    case 'symposium': return <><Image src="/assets/images/venue/Vucko_1.jpg" width={1200} height={700} className="content-image" alt="Hotel Vučko, Jahorina"/><aside className="notice-box fee-payment-notice venue-notice"><RichText html={c.symposium.text}/></aside><div className="image-grid">{[2,3,4,5].map(n => <Image key={n} src={`/assets/images/venue/Vucko_${n}.jpg`} width={600} height={450} alt={`Hotel Vučko · ${n}`}/>)}</div></>;
    case 'topics': return <>{c.about.topics.map((topic, i) => <section className="content-section" id={`topic-${i+1}`} key={topic.heading}><span className="eyebrow">0{i+1}</span><h2>{topic.heading}</h2><RichText html={topic.topic}/></section>)}<RichText html={c.about.topicsAlert}/></>;
    case 'programme': return <>{c.about.programme.map(day => <section className="schedule" key={day.day}><h2>{day.day}</h2>{day.events.map((event, i) => <div className="schedule-row" key={i}><time>{event.time}</time><RichText html={event.action}/></div>)}</section>)}</>;
    case 'speakers': return <>{c.about.speakers.list.map(speaker => <section className="speaker-card keynote-card" key={speaker.title}><div className="speaker-image"><Image src={assetUrl(speaker.imgUrl)} alt={speaker.title} fill sizes="(max-width: 600px) 240px, 220px"/></div><div><h2>{speaker.title}</h2><p className="speaker-institution">{speaker.institution}</p><span className="eyebrow">{c.about.speakers.papersTitle}</span><RichText html={speaker.paper}/></div></section>)}</>;
    case 'organizers': return <><div className="organizer-row">{c.about.organizers.map(org => <a href={safeHref(org.url)} key={org.heading}><Image src={assetUrl(org.imgUrl)} width={100} height={100} alt=""/><span>{org.heading}</span></a>)}</div><section className="content-section"><h2>{c.about.collaboratorsText}</h2><div className="organizer-row">{c.about.collaborators.map((org,i)=><a href={safeHref(org.url)} key={i}><Image src={assetUrl(org.imgUrl)} width={100} height={100} alt=""/><span>{org.heading}</span></a>)}</div></section></>;
    case 'committees': return <>{c.about.committees.map(group => <details className="accordion" key={group.heading}><summary>{group.heading}</summary><div className="people-grid">{group.people.map((person, i) => <div key={i}><h3>{person.title}</h3><RichText html={person.text}/></div>)}</div></details>)}</>;
    case 'dates': return <>{c.importantInfo.dates.map((date, i) => <section className="content-section" key={date.title}><span className="eyebrow">0{i+1} · {date.date}</span><h2>{date.title}</h2></section>)}</>;
    case 'instructions': return <Documents items={c.importantInfo.instructions}/>;
    case 'papers': return <Documents items={c.importantInfo.papers}/>;
    case 'archive': return <ul className="document-list">{c.archive.map(item => <li key={item.url}><a href={item.url.startsWith('http') ? safeHref(item.url) : documentUrl(item.url+'.pdf')}><span>{item.heading}</span><ArrowUpRight size={18}/></a></li>)}</ul>;
    case 'contact': return <ContactPage content={c}/>;
    case 'fees': return <FeesPage content={c} locale={locale}/>;
    case 'accommodation': return <AccommodationPage content={c} locale={locale}/>;
    case 'practical': return <>{c.sidebar.practicalInfo.map((item, i) => <details className="accordion" key={i}><summary>{item.title}</summary><div>{'items' in item && item.items?.map((text, n) => <RichText key={n} html={text}/>)}<RichText html={item.text}/></div></details>)}</>;
    case 'fair': return <><h2>{c.sidebar.fair.heading}</h2><RichText html={c.sidebar.fair.text}/><Image className="content-image" src="/assets/images/home/hrana.jpg" width={1000} height={600} alt={c.home.carousel[2]}/></>;
    case 'excursion': { const e = c.sidebar.excursion; return <><RichText html={e.text1}/>{e.destinations.map(item => <section className="content-section" key={item.title}><Image className="content-image" src={`/assets/images/excursion/${item.imgURL}`} width={1000} height={600} alt={item.title}/><h2>{item.title}</h2>{item.text && <RichText html={item.text}/>}</section>)}<section className="content-section"><h2>{e.mainExcursion}</h2><RichText html={e.price}/><RichText html={e.info}/><RichText html={e.contains}/><Image className="content-image" src="/assets/images/excursion/sarajevo_main.jpg" width={1000} height={600} alt="Sarajevo"/><h2>{e.heading}</h2><RichText html={e.text}/></section></>; }
    case 'sponsorship': return <><RichText html={c.sidebar.sponsorship.text}/><div className="notice-box"><RichText html={c.sidebar.sponsorship.alert}/></div><RichText html={c.sidebar.sponsorship.terms.heading}/>{locale==='sr-Latn' ? c.sidebar.sponsorship.terms.items.map(item=><section className="content-section" key={item.title}><h2>{item.title}</h2><RichText html={item.text}/></section>) : <TableRegion label={pageTitle(c,page)}><table><caption>{c.sidebar.sponsorship.table.firstRow}</caption><Rows rows={c.sidebar.sponsorship.table.body}/></table></TableRegion>}<RichText html={c.sidebar.sponsorship.terms.text}/></>;
    case 'posters': { const ranges = [[1,103],[104,186],[187,218],[219,278],[279,330],[331,373],[374,428]]; return <>{c.sidebar.poster.items.map((item, i) => <details key={item.index} className="accordion"><summary>{item.heading}</summary><div className="poster-grid">{Array.from({length:ranges[i][1]-ranges[i][0]+1},(_,n)=>n+ranges[i][0]).map(n => <a href={documentUrl(`P-${n}.pdf`, 'poster')} key={n}>P-{n}</a>)}</div></details>)}</>; }
    case 'tourism': return <><div className="image-grid">{['KJHuEPVKdCY','p0K55JOfmqs','VcKtbjCEeEw','pnGpMhJ11eU'].map((id,i)=><iframe key={id} src={`https://www.youtube-nocookie.com/embed/${id}`} title={`${c.home.carousel[1]} · ${i+1}`} loading="lazy" allowFullScreen style={{width:'100%',aspectRatio:'16/9',border:0}}/>)}</div></>;
    case 'gallery': return <><div className="image-grid">{['3wTa8tdax8A','QxNV8rf5Ezg','Y6i3JAOVuF4','0sJ8Ui6Slv0','0wY1L9EmBNU','Ia0HlABeEXo'].map((id,i)=><iframe key={id} src={`https://www.youtube-nocookie.com/embed/${id}`} title={`AGROSYM · ${i+1}`} loading="lazy" allowFullScreen style={{width:'100%',aspectRatio:'16/9',border:0}}/>)}</div></>;
    default: return null;
  }
}
