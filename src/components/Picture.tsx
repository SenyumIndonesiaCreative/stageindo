import { useEffect, useMemo, useRef, useState } from 'react';
import type { MediaSource } from '../data/types';
import { candidates } from '../lib/media';

interface Props {
  sources: MediaSource[];
  alt: string;
  sizes?: string;
  className?: string;
  focus?: string;
  focusNarrow?: string;
  eager?: boolean;
}

/** A picture that walks through its sources and ends on a flat panel, never on a broken image. */
export function Picture({ sources, alt, sizes = '100vw', className = '', focus, focusNarrow, eager }: Props) {
  const list = useMemo(() => sources.flatMap(candidates), [sources]);
  const [step, setStep] = useState(0);
  const image = useRef<HTMLImageElement>(null);
  const current = list[step];

  // An image can fail before React is listening, so check it once on arrival.
  useEffect(() => {
    const el = image.current;
    if (el?.complete && el.naturalWidth === 0 && el.currentSrc) setStep((n) => n + 1);
  }, [step]);

  const style = {
    '--focus': focus ?? '50% 50%',
    '--focus-narrow': focusNarrow ?? focus ?? '50% 50%',
  } as React.CSSProperties;

  if (!current) {
    return (
      <span className={`picture picture--missing ${className}`} style={style} role="img" aria-label={alt}>
        <span aria-hidden="true">{alt}</span>
      </span>
    );
  }
  return (
    <img
      ref={image}
      key={current.src}
      className={`picture ${className}`}
      style={style}
      src={current.src}
      srcSet={current.srcSet}
      sizes={current.srcSet ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setStep((n) => n + 1)}
    />
  );
}
