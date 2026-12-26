import { useEffect, useRef } from 'react';
import { isLive } from '../lib/useCurtain';

const PULL = 74;

interface Props {
  label: string;
  hint: string;
  showHint: boolean;
  onPull: () => void;
}

/** The curtain rope. Drag it down and let go, or press it, and the stage changes. */
export function Rope({ label, hint, showHint, onPull }: Props) {
  const button = useRef<HTMLButtonElement>(null);
  const body = useRef({ y: 0, vy: 0, a: 0, va: 0, held: false, startX: 0, startY: 0, dx: 0, dy: 0, travelled: false });
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    const el = button.current;
    if (!el || !isLive()) return;
    let frame = 0;
    let last = 0;
    const step = (time: number) => {
      const b = body.current;
      const dt = Math.min(0.03, last ? (time - last) / 1000 : 0.016);
      last = time;
      const wantY = b.held ? Math.max(-6, b.dy > PULL ? PULL + (b.dy - PULL) * 0.25 : b.dy) : 0;
      const wantA = b.held ? Math.max(-16, Math.min(16, -b.dx * 0.09)) : 0;
      b.vy += ((wantY - b.y) * (b.held ? 420 : 170) - b.vy * (b.held ? 34 : 11)) * dt;
      b.va += ((wantA - b.a) * (b.held ? 160 : 26) - b.va * (b.held ? 18 : 1.7)) * dt;
      b.y += b.vy * dt;
      b.a += b.va * dt;
      el.style.setProperty('--y', `${b.y.toFixed(2)}px`);
      el.style.setProperty('--a', `${b.a.toFixed(3)}deg`);
      const resting = !b.held && Math.abs(b.y) + Math.abs(b.vy) + Math.abs(b.a) + Math.abs(b.va) < 0.08;
      frame = resting ? 0 : requestAnimationFrame(step);
      if (resting) last = 0;
    };
    wake.current = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    // It is still swinging when the visitor arrives.
    body.current.va = 34;
    wake.current();
    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      wake.current = () => {};
    };
  }, []);

  const release = () => {
    const b = body.current;
    if (!b.held) return;
    b.held = false;
    if (b.dy > PULL * 0.6) onPull();
    wake.current();
  };

  return (
    <button
      ref={button}
      type="button"
      className="rope"
      aria-label={label}
      onPointerEnter={(event) => {
        body.current.va += event.movementX > 0 ? -26 : 26;
        wake.current();
      }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        Object.assign(body.current, { held: true, startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, travelled: false });
        wake.current();
      }}
      onPointerMove={(event) => {
        const b = body.current;
        if (!b.held) return;
        b.dx = event.clientX - b.startX;
        b.dy = event.clientY - b.startY;
        if (Math.abs(b.dx) + Math.abs(b.dy) > 8) b.travelled = true;
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onClick={() => {
        // A drag has already been answered on release; a press gives the rope a short tug.
        if (body.current.travelled) {
          body.current.travelled = false;
          return;
        }
        body.current.vy = 620;
        wake.current();
        onPull();
      }}
    >
      <span className="rope__body">
        <span className="rope__cord" />
        <svg className="rope__tassel" viewBox="0 0 56 150" aria-hidden="true">
          <defs>
            <linearGradient id="tassel" x1="0" x2="1">
              <stop offset="0" stopColor="#6d3a2c" />
              <stop offset=".34" stopColor="#f0c4ae" />
              <stop offset=".6" stopColor="#c98a70" />
              <stop offset="1" stopColor="#552a20" />
            </linearGradient>
          </defs>
          <path d="M16 54C12 92 8 118 4 142c8 5 40 5 48 0-4-24-8-50-12-88z" fill="url(#tassel)" />
          <g stroke="#5b2a20" strokeWidth="1.1" fill="none" opacity=".7">
            <path d="M20 58C17 92 14 118 11 144M24 58c-2 34-4 60-5 88M28 58v89M32 58c2 34 4 60 5 88M36 58c3 34 6 60 9 86" />
          </g>
          <ellipse cx="28" cy="24" rx="17" ry="19" fill="url(#tassel)" />
          <g stroke="#5b2a20" strokeWidth="1.1" fill="none" opacity=".5">
            <path d="M14 14c8 6 20 8 28 4M11 24c10 7 24 8 34 2M13 34c9 5 21 6 30 1" />
          </g>
          <rect x="13" y="42" width="30" height="13" rx="5" fill="#e04029" />
          <path d="M14 46.500h28M14 50.500h28" stroke="#7d1b10" strokeWidth="1" />
        </svg>
        <span className="rope__hint" data-on={showHint || undefined} aria-hidden="true">
          {hint}
        </span>
      </span>
    </button>
  );
}
