import { useRef } from 'react';
import { copy, t } from '../data/copy';
import { serviceName, services } from '../data/services';
import { shows } from '../data/shows';
import type { Lang } from '../data/types';
import { useOpenRow } from '../lib/useOpenRow';
import type { OnPlay } from './Hero';
import { ArrowIcon, PlayIcon } from './Icons';
import { Picture } from './Picture';

/** Four services as four words. A word parts and shows what it means. */
export function Services({ lang, onPlay }: { lang: Lang; onPlay: OnPlay }) {
  const list = useRef<HTMLUListElement>(null);
  const row = useOpenRow(list, 0);

  return (
    <section className="services" id="layanan" aria-labelledby="layanan-title" data-tone="dark">
      <h2 className="heading services__title" id="layanan-title">
        {t(copy.services.title, lang)}
      </h2>
      <ul ref={list}>
        {services.map((service, index) => {
          const { target } = service;
          const film = 'film' in target ? shows.find((show) => show.slug === target.film) : undefined;
          const [left, right] = service.parts[lang];
          return (
            <li key={service.id} className="service" {...row(index)}>
              <h3 className="service__word" aria-label={serviceName(service, lang)}>
                <span className="service__left" aria-hidden="true">
                  {left}
                  <span className="service__gap">
                    <Picture {...service.picture} alt="" sizes="30vw" eager />
                  </span>
                </span>
                <span className="service__right" aria-hidden="true">
                  {right}
                </span>
              </h3>
              <div className="service__text">
                <p>{t(service.text, lang)}</p>
                {film ? (
                  <button type="button" className="link" onClick={(event) => onPlay(film, event.currentTarget.closest('li')?.querySelector('.service__gap'))}>
                    <PlayIcon />
                    {t(service.example, lang)}
                  </button>
                ) : (
                  <a className="link" href={'href' in target ? target.href : '#top'}>
                    <ArrowIcon />
                    {t(service.example, lang)}
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
