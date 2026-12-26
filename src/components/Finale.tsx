import { useRef, useState } from 'react';
import { copy, t } from '../data/copy';
import { photos } from '../data/photos';
import { serviceName, services } from '../data/services';
import { site } from '../data/site';
import type { Lang, ServiceId } from '../data/types';
import { smooth, useCurtain } from '../lib/useCurtain';
import { Logo } from './Logo';
import { Picture } from './Picture';

const [hall] = photos;

function longDate(value: string, lang: Lang): string {
  const date = new Date(`${value}T00:00:00`);
  if (!value || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

/** The curtain falls on the last photo, and the booking form stands in front of it. */
export function Finale({ lang, other }: { lang: Lang; other: { lang: Lang; href: string } }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [missing, setMissing] = useState(false);
  const [date, setDate] = useState('');
  const [city, setCity] = useState('');
  const [needs, setNeeds] = useState<ServiceId[]>([]);
  const c = copy.booking;
  const f = copy.footer;

  useCurtain(section, canvas, () => {
    const position = -section.current!.getBoundingClientRect().top / window.innerHeight;
    return { open: 1 - smooth(0.02, 0.52, position), split: 0.5, peek: 0 };
  });

  const send = () => {
    if (!name.trim()) {
      setMissing(true);
      nameField.current?.focus();
      return;
    }
    const line = (label: string, value: string) => (value ? `\n${label}: ${value}` : '');
    const picked = services.filter((service) => needs.includes(service.id)).map((service) => serviceName(service, lang));
    const message =
      t(c.message, lang) +
      line(t(c.name, lang), name.trim()) +
      line(t(c.date, lang), longDate(date, lang)) +
      line(t(c.city, lang), city.trim()) +
      line(t(c.needs, lang), picked.join(', '));
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  };

  return (
    <section className="finale" ref={section} data-tone="finale" aria-labelledby="kontak-title">
      <div className="finale__stage" aria-hidden="true">
        <Picture sources={[{ kind: 'drive', id: hall.id }]} alt="" focus="50% 40%" />
        <canvas ref={canvas} />
      </div>
      <div className="finale__front">
        <div className="booking" id="kontak">
          <div>
            <h2 className="booking__title" id="kontak-title">
              {t(c.title, lang)}
            </h2>
            <p className="booking__text">{t(c.text, lang)}</p>
          </div>
          <form
            className="form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
          >
            <label className="field field--wide">
              <span>{t(c.name, lang)}</span>
              <input
                ref={nameField}
                name="event"
                value={name}
                maxLength={60}
                autoComplete="off"
                required
                aria-invalid={missing || undefined}
                aria-describedby={missing ? 'event-missing' : undefined}
                onChange={(event) => {
                  setName(event.target.value);
                  setMissing(false);
                }}
              />
              {missing && (
                <small id="event-missing" role="alert">
                  {t(c.nameMissing, lang)}
                </small>
              )}
            </label>
            <label className="field">
              <span>{t(c.date, lang)}</span>
              <input name="date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </label>
            <label className="field">
              <span>{t(c.city, lang)}</span>
              <input name="city" value={city} maxLength={40} autoComplete="address-level2" onChange={(event) => setCity(event.target.value)} />
            </label>
            <fieldset className="needs">
              <legend>{t(c.needs, lang)}</legend>
              {services.map((service) => (
                <label key={service.id}>
                  <input
                    type="checkbox"
                    name="needs"
                    value={service.id}
                    checked={needs.includes(service.id)}
                    onChange={(event) =>
                      setNeeds((list) => (event.target.checked ? [...list, service.id] : list.filter((id) => id !== service.id)))
                    }
                  />
                  <span>{serviceName(service, lang)}</span>
                </label>
              ))}
            </fieldset>
            <button type="submit" className="btn form__send">
              {t(c.send, lang)}
            </button>
          </form>
        </div>

        <footer className="footer">
          <h2 className="sr-only">{t(f.title, lang)}</h2>
          <Logo className="footer__logo" />
          <ul className="footer__contacts">
            <li>
              <a className="link" href={`https://wa.me/${site.whatsapp}`}>
                {site.whatsappLabel}
              </a>
            </li>
            <li>
              <a className="link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="link" href={site.instagram}>
                Instagram @stageindo
              </a>
            </li>
          </ul>
          <div className="footer__meta">
            <p>
              {t(f.family, lang)}: <a className="link" href={site.adsFilming}>Ads Filming</a>,{' '}
              <a className="link" href={site.senyumLabs}>Senyum Labs</a>
            </p>
            <p>
              <a className="link" href={other.href} hrefLang={other.lang} lang={other.lang}>
                {t(copy.nav.switch, lang)}
              </a>
            </p>
            <p>© 2026 Senyum Indonesia Creative, Yogyakarta</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
