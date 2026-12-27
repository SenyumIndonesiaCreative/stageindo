import { useEffect, useRef, type ReactNode } from 'react';
import { copy, t } from '../data/copy';
import { photos } from '../data/photos';
import { site } from '../data/site';
import type { Lang, Show } from '../data/types';
import { playerUrl, youtubeUrl } from '../lib/media';
import { isCalm } from '../lib/motion';
import { ArrowIcon, CloseIcon } from './Icons';
import { Picture } from './Picture';

interface ModalProps {
  label: string;
  className: string;
  lang: Lang;
  onClose: () => void;
  onKey?: (key: string) => void;
  /** Where on the page the dialog was opened. Its picture grows from there. */
  from?: DOMRect;
  children: ReactNode;
}

function Modal({ label, className, lang, onClose, onKey, from, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    el.showModal();
    document.documentElement.classList.add('is-locked');
    const grow = el.querySelector<HTMLElement>('[data-grow]');
    if (from?.width && grow && !isCalm()) {
      const to = grow.getBoundingClientRect();
      const x = from.left + from.width / 2 - to.left - to.width / 2;
      const y = from.top + from.height / 2 - to.top - to.height / 2;
      const scale = Math.max(from.width / to.width, from.height / to.height);
      const cutX = Math.max(0, (1 - from.width / (to.width * scale)) * 50);
      const cutY = Math.max(0, (1 - from.height / (to.height * scale)) * 50);
      grow.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(${scale})`, clipPath: `inset(${cutY}% ${cutX}% round 6px)` },
          { transform: 'none', clipPath: 'inset(0% 0% round 6px)' },
        ],
        { duration: 850, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    }
    return () => {
      document.documentElement.classList.remove('is-locked');
      el.close();
    };
    // Only the way in is animated, from the place known at that moment.
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`modal ${className}`}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialog.current && onClose()}
      onKeyDown={(event) => onKey?.(event.key)}
    >
      {children}
      <button type="button" className="modal__close" onClick={onClose}>
        <CloseIcon />
        {t(copy.dialog.close, lang)}
      </button>
    </dialog>
  );
}

export function FilmDialog({ show, from, lang, onClose }: { show: Show; from?: DOMRect; lang: Lang; onClose: () => void }) {
  if (!show.film) return null;
  const { film } = show;
  const help = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`${t(copy.dialog.helpMessage, lang)} ${show.name}.`)}`;
  return (
    <Modal label={show.name} className="modal--film" lang={lang} from={from} onClose={onClose}>
      <div className="modal__screen">
        <div className="modal__film" data-grow>
        <Picture {...show.picture} alt="" eager />
        <iframe
          src={playerUrl(film)}
          title={show.name}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
        </div>
      </div>
      <p className="modal__caption">
        <strong>{show.name}</strong> {t(show.text, lang)}
      </p>
      {/* Drive films have no public page to send people to, so a failed one leads to the team. */}
      {film.kind === 'youtube' ? (
        <a className="link modal__link" href={youtubeUrl(film.id)} target="_blank" rel="noreferrer">
          {t(copy.dialog.youtube, lang)}
        </a>
      ) : (
        <a className="link modal__link" href={help} target="_blank" rel="noreferrer">
          {t(copy.dialog.help, lang)}
        </a>
      )}
    </Modal>
  );
}

interface PhotoDialogProps {
  index: number;
  from?: DOMRect;
  lang: Lang;
  onMove: (index: number) => void;
  onClose: () => void;
}

export function PhotoDialog({ index, from, lang, onMove, onClose }: PhotoDialogProps) {
  const photo = photos[index];
  const move = (by: number) => onMove((index + by + photos.length) % photos.length);
  return (
    <Modal
      label={t(photo.alt, lang)}
      className="modal--photo"
      from={from}
      lang={lang}
      onClose={onClose}
      onKey={(key) => {
        if (key === 'ArrowRight') move(1);
        if (key === 'ArrowLeft') move(-1);
      }}
    >
      <div className="modal__photo">
        <div data-grow style={{ '--ratio': photo.ratio } as React.CSSProperties}>
          <Picture key={photo.id} sources={[{ kind: 'drive', id: photo.id }]} alt={t(photo.alt, lang)} eager />
        </div>
      </div>
      <p className="modal__caption">
        <strong>{t(photo.caption, lang)}</strong>
      </p>
      <div className="modal__moves">
        <button type="button" className="round" onClick={() => move(-1)}>
          <ArrowIcon back />
          <span className="sr-only">{t(copy.dialog.previous, lang)}</span>
        </button>
        <button type="button" className="round" onClick={() => move(1)}>
          <ArrowIcon />
          <span className="sr-only">{t(copy.dialog.next, lang)}</span>
        </button>
      </div>
    </Modal>
  );
}
