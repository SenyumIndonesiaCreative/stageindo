import { useCallback, useState } from 'react';
import { copy, t } from '../data/copy';
import type { Lang, Show } from '../data/types';
import { ArrowIcon, PauseIcon, PlayIcon } from './Icons';
import { LivePicture } from './LivePicture';
import { Picture } from './Picture';
import { Title } from './Title';

interface Props {
  show: Show;
  lang: Lang;
  /** True while this show is the one on screen. */
  on: boolean;
  /** False once the visitor has paused the moving pictures. */
  moving: boolean;
  onMoving: (moving: boolean) => void;
  onPlay: (show: Show) => void;
}

/** One show, one screen, one light. */
export function ShowPanel({ show, lang, on, moving, onMoving, onPlay }: Props) {
  const { pictures, film, layout, slug, live } = show;
  const [playing, setPlaying] = useState(false);
  const reportLive = useCallback((value: boolean) => setPlaying(value), []);

  // A show that the next one has covered still holds its button. Bring it back for the keyboard.
  const uncover = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.target.matches(':focus-visible')) return;
    const panels = [...document.querySelectorAll('[data-panel]')];
    const next = panels[panels.indexOf(event.currentTarget) + 1];
    if (next && next.getBoundingClientRect().top < window.innerHeight) {
      document.getElementById(slug)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  };

  return (
    <>
      <span className="anchor" id={slug} />
      <article
        className={`panel panel--${layout}`}
        data-panel
        data-lamp={show.lamp.x}
        style={{ '--c': show.light } as React.CSSProperties}
        aria-labelledby={`${slug}-title`}
        onFocus={uncover}
      >
        <div className="panel__pictures">
          {pictures.map((picture, index) => (
            <div className="panel__picture" key={picture.alt.id}>
              <Picture
                sources={picture.sources}
                alt={t(picture.alt, lang)}
                focus={picture.focus}
                focusNarrow={picture.focusNarrow}
                sizes={layout === 'split' ? '(min-width: 1024px) 44vw, 100vw' : '100vw'}
              />
              {live && index === 0 && film?.kind === 'youtube' && (
                <LivePicture youtubeId={film.id} start={live.start} on={on && moving} onLive={reportLive} />
              )}
            </div>
          ))}
        </div>
        <Title id={`${slug}-title`} className="panel__title" wide={show.title.wide} narrow={show.title.narrow} />
        <div className="panel__note">
          <p>{t(show.text, lang)}</p>
          <div className="panel__actions">
            {live && (playing || !moving) && (
              <button type="button" className="btn btn--panel panel__pause" onClick={() => onMoving(!moving)}>
                {moving ? <PauseIcon /> : <PlayIcon />}
                <span className="sr-only">{t(moving ? copy.show.pause : copy.show.resume, lang)}</span>
              </button>
            )}
            {film ? (
              <button type="button" className="btn btn--panel" onClick={() => onPlay(show)}>
                <PlayIcon />
                {t(copy.show.watch, lang)}
                <span className="sr-only">: {show.name}</span>
              </button>
            ) : (
              <a className="btn btn--panel" href="#foto">
                {t(copy.show.photos, lang)}
                <ArrowIcon />
              </a>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
