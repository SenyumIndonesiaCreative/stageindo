// The long loader, for a new tab or a new day: the s of the wordmark turns into a stage, the sound wave
// rises on it, and the stage folds back into the s while the bars grow into the other letters.
// It ends exactly on the wordmark that loader.js starts from.
const createStage = ({ mix, span, ease, out, area, sample, box, cutBar, align, outlines, WORD, INK, RED }) => {
  const C = 0.5522847;
  const DARK = [16, 18, 19];
  const PAPER = '#f4f5f5';
  const TURN = 57; // degrees the open stage is turned, and tilted
  const TILT = 13;

  // Outline of the s as strokes, y pointing up, baseline 0, height 500. Its corners are also the corners of the stage.
  const letterS = (() => {
    const points = [];
    let p = [146, 500];
    const curve = (a, b, c, d, n) => {
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        const u = 1 - t;
        points.push([0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]));
      }
      p = d;
    };
    const h = (x, y) => curve(p, [p[0] + C * (x - p[0]), p[1]], [x, y - C * (y - p[1])], [x, y], 14);
    const v = (x, y) => curve(p, [p[0], p[1] + C * (y - p[1])], [x - C * (x - p[0]), y], [x, y], 14);
    const l = (x, y) => curve(p, p, [x, y], [x, y], 8);
    h(160, 486), l(160, 470), v(70, 360), l(-25, 360), h(-45, 340), v(-25, 320), l(5, 320), h(178, 160), v(5, 0);
    l(-146, 0), h(-160, 14), l(-160, 30), v(-70, 140), l(25, 140), h(45, 160), v(25, 180), l(-5, 180), h(-178, 340);
    v(-5, 500), l(146, 500);
    return points;
  })();
  const table = (xs, ys) => (x) => {
    let i = 0;
    while (i < xs.length - 2 && x > xs[i + 1]) i++;
    return mix(ys[i], ys[i + 1], (x - xs[i]) / (xs[i + 1] - xs[i]));
  };
  const stageX = table([-178, -45, 178], [-300, -205, 300]);
  const stageY = table([0, 140, 180, 320, 360, 500], [0, 0.06, 0.075, 0.135, 0.885, 1]); // the roof goes up, the deck down
  const opened = letterS.map(([x, y]) => [stageX(x), stageY(y)]);

  // The wave on the stage, on a 1024 square. The middle five bars are the icon; the outer three come in for the letters.
  const BAR = 122;
  const STEP = 164;
  const MIDDLE = 610;
  const DOT = 228;
  const bars = [90, 130, 250, 390, 520, 330, 220, 120].map((h, i) => {
    const [outer, hole] = outlines[i + 1];
    const bar = sample(cutBar(BAR, h, BAR * 0.8, Math.min(BAR * 1.35, h * 0.4), Math.min(BAR * 0.09, h * 0.3)));
    const b = hole && box(sample(hole));
    return {
      h,
      x: 512 - BAR / 2 + (i - 4) * STEP,
      extra: i < 2 || i > 6,
      bar,
      letter: align(sample(outer), bar),
      hole: hole && sample(hole),
      eye: b && [b.left + b.width / 2, b.top + b.height / 2],
      exact: new Path2D(outlines[i + 1].join('')),
    };
  });

  const trace = (path, points) => {
    points.forEach((p, i) => (i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1])));
    path.closePath();
  };
  const forward = (points) => (area(points) < 0 ? [...points].reverse() : points);

  /** Draws the moment t, in seconds. Everything is in canvas pixels; place is where the wordmark stands. */
  return (pen, t, ratio, place) => {
    const W = pen.canvas.width;
    const H = pen.canvas.height;
    const { scale, left, base } = place;
    const word = (x, y) => [left + x * scale, base + y * scale];
    const plain = () => pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.save();
    plain();

    const fold = ease(span(t, 2.95, 3.85));
    const turned = ease(span(t, 0.5, 1.8));
    const open = turned * (1 - fold);
    const come = out(span(t, 0, 0.4));
    const yaw = (TURN * open * Math.PI) / 180;
    const pitch = (TILT * open * Math.PI) / 180;
    const high = mix(650, 800, open);
    const wide = 1440 * open;
    const fit = Math.min(W / 1750, H / 1150);
    const zoom = mix(fit * mix(1.05, 0.92, open) * mix(0.86, 1, come), (scale * 500) / 650, fold);
    const [cosY, sinY, cosP, sinP] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    const home = word(178, -250);
    const midX = mix(W / 2 - (1 - open) * 70 * zoom * (1 - fold), home[0], fold);
    const midY = mix(H / 2, home[1], fold);
    const project = (x, y, z) => {
      const d = z * cosY + x * sinY;
      return [midX + (x * cosY - z * sinY) * zoom, midY - ((y - high / 2) * cosP - d * sinP) * zoom, d * cosP + (y - high / 2) * sinP];
    };
    // The bars leave from where the open stage stood, so their view does not fold with it.
    const still = fit * 0.92;
    const a = (TURN * turned * Math.PI) / 180;
    const b = (TILT * turned * Math.PI) / 180;
    const onStage = (ix, iy) => {
      const z = -(ix - 512) * 0.727;
      const y = (512 - iy) * 0.727 - 8;
      const d = z * Math.cos(a) + 40 * Math.sin(a);
      return [W / 2 + (40 * Math.cos(a) - z * Math.sin(a)) * still, H / 2 - (y * Math.cos(b) - d * Math.sin(b)) * still];
    };
    pen.globalAlpha = come;

    // The s, pulled out into a stage: every edge of its outline becomes a wall.
    const profile = letterS.map(([x, y], i) => [mix(x * 1.3, opened[i][0], open), mix(y / 500, opened[i][1], open) * high]);
    const near = wide / 2;
    const walls = [];
    if (wide > 1)
      profile.forEach((p, i) => {
        const q = profile[(i + 1) % profile.length];
        const dx = q[0] - p[0];
        const dy = q[1] - p[1];
        const length = Math.hypot(dx, dy);
        if (length < 0.01) return;
        const nx = -dy / length;
        const ny = dx / length;
        if (nx * sinY * cosP + ny * sinP <= 0) return;
        const corners = [project(...p, near), project(...q, near), project(...q, -near), project(...p, -near)];
        const tone = Math.max(0, ny) * (p[1] < high / 2 ? 74 : 46) + Math.max(0, nx) * (p[0] < 0 ? 22 : 34);
        walls.push({
          corners,
          roof: p[0] > -150 && p[1] > high * 0.8,
          depth: corners.reduce((sum, c) => sum + c[2], 0),
          colour: `rgb(${DARK.map((k, j) => Math.round(k + tone * open * [1, 1.02, 1.05][j]))})`,
        });
      });
    walls.sort((p, q) => p.depth - q.depth);
    pen.lineWidth = 1.2 * ratio;
    pen.lineJoin = 'round';
    const paint = ({ corners, colour }) => {
      pen.fillStyle = pen.strokeStyle = colour;
      pen.beginPath();
      trace(pen, corners);
      pen.fill();
      pen.stroke();
    };
    const dark = new Path2D(); // everything dark, to turn the bars light in front of it
    for (const wall of walls) {
      paint(wall);
      trace(dark, forward(wall.corners));
    }

    // Red glow on the back wall, and four beams from the roof.
    if (open > 0.01) {
      const plane = (x) => {
        const o = project(x, 0, 0);
        const u = project(x, 0, -1);
        const v = project(x, 1, 0);
        pen.setTransform(u[0] - o[0], u[1] - o[1], v[0] - o[0], v[1] - o[1], o[0], o[1]);
      };
      const glow = open * span(t, 1.5, 2.2);
      const beams = open * span(t, 1.7, 2.3) * (1 - span(t, 3.05, 3.4));
      const eye = high / 2 + (512 - DOT) * 0.727;
      plane(-200);
      const red = pen.createRadialGradient(0, eye, 0, 0, eye, 520);
      red.addColorStop(0, `rgba(224,64,41,${0.62 * glow})`);
      red.addColorStop(1, 'rgba(224,64,41,0)');
      pen.fillStyle = red;
      pen.fillRect(-wide / 2, high * 0.14, wide, high * 0.74);
      plane(0);
      const lamps = [
        [-0.36, -0.12, 0.3],
        [0.36, 0.12, 0.3],
        [-0.14, -0.34, 0.18],
        [0.14, 0.34, 0.18],
      ];
      for (const [from, to, strength] of lamps) {
        const x0 = from * wide;
        const x1 = (to + Math.sin(t * 3 + from * 9) * 0.04) * wide;
        const top = high * 0.885;
        const floor = high * 0.12;
        const light = pen.createLinearGradient(0, top, 0, floor);
        light.addColorStop(0, `rgba(244,245,245,${strength * beams})`);
        light.addColorStop(1, 'rgba(244,245,245,0)');
        pen.fillStyle = light;
        pen.beginPath();
        trace(pen, [[x0 - 10, top], [x0 + 10, top], [x1 + 95, floor], [x1 - 95, floor]]);
        pen.fill();
      }
      plain();
      walls.filter((wall) => wall.roof).forEach(paint); // the roof hides the top of the lights
    }

    // The near side of the stage is the s itself.
    const side = profile.map((p) => project(p[0], p[1], near));
    const face = new Path2D();
    trace(face, side);
    trace(dark, forward(side));
    pen.fillStyle = INK;
    pen.fill(face);

    // The bars grow into the letters.
    const beat = span(t, 2.2, 2.5) * (1 - span(t, 2.8, 3.1));
    const late = (i) => (i < 4 ? (4 - i) * 0.05 : (i - 4) * 0.03);
    const morph = (i) => ease(span(t, 3.12 + late(i), 3.98 + late(i)));
    const marks = [];
    bars.forEach((g, i) => {
      const m = morph(i);
      const wait = Math.abs(i - 4) * 0.14;
      const risen = g.extra ? out(span(t, 2.75, 3.2)) : out(span(t, 1.45 + wait, 2.1 + wait));
      if (risen <= 0) return;
      const mark = new Path2D();
      marks.push(mark);
      if (m >= 1) return mark.addPath(g.exact, new DOMMatrix([scale, 0, 0, scale, left, base]));
      const tall = risen * (1 + (i === 4 ? 0.04 : 0.22) * Math.sin(t * 9 + i * 1.7) * beat);
      const between = (p, q) => {
        const from = onStage(g.x + p[0], MIDDLE + (p[1] - g.h / 2) * tall);
        const to = word(...q);
        return [mix(from[0], to[0], m), mix(from[1], to[1], m)];
      };
      trace(mark, g.letter.map((q, j) => between(g.bar[j], q)));
      const grow = ease(span(m, 0.45, 1));
      if (g.hole && grow > 0)
        trace(mark, g.hole.map((q) => between([BAR / 2, g.h / 2], [mix(g.eye[0], q[0], grow), mix(g.eye[1], q[1], grow)])));
    });
    for (const mark of marks) pen.fill(mark, 'evenodd');
    if (open > 0.002) {
      pen.save();
      pen.clip(dark);
      pen.fillStyle = PAPER;
      for (const mark of marks) pen.fill(mark, 'evenodd');
      pen.restore();
    }

    // The red dot starts as the full stop of the s, hops over the wave and lands on the i.
    const disc = (x, y, r) => {
      pen.fillStyle = RED;
      pen.beginPath();
      pen.arc(x, y, r, 0, 7);
      pen.fill();
    };
    const hop = ease(span(t, 0.75, 1.75));
    const land = morph(4);
    const start = project(318 * 1.3, 73 * 1.3, 0);
    const above = onStage(512, DOT);
    const i = word(...WORD.i);
    const x = mix(start[0], above[0], hop);
    const y = mix(start[1], above[1], hop) - Math.sin(Math.PI * hop) * 60 * zoom;
    // The full stop of the wordmark pops up in its own place once the word is there.
    const pop = span(t, 4.15, 4.6);
    if (pop > 0) disc(...word(...WORD.stop), WORD.dot * scale * (out(pop) + 0.22 * Math.sin(Math.PI * pop)));
    disc(mix(x, i[0], land), mix(y, i[1], land), mix(mix(73 * 1.3 * zoom, 88 * 0.727 * still, hop), WORD.dot * scale, land));
    pen.restore();
  };
};
