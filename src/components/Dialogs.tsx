import { useEffect, useRef, type ReactNode } from 'react';
import { copy, t } from '../data/copy';
import { lightGroups, photos } from '../data/photos';
import { site } from '../data/site';
import type { Lang, Show } from '../data/types';
import { playerUrl, youtubeUrl } from '../lib/media';
import { ArrowIcon, CloseIcon } from './Icons';
import { Picture } from './Picture';

interface ModalProps {
  label: string;
  light: string;
  className: string;
  lang: Lang;
  onClose: () => void;
  onKey?: (key: string) => void;
  children: ReactNode;
}

function Modal({ label, light, className, lang, onClose, onKey, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    el.showModal();
    document.documentElement.classList.add('is-locked');
    return () => {
      document.documentElement.classList.remove('is-locked');
      el.close();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`modal ${className}`}
      aria-label={label}
      style={{ '--c': light } as React.CSSProperties}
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

export function FilmDialog({ show, lang, onClose }: { show: Show; lang: Lang; onClose: () => void }) {
  if (!show.film) return null;
  const { film } = show;
  const help = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`${t(copy.dialog.helpMessage, lang)} ${show.name}.`)}`;
  return (
    <Modal label={show.name} light={show.light} className="modal--film" lang={lang} onClose={onClose}>
      <div className="modal__screen">
        <iframe
          src={playerUrl(film)}
          title={show.name}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <p className="modal__caption">
        <strong>{show.name}</strong> {t(show.where, lang)}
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
  lang: Lang;
  onMove: (index: number) => void;
  onClose: () => void;
}

export function PhotoDialog({ index, lang, onMove, onClose }: PhotoDialogProps) {
  const photo = photos[index];
  const move = (by: number) => onMove((index + by + photos.length) % photos.length);
  return (
    <Modal
      label={t(photo.alt, lang)}
      light={lightGroups.find((group) => group.id === photo.group)?.color ?? '#fff'}
      className="modal--photo"
      lang={lang}
      onClose={onClose}
      onKey={(key) => {
        if (key === 'ArrowRight') move(1);
        if (key === 'ArrowLeft') move(-1);
      }}
    >
      <div className="modal__photo">
        <Picture key={photo.id} sources={[{ kind: 'drive', id: photo.id }]} alt={t(photo.alt, lang)} eager />
      </div>
      <p className="modal__caption">
        <strong>{t(photo.caption, lang)}</strong>
      </p>
      <div className="modal__moves">
        <button type="button" onClick={() => move(-1)}>
          <ArrowIcon back />
          <span className="sr-only">{t(copy.dialog.previous, lang)}</span>
        </button>
        <button type="button" onClick={() => move(1)}>
          <ArrowIcon />
          <span className="sr-only">{t(copy.dialog.next, lang)}</span>
        </button>
      </div>
    </Modal>
  );
}
