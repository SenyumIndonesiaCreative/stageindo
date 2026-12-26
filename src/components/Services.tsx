import { useEffect, useRef, useState } from 'react';
import { copy, t } from '../data/copy';
import { serviceName, services } from '../data/services';
import { shows } from '../data/shows';
import type { Lang, Show } from '../data/types';
import { ArrowIcon, PlayIcon } from './Icons';
import { Picture } from './Picture';

/** Four services as four words. A word parts like a curtain and shows what it means. */
export function Services({ lang, onPlay }: { lang: Lang; onPlay: (show: Show) => void }) {
  const [open, setOpen] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  // Without a mouse, the word in the middle of the screen is the one that opens.
  useEffect(() => {
    if (window.matchMedia('(hover: hover)').matches) return;
    const rows = [...(list.current?.children ?? [])];
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setOpen(rows.indexOf(entry.target))),
      { rootMargin: '-46% 0px -46% 0px' },
    );
    rows.forEach((row) => watcher.observe(row));
    return () => watcher.disconnect();
  }, []);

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
            <li
              key={service.id}
              className="service"
              data-open={open === index || undefined}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(index)}
              onFocus={() => setOpen(index)}
            >
              <h3 className="service__word" aria-label={serviceName(service, lang)}>
                <span className="service__left" aria-hidden="true">
                  {left}
                  <span className="service__gap">
                    <Picture {...service.picture} alt="" sizes="30vw" />
                  </span>
                </span>
                <span className="service__right" aria-hidden="true">
                  {right}
                </span>
              </h3>
              <div className="service__text">
                <p>{t(service.text, lang)}</p>
                {film ? (
                  <button type="button" className="link" onClick={() => onPlay(film)}>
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
