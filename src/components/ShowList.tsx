import { useRef } from 'react';
import { copy, t } from '../data/copy';
import { shows } from '../data/shows';
import type { Lang } from '../data/types';
import { useOpenRow } from '../lib/useOpenRow';
import type { OnPlay } from './Hero';
import { ArrowIcon, PlayIcon } from './Icons';
import { Picture } from './Picture';

/** All eight shows at the same size. A row widens its name and opens its picture. */
export function ShowList({ lang, onPlay }: { lang: Lang; onPlay: OnPlay }) {
  const list = useRef<HTMLUListElement>(null);
  const row = useOpenRow(list, null);
  return (
    <section className="shows" id="acara" data-tone="light" aria-labelledby="acara-title">
      <h2 className="heading" id="acara-title">
        {t(copy.shows.title, lang)}
      </h2>
      <ul ref={list}>
        {shows.map((show, index) => {
          const inside = (
            <>
              <span className="show__name">{show.name}</span>
              <span className="show__picture">
                <Picture {...show.picture} alt={t(show.picture.alt, lang)} sizes="(max-width: 899px) 100vw, 300px" />
              </span>
            </>
          );
          return (
            <li key={show.slug} id={show.slug} className="show" {...row(index)}>
              {show.film ? (
                <button type="button" className="show__open" onClick={(event) => onPlay(show, event.currentTarget.querySelector('.show__picture'))}>
                  {inside}
                  <span className="sr-only">{t(copy.shows.watch, lang)}</span>
                </button>
              ) : (
                <a className="show__open" href="#foto">
                  {inside}
                  <span className="sr-only">{t(copy.shows.photos, lang)}</span>
                </a>
              )}
              <p className="show__text">{t(show.text, lang)}</p>
              <span className="show__mark" aria-hidden="true">
                {show.film ? <PlayIcon /> : <ArrowIcon />}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
