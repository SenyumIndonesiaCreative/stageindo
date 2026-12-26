import { copy, t } from '../data/copy';
import { shows } from '../data/shows';
import type { Lang } from '../data/types';
import type { Stage } from '../lib/useStage';
import { Logo } from './Logo';

/** The lighting desk: the page's navigation, always at the foot of the screen. */
export function Desk({ lang, stage }: { lang: Lang; stage: Stage }) {
  const show = stage.lit === null ? null : shows[stage.lit];
  const readout = stage.zone === 'hero' && show;
  return (
    <nav className="desk" aria-label={t(copy.nav.lamps, lang)}>
      <div className="desk__left">
        <a className="desk__home" href="#top" data-away={readout ? '' : undefined} tabIndex={readout ? -1 : undefined}>
          <Logo title={t(copy.nav.home, lang)} />
        </a>
        <p className="desk__readout" data-away={readout ? undefined : ''} aria-hidden={!readout}>
          <strong>{show?.name}</strong> {show && t(show.where, lang)}
        </p>
      </div>
      <ul className="desk__lamps">
        {shows.map((item, index) => (
          <li key={item.slug} style={{ '--c': item.light } as React.CSSProperties} data-lit={stage.lit === index || undefined}>
            <a
              href={`#${item.slug}`}
              aria-label={item.name}
              aria-current={stage.zone === 'shows' && stage.lit === index ? 'true' : undefined}
              onPointerEnter={(event) => event.pointerType === 'mouse' && stage.hold(index)}
              onPointerLeave={() => stage.hold(null)}
              onClick={(event) => stage.go(index, event)}
            >
              <span className="desk__bulb" />
              <span className="tape desk__tape" aria-hidden="true">
                {item.name}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="desk__right">
        <a className="link desk__link" href="#foto">
          {t(copy.nav.photos, lang)}
        </a>
        <a className="link desk__link" href="#layanan">
          {t(copy.nav.services, lang)}
        </a>
        <a className="btn btn--red desk__book" href="#kontak">
          {t(copy.nav.contact, lang)}
        </a>
      </div>
    </nav>
  );
}
