import { useEffect } from 'react';
import { copy, t } from '../data/copy';
import type { Lang } from '../data/types';
import { Logo } from './Logo';

/** The bar also dims the house lights: the page takes the tone of the section in its middle. */
export function Header({ lang, other }: { lang: Lang; other: { lang: Lang; href: string } }) {
  useEffect(() => {
    const page = document.documentElement;
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) page.dataset.tone = (entry.target as HTMLElement).dataset.tone;
      },
      { rootMargin: '-55% 0px -45% 0px' },
    );
    document.querySelectorAll('[data-tone]:not(html)').forEach((section) => watcher.observe(section));
    return () => watcher.disconnect();
  }, []);

  return (
    <div className="bar">
      <a className="bar__home" href="#top" aria-label={t(copy.nav.home, lang)}>
        <Logo />
      </a>
      <nav className="bar__links" aria-label={t(copy.nav.label, lang)}>
        <a className="bar__wide" href="#acara">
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
