import Image from 'next/image';
import { FeeTabs } from './fee-tabs';
import type { Content } from '@/lib/content';
import type { Locale } from '@/lib/routes';
import { plainText, safeHref } from '@/lib/html';
import { RichText } from './rich-text';
import { ArrowUpRight, Check } from './icons';
import banks from '@/lib/correspondent-banks.json';

const labels = (locale: Locale) => locale === 'en' ? {
  rates: 'Participation fees', payment: 'Payment details', banks: 'Correspondent banks', conditions: 'Important fee conditions',
  night: 'Per person / night', email: 'Email reservations', website: 'Hotel website',
} : {
  rates: 'Kotizacije', payment: 'Podaci za uplatu', banks: 'Korespondentne banke', conditions: 'Važne napomene o kotizaciji',
  night: 'Po osobi / noć', email: 'Rezervacije e-mailom', website: 'Web stranica hotela',
};

export function FeesPage({content, locale}: {content: Content; locale: Locale}) {
  const fee = content.importantInfo.registrationFee, t = labels(locale);
  return <FeeTabs labels={[t.rates,t.payment]} fees={<div className="participation-page">
    <section aria-label={t.rates}>
      <div className="fee-cards">{fee.firstTable.body.map(({row}) => <article className="fee-card" key={row[0]}>
        <h3>{plainText(row[0])}</h3><dl>{row.slice(1).map((price,i) => <div key={i}>
          <dt>{plainText(fee.firstTable.thead[i+1])}</dt><dd><RichText html={price}/></dd>
        </div>)}</dl>
      </article>)}</div>
      <aside className="fee-conditions" aria-labelledby="fee-conditions-heading"><h3 id="fee-conditions-heading"><span className="fee-notice-icon" aria-hidden="true">!</span>{t.conditions}</h3>{Object.values(fee.firstTable.footer).map(text => <RichText key={text} html={text}/>)}</aside>
    </section>
    <section className="fee-inclusions" aria-labelledby="fee-inclusions-heading"><h2 id="fee-inclusions-heading">{fee.list.title}</h2><ul>{fee.list.items.map(item => <li key={item}><span className="inclusion-check"><Check size={18}/></span><span>{plainText(item).replace(/^\s*✓\s*/, '')}</span></li>)}</ul></section>
    <div className="notice-box fee-payment-notice"><RichText html={fee.alert}/></div>
    <aside className="notice-box fee-payment-notice"><RichText html={fee.text} preserveStrong/></aside>
  </div>} payment={<div className="participation-page">
    <section className="payment-section" aria-label={t.payment}>
      <div className="notice-box fee-payment-notice payment-intro"><RichText html={fee.heading}/><RichText html={fee.secondTable.firstRow}/></div>
      <dl className="payment-details">{fee.secondTable.body.map(({row},i) => <div key={i}><dt><RichText html={row[0]}/></dt><dd>{row.slice(1).map((value,j) => <RichText key={j} html={value}/>)}</dd></div>)}</dl>
      <div className="notice-box fee-payment-notice"><RichText html={fee.alert2}/></div>
      {locale === 'en' && <section className="payment-banks" aria-labelledby="correspondent-banks-heading"><h2 id="correspondent-banks-heading">{t.banks}</h2><div className="table-wrap" role="region" aria-label={t.banks} tabIndex={0}><table><thead><tr>{banks.headers.map((header,i) => <th key={i} scope="col">{plainText(header)}</th>)}</tr></thead><tbody>{banks.rows.map(({row},i) => <tr key={i}>{row.map((cell,j) => <td key={j}><RichText html={cell}/></td>)}</tr>)}</tbody></table></div></section>}
      {fee.alert3 && <div className="notice-box fee-payment-notice"><RichText html={fee.alert3}/></div>}
    </section>
  </div>}/>;
}

export function AccommodationPage({content, locale}: {content: Content; locale: Locale}) {
  const accommodation = content.importantInfo.accomodation, t = labels(locale);
  return <div className="participation-page">
    <div className="accommodation-intro"><RichText html={accommodation.text1}/></div>
    <div className="hotel-grid">{accommodation.hotels.map((hotel,i) => <article className="hotel-card" key={hotel.name} aria-labelledby={`hotel-${i}`}>
      <Image className="hotel-photo" src={`/assets/images/hotels/${hotel.img}.jpg`} width={1000} height={500} sizes="(max-width: 900px) 100vw, 520px" alt={hotel.name}/>
      <div className="hotel-body"><header><span className="hotel-location">{hotel.far}</span><h2 id={`hotel-${i}`}>{hotel.name}</h2></header>
        <p className="room-rate-label">{t.night}</p>
        <dl className="room-rates">{hotel.items.map(item => <div key={item.room}><dt>{item.room}</dt><dd><RichText html={item.price}/></dd></div>)}</dl>
        <div className="hotel-contact"><a className="button" href={safeHref(hotel.url)} target="_blank" rel="noopener noreferrer">{t.website}<ArrowUpRight size={16}/></a>
          <a className="button hotel-contact-secondary" href={`mailto:${hotel.email}`}>{hotel.email}</a><a className="button hotel-contact-secondary" href={`tel:${hotel.phone.replace(/[^+\d]/g,'')}`}>{accommodation.phone}: {hotel.phone}</a>
        </div>
      </div>
    </article>)}</div>
    <div className="notice-box"><RichText html={accommodation.tax}/></div>
  </div>;
}
