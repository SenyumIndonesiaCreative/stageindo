import { useState } from 'react';
import { copy, t } from '../data/copy';
import { services } from '../data/services';
import { site } from '../data/site';
import type { FittedTitle, Lang, ServiceId } from '../data/types';
import { Logo } from './Logo';
import { Title } from './Title';

const heading: Record<Lang, { wide: FittedTitle; narrow: FittedTitle }> = {
  id: {
    wide: { size: 14.2, lines: [{ text: 'Acaramu kapan?', width: 80 }] },
    narrow: { size: 23.5, lines: [{ text: 'Acaramu', width: 89 }, { text: 'kapan?', width: 115 }] },
  },
  en: {
    wide: { size: 11.4, lines: [{ text: 'When is your show?', width: 87 }] },
    narrow: { size: 22.6, lines: [{ text: 'When is', width: 114 }, { text: 'your show?', width: 74 }] },
  },
};

function longDate(value: string, lang: Lang): string {
  const date = new Date(`${value}T00:00:00`);
  if (!value || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/** Booking as a gig ticket: it prints as you type and leaves as a WhatsApp message. */
export function Ticket({ lang }: { lang: Lang }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [city, setCity] = useState('');
  const [needs, setNeeds] = useState<ServiceId[]>([]);
  const c = copy.ticket;

  const picked = services.filter((service) => needs.includes(service.id));
  const printedDate = longDate(date, lang);
  const line = (label: string, value: string) => (value ? `\n${label}: ${value}` : '');
  const message =
    t(c.message, lang) +
    line(t(c.name, lang), name.trim()) +
    line(t(c.date, lang), printedDate) +
    line(t(c.city, lang), city.trim()) +
    line(t(c.needs, lang), picked.map((service) => t(service.name, lang)).join(', '));
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

  const printed = name.trim() || t(c.stubName, lang);
  // Longer names print smaller, so any name stays on the ticket.
  const longest = Math.max(...printed.split(/\s+/).map((word) => word.length));
  const size = Math.min(24, 150 / Math.max(longest, 5), 62 / Math.sqrt(printed.length));

  return (
    <section className="booking" id="kontak" aria-labelledby="kontak-title">
      <Title id="kontak-title" className="booking__title" wide={heading[lang].wide} narrow={heading[lang].narrow} />
      <form
        className="ticket"
        action={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        data-reveal="travel"
        onSubmit={(event) => {
          event.preventDefault();
          window.open(href, '_blank', 'noopener');
        }}
      >
        <div className="ticket__stub">
          <p className="ticket__name" style={{ '--size': size } as React.CSSProperties} data-empty={!name.trim() || undefined}>
            {printed}
          </p>
          <p className="ticket__when">
            {printedDate || t(c.stubDate, lang)}, {city.trim() || t(c.stubCity, lang)}
          </p>
          <ul className="ticket__needs" aria-hidden="true">
            {picked.map((service) => (
              <li key={service.id} className="tape" style={{ background: service.light }}>
                {t(service.name, lang)}
              </li>
            ))}
          </ul>
          <p className="ticket__by">
            {t(c.stubBy, lang)} <Logo title="Stageindo" />
          </p>
        </div>
        <div className="ticket__form">
          <p className="ticket__text">{t(c.text, lang)}</p>
          <label className="field field--wide">
            <span>{t(c.name, lang)}</span>
            <input name="event" value={name} maxLength={60} autoComplete="off" onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>{t(c.date, lang)}</span>
            <input name="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="field">
            <span>{t(c.city, lang)}</span>
            <input name="city" value={city} maxLength={40} autoComplete="address-level2" onChange={(e) => setCity(e.target.value)} />
          </label>
          <fieldset className="needs">
            <legend>{t(c.needs, lang)}</legend>
            {services.map((service) => (
              <label key={service.id} style={{ '--c': service.light } as React.CSSProperties}>
                <input
                  type="checkbox"
                  name="needs"
                  value={service.id}
                  checked={needs.includes(service.id)}
                  onChange={(e) =>
                    setNeeds((list) => (e.target.checked ? [...list, service.id] : list.filter((id) => id !== service.id)))
                  }
                />
                <span>{t(service.name, lang)}</span>
              </label>
            ))}
          </fieldset>
          <button type="submit" className="btn btn--ink ticket__send">
            {t(c.send, lang)}
          </button>
        </div>
      </form>
    </section>
  );
}
