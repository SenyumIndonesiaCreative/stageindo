import type { ShowPicture } from '../data/types';
import { candidates } from './media';
import { clamp, isCalm, mod } from './motion';

const GAP = 6;
const RADIUS = 6;
const REST = 4600;

export interface Wave {
  go: (by: number) => void;
  /** Moves to a show by the shortest way. */
  to: (index: number) => void;
  destroy: () => void;
}

interface Options {
  canvas: HTMLCanvasElement;
  /** Laid out by the stylesheet: where the open picture stands and how large it is. */
  frame: HTMLElement;
  pictures: ShowPicture[];
  onChange: (index: number) => void;
  onOpen: (index: number) => void;
}

interface Bar {
  n: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** What the wave gives the loader (src/loader/loader.js), so that the icon's five bars can open into it. */
interface LoaderLink {
  state: 'waiting' | 'opening' | 'landed' | 'gone';
  /** How far the outer bars on the left and on the right still have to go, so the wave grows out of the icon. */
  push: [number, number];
  wave: {
    ready: () => boolean;
    inView: () => boolean;
    radius: number;
    /** The middle five bars as they stand on the screen. */
    bars: (time: number) => Bar[];
    paint: (pen: CanvasRenderingContext2D, n: number, x: number, y: number, w: number, h: number) => void;
  } | null;
}

declare global {
  interface Window {
    stageindoLoader?: LoaderLink;
  }
}

/** Tries each address in turn, the way Picture does. */
function load(picture: ShowPicture, sizes: string, done: (image: HTMLImageElement) => void): void {
  const list = picture.sources.flatMap(candidates);
  const attempt = (step: number) => {
    const from = list[step];
    if (!from) return;
    const image = new Image();
    image.referrerPolicy = 'no-referrer';
    image.decoding = 'async';
    image.onload = () => done(image);
    image.onerror = () => attempt(step + 1);
    if (from.srcSet) {
      image.sizes = sizes;
      image.srcset = from.srcSet;
    }
    image.src = from.src;
  };
  attempt(0);
}

const focusOf = (picture: ShowPicture, narrow: boolean): [number, number] => {
  const [x, y] = ((narrow && picture.focusNarrow) || picture.focus || '50% 50%').split(' ').map((v) => parseFloat(v) / 100);
  return [x, y];
};

/** How open a bar is, by its distance from the open picture: 1 in place, a sliver far away. */
const openness = (distance: number): number => {
  if (distance >= 1) return 0.13 * Math.exp(-0.62 * (distance - 1));
  const t = 1 - distance;
  return 0.13 + 0.87 * t * t * (3 - 2 * t);
};

/**
 * The shows as a sound wave. Every bar is a sliver of a picture, and the bar at the frame opens to
 * the whole of it. The row has no end, so no show is first or last.
 */
export function createWave({ canvas, frame, pictures, onChange, onOpen }: Options): Wave {
  const context = canvas.getContext('2d')!;
  const count = pictures.length;
  const calm = isCalm();
  const images: (HTMLImageElement | undefined)[] = [];
  const tiles: (HTMLCanvasElement | undefined)[] = [];
  let bars: Bar[] = [];
  let width = 0;
  let height = 0;
  let full = { x: 0, w: 0, h: 0 };
  let ratio = 1;
  let position = 0;
  let target = 0;
  let speed = 0;
  let current = 0;
  let intro = calm ? 1 : 0;
  const loader = window.stageindoLoader;
  // The bars that the loader brings along are at full size from the start.
  let brought = false;
  let frameId = 0;
  let last = 0;
  let idle = 0;
  let turns = 0;
  let touched = false;
  let pointer: { x: number; near: number } | null = null;
  let near = 0;
  let drag: { id: number; x: number; from: number; moved: boolean; speed: number; at: number } | null = null;

  // Each picture is cut to the frame once, so a frame of motion is only copying.
  const cut = (index: number) => {
    const image = images[index];
    if (!image || !full.w) return;
    const tile = document.createElement('canvas');
    tile.width = Math.round(full.w * ratio);
    tile.height = Math.round(full.h * ratio);
    const pen = tile.getContext('2d')!;
    pen.imageSmoothingQuality = 'high';
    const scale = Math.max(tile.width / image.naturalWidth, tile.height / image.naturalHeight);
    const [x, y] = focusOf(pictures[index], width < 1024);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    pen.drawImage(image, (tile.width - w) * x, (tile.height - h) * y, w, h);
    tiles[index] = tile;
  };

  const measure = () => {
    const box = canvas.getBoundingClientRect();
    const open = frame.getBoundingClientRect();
    width = box.width;
    height = box.height;
    ratio = Math.min(2, window.devicePixelRatio || 1);
    full = { x: open.left - box.left + open.width / 2, w: open.width, h: open.height };
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    images.forEach((_, index) => cut(index));
    draw(performance.now());
  };

  const layout = (time: number) => {
    const floor = Math.floor(position);
    const part = position - floor;
    const sliver = width < 700 ? 5 : 7;
    const size = (n: number): Bar => {
      const distance = Math.abs(n - position);
      const open = openness(distance);
      // Bars far from the frame rise later when the page arrives.
      const arrive = clamp(intro * 2.2 - distance * 0.075, 0, 1);
      const risen = brought && Math.abs(n) <= 2 ? 1 : 1 - (1 - arrive) ** 4;
      const level = 0.5 + 0.5 * Math.sin(n * 2.399 + (calm ? 0 : time / 1500)) * Math.sin(n * 1.17 - (calm ? 0 : time / 2300));
      const quiet = 0.2 + 0.42 * Math.exp(-distance * 0.1) * (0.45 + 0.75 * level);
      const lift = distance < 1 ? 1 - distance : 0;
      const tall = quiet + (1 - quiet) * lift * lift * (3 - 2 * lift);
      return { n, x: 0, y: height / 2, w: sliver + (full.w - sliver) * open * (0.02 + 0.98 * risen), h: full.h * tall * risen };
    };
    const middle = [size(floor), size(floor + 1)];
    // The point between the two middle bars that stays at the frame while the row moves.
    const shift = (middle[0].w / 2 + GAP + middle[1].w / 2) * part;
    middle[0].x = full.x - shift;
    middle[1].x = middle[0].x + middle[0].w / 2 + GAP + middle[1].w / 2;
    const row = [...middle];
    let left = middle[0];
    while ((left.x - left.w / 2 > 0 || (brought && left.n > -2)) && row.length < 400) {
      const bar = size(left.n - 1);
      bar.x = left.x - left.w / 2 - GAP - bar.w / 2;
      row.unshift(bar);
      left = bar;
    }
    let right = middle[1];
    while ((right.x + right.w / 2 < width || (brought && right.n < 2)) && row.length < 400) {
      const bar = size(right.n + 1);
      bar.x = right.x + right.w / 2 + GAP + bar.w / 2;
      row.push(bar);
      right = bar;
    }
    if (near > 0.001 && pointer) {
      for (const bar of row) {
        const reach = Math.exp(-(((bar.x - pointer.x) / 80) ** 2)) * near;
        bar.h += (full.h * 0.92 - bar.h) * reach * (bar.h < full.h * 0.92 ? 0.8 : 0);
      }
    }
    bars = row;
  };

  /** One bar of picture, or plain grey while the picture is on its way. The caller sets the shape. */
  const paint = (pen: CanvasRenderingContext2D, n: number, x: number, y: number, wide: number, tall: number) => {
    const index = mod(n, count);
    const tile = tiles[index];
    if (!tile) {
      pen.fillStyle = '#cfd2d4';
      pen.fillRect(x, y, wide, tall);
      return;
    }
    const w = Math.min(wide, full.w);
    const h = Math.min(tall, full.h);
    // A sliver shows the subject of its picture, not the middle of it.
    const [focus] = focusOf(pictures[index], width < 1024);
    const from = clamp(focus * full.w - w / 2, 0, full.w - w);
    pen.drawImage(tile, from * ratio, ((full.h - h) / 2) * ratio, w * ratio, h * ratio, x, y, wide, tall);
  };

  const draw = (time: number) => {
    if (!width) return;
    layout(time);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    for (const bar of bars) {
      if (bar.h < 0.5 || (loader?.state === 'opening' && Math.abs(bar.n) <= 2)) continue;
      const push = loader?.state === 'opening' ? loader.push[bar.n < 0 ? 0 : 1] : 0;
      const x = bar.x - bar.w / 2 + push;
      const y = bar.y - bar.h / 2;
      context.save();
      context.beginPath();
      context.roundRect(x, y, bar.w, bar.h, Math.min(RADIUS, bar.w / 2));
      context.clip();
      paint(context, bar.n, x, y, bar.w, bar.h);
      context.restore();
    }
  };

  const report = () => {
    const index = mod(Math.round(target), count);
    if (index !== current) {
      current = index;
      onChange(index);
    }
  };

  const step = (time: number) => {
    frameId = requestAnimationFrame(step);
    const dt = Math.min(0.032, last ? (time - last) / 1000 : 0.016);
    last = time;
    if (loader?.state === 'waiting') return;
    if (intro < 1) intro = Math.min(1, intro + dt / 1.7);
    near += ((pointer && !drag ? 1 : 0) - near) * Math.min(1, dt * 7);
    if (calm) {
      position = target;
    } else {
      const stiff = drag ? 300 : 62;
      speed += (stiff * (target - position) - 2 * Math.sqrt(stiff) * 0.94 * speed) * dt;
      position += speed * dt;
      // Until someone touches it, the wave plays each show once by itself, then rests.
      idle += dt * 1000;
      if (!touched && !pointer && idle > REST && turns < count) {
        idle = 0;
        turns += 1;
        target = Math.round(target) + 1;
        report();
      }
    }
    draw(time);
  };

  const move = (by: number) => {
    touched = true;
    target = Math.round(target) + by;
    report();
  };

  const place = (event: PointerEvent | MouseEvent) => event.clientX - canvas.getBoundingClientRect().left;
  const barAt = (x: number) => bars.find((bar) => Math.abs(bar.x - x) <= bar.w / 2 + GAP / 2);

  const down = (event: PointerEvent) => {
    if (event.button !== 0) return;
    touched = true;
    drag = { id: event.pointerId, x: event.clientX, from: target, moved: false, speed: 0, at: event.timeStamp };
  };
  const hover = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') pointer = { x: place(event), near: 1 };
    if (!drag || drag.id !== event.pointerId) {
      const bar = barAt(place(event));
      canvas.style.cursor = bar && Math.abs(bar.n - position) < 0.4 ? 'pointer' : 'grab';
      return;
    }
    const by = event.clientX - drag.x;
    if (!drag.moved && Math.abs(by) > 5) {
      drag.moved = true;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = 'grabbing';
    }
    if (!drag.moved) return;
    const next = drag.from - by / (full.w * 0.6);
    const dt = Math.max(1, event.timeStamp - drag.at);
    drag.speed = drag.speed * 0.6 + ((next - target) / dt) * 400;
    drag.at = event.timeStamp;
    target = next;
    report();
  };
  const up = (event: PointerEvent) => {
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) {
      target = Math.round(target + clamp(event.timeStamp - drag.at > 90 ? 0 : drag.speed, -3, 3));
      canvas.style.cursor = 'grab';
      report();
    } else if (event.type === 'pointerup') {
      const bar = barAt(place(event));
      if (bar && bar.n === Math.round(target)) onOpen(current);
      else if (bar) {
        target = bar.n;
        report();
      }
    }
    drag = null;
  };
  const leave = () => (pointer = null);
  let rolled = 0;
  const wheel = (event: WheelEvent) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    rolled += event.deltaX;
    if (Math.abs(rolled) > 70) {
      move(Math.sign(rolled));
      rolled = 0;
    }
  };

  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', hover);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', leave);
  canvas.addEventListener('wheel', wheel, { passive: false });

  const resize = new ResizeObserver(measure);
  resize.observe(canvas);
  resize.observe(frame);
  const watcher = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frameId);
    last = 0;
    if (entry.isIntersecting) frameId = requestAnimationFrame(step);
  });
  watcher.observe(canvas);

  if (loader && !calm)
    loader.wave = {
      ready: () => tiles[0] !== undefined,
      inView: () => {
        const box = frame.getBoundingClientRect();
        return width > 0 && box.top >= 0 && box.top < window.innerHeight * 0.9;
      },
      radius: RADIUS,
      bars: (time) => {
        brought = true;
        layout(time);
        // The browser puts a canvas on whole pixels, so the bars that stand in for it go there too.
        const box = canvas.getBoundingClientRect();
        const left = Math.round(box.left * ratio) / ratio;
        const top = Math.round(box.top * ratio) / ratio;
        return bars.filter((bar) => Math.abs(bar.n) <= 2).map((bar) => ({ ...bar, x: bar.x + left, y: bar.y + top }));
      },
      paint,
    };

  let gone = false;
  pictures.forEach((picture, index) =>
    load(picture, `${Math.round(frame.offsetWidth * 1.3)}px`, (image) => {
      if (gone) return;
      images[index] = image;
      cut(index);
    }),
  );

  return {
    go: move,
    to: (index) => move(mod(index - Math.round(target) + count / 2, count) - count / 2),
    destroy: () => {
      gone = true;
      if (loader) loader.wave = null;
      cancelAnimationFrame(frameId);
      resize.disconnect();
      watcher.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', hover);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('wheel', wheel);
    },
  };
}
