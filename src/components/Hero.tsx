import { useEffect, useRef, useState } from 'react';
import { copy, t } from '../data/copy';
import { shows } from '../data/shows';
import type { Lang, Show } from '../data/types';
import { mod } from '../lib/motion';
import { createWave, type Wave } from '../lib/wave';
import { ArrowIcon, PlayIcon } from './Icons';
import { Picture } from './Picture';

export type OnPlay = (show: Show, from?: Element | null) => void;

/** The first screen: a sound wave made of the eight shows. */
export function Hero({ lang, onPlay }: { lang: Lang; onPlay: OnPlay }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const wave = useRef<Wave | null>(null);
  const play = useRef(onPlay);
  play.current = onPlay;
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const controls = createWave({
      canvas: canvas.current!,
      frame: frame.current!,
      pictures: shows.map((show) => show.picture),
      onChange: setIndex,
      onOpen: (at) => {
        if (shows[at].film) play.current(shows[at], frame.current);
        else document.getElementById('foto')?.scrollIntoView();
      },
    });
    wave.current = controls;
    setReady(true);
    return () => controls.destroy();
  }, []);

  const show = shows[index];
  const after = shows[mod(index + 1, shows.length)];
  return (
    <section className="hero" id="top" data-tone="light" data-ready={ready || undefined}>
      <div className="hero__head">
        <h1 className="hero__title">
          {copy.hero.lines[lang].map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <div className="hero__text">
          {copy.hero.text[lang].map((part) => (
            <p key={part}>{part}</p>
          ))}
        </div>
      </div>
      <div
        className="wave"
        role="group"
        aria-label={t(copy.hero.label, lang)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') wave.current?.go(1);
          if (event.key === 'ArrowLeft') wave.current?.go(-1);
        }}
      >
        <div className="wave__row">
          <div className="wave__frame" ref={frame}>
            <Picture {...shows[0].picture} alt={t(shows[0].picture.alt, lang)} sizes="60vw" eager />
          </div>
          <canvas ref={canvas} aria-hidden="true" />
        </div>
        <div className="wave__caption">
          <div className="wave__name" aria-live="polite">
            <p key={show.slug}>
              <strong>{show.name}</strong>
              <span>{t(show.where, lang)}</span>
            </p>
          </div>
          <div className="wave__moves">
            {show.film ? (
              <button type="button" className="btn" onClick={() => onPlay(show, frame.current)}>
                <PlayIcon />
                {t(copy.shows.watch, lang)}
              </button>
            ) : (
              <a className="btn" href="#foto">
                {t(copy.shows.photos, lang)}
              </a>
            )}
            <button type="button" className="round" onClick={() => wave.current?.go(-1)} aria-label={t(copy.hero.previous, lang)}>
              <ArrowIcon back />
            </button>
            <button
              type="button"
              className="round"
              onClick={() => wave.current?.go(1)}
              aria-label={`${t(copy.hero.next, lang)}: ${after.name}`}
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
