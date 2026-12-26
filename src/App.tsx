import { useEffect, useState } from 'react';
import { Desk } from './components/Desk';
import { FilmDialog, PhotoDialog } from './components/Dialogs';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { PhotoWall } from './components/PhotoWall';
import { Services } from './components/Services';
import { ShowPanel } from './components/ShowPanel';
import { Ticket } from './components/Ticket';
import { copy, t } from './data/copy';
import { shows } from './data/shows';
import { site } from './data/site';
import type { Lang, Show } from './data/types';
import { useStage } from './lib/useStage';

export const pathFor = (lang: Lang) => (lang === 'id' ? site.base : `${site.base}en/`);

export function App({ lang }: { lang: Lang }) {
  const stage = useStage();
  const [film, setFilm] = useState<Show | null>(null);
  const [moving, setMoving] = useState(true);
  const [photo, setPhoto] = useState<number | null>(null);
  const otherLang: Lang = lang === 'id' ? 'en' : 'id';
  const other = { lang: otherLang, href: pathFor(otherLang) };

  // Parts of a section arrive once, as they come into view. Without script they are simply there.
  useEffect(() => {
    const parts = document.querySelectorAll('[data-reveal]');
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          watcher.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    parts.forEach((part) => watcher.observe(part));
    return () => watcher.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href={`#${shows[0].slug}`}>
        {t(copy.skip, lang)}
      </a>
      <Hero lang={lang} other={other} stage={stage} />
      <main>
        <section className="shows" data-shows aria-label={t(copy.nav.shows, lang)}>
          {shows.map((show, index) => (
            <ShowPanel
              key={show.slug}
              show={show}
              lang={lang}
              on={stage.zone === 'shows' && stage.active === index && !film}
              moving={moving}
              onMoving={setMoving}
              onPlay={setFilm}
            />
          ))}
        </section>
        <PhotoWall lang={lang} onOpen={setPhoto} />
        <Services lang={lang} onPlay={setFilm} />
        <Ticket lang={lang} />
      </main>
      <Footer lang={lang} other={other} />
      <Desk lang={lang} stage={stage} />
      <div className="wipe" ref={stage.wipe} aria-hidden="true" />
      {film && <FilmDialog show={film} lang={lang} onClose={() => setFilm(null)} />}
      {photo !== null && <PhotoDialog index={photo} lang={lang} onMove={setPhoto} onClose={() => setPhoto(null)} />}
    </>
  );
}
