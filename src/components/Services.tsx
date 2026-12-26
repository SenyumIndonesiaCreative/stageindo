import { useState } from 'react';
import { copy, t } from '../data/copy';
import { services } from '../data/services';
import { shows } from '../data/shows';
import type { Lang, Show } from '../data/types';
import { ArrowIcon, PlayIcon } from './Icons';
import { Picture } from './Picture';

/** The four things Stageindo delivers. The beam on the right shows the one in focus. */
export function Services({ lang, onPlay }: { lang: Lang; onPlay: (show: Show) => void }) {
  const [current, setCurrent] = useState(0);
  return (
    <section
      className="services"
      id="layanan"
      aria-labelledby="layanan-title"
      style={{ '--c': services[current].light } as React.CSSProperties}
    >
      <h2 className="heading services__heading" id="layanan-title" data-reveal>
        {t(copy.services.title, lang)}
      </h2>
      <ul className="services__list">
        {services.map((service, index) => {
          const { target } = service;
          const film = 'film' in target ? shows.find((show) => show.slug === target.film) : undefined;
          return (
            <li
              key={service.id}
              data-current={index === current || undefined}
              data-reveal
              onPointerEnter={() => setCurrent(index)}
              onFocus={() => setCurrent(index)}
              style={{ '--c': service.light } as React.CSSProperties}
            >
              <div className="services__inline">
                <Picture sources={service.picture.sources} alt={t(service.picture.alt, lang)} focus={service.picture.focus} />
              </div>
              <h3>{t(service.name, lang)}</h3>
              <p>{t(service.text, lang)}</p>
              {film ? (
                <button type="button" className="textlink" onClick={() => onPlay(film)}>
                  <PlayIcon />
                  {t(service.example, lang)}
                </button>
              ) : (
                <a className="textlink" href={'href' in target ? target.href : '#top'}>
                  <ArrowIcon />
                  {t(service.example, lang)}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      <div className="services__beam" aria-hidden="true">
        {services.map((service, index) => (
          <div key={service.id} data-current={index === current || undefined}>
            <Picture sources={service.picture.sources} alt="" focus={service.picture.focus} sizes="50vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
