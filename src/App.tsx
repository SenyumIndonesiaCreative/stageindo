import { useState } from 'react';
import { FilmDialog, PhotoDialog } from './components/Dialogs';
import { Finale } from './components/Finale';
import { Header } from './components/Header';
import { PhotoRail } from './components/PhotoRail';
import { Services } from './components/Services';
import { Theatre } from './components/Theatre';
import { copy, t } from './data/copy';
import { site } from './data/site';
import type { Lang, Show } from './data/types';

export const pathFor = (lang: Lang) => (lang === 'id' ? site.base : `${site.base}en/`);

export function App({ lang }: { lang: Lang }) {
  const [film, setFilm] = useState<Show | null>(null);
  const [photo, setPhoto] = useState<number | null>(null);
  const otherLang: Lang = lang === 'id' ? 'en' : 'id';
  const other = { lang: otherLang, href: pathFor(otherLang) };

  return (
    <>
      <a className="skip" href="#foto">
        {t(copy.skip, lang)}
      </a>
      <Header lang={lang} other={other} />
      <main>
        <Theatre lang={lang} onPlay={setFilm} />
        <PhotoRail lang={lang} onOpen={setPhoto} />
        <Services lang={lang} onPlay={setFilm} />
        <Finale lang={lang} other={other} />
      </main>
      {film && <FilmDialog show={film} lang={lang} onClose={() => setFilm(null)} />}
      {photo !== null && <PhotoDialog index={photo} lang={lang} onMove={setPhoto} onClose={() => setPhoto(null)} />}
    </>
  );
}
