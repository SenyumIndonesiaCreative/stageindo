import { useEffect, useRef } from 'react';
import { copy, t } from '../data/copy';
import type { Lang, MediaSource } from '../data/types';
import { Picture } from './Picture';

const pictures: { source: MediaSource; focus: string }[] = [
  { source: { kind: 'drive', id: '1oKlydnTZ38GvTyjpxITPvHhZ1FPLrrVp' }, focus: '50% 50%' },
  { source: { kind: 'drive', id: '1o-jEyuDw4cy4bgMBSIrcrAUwIT2PoQz5' }, focus: '50% 30%' },
];

/** Why the team does it, in one sentence and a note. Its pictures open as the sentence is reached. */
export function Statement({ lang }: { lang: Lang }) {
  const text = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = text.current;
    if (!el) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.open = '';
        watcher.disconnect();
      },
      { rootMargin: '0px 0px -35% 0px' },
    );
    el.dataset.closed = '';
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <section className="statement" data-tone="light">
      <p className="statement__line" ref={text}>
        {copy.statement[lang].map((part, index) => (
          <span key={part}>
            {part}{' '}
            {pictures[index] && (
              <span className="statement__picture" aria-hidden="true" style={{ '--i': index } as React.CSSProperties}>
                <Picture sources={[pictures[index].source]} focus={pictures[index].focus} alt="" sizes="260px" />
              </span>
            )}{' '}
          </span>
        ))}
      </p>
      <p className="statement__text">{t(copy.statementText, lang)}</p>
    </section>
  );
}
