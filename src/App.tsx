import { useState } from 'react';
import { FilmDialog, PhotoDialog } from './components/Dialogs';
import { Finale } from './components/Finale';
import { Header } from './components/Header';
import { Hero, type OnPlay } from './components/Hero';
import { Photos } from './components/Photos';
import { Services } from './components/Services';
import { ShowList } from './components/ShowList';
import { Statement } from './components/Statement';
import { copy, t } from './data/copy';
import { site } from './data/site';
import type { Lang, Show } from './data/types';

export const pathFor = (lang: Lang) => (lang === 'id' ? site.base : `${site.base}en/`);

export function App({ lang }: { lang: Lang }) {
  const [film, setFilm] = useState<{ show: Show; from?: DOMRect } | null>(null);
  const [photo, setPhoto] = useState<{ index: number; from?: DOMRect } | null>(null);
  const otherLang: Lang = lang === 'id' ? 'en' : 'id';
  const other = { lang: otherLang, href: pathFor(otherLang) };
  const play: OnPlay = (show, from) => setFilm({ show, from: from?.getBoundingClientRect() });

  return (
    <>
      <a className="skip" href="#acara">
        {t(copy.skip, lang)}
      </a>
      <Header lang={lang} other={other} />
      <main>
        <Hero lang={lang} onPlay={play} />
        <Statement lang={lang} />
        <ShowList lang={lang} onPlay={play} />
        <Photos lang={lang} onOpen={(index, from) => setPhoto({ index, from: from.getBoundingClientRect() })} />
        <Services lang={lang} onPlay={play} />
        <Finale lang={lang} other={other} />
      </main>
      {film && <FilmDialog {...film} lang={lang} onClose={() => setFilm(null)} />}
      {photo && <PhotoDialog {...photo} lang={lang} onMove={(index) => setPhoto({ index })} onClose={() => setPhoto(null)} />}
    </>
  );
}
