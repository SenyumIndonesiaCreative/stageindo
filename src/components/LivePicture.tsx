import { useEffect, useRef, useState } from 'react';

/** The player shows its own title for a moment when it starts, so it stays hidden that long. */
const TITLE_FADES = 3400;

function canPlay(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return (
    window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches && !connection?.saveData
  );
}

interface Props {
  youtubeId: string;
  /** Second at which the silent loop starts. */
  start: number;
  /** True while the show is the one on screen. */
  on: boolean;
  onLive: (live: boolean) => void;
}

/**
 * The show's own film, silent and looping, laid over its still while the show is on screen. It is
 * only loaded on larger screens, and the still remains whenever the film does not start.
 */
export function LivePicture({ youtubeId, start, on, onLive }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [mounted, setMounted] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!on || !canPlay()) return;
    const timer = window.setTimeout(() => setMounted(true), 700);
    return () => {
      window.clearTimeout(timer);
      setMounted(false);
      setLive(false);
    };
  }, [on]);

  useEffect(() => {
    if (!mounted) return;
    let timer = 0;
    const listen = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || typeof event.data !== 'string') return;
      if (!timer && event.data.includes('"playerState":1')) timer = window.setTimeout(() => setLive(true), TITLE_FADES);
    };
    window.addEventListener('message', listen);
    return () => {
      window.removeEventListener('message', listen);
      window.clearTimeout(timer);
    };
  }, [mounted]);

  useEffect(() => {
    onLive(live);
  }, [live, onLive]);

  if (!mounted) return null;
  const options = `autoplay=1&mute=1&controls=0&loop=1&playlist=${youtubeId}&start=${start}&rel=0&playsinline=1&disablekb=1&enablejsapi=1`;
  return (
    <iframe
      ref={frame}
      className="live"
      data-live={live || undefined}
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${options}`}
      title=""
      tabIndex={-1}
      aria-hidden="true"
      allow="autoplay; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
      onLoad={() => frame.current?.contentWindow?.postMessage('{"event":"listening","id":1}', '*')}
    />
  );
}
