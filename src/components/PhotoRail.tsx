import { useEffect, useRef } from 'react';
import { copy, t } from '../data/copy';
import { photos } from '../data/photos';
import type { Lang } from '../data/types';
import { isLive } from '../lib/useCurtain';
import { ArrowIcon } from './Icons';
import { Picture } from './Picture';

/** Height of each print and length of its cord, as shares of the rail's height. */
const HANG = [
  [0.62, 0.12], [0.76, 0.07], [0.5, 0.24], [0.64, 0.1], [0.54, 0.16], [0.66, 0.08],
  [0.5, 0.26], [0.78, 0.06], [0.58, 0.14], [0.52, 0.22], [0.66, 0.09], [0.6, 0.15],
];

/** Twelve prints on a rail. They swing when the rail moves, each at its own pace. */
export function PhotoRail({ lang, onOpen }: { lang: Lang; onOpen: (index: number) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const kick = useRef<(index: number, force: number) => void>(() => {});
  const drag = useRef({ on: false, x: 0, from: 0, speed: 0, moved: false });

  useEffect(() => {
    const el = rail.current;
    if (!el || !isLive()) return;
    const prints = [...el.querySelectorAll<HTMLElement>('.print')];
    const angle = prints.map(() => 0);
    const speed = prints.map(() => 0);
    let frame = 0;
    let last = 0;
    let left = el.scrollLeft;
    const step = (time: number) => {
      frame = requestAnimationFrame(step);
      const dt = Math.min(0.03, last ? (time - last) / 1000 : 0.016);
      last = time;
      const d = drag.current;
      if (!d.on && Math.abs(d.speed) > 0.2) {
        el.scrollLeft -= d.speed;
        d.speed *= Math.exp(-3.4 * dt);
      }
      const moved = el.scrollLeft - left;
      left = el.scrollLeft;
      prints.forEach((print, i) => {
        const pace = 15 + ((i * 7) % 5) * 2.4;
        const breeze = Math.sin(time / 1400 + i * 1.9) * 2.2;
        speed[i] += (-pace * angle[i] - 1.5 * speed[i] + breeze) * dt + Math.max(-40, Math.min(40, moved)) * 0.2;
        angle[i] = Math.max(-13, Math.min(13, angle[i] + speed[i] * dt));
        print.style.transform = `rotate(${angle[i].toFixed(3)}deg)`;
      });
    };
    kick.current = (index, force) => {
      speed[index] += force;
    };
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      left = el.scrollLeft;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    watcher.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
    };
  }, []);

  const slide = (by: number) => {
    const el = rail.current;
    el?.scrollBy({ left: by * el.clientWidth * 0.7, behavior: isLive() ? 'smooth' : 'instant' });
  };

  return (
    <section className="photos" id="foto" aria-labelledby="foto-title" data-tone="light">
      <div className="photos__head">
        <h2 className="heading" id="foto-title">
          {t(copy.rail.title, lang)}
        </h2>
        <div className="photos__moves">
          <button type="button" className="round" onClick={() => slide(-1)} aria-label={t(copy.rail.previous, lang)}>
            <ArrowIcon back />
          </button>
          <button type="button" className="round" onClick={() => slide(1)} aria-label={t(copy.rail.next, lang)}>
            <ArrowIcon />
          </button>
        </div>
      </div>
      <div
        className="rail"
        ref={rail}
        role="group"
        aria-label={t(copy.rail.label, lang)}
        onPointerDown={(event) => {
          if (event.pointerType !== 'mouse' || event.button !== 0) return;
          drag.current = { on: true, x: event.clientX, from: event.clientX, speed: 0, moved: false };
        }}
        onPointerMove={(event) => {
          const d = drag.current;
          if (!d.on) return;
          if (!event.buttons) {
            d.on = false;
            return;
          }
          if (Math.abs(event.clientX - d.from) > 6) d.moved = true;
          d.speed = event.clientX - d.x;
          d.x = event.clientX;
          event.currentTarget.scrollLeft -= d.speed;
        }}
        onPointerUp={() => (drag.current.on = false)}
        onPointerLeave={() => (drag.current.on = false)}
        onClickCapture={(event) => {
          if (!drag.current.moved) return;
          event.preventDefault();
          event.stopPropagation();
          drag.current.moved = false;
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        <ul className="rail__list">
          {photos.map((photo, index) => (
            <li
              key={photo.id}
              className="print"
              style={{ '--h': HANG[index % HANG.length][0], '--cord': HANG[index % HANG.length][1], '--ratio': photo.ratio } as React.CSSProperties}
              onPointerEnter={(event) => kick.current(index, event.movementX > 0 ? -9 : 9)}
            >
              <svg className="print__cord" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 100L50 0L96 100" />
              </svg>
              <button type="button" onClick={() => onOpen(index)}>
                <Picture sources={[{ kind: 'drive', id: photo.id }]} alt={t(photo.alt, lang)} sizes="(max-width: 767px) 80vw, 45vw" />
                <span className="sr-only">{t(copy.rail.open, lang)}</span>
              </button>
              <p>{t(photo.caption, lang)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
