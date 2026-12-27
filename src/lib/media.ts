import type { Film, MediaSource } from '../data/types';

const LOCAL = import.meta.env.VITE_MEDIA === 'local';
const LOCAL_BASE = `${import.meta.env.BASE_URL}dev-media/`;
const WIDTHS = [480, 800, 1200, 1600, 2000];

export interface ImageCandidate {
  src: string;
  srcSet?: string;
}

/**
 * Google does not promise that a Drive link renders as an image, so each picture is a list of
 * addresses to try in order. When none loads, Picture shows a flat panel with the description.
 */
export function candidates(source: MediaSource): ImageCandidate[] {
  if (LOCAL) {
    const name = source.kind === 'drive' ? source.id : `yt_${source.id}_${source.frame ?? 'maxresdefault'}`;
    return [{ src: `${LOCAL_BASE}${name}.jpg` }];
  }
  if (source.kind === 'youtube') {
    const at = (frame: string) => `https://i.ytimg.com/vi/${source.id}/${frame}.jpg`;
    return [{ src: at(source.frame ?? 'maxresdefault') }, { src: at('hqdefault') }];
  }
  const original = `https://lh3.googleusercontent.com/d/${source.id}=w1600`;
  // rw asks Google for WebP and l70 for a lighter quality: about half the size of the original JPEG.
  const at = (width: number) => `https://lh3.googleusercontent.com/d/${source.id}=w${width}-l70-rw`;
  return [
    { src: at(1600), srcSet: WIDTHS.map((width) => `${at(width)} ${width}w`).join(', ') },
    { src: original },
    { src: `https://drive.google.com/thumbnail?id=${source.id}&sz=w1600` },
  ];
}

export function playerUrl(film: Film): string {
  return film.kind === 'youtube'
    ? `https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0&playsinline=1`
    : `https://drive.google.com/file/d/${film.id}/preview`;
}

export const youtubeUrl = (id: string): string => `https://www.youtube.com/watch?v=${id}`;
