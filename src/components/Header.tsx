import { useEffect, useState } from 'react';
import { copy, t } from '../data/copy';
import type { Lang } from '../data/types';
import { Logo } from './Logo';

/** The bar takes its colour from the section behind it, marked with data-tone. */
export function Header({ lang, other }: { lang: Lang; other: { lang: Lang; href: string } }) {
  const [tone, setTone] = useState('stage');
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setTone((entry.target as HTMLElement).dataset.tone ?? 'stage');
      },
      { rootMargin: '-40px 0px -100% 0px' },
    );
    const update = () => {
      watcher.disconnect();
      document.querySelectorAll('[data-tone]').forEach((section) => watcher.observe(section));
    };
    update();
    return () => watcher.disconnect();
  }, []);

  return (
    <div className="bar" data-on={tone}>
      <a className="bar__home" href="#top" aria-label={t(copy.nav.home, lang)}>
        <Logo />
      </a>
      <nav className="bar__links" aria-label={t(copy.nav.label, lang)}>
        <a className="bar__wide" href="#deep-purple">
          {t(copy.nav.shows, lang)}
        </a>
        <a className="bar__wide" href="#foto">
          {t(copy.nav.photos, lang)}
        </a>
        <a className="bar__wide" href="#layanan">
          {t(copy.nav.services, lang)}
        </a>
        <a href={other.href} hrefLang={other.lang} lang={other.lang} aria-label={t(copy.nav.switch, lang)}>
          {t(copy.nav.switchShort, lang)}
        </a>
        <a className="bar__book" href="#kontak">
          {t(copy.nav.contact, lang)}
        </a>
      </nav>
    </div>
  );
}
