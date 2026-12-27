import { useLayoutEffect, useRef, useState } from 'react';
import { copy, t } from '../data/copy';
import { photos } from '../data/photos';
import type { Lang } from '../data/types';
import { isCalm } from '../lib/motion';
import { Picture } from './Picture';

const useBrowserLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect;

/** Twelve photos on one table. A slider steps back until all of them fit, or right up close. */
export function Photos({ lang, onOpen }: { lang: Lang; onOpen: (index: number, from: Element) => void }) {
  const [distance, setDistance] = useState(1);
  const list = useRef<HTMLUListElement>(null);
  const before = useRef<DOMRect[] | null>(null);
  const c = copy.photos;

  const cells = () => [...(list.current?.querySelectorAll<HTMLElement>('.photo') ?? [])];
  const step = (next: number) => {
    before.current = cells().map((cell) => cell.getBoundingClientRect());
    setDistance(next);
  };

  // The photos travel from their old places to their new ones.
  useBrowserLayoutEffect(() => {
    const from = before.current;
    before.current = null;
    if (!from || isCalm()) return;
    cells().forEach((cell, index) => {
      const to = cell.getBoundingClientRect();
      const was = from[index];
      cell.animate(
        [
          { transformOrigin: '0 0', transform: `translate(${was.left - to.left}px, ${was.top - to.top}px) scale(${was.width / to.width})` },
          { transformOrigin: '0 0', transform: 'none' },
        ],
        { duration: 900, delay: index * 12, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
      );
    });
  }, [distance]);

  return (
    <section className="photos" id="foto" data-tone="dark" aria-labelledby="foto-title">
      <div className="photos__head">
        <div>
          <h2 className="heading" id="foto-title">
            {t(c.title, lang)}
          </h2>
          <p className="muted">{t(c.text, lang)}</p>
        </div>
        <label className="zoom">
          <span className="sr-only">{t(c.zoom, lang)}</span>
          <span aria-hidden="true">{t(c.far, lang)}</span>
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={distance}
            aria-valuetext={c.steps[lang][distance]}
            onChange={(event) => step(Number(event.target.value))}
          />
          <span aria-hidden="true">{t(c.near, lang)}</span>
        </label>
      </div>
      <ul className="prints" ref={list} data-distance={distance}>
        {photos.map((photo, index) => (
          <li key={photo.id} className="photo" style={{ '--ratio': photo.ratio } as React.CSSProperties}>
            <button type="button" onClick={(event) => onOpen(index, event.currentTarget)}>
              <Picture sources={[{ kind: 'drive', id: photo.id }]} alt={t(photo.alt, lang)} sizes={['30vw', '45vw', '90vw'][distance]} />
              <span className="sr-only">{t(c.open, lang)}</span>
            </button>
            <p>{t(photo.caption, lang)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
