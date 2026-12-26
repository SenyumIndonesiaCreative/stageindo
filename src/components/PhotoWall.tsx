import { useState } from 'react';
import { copy, t } from '../data/copy';
import { lightGroups, photos } from '../data/photos';
import type { FittedTitle, Lang, LightGroup } from '../data/types';
import { Picture } from './Picture';
import { Title } from './Title';

const heading: Record<Lang, { wide: FittedTitle; narrow: FittedTitle }> = {
  id: {
    wide: { size: 9.05, lines: [{ text: 'Foto menurut warna lampu', width: 80 }] },
    narrow: { size: 16.8, lines: [{ text: 'Foto menurut', width: 86 }, { text: 'warna lampu', width: 88.5 }] },
  },
  en: {
    wide: { size: 9.05, lines: [{ text: 'Photos sorted by light', width: 100 }] },
    narrow: { size: 21.7, lines: [{ text: 'Photos sorted', width: 62 }, { text: 'by light', width: 125 }] },
  },
};

/** Every photo, in the order of its light. A lamp keeps its own photos lit and the rest go dark. */
export function PhotoWall({ lang, onOpen }: { lang: Lang; onOpen: (index: number) => void }) {
  const [light, setLight] = useState<LightGroup | null>(null);
  return (
    <section className="wall" id="foto" aria-labelledby="foto-title">
      <div className="wall__head">
        <Title id="foto-title" className="wall__title" wide={heading[lang].wide} narrow={heading[lang].narrow} />
        <p className="wall__text" data-reveal>
          {t(copy.wall.text, lang)}
        </p>
      <div className="wall__lamps" role="group" aria-label={t(copy.wall.filter, lang)} data-reveal>
        <button type="button" className="gel" aria-pressed={light === null} onClick={() => setLight(null)}>
          <span className="gel__bulbs">
            {lightGroups.map((group) => (
              <span key={group.id} className="gel__bulb" style={{ background: group.color }} />
            ))}
          </span>
          {t(copy.wall.all, lang)}
        </button>
        {lightGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            className="gel"
            aria-pressed={light === group.id}
            onClick={() => setLight(light === group.id ? null : group.id)}
          >
            <span className="gel__bulb" style={{ background: group.color }} />
            {t(group.name, lang)}
          </button>
        ))}
        </div>
      </div>
      <ul className="wall__photos">
        {photos.map((photo, index) => (
          <li
            key={photo.id}
            style={{ '--ratio': photo.ratio } as React.CSSProperties}
            data-dark={(light !== null && light !== photo.group) || undefined}
            data-portrait={photo.ratio < 1 || undefined}
          >
            <button type="button" onClick={() => onOpen(index)} aria-label={`${t(copy.wall.open, lang)}: ${t(photo.alt, lang)}`}>
              <Picture sources={[{ kind: 'drive', id: photo.id }]} alt="" sizes="(min-width: 1024px) 45vw, 100vw" />
              <span className="tape wall__tape" style={{ background: lightGroups.find((g) => g.id === photo.group)?.color }}>
                {t(photo.caption, lang)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
