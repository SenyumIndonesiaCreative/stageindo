export type Lang = 'id' | 'en';
export type Localized = Record<Lang, string>;

/** One place a picture can come from. A Picture tries its sources in order. */
export type MediaSource =
  | { kind: 'drive'; id: string }
  | { kind: 'youtube'; id: string; frame?: 'maxresdefault' | 'maxres1' | 'maxres2' | 'maxres3' };

export type Film = { kind: 'youtube' | 'drive'; id: string };

export interface ShowPicture {
  sources: MediaSource[];
  alt: Localized;
  /** CSS object-position, for wide and for narrow screens. */
  focus?: string;
  focusNarrow?: string;
}

export interface Show {
  slug: string;
  name: string;
  /** Where its curtain parts, 0 to 1 from the left. */
  split: number;
  /** Short place and date. */
  where: Localized;
  text: Localized;
  picture: ShowPicture;
  film?: Film;
}

export interface Photo {
  id: string;
  /** width divided by height */
  ratio: number;
  alt: Localized;
  /** Only names that can be read in the photo or its file name. */
  caption: Localized;
}

export type ServiceId = 'aftermovie' | 'highlight' | 'photo' | 'drone';

export interface Service {
  id: ServiceId;
  /** The name in two halves. They part like a curtain and show the picture. */
  parts: Record<Lang, [string, string]>;
  text: Localized;
  example: Localized;
  /** Where the example leads: a show whose film opens, or a section of the page. */
  target: { film: string } | { href: string };
  picture: ShowPicture;
}
