import { useEffect, useState, type RefObject } from 'react';

/**
 * Which row of a list is open. A mouse opens the row under it. Without a mouse, the row in the
 * middle of the screen opens.
 */
export function useOpenRow(list: RefObject<HTMLElement | null>, first: number | null) {
  const [open, setOpen] = useState<number | null>(first);
  useEffect(() => {
    if (window.matchMedia('(hover: hover)').matches) return;
    const rows = [...(list.current?.children ?? [])];
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setOpen(rows.indexOf(entry.target))),
      { rootMargin: '-46% 0px -46% 0px' },
    );
    rows.forEach((row) => watcher.observe(row));
    return () => watcher.disconnect();
  }, [list]);

  const props = (index: number) => ({
    'data-open': open === index || undefined,
    onPointerEnter: (event: React.PointerEvent) => event.pointerType === 'mouse' && setOpen(index),
    onFocus: () => setOpen(index),
  });
  return props;
}
