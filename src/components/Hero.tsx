import { copy, t } from '../data/copy';
import { shows } from '../data/shows';
import type { FittedTitle, Lang } from '../data/types';
import type { Stage } from '../lib/useStage';
import stage1280 from '../assets/stage-1280.webp';
import stage2000 from '../assets/stage-2000.webp';
import stage3000 from '../assets/stage-3000.webp';
import { Logo } from './Logo';
import { Title } from './Title';

const [idFirst, idSecond] = copy.hero.lines.id;
const [enFirst, enSecond] = copy.hero.lines.en;

const headline: Record<Lang, { wide: FittedTitle; narrow: FittedTitle }> = {
  id: {
    wide: { size: 7.95, lines: [{ text: `${idFirst} ${idSecond}`, width: 75 }] },
    narrow: { size: 16, lines: [{ text: idFirst, width: 74.5 }, { text: idSecond, width: 75.4 }] },
  },
  en: {
    wide: { size: 7.95, lines: [{ text: `${enFirst} ${enSecond}`, width: 80.4 }] },
    narrow: { size: 16, lines: [{ text: enFirst, width: 77.5 }, { text: enSecond, width: 83 }] },
  },
};

interface Props {
  lang: Lang;
  other: { lang: Lang; href: string };
  stage: Stage;
}

/** The JogjaROCKarta stage. Eight of its real lamps are switches, one for each show. */
export function Hero({ lang, other, stage }: Props) {
  return (
    <header className="hero" id="top" data-hero>
      <div className="hero__rig">
        <div className="hero__plane">
          <img
            className="hero__photo"
            src={stage2000}
            srcSet={`${stage1280} 1280w, ${stage2000} 2000w, ${stage3000} 3000w`}
            sizes="(max-aspect-ratio: 4/3) 134vh, 100vw"
            width={3000}
            height={2000}
            alt={t(copy.hero.stageAlt, lang)}
            fetchPriority="high"
          />
          <div className="hero__gel" />
          <ul className="hero__lamps" aria-label={t(copy.nav.lamps, lang)}>
            {shows.map((show, index) => (
              <li
                key={show.slug}
                className={`switch ${show.lamp.x > 50 ? 'switch--right' : ''}`}
                style={
                  { left: `${show.lamp.x}%`, top: `${show.lamp.y}%`, '--c': show.light } as React.CSSProperties
                }
                data-lit={stage.lit === index || undefined}
              >
                <a
                  href={`#${show.slug}`}
                  onPointerEnter={() => stage.hold(index)}
                  onPointerLeave={() => stage.hold(null)}
                  onFocus={() => stage.hold(index)}
                  onBlur={() => stage.hold(null)}
                  onClick={(event) => stage.go(index, event)}
                >
                  <span className="switch__bulb" aria-hidden="true" />
                  <span className="tape">{show.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hero__top">
        <Logo className="hero__logo" title="Stageindo" />
        <nav className="hero__links" aria-label={t(copy.nav.label, lang)}>
          <a className="link hero__link-narrow" href="#foto">
            {t(copy.nav.photos, lang)}
          </a>
          <a className="link hero__link-narrow" href="#layanan">
            {t(copy.nav.services, lang)}
          </a>
          <a className="link" href={other.href} hrefLang={other.lang} lang={other.lang}>
            <span className="hero__link-wide">{t(copy.nav.switch, lang)}</span>
            <span className="hero__link-narrow">{other.lang.toUpperCase()}</span>
          </a>
        </nav>
      </div>

      <div className="hero__front">
        <Title as="h1" className="hero__title" wide={headline[lang].wide} narrow={headline[lang].narrow} />
        <div className="hero__row">
          <p className="hero__text">{t(copy.hero.text, lang)}</p>
          <a className="btn btn--light" href={`#${shows[0].slug}`} onClick={(event) => stage.go(0, event)}>
            {t(copy.hero.action, lang)}
          </a>
        </div>
      </div>
    </header>
  );
}
