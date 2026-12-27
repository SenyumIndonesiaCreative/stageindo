// The first thing a visitor sees: the wordmark folds into the icon, the bars move while the page loads,
// and the icon opens into the logo in the bar. Plain script, because it runs before the page's own code.
(() => {
  const page = document.documentElement;
  const again = new URLSearchParams(location.search).has('loader');
  let seen = false;
  try {
    seen = sessionStorage.getItem('stageindo-loader') === 'seen';
    sessionStorage.setItem('stageindo-loader', 'seen');
  } catch {
    // Storage can be blocked. The loader then shows on every page, which is fine.
  }
  if ((seen && !again) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const FOLD = 1.05; // seconds from the wordmark to the icon
  const SHORTEST = 1.35; // the icon is seen for at least a moment
  const LONGEST = 4; // a slow picture never holds the page back longer than this
  const LEAVE = 0.85; // seconds from the icon to the logo in the bar
  const INK = '#101213';
  const RED = '#e04029';
  const GROUND = [233, 234, 235];

  const C = 0.5522847;
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const span = (t, a, b) => clamp((t - a) / (b - a));
  const ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);
  const out = (x) => 1 - (1 - x) ** 3;

  // The wordmark, in its own units, and the icon, on a 1024 square.
  const WORD = { width: 4333, top: -730, height: 943, i: [2471.4, -640], stop: [4244.4, -86], dot: 88 };
  const BARS = [250, 390, 520, 330, 220];
  const BAR = 122;
  const STEP = 164;
  const MIDDLE = 610;
  const POINTS = 140;

  const sample = (d) => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    const length = path.getTotalLength();
    return Array.from({ length: POINTS }, (_, n) => {
      const p = path.getPointAtLength((length * n) / POINTS);
      return [p.x, p.y];
    });
  };
  const area = (points) =>
    points.reduce((sum, a, n) => {
      const b = points[(n + 1) % points.length];
      return sum + a[0] * b[1] - b[0] * a[1];
    }, 0);
  const box = (points) => {
    const x = points.map((p) => p[0]);
    const y = points.map((p) => p[1]);
    const left = Math.min(...x);
    const top = Math.min(...y);
    return { left, top, width: Math.max(...x) - left, height: Math.max(...y) - top };
  };
  const unit = (points) => {
    const b = box(points);
    return points.map((p) => [(p[0] - b.left) / b.width, (p[1] - b.top) / b.height]);
  };
  // A bar has the cut of the letters: a long curve top left and bottom right, tight corners elsewhere.
  const barPath = (h) => {
    const w = BAR;
    const a = w * 0.8;
    const b = Math.min(w * 1.35, h * 0.4);
    const r = w * 0.09;
    return `M${w - r} 0Q${w} 0 ${w} ${r}L${w} ${h - b}C${w} ${h - b * (1 - C)} ${w - a * (1 - C)} ${h} ${w - a} ${h}L${r} ${h}Q0 ${h} 0 ${h - r}L0 ${b}C0 ${b * (1 - C)} ${a * (1 - C)} 0 ${a} 0Z`;
  };

  // The outlines come in this order; a, g, e, d and o are followed by the hole inside them.
  const outlines = __LETTERS__.match(/M[^M]*/g);
  const holed = [0, 0, 1, 1, 1, 0, 0, 1, 1];
  const toBar = [0, 0, 0, 0, 1, 2, 3, 4, 4]; // s, t and a tuck in behind the g, o behind the d
  const glyphs = holed.map((hole, n) => {
    const at = toBar[n];
    const height = BARS[at];
    const paths = outlines.splice(0, 1 + hole);
    const bar = sample(barPath(height));
    let letter = sample(paths[0]);
    if (area(letter) * area(bar) < 0) letter.reverse();
    // Start the letter where its outline agrees best with the bar's, so it does not twist on the way.
    const u = unit(bar);
    const v = unit(letter);
    let best = 0;
    let lowest = Infinity;
    for (let k = 0; k < POINTS; k++) {
      let miss = 0;
      for (let j = 0; j < POINTS; j += 4) {
        const q = v[(j + k) % POINTS];
        miss += (u[j][0] - q[0]) ** 2 + (u[j][1] - q[1]) ** 2;
      }
      if (miss < lowest) [lowest, best] = [miss, k];
    }
    letter = letter.slice(best).concat(letter.slice(0, best));
    const b = box(letter);
    const inner = hole ? sample(paths[1]) : null;
    const i = inner && box(inner);
    return {
      at,
      height,
      bar,
      letter,
      inner,
      far: Math.abs(n - 5),
      exact: new Path2D(paths.join('')),
      x: b.left + b.width / 2,
      y: b.top + b.height / 2,
      holeX: i ? i.left + i.width / 2 : 0,
      holeY: i ? i.top + i.height / 2 : 0,
    };
  });

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.className = 'loader';
  canvas.style.cssText = 'position:fixed;inset:0;z-index:90;width:100%;height:100%';
  document.body.prepend(canvas);
  page.dataset.loading = '';
  const pen = canvas.getContext('2d');

  /** t: how far the fold is, 0 to 1. leave: how far the icon is on its way to the bar. swing: how much the bars move. */
  const draw = (t, clock, swing, leave, bar) => {
    const ratio = Math.min(2, devicePixelRatio || 1);
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (canvas.width !== Math.round(W * ratio) || canvas.height !== Math.round(H * ratio)) {
      canvas.width = Math.round(W * ratio);
      canvas.height = Math.round(H * ratio);
    }
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, W, H);
    pen.fillStyle = `rgba(${GROUND},${1 - ease(span(leave, 0.4, 0.95))})`;
    pen.fillRect(0, 0, W, H);

    // The wordmark stands in the middle at first, and in the bar at the end.
    let scale = Math.min((W * 0.62) / WORD.width, 640 / WORD.width);
    let left = W / 2 - (WORD.width / 2) * scale;
    let base = H / 2 - (WORD.top + WORD.height / 2) * scale;
    if (bar) {
      scale = bar.width / WORD.width;
      left = bar.left;
      base = bar.top - WORD.top * scale;
    }
    const word = (x, y) => [left + x * scale, base + y * scale];
    const size = Math.min(W, H, 720) / 2600;
    const icon = (x, y) => [W / 2 + (x - 512) * size, H / 2 + (y - 505) * size];
    const wave = (at) => 1 + swing * (at === 2 ? 0.1 : 0.34) * Math.sin(clock * 7.5 - at * 1.25);
    const slim = (far) => ease(span(t, 0.04 + (5 - far) * 0.02, 0.52 + (5 - far) * 0.02));
    const close = ease(span(t, 0.24, 1));

    pen.fillStyle = INK;
    for (const g of glyphs) {
      const m = slim(g.far);
      const path = new Path2D();
      if (m <= 0) path.addPath(g.exact, new DOMMatrix([scale, 0, 0, scale, left, base]));
      else {
        const from = word(g.x, g.y);
        const to = icon(512 + (g.at - 2) * STEP, MIDDLE);
        const x = mix(from[0], to[0], close);
        const y = mix(from[1], to[1], close);
        const z = mix(scale, size, close);
        const tall = wave(g.at);
        const trace = (letter, barX, barY, n) => {
          const px = x + mix((letter[0] - g.x) * scale, (barX - BAR / 2) * z, m);
          const py = y + mix((letter[1] - g.y) * scale, (barY - g.height / 2) * tall * z, m);
          if (n) path.lineTo(px, py);
          else path.moveTo(px, py);
        };
        g.letter.forEach((p, n) => trace(p, g.bar[n][0], g.bar[n][1], n));
        path.closePath();
        const open = 1 - ease(span(m, 0, 0.55));
        if (g.inner && open > 0) {
          g.inner.forEach((p, n) => trace([mix(g.holeX, p[0], open), mix(g.holeY, p[1], open)], BAR / 2, g.height / 2, n));
          path.closePath();
        }
      }
      pen.fill(path, 'evenodd');
    }

    const disc = ([x, y], r) => {
      pen.beginPath();
      pen.arc(x, y, r, 0, 7);
      pen.fill();
    };
    pen.fillStyle = RED;
    const full = 1 - ease(span(t, 0, 0.28));
    if (full > 0) disc(word(...WORD.stop), WORD.dot * scale * full);
    const a = word(...WORD.i);
    const b = icon(512, MIDDLE - 260 * wave(2) - 122);
    disc([mix(a[0], b[0], close), mix(a[1], b[1], close)], WORD.dot * mix(scale, size, close));
  };

  const ready = () => {
    const hero = document.querySelector('.hero');
    const picture = document.querySelector('.wave__frame img');
    return hero?.dataset.ready !== undefined && document.fonts.status === 'loaded' && (!picture || picture.complete);
  };

  let start = 0;
  let last = 0;
  let swing = 0;
  let leaving = 0;
  let skipped = false;
  const hold = (event) => event.preventDefault();
  const skip = () => (skipped = true);
  const done = () => {
    canvas.remove();
    delete page.dataset.loading;
    removeEventListener('wheel', hold);
    removeEventListener('touchmove', hold);
    removeEventListener('pointerdown', skip);
    removeEventListener('keydown', skip);
  };
  addEventListener('wheel', hold, { passive: false });
  addEventListener('touchmove', hold, { passive: false });
  addEventListener('pointerdown', skip);
  addEventListener('keydown', skip);
  // Animation frames stop in a hidden tab. A timer makes sure the page is open when someone comes back.
  setTimeout(done, (LONGEST + LEAVE + 1) * 1000);

  const tick = (now) => {
    if (!canvas.isConnected) return;
    start ||= now;
    const time = (now - start) / 1000;
    const step = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (skipped) return done();
    if (!leaving && ((time > SHORTEST && ready()) || time > LONGEST)) leaving = time;
    swing = clamp(swing + (time > FOLD && !leaving ? step : -step) / 0.25);

    if (!leaving) draw(span(time, 0.2, FOLD), time, swing, 0);
    else {
      const leave = clamp((time - leaving) / LEAVE);
      const logo = document.querySelector('.bar .logo')?.getBoundingClientRect();
      if (leave >= 1 || !logo) return done();
      // Someone who comes back halfway down the page lands in a dark part: no flight, only a fade.
      if (page.dataset.tone === 'dark') {
        canvas.style.opacity = 1 - leave;
        draw(1, time, swing, 0);
      } else draw(1 - leave, time, swing, leave, logo);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
