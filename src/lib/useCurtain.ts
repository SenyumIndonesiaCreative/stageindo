import { useEffect, useRef, type RefObject } from 'react';
import { Curtain, type CurtainState } from './curtain';

export const smooth = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

export const isLive = () => document.documentElement.classList.contains('live');

/** Where the pointer is over the curtain, and whether it moved in the last moments. */
export interface Hand {
  x: number;
  y: number;
  near: boolean;
}

type Direct = (now: CurtainState, hand: Hand, time: number) => CurtainState;

/**
 * Runs a curtain on a canvas while it is on screen. direct is asked once per frame how the curtain
 * should hang; the cloth then travels there by itself.
 */
export function useCurtain(area: RefObject<HTMLElement | null>, canvas: RefObject<HTMLCanvasElement | null>, direct: Direct) {
  const latest = useRef(direct);
  useEffect(() => {
    latest.current = direct;
  });

  useEffect(() => {
    const box = area.current;
    const cloth = canvas.current;
    if (!box || !cloth || !isLive()) return;
    const curtain = Curtain.create(cloth);
    if (!curtain) {
      document.documentElement.classList.remove('live');
      return;
    }
    let frame = 0;
    let moved = -1e6;
    let now: CurtainState = { open: 0, split: 0.56, peek: 0 };
    const hand: Hand = { x: 0.56, y: 0.34, near: false };

    const move = (event: PointerEvent) => {
      const rect = cloth.getBoundingClientRect();
      hand.x = (event.clientX - rect.left) / rect.width;
      hand.y = (event.clientY - rect.top) / rect.height;
      curtain.brush(hand.x, hand.y);
      if (event.pointerType === 'mouse') moved = performance.now();
    };
    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      hand.near = time - moved < 1600;
      now = { ...curtain.draw(time, latest.current(now, hand, time)) };
    };
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    const sizer = new ResizeObserver(() => curtain.resize());
    curtain.resize();
    watcher.observe(cloth);
    sizer.observe(cloth);
    box.addEventListener('pointermove', move, { passive: true });
    const lost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove('live');
    };
    cloth.addEventListener('webglcontextlost', lost);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      sizer.disconnect();
      box.removeEventListener('pointermove', move);
      cloth.removeEventListener('webglcontextlost', lost);
    };
  }, [area, canvas]);
}
