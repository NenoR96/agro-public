import type { Content } from '@/lib/content';
import { plainText } from '@/lib/html';
import { Mail, Phone, MapPin, FileText } from './icons';
import { RichText } from './rich-text';

export function ContactPage({ content }: { content: Content }) {
  return <div className="contact-page">
    <p className="contact-intro">{content.contact.text}</p>
    {content.contact.contacts.map((contact, index) => <section className="contact-card" key={contact.name} aria-labelledby={`contact-name-${index}`}>
      <header className="contact-person">
        <span className="contact-person-icon"><Mail size={28}/></span>
        <h2 id={`contact-name-${index}`}>{contact.name}</h2>
        <RichText html={contact.position}/>
      </header>
      <dl className="contact-details">{contact.items.map(item => {
        const value = plainText(item.value);
        const phone = item.icon === 'fa-phone' ? value.match(/^\s*(\+?[\d][\d\s().-]*\d)/)?.[1]?.trim() : undefined;
        const note = phone ? value.slice(value.indexOf(phone) + phone.length).trim() : '';
        const Icon = item.icon === 'fa-envelope' ? Mail : item.icon === 'fa-phone' ? Phone : item.icon === 'fa-home' ? MapPin : FileText;
        return <div className="contact-detail" key={item.name}>
          <dt><Icon size={19}/><span>{item.name}</span></dt>
          <dd>{item.icon === 'fa-envelope'
            ? <a className="contact-action" href={`mailto:${value}`}>{value}</a>
            : phone ? <><a className="contact-action" href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>{note && <span className="contact-note">{note}</span>}</>
            : <RichText html={item.value}/>}</dd>
        </div>;
      })}</dl>
    </section>)}
  </div>;
}
