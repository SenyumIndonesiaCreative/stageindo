export type Lang = 'id' | 'en';
export type Localized = Record<Lang, string>;

/** One place a picture can come from. A Picture tries its sources in order. */
export type MediaSource =
  | { kind: 'drive'; id: string }
  | { kind: 'youtube'; id: string; frame?: 'maxresdefault' | 'maxres1' | 'maxres2' | 'maxres3' };

export type Film = { kind: 'youtube' | 'drive'; id: string };

export type PanelLayout =
  | 'split'
  | 'full'
  | 'title-top'
  | 'title-bottom'
  | 'artwork'
  | 'beam'
  | 'trio'
  | 'lit';

export interface ShowPicture {
  sources: MediaSource[];
  alt: Localized;
  /** CSS object-position, for wide and for narrow screens. */
  focus?: string;
  focusNarrow?: string;
}

/**
 * A title is set like a gig poster: every line is stretched to the same length with the width axis
 * of the typeface. size is the type size in percent of the title box, width is 62 to 125.
 */
export interface FittedTitle {
  size: number;
  lines: { text: string; width: number }[];
}

export interface Show {
  slug: string;
  name: string;
  title: { wide: FittedTitle; narrow: FittedTitle };
  /** Short place and date, shown on the lighting desk. */
  where: Localized;
  text: Localized;
  /** The colour of this show's lamp. Text on it is always the ink. */
  light: string;
  /** Position of its lamp in the stage photograph, in percent of the picture. */
  lamp: { x: number; y: number };
  layout: PanelLayout;
  pictures: ShowPicture[];
  film?: Film;
  /** Plays the show's YouTube film silently over its first picture, from this second on. */
  live?: { start: number };
}

export type LightGroup = 'red' | 'orange' | 'yellow' | 'blue' | 'day';

export interface Photo {
  id: string;
  /** width divided by height */
  ratio: number;
  group: LightGroup;
  alt: Localized;
  /** Only names that can be read in the photo or its file name. */
  caption: Localized;
}

export type ServiceId = 'aftermovie' | 'highlight' | 'photo' | 'drone';

export interface Service {
  id: ServiceId;
  name: Localized;
  text: Localized;
  light: string;
  example: Localized;
  /** Where the example leads: a show whose film opens, or a section of the page. */
  target: { film: string } | { href: string };
  picture: ShowPicture;
}
