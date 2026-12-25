(globalThis.switchboardLooks ??= {})["rcl"] = { "handpan": (() => {
// rcl: a hit goes away from the hand: the tone of the body gets smaller until it is a point. Less motion: it stands for a moment and is gone.
const AWAY = 'cubic-bezier(.22, .61, .36, 1)', moves = new WeakMap();
const run = (el, frames, duration) => { moves.get(el)?.cancel(); moves.set(el, el.animate(frames, { duration, easing: AWAY })); };
const look = {
  hit(field, note, still) {
    const [tone, spark] = [field.querySelector('.fall'), field.querySelector('.spark')], near = 0.72 + 0.22 * note.strength;
    run(tone, still ? [{ scale: near }, { scale: near }] : [{ scale: near }, { scale: 0 }], still ? 260 : 900);
    if (note.by !== 'app') run(spark, still ? [{ scale: 1 }, { scale: 1 }] : [{ scale: 1 }, { scale: 1, offset: 0.3 }, { scale: 0 }], still ? 260 : 700);
  },
};
return look;
})(), "touch-pad": (() => {
// rcl: the sphere, on a canvas, turned by the two values. It goes to its place softly and then nothing runs; with less motion it is there at once.
const TAU = Math.PI * 2, COUNT = 150, turned = new WeakMap();
const POINTS = Array.from({ length: COUNT }, (_, i) => { const y = 1 - 2 * (i + 0.5) / COUNT, a = i * Math.PI * (3 - Math.sqrt(5)), w = Math.sqrt(1 - y * y); return [w * Math.cos(a), y, w * Math.sin(a), [0.8, 1.5, 1, 2.1, 1.2][i * 7 % 5]]; });
const look = {
  frame(part, fingers, still) {
    const canvas = part.querySelector('canvas'), W = canvas.clientWidth, H = canvas.clientHeight, k = Math.min(2, devicePixelRatio || 1), style = getComputedStyle(canvas), [ink, back] = ['--fg', '--back'].map(n => style.getPropertyValue(n).trim());
    if (!W) return false;
    if (!ink) return true; // the colours come with the style sheet
    const own = n => +part.style.getPropertyValue(n) || 0, to = [(own('--x') - 0.5) * 3.4, (own('--y') - 0.5) * 2.2], was = still ? to : turned.get(part) ?? to, now = was.map((v, i) => Math.abs(to[i] - v) < 0.004 ? to[i] : v + (to[i] - v) * 0.22);
    turned.set(part, now);
    if (canvas.width !== Math.round(W * k)) canvas.width = Math.round(W * k);
    if (canvas.height !== Math.round(H * k)) canvas.height = Math.round(H * k);
    const g = canvas.getContext('2d'), R = Math.min(W, H) * 0.36, [ya, xa] = now, [cy, sy, cx, sx] = [Math.cos(ya), Math.sin(ya), Math.cos(xa), Math.sin(xa)];
    const turn = ([x, y, z]) => { const a = x * cy + z * sy, b = z * cy - x * sy; return [a, y * cx + b * sx, b * cx - y * sx]; };
    g.setTransform(k, 0, 0, k, W / 2 * k, H / 2 * k); g.clearRect(-W, -H, 2 * W, 2 * H);
    g.fillStyle = g.strokeStyle = ink; g.lineWidth = 1;
    g.globalAlpha = 0.55; g.beginPath(); g.arc(0, 0, R * 1.1, 0, TAU); g.stroke();
    g.globalAlpha = 1;
    const ring = behind => { g.strokeStyle = behind ? back : ink; g.beginPath(); let on = false; for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, v = turn([Math.cos(a) * 1.1, Math.sin(a) * 0.42, Math.sin(a) * 1.016]); if (v[2] < 0 === behind) { g[on ? 'lineTo' : 'moveTo'](v[0] * R, v[1] * R); on = true; } else on = false; } g.stroke(); };
    ring(true);
    for (const [[x, y, z], r] of POINTS.map(p => [turn(p), p[3]]).sort((a, b) => a[0][2] - b[0][2])) { g.fillStyle = z < 0 ? back : ink; g.beginPath(); g.arc(x * R, y * R, r * R / 62 * (z < 0 ? 0.6 : 0.6 + 0.6 * z), 0, TAU); g.fill(); }
    ring(false);
    return now.some((v, i) => v !== to[i]);
  },
};
return look;
})(), "harmony-pad": (() => {
// rcl: the circles of the sphere, one for each lane, on a canvas, at the right of the names. The first finger turns them; when all are up they go back, and then nothing runs. With less motion they are there at once.
const TAU = Math.PI * 2, turned = new WeakMap(), began = new WeakMap();
const look = {
  frame(part, fingers, still) {
    const canvas = part.querySelector('canvas'), W = canvas.clientWidth, H = canvas.clientHeight, k = Math.min(2, devicePixelRatio || 1), style = getComputedStyle(canvas), [ink, red, back] = ['--fg', '--red', '--back'].map(n => style.getPropertyValue(n).trim());
    if (!W) return false;
    if (!ink) return true; // the colours come with the style sheet
    if (!fingers.length) began.delete(part); else if (!began.has(part)) began.set(part, fingers[0].x);
    const to = fingers.length ? (fingers[0].x - began.get(part)) * 1.6 : 0, was = still ? to : turned.get(part) ?? 0, now = Math.abs(to - was) < 0.004 ? to : was + (to - was) * 0.22;
    turned.set(part, now);
    if (canvas.width !== Math.round(W * k)) canvas.width = Math.round(W * k);
    if (canvas.height !== Math.round(H * k)) canvas.height = Math.round(H * k);
    const g = canvas.getContext('2d'), R = H / 2 - 4, mid = 94 + R - W / 2; // a true circle: where the pad is narrow its edge goes out of the picture
    g.setTransform(k, 0, 0, k, W / 2 * k, H / 2 * k); g.clearRect(-W, -H, 2 * W, 2 * H);
    g.strokeStyle = ink; g.lineWidth = 1; g.globalAlpha = 0.55; g.beginPath(); g.arc(mid, 0, R, 0, TAU); g.stroke(); g.globalAlpha = 1;
    for (const lane of part.querySelectorAll('[data-el="lane"]')) {
      const y = lane.offsetTop + lane.offsetHeight / 2 - H / 2, half = Math.sqrt(Math.max(0, R * R - y * y)) - 9, large = lane.hasAttribute('data-wide'), front = lane.hasAttribute('data-hit') ? red : ink, count = Math.max(5, Math.round(half * TAU / 52) * 2 + 1); // as far apart on each circle
      for (let i = 0; i < count; i++) {
        const a = (i + 0.5) / count * TAU + now, z = Math.cos(a), x = mid + Math.sin(a) * half;
        if (z < 0 && !large) continue; // the small ones behind would be dust
        g.fillStyle = z < 0 ? back : front; g.beginPath(); g.arc(x, y + z * 4, (large ? 4.4 : 1.9) * (z < 0 ? 0.5 : 0.45 + 0.6 * z), 0, TAU); g.fill();
      }
    }
    return now !== to;
  },
};
return look;
})(), "radar": (() => {
// rcl: each circle has its points, and they stand still: they get large as the one that turns goes by.
const TAU = Math.PI * 2, INKS = ['fg', 'bg', 'red', 'line', 'back'];
/** The canvas in the size of the view, empty, and the inks of the look. Nothing while the tile is out of the page, or an ink is not there yet. */
function pen(part, { w, h }) {
  const canvas = part.querySelector('canvas'), k = Math.min(2, devicePixelRatio || 1), W = Math.round(w * k), H = Math.round(h * k), style = getComputedStyle(part), c = Object.fromEntries(INKS.map(n => [n, style.getPropertyValue(`--${n}`).trim()]));
  if (W < 9 || H < 9 || INKS.some(n => !c[n])) return [];
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;
  const g = canvas.getContext('2d');
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, w, h);
  Object.assign(g, { globalAlpha: 1, lineWidth: 1, lineCap: 'butt', lineJoin: 'round' });
  return [g, c];
}
const look = {
  frame(part, view) {
    const [g, c] = pen(part, view);
    if (!g) return;
    const { radius: R, rings, marks } = view, x0 = view.left + view.centre, y0 = view.top + view.centre, A = t => t * TAU - TAU / 4, point = (x, y, r) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); };
    g.strokeStyle = c.line; g.beginPath(); for (const { radius: r } of rings) point(x0, y0, r); g.stroke();
    g.strokeStyle = c.fg; g.beginPath(); for (const { at, on } of marks) if (on) { g.moveTo(x0, y0); g.lineTo(x0 + Math.cos(A(at)) * R * 1.1, y0 + Math.sin(A(at)) * R * 1.1); } g.stroke();
    for (const { radius: r, dots } of rings) {
      const n = Math.max(6, Math.round(TAU * r / 11)), reach = Math.min(0.5, 96 / (TAU * r));
      g.fillStyle = c.back; g.beginPath(); for (let i = 0; i < n; i++) point(x0 + Math.cos(A(i / n)) * r, y0 + Math.sin(A(i / n)) * r, 1.2); g.fill();
      g.fillStyle = c.fg; g.beginPath();
      for (let i = 0; i < n; i++) { const near = Math.max(0, ...dots.map(({ at }) => 1 - (((at - i / n) % 1 + 1) % 1) / reach)); if (near && near < 1 - (dots.some(d => d.level) ? 17 : 13) / Math.max(18, reach * TAU * r)) point(x0 + Math.cos(A(i / n)) * r, y0 + Math.sin(A(i / n)) * r, 1.2 + 3.8 * near ** 1.5); }
      g.fill();
      for (const { at, level } of dots) {
        const x = x0 + Math.cos(A(at)) * r, y = y0 + Math.sin(A(at)) * r;
        g.fillStyle = c.bg; g.beginPath(); point(x, y, 9); g.fill();
        g.fillStyle = level ? c.red : c.fg; g.beginPath(); point(x, y, 7); g.fill();
        if (level) { g.strokeStyle = c.red; g.lineWidth = 1.5; g.globalAlpha = Math.min(1, level * 2); g.beginPath(); point(x, y, 12); g.stroke(); g.globalAlpha = 1; g.lineWidth = 1; }
      }
    }
    g.fillStyle = c.fg; g.beginPath(); point(x0, y0, 2.5); g.fill();
  },
};
return look;
})(), "bloom": (() => {
// rcl: threads, and points on the one that is picked. A point has its place in time, so it goes with its thread.
const TAU = Math.PI * 2, INKS = ['fg', 'bg', 'red', 'line', 'soft', 'back'];
/** The canvas in the size of the view, empty, and the inks of the look. Nothing while the tile is out of the page, or an ink is not there yet. */
function pen(part, { w, h }) {
  const canvas = part.querySelector('canvas'), k = Math.min(2, devicePixelRatio || 1), W = Math.round(w * k), H = Math.round(h * k), style = getComputedStyle(part), c = Object.fromEntries(INKS.map(n => [n, style.getPropertyValue(`--${n}`).trim()]));
  if (W < 9 || H < 9 || INKS.some(n => !c[n])) return [];
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;
  const g = canvas.getContext('2d');
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, w, h);
  Object.assign(g, { globalAlpha: 1, lineWidth: 1, lineCap: 'butt', lineJoin: 'round' });
  return [g, c];
}
/** A line of the bloom: voice k through the points. */
const way = (g, points, k, y) => { g.beginPath(); for (const [i, [x, values]] of points.entries()) g[i ? 'lineTo' : 'moveTo'](x, y(values[k])); };
const look = {
  frame(part, view) {
    const [g, c] = pen(part, view);
    if (!g) return;
    const { w, h, head, y, lines, heights, stages, past, next, chosen } = view, point = (x, v, r) => { g.moveTo(x + r, v); g.arc(x, v, r, 0, TAU); }, all = [...past, ...next.slice(1)];
    for (const s of stages) {
      const own = s.stage === chosen?.stage;
      if (own) { g.fillStyle = c.soft; g.fillRect(s.from, 0, s.to - s.from, h); }
      g.fillStyle = own ? c.fg : c.line; g.fillRect(s.from - 0.5, 0, 1, h); if (own) g.fillRect(s.to - 0.5, 0, 1, h);
      g.fillStyle = own ? c.red : c.fg; g.beginPath(); point((s.from + s.to) / 2, h - 16, own ? 5 : 1.8); g.fill();
    }
    /** The value of a line at x, between two of its points. */
    const height = (k, x) => { let i = 0; while (i < all.length - 2 && all[i + 1][0] < x) i++; const [[a, v], [b, u]] = [all[i], all[i + 1]], f = Math.min(1, Math.max(0, (x - a) / (b - a || 1))); return y(v[k] + (u[k] - v[k]) * f); }, step = stages.length ? (stages[0].to - stages[0].from) / 5 : 11;
    for (let k = 0; k < lines; k++) {
      const own = chosen?.line === k, ink = own ? c.red : c.fg;
      g.strokeStyle = ink; g.lineWidth = 2; way(g, past, k, y); g.stroke(); g.lineWidth = 1; g.strokeStyle = own ? c.red : c.back; way(g, next, k, y); g.stroke();
      if (!own) continue;
      g.fillStyle = ink; g.beginPath(); for (let x = stages[0].from; x < w + 6; x += step) if (Math.abs(x - head) > 17) point(x, height(k, x), x < head ? 4.6 * (0.62 + 0.38 * Math.max(0, x / head)) : 2.2); g.fill();
    }
    g.fillStyle = c.fg; g.fillRect(head - 0.5, 0, 1, h);
    for (let k = 0; k < lines; k++) { const v = y(heights[k]), own = chosen?.line === k; g.fillStyle = c.bg; g.beginPath(); point(head, v, own ? 13 : 9); g.fill(); g.fillStyle = own ? c.red : c.fg; g.beginPath(); point(head, v, own ? 10 : 6.5); g.fill(); }
  },
};
return look;
})(), "strip": (() => {
// rcl: points on a thread.
const TAU = Math.PI * 2, INKS = ['fg', 'bg', 'back'];
/** The canvas in the size of the view, empty, and the inks of the look. Nothing while the tile is out of the page, or an ink is not there yet. */
function pen(part, { w, h }) {
  const canvas = part.querySelector('canvas'), k = Math.min(2, devicePixelRatio || 1), W = Math.round(w * k), H = Math.round(h * k), style = getComputedStyle(part), c = Object.fromEntries(INKS.map(n => [n, style.getPropertyValue(`--${n}`).trim()]));
  if (W < 9 || H < 9 || INKS.some(n => !c[n])) return [];
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;
  const g = canvas.getContext('2d');
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, w, h);
  Object.assign(g, { globalAlpha: 1, lineWidth: 1, lineCap: 'butt', lineJoin: 'round' });
  return [g, c];
}
/** A note of another kind has data-other on its item. */
const others = part => [...part.querySelectorAll('[data-el="note"]')].map(n => !!n.closest('[data-other]'));
/** The steps, but for the short ones that touch a note. */
const clearOf = ({ ticks, notes }, by) => ticks.filter(t => t.on || notes.every(n => Math.abs(n.x - t.x) > by));
const look = {
  frame(part, view) {
    const [g, c] = pen(part, view);
    if (!g) return;
    const other = others(part), point = (x, r, ink) => { g.fillStyle = ink; g.beginPath(); g.arc(x, 14, r, 0, TAU); g.fill(); };
    g.fillStyle = c.fg; g.fillRect(0, 13.5, view.w, 1);
    for (const { x, on } of clearOf(view, 11)) if (on) { g.fillStyle = c.fg; g.fillRect(x - 0.5, 3, 1, 22); } else point(x, 1.4, c.back);
    for (const { i, x } of view.notes) {
      point(x, other[i] ? 14 : 10, c.bg); point(x, other[i] ? 9 : 7.5, c.fg);
      if (other[i]) { for (const [ink, wide] of [[c.bg, 7], [c.fg, 2]]) { g.strokeStyle = ink; g.lineWidth = wide; g.beginPath(); g.ellipse(x, 14, 18, 6, -0.42, 0, TAU); g.stroke(); } point(x, 9, c.fg); point(x, 6.5, c.bg); point(x, 5, c.fg); }
    }
  },
};
return look;
})(), "sphere": (() => {
// rcl: flat points, two tones, a hairline round them and one tilted ring. A point with a name has the colour of its group.
const TAU = Math.PI * 2, RING = Float32Array.from({ length: 363 }, (_, i) => { const a = (i / 3 | 0) / 120 * TAU; return [Math.cos(a) * 1.13, Math.sin(a) * 0.38, Math.sin(a) * 1.06][i % 3]; });
const look = {
  frame(part, b) {
    const { g, R } = b, ink = b.ink('--fg'), back = b.ink('--back'), red = b.ink('--red');
    if (!ink) return true; // the colours come with the style sheet
    const line = (stroke, width, alpha, draw) => { g.strokeStyle = stroke; g.lineWidth = width; g.globalAlpha = alpha; g.beginPath(); draw(); g.stroke(); };
    // the body: one flat tone, so that it is a thing and not a hole
    g.globalAlpha = 1; g.fillStyle = b.ink('--body'); g.beginPath(); g.arc(0, 0, R * 1.03, 0, TAU); g.fill();
    // and one flat step of it is in the shade: the side away from the light
    g.fillStyle = b.ink('--night'); g.beginPath(); g.arc(0, 0, R * 1.03, 0, TAU); g.arc(-R * 0.24, -R * 0.26, R * 1.06, 0, TAU, true); g.save(); g.clip('evenodd'); g.beginPath(); g.arc(0, 0, R * 1.03, 0, TAU); g.fill(); g.restore();
    line(ink, 1.2, 1, () => g.arc(0, 0, R * 1.03, 0, TAU));
    const ring = 1 - 0.72 * b.dim; // with one chosen the ring steps back: the links are the lines now
    line(back, 1, ring, () => b.line(g, RING, false));
    line(back, 1, 0.16 * b.hush, () => b.quiet(g, false));
    if (b.links.length) line(back, 1, 0.7, () => { for (const l of b.links) b.bow(g, l, false); });
    b.dust(g, { size: 1.3, sides: 'both', colour: (q, front) => front ? ink : back, alpha: (a, i) => b.z[i] < 0 ? Math.min(1, a * 3.2) : Math.max(a, 0.24) });
    b.dots(g, { front: false, pick: i => b.named[i], paint(g, group, alpha) { g.globalAlpha = Math.min(1, alpha * 3.2); g.fillStyle = back; g.fill(); } });
    line(ink, 1, 0.3 * b.hush, () => b.quiet(g, true));
    if (b.links.length) line(ink, 1.7, 0.85, () => { for (const l of b.links) b.bow(g, l, true); });
    b.dots(g, { back: false, pick: i => b.named[i] && i !== b.chosen, shape: (g, x, y, r, i) => b.form(g, i, x, y, r * 1.3 + 0.4), paint(g, group, alpha) { g.globalAlpha = Math.min(1, alpha * 1.3); g.fillStyle = b.hue(group); g.fill(); } });
    line(ink, 1, ring, () => b.line(g, RING, true));
    if (b.chosen >= 0 && b.z[b.chosen] > -0.05) {
      const x = b.x[b.chosen], y = b.y[b.chosen];
      for (const r of b.rings) line(red, 1, r.alpha, () => g.arc(x, y, r.r, 0, TAU));
      g.globalAlpha = 1; g.fillStyle = red; g.beginPath(); g.arc(x, y, b.r[b.chosen] * 1.3 + 4, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  },
};
return look;
})(), "sphere-swap": (() => {
// rcl: flat points, two tones, a hairline round them and one tilted ring. A point with a name has the colour of its group.
const TAU = Math.PI * 2, RING = Float32Array.from({ length: 363 }, (_, i) => { const a = (i / 3 | 0) / 120 * TAU; return [Math.cos(a) * 1.13, Math.sin(a) * 0.38, Math.sin(a) * 1.06][i % 3]; });
const look = {
  frame(part, b) {
    const { g, R } = b, ink = b.ink('--fg'), back = b.ink('--back'), red = b.ink('--red');
    if (!ink) return true; // the colours come with the style sheet
    const line = (stroke, width, alpha, draw) => { g.strokeStyle = stroke; g.lineWidth = width; g.globalAlpha = alpha; g.beginPath(); draw(); g.stroke(); };
    // the body: one flat tone, so that it is a thing and not a hole
    g.globalAlpha = 1; g.fillStyle = b.ink('--body'); g.beginPath(); g.arc(0, 0, R * 1.03, 0, TAU); g.fill();
    // and one flat step of it is in the shade: the side away from the light
    g.fillStyle = b.ink('--night'); g.beginPath(); g.arc(0, 0, R * 1.03, 0, TAU); g.arc(-R * 0.24, -R * 0.26, R * 1.06, 0, TAU, true); g.save(); g.clip('evenodd'); g.beginPath(); g.arc(0, 0, R * 1.03, 0, TAU); g.fill(); g.restore();
    line(ink, 1.2, 1, () => g.arc(0, 0, R * 1.03, 0, TAU));
    const ring = 1 - 0.72 * b.dim; // with one chosen the ring steps back: the links are the lines now
    line(back, 1, ring, () => b.line(g, RING, false));
    line(back, 1, 0.16 * b.hush, () => b.quiet(g, false));
    if (b.links.length) line(back, 1, 0.7, () => { for (const l of b.links) b.bow(g, l, false); });
    b.dust(g, { size: 1.3, sides: 'both', colour: (q, front) => front ? ink : back, alpha: (a, i) => b.z[i] < 0 ? Math.min(1, a * 3.2) : Math.max(a, 0.24) });
    b.dots(g, { front: false, pick: i => b.named[i], paint(g, group, alpha) { g.globalAlpha = Math.min(1, alpha * 3.2); g.fillStyle = back; g.fill(); } });
    line(ink, 1, 0.3 * b.hush, () => b.quiet(g, true));
    if (b.links.length) line(ink, 1.7, 0.85, () => { for (const l of b.links) b.bow(g, l, true); });
    b.dots(g, { back: false, pick: i => b.named[i] && i !== b.chosen, shape: (g, x, y, r, i) => b.form(g, i, x, y, r * 1.3 + 0.4), paint(g, group, alpha) { g.globalAlpha = Math.min(1, alpha * 1.3); g.fillStyle = b.hue(group); g.fill(); } });
    line(ink, 1, ring, () => b.line(g, RING, true));
    if (b.chosen >= 0 && b.z[b.chosen] > -0.05) {
      const x = b.x[b.chosen], y = b.y[b.chosen];
      for (const r of b.rings) line(red, 1, r.alpha, () => g.arc(x, y, r.r, 0, TAU));
      g.globalAlpha = 1; g.fillStyle = red; g.beginPath(); g.arc(x, y, b.r[b.chosen] * 1.3 + 4, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  },
};
return look;
})() };
