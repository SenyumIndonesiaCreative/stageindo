import { useCallback, useEffect, useRef, useState } from 'react';
import { shows } from '../data/shows';

const REST = shows.length - 1;
const LAMP_TEST_STEP = 460;

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export type Zone = 'hero' | 'shows' | 'rest';

/**
 * The lighting desk of the page: which lamp is on, how far each show's beam has opened, and the
 * jump from a lamp to its show.
 */
export function useStage() {
  const [zone, setZone] = useState<Zone>('hero');
  const [active, setActive] = useState(0);
  const [cue, setCue] = useState(REST);
  const [held, setHeld] = useState<number | null>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const testing = useRef(true);

  const lit = held ?? (zone === 'hero' ? cue : zone === 'shows' ? active : null);

  useEffect(() => {
    const root = document.documentElement;
    if (lit === null) root.style.removeProperty('--light');
    else root.style.setProperty('--light', shows[lit].light);
  }, [lit]);

  // Crews test every lamp before the doors open. So does the first screen, once.
  useEffect(() => {
    if (prefersStill() || window.scrollY > 80) return;
    let index = -1;
    const timer = window.setInterval(() => {
      index += 1;
      if (!testing.current || index >= shows.length) {
        window.clearInterval(timer);
        return;
      }
      setCue(index);
    }, LAMP_TEST_STEP);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const panels = [...document.querySelectorAll<HTMLElement>('[data-panel]')];
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    const track = document.querySelector<HTMLElement>('[data-shows]');
    const layered = window.matchMedia(
      '(min-height: 604px) and (prefers-reduced-motion: no-preference)',
    );
    let frame = 0;

    const draw = () => {
      frame = 0;
      const height = window.innerHeight;
      let front = 0;
      panels.forEach((panel, index) => {
        const top = panel.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - top / height));
        if (p > 0.5) front = index;
        if (!layered.matches || p >= 1) {
          panel.style.clipPath = '';
          return;
        }
        // The beam: narrow at the lamp, wide on the floor, opening as the show rises.
        const lamp = Number(panel.dataset.lamp);
        const near = 2 + 98 * p ** 2.2;
        const far = 16 + 130 * p ** 1.15;
        panel.style.clipPath = `polygon(${lamp - near}% 0, ${lamp + near}% 0, ${lamp + far}% 100%, ${lamp - far}% 100%)`;
      });
      setActive(front);
      const heroEnd = hero?.getBoundingClientRect().bottom ?? 0;
      const end = track?.getBoundingClientRect().bottom ?? 0;
      const firstTop = panels[0]?.getBoundingClientRect().top ?? 0;
      setZone(firstTop > height * 0.5 && heroEnd > 0 ? 'hero' : end > height * 0.5 ? 'shows' : 'rest');
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  const hold = useCallback((index: number | null) => {
    testing.current = false;
    if (index !== null) setCue(index);
    setHeld(index);
  }, []);

  /** Floods the screen with the show's light from the lamp that was pressed, then cuts to it. */
  const go = useCallback((index: number, event: React.MouseEvent<HTMLElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    const show = shows[index];
    const target = document.getElementById(show.slug);
    const cover = wipe.current;
    if (!target || !cover) return;
    event.preventDefault();
    testing.current = false;
    const arrive = () => {
      const y = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: 'instant' });
      window.history.pushState(null, '', `#${show.slug}`);
      document.getElementById(`${show.slug}-title`)?.focus({ preventScroll: true });
      setHeld(null);
    };
    if (prefersStill()) {
      arrive();
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const at = `${box.left + box.width / 2}px ${box.top + box.height / 2}px`;
    cover.style.background = show.light;
    const flood = cover.animate(
      [
        { clipPath: `circle(0 at ${at})`, opacity: 1 },
        { clipPath: `circle(150vmax at ${at})`, opacity: 1 },
      ],
      { duration: 520, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' },
    );
    flood.finished.then(() => {
      arrive();
      cover
        .animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], {
          duration: 620,
          easing: 'cubic-bezier(.16,1,.3,1)',
          fill: 'forwards',
        })
        .finished.then(() => cover.getAnimations().forEach((animation) => animation.cancel()));
    });
  }, []);

  return { zone, active, lit, hold, go, wipe };
}

export type Stage = ReturnType<typeof useStage>;
