import { useCallback, useEffect, useRef, useState } from 'react';
import stage1280 from '../assets/stage-1280.webp';
import stage2000 from '../assets/stage-2000.webp';
import stage3000 from '../assets/stage-3000.webp';
import { copy, t } from '../data/copy';
import { shows } from '../data/shows';
import type { Lang, Show } from '../data/types';
import { smooth, useCurtain, isLive } from '../lib/useCurtain';
import { ArrowIcon, PlayIcon } from './Icons';
import { Picture } from './Picture';
import { Rope } from './Rope';

/** Scroll lengths in screens: the opening, each show, and the screen that stays in view. */
const OPENING = 1.5;
const ACT = 1.2;
const LENGTH = OPENING + shows.length * ACT - 0.25;
const LAST = shows.length;

/** The scroll position, in screens, at which scene n stands fully open. */
const stop = (scene: number) => (scene === 0 ? 0.92 : OPENING + (scene - 1 + 0.55) * ACT);

function sceneAt(position: number): { scene: number; open: number } {
  if (position < OPENING) return { scene: 0, open: smooth(0.06, 0.78, position) * (1 - smooth(1.18, 1.44, position)) };
  const scene = Math.min(LAST, 1 + Math.floor((position - OPENING) / ACT));
  const q = (position - OPENING) / ACT - (scene - 1);
  return { scene, open: smooth(0.05, 0.36, q) * (scene === LAST ? 1 : 1 - smooth(0.78, 0.98, q)) };
}

interface Props {
  lang: Lang;
  onPlay: (show: Show) => void;
}

/** One stage, one velvet curtain. It opens on the first photo and closes between the eight shows. */
export function Theatre({ lang, onPlay }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [shown, setShown] = useState(0);
  const [closed, setClosed] = useState(true);
  /** The show whose name on the bill is under the mouse. */
  const [preview, setPreview] = useState<Show | null>(null);
  const current = useRef(0);
  const born = useRef(0);

  useCurtain(stage, canvas, (now, hand, time) => {
    const box = track.current!.getBoundingClientRect();
    const position = Math.max(0, -box.top / (box.height / (LENGTH + 1)));
    const { scene, open } = sceneAt(position);
    // The scenery only changes behind a closed curtain, however fast the page is scrolled.
    if (scene !== current.current && now.open < 0.035) {
      current.current = scene;
      setShown(scene);
    }
    const wanted = scene === current.current ? open : 0;
    setClosed(position < 0.25);
    stage.current!.style.setProperty('--open', now.open.toFixed(4));
    born.current ||= time;
    const arrival = smooth(500, 1500, time - born.current);
    const home = scene === 0 ? 0.56 : shows[scene - 1].split;
    const still = now.open < 0.03 && wanted < 0.03;
    return {
      open: wanted,
      split: still && hand.near ? Math.min(0.86, Math.max(0.22, hand.x)) : wanted > 0.03 ? home * 0.5 + now.split * 0.5 : home,
      peek: wanted > 0.6 ? 0 : arrival * (hand.near ? 0.13 : 0.045 + 0.018 * Math.sin(time / 900)),
    };
  });

  const goTo = useCallback((scene: number) => {
    const el = track.current;
    if (!el) return;
    if (!isLive()) {
      document.getElementById(scene === 0 ? 'top' : shows[scene - 1].slug)?.scrollIntoView();
      return;
    }
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight / (LENGTH + 1)) * stop(scene), behavior: 'instant' });
  }, []);

  // Links such as #westlife, anywhere on the page, lead to the show with its curtain open.
  useEffect(() => {
    const find = (hash: string | null) => shows.findIndex((show) => `#${show.slug}` === hash) + 1;
    const arrive = () => {
      const scene = find(window.location.hash);
      if (scene) requestAnimationFrame(() => goTo(scene));
    };
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const hash = (event.target as Element).closest?.('a[href^="#"]')?.getAttribute('href') ?? null;
      const scene = find(hash);
      if (!scene || !isLive()) return;
      event.preventDefault();
      window.history.replaceState(null, '', hash);
      goTo(scene);
    };
    arrive();
    window.addEventListener('hashchange', arrive);
    document.addEventListener('click', click);
    return () => {
      window.removeEventListener('hashchange', arrive);
      document.removeEventListener('click', click);
    };
  }, [goTo]);

  const pull = () => {
    if (shown === 0 && closed) goTo(0);
    else if (shown < LAST) goTo(shown + 1);
    else document.getElementById('foto')?.scrollIntoView({ behavior: 'smooth' });
  };
  const near = (scene: number) => Math.abs(scene - shown) <= 1;
  const [first, second] = copy.hero.lines[lang];

  return (
    <div className="theatre" id="top" ref={track} style={{ '--length': LENGTH + 1 } as React.CSSProperties} data-tone="stage">
      <div className="stage" ref={stage}>
        <canvas className="stage__curtain" ref={canvas} aria-hidden="true" />

        <header className="scene scene--first" data-on={shown === 0 || undefined}>
          <div className="scene__picture">
            <img
              className="picture"
              src={stage2000}
              srcSet={`${stage1280} 1280w, ${stage2000} 2000w, ${stage3000} 3000w`}
              sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
              width={3000}
              height={2000}
              alt={t(copy.hero.stageAlt, lang)}
              fetchPriority="high"
            />
          </div>
          <div className="scene__text">
            <h1 className="opening">
              <span className="opening__first">{first}</span> <span className="opening__second">{second}</span>
            </h1>
            <p className="scene__note">{t(copy.hero.text, lang)}</p>
            <a className="btn" href={`#${shows[0].slug}`}>
              {t(copy.hero.action, lang)}
            </a>
          </div>
        </header>

        <section id="acara" aria-label={t(copy.nav.shows, lang)}>
          {shows.map((show, index) => (
            <article
              key={show.slug}
              id={show.slug}
              className="scene"
              aria-labelledby={`${show.slug}-title`}
              data-on={shown === index + 1 || undefined}
              data-near={near(index + 1) || undefined}
            >
              <div className="scene__picture">
                <Picture {...show.picture} alt={t(show.picture.alt, lang)} />
              </div>
              <div className="scene__text">
                <h2 className="scene__name" id={`${show.slug}-title`} data-long={show.name.length > 11 || undefined}>
                  <span>{show.name}</span>
                </h2>
                <p className="scene__note">{t(show.text, lang)}</p>
                {show.film ? (
                  <button type="button" className="btn" onClick={() => onPlay(show)}>
                    <PlayIcon />
                    {t(copy.show.watch, lang)}
                  </button>
                ) : (
                  <a className="btn" href="#foto">
                    {t(copy.show.photos, lang)}
                    <ArrowIcon />
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>

        <nav className="bill" aria-label={t(copy.nav.shows, lang)}>
          {preview && (
            <span className="bill__preview" key={preview.slug} aria-hidden="true">
              <Picture {...preview.picture} alt="" sizes="280px" />
            </span>
          )}
          <ol onPointerLeave={() => setPreview(null)}>
            {shows.map((show, index) => (
              <li key={show.slug} onPointerEnter={(event) => event.pointerType === 'mouse' && setPreview(show)}>
                <a href={`#${show.slug}`} aria-current={shown === index + 1 || undefined}>
                  <span>{show.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <Rope
          label={t(shown === 0 && closed ? copy.rope.open : shown < LAST ? copy.rope.next : copy.rope.done, lang)}
          hint={t(copy.rope.hint, lang)}
          showHint={shown === 0 && closed}
          onPull={pull}
        />
      </div>
    </div>
  );
}
