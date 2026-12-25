(globalThis.switchboardLooks ??= {})["portfolio"] = { "handpan": (() => {
// portfolio: the land, on a canvas. It is one sum of hills, one for each field, and the lines are its contours: the squares of a grid are walked and each side that a level crosses gives an end of a line.
// The hill of a field stands in the field. A hit makes it a little higher, so that its own lines draw nearer; the land of the others stays.
const TAU = Math.PI * 2, CELL = 4, STEP = 0.125, kept = new Map();
const INKS = ['ink', 'orange', 'ground', 'topo-a', 'topo-ai'];
/** The edge of a hill is not a circle: two slow waves go round it. */
const lobe = (i, angle) => 1 + 0.07 * Math.sin(2 * angle + i * 2.4) + 0.05 * Math.sin(3 * angle - i * 1.7);

const look = {
  frame(part, fields, still, now) {
    const canvas = part.querySelector('canvas'), box = canvas.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), W = box.width, H = box.height, w = Math.round(W * k), h = Math.round(H * k);
    if (w < 40 || h < 40) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const g = canvas.getContext('2d'), style = getComputedStyle(canvas), c = Object.fromEntries(INKS.map(n => [n, style.getPropertyValue(`--${n}`).trim()]));
    if (INKS.some(n => !c[n])) return false; // the colours come with the style sheet: not all there yet
    g.setTransform(k, 0, 0, k, 0, 0);
    g.clearRect(0, 0, W, H);
    const last = Math.max(1, fields.length - 1), R = W / 2;
    const hills = fields.map((f, i) => {
      const r = f.el.getBoundingClientRect(), level = f.note ? f.level : 0, age = level ? Math.max(0, now - f.note.time) / 1000 : 0, high = i / last;
      // low is broad and flat, high is narrow and steep
      return { f, i, level, age, x: r.x - box.x + r.width / 2, y: r.y - box.y + r.height / 2, half: r.width / 2, wide: r.width * (0.4 - 0.05 * high), tall: 0.8 + 0.2 * high + (still ? 0 : level * 0.22 * Math.min(1, age / 0.06)) };
    });
    const nx = Math.ceil(W / CELL) + 1, ny = Math.ceil(H / CELL) + 1, land = new Float32Array(nx * ny);
    // the form of each hill and of the ground stays while the tile has its size: it is worked out one time, and a frame only adds them up
    const key = [nx, ny, ...hills.flatMap(q => [q.x, q.y].map(Math.round))].join();
    let forms = kept.get(key);
    if (!forms) {
      const ground = new Float32Array(nx * ny);
      for (let j = 0, n = 0; j < ny; j++) for (let i = 0; i < nx; i++, n++) ground[n] = 0.05 * Math.sin(i * CELL * 0.021 + 1) + 0.05 * Math.cos(j * CELL * 0.018 - i * CELL * 0.008);
      forms = { ground, hills: hills.map(q => {
        const form = new Float32Array(nx * ny), far = q.wide * 3.6, i0 = Math.max(0, Math.floor((q.x - far) / CELL)), i1 = Math.min(nx, Math.ceil((q.x + far) / CELL)), j0 = Math.max(0, Math.floor((q.y - far) / CELL)), j1 = Math.min(ny, Math.ceil((q.y + far) / CELL));
        for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const dx = i * CELL - q.x, dy = j * CELL - q.y, reach = q.wide * lobe(q.i, Math.atan2(dy, dx)); form[j * nx + i] = Math.exp(-(dx * dx + dy * dy) / (2 * reach * reach)); }
        return form;
      }) };
      if (kept.size > 20) kept.clear(); // a window that a person draws larger has many sizes
      kept.set(key, forms);
    }
    land.set(forms.ground);
    for (const [q, form] of forms.hills.entries()) { const tall = hills[q].tall; for (let n = 0; n < land.length; n++) land[n] += tall * form[n]; }
    g.save();
    g.beginPath(); g.arc(R, R, R - 1.5, 0, TAU); g.clip();
    // each square of the grid gives its piece of each level that goes through it
    const lines = [];
    for (let j = 0; j < ny - 1; j++) for (let i = 0, n = j * nx; i < nx - 1; i++, n++) {
      const a = land[n], b = land[n + 1], d = land[n + nx], e = land[n + nx + 1], low = Math.min(a, b, d, e), high = Math.max(a, b, d, e), x = i * CELL, y = j * CELL;
      for (let l = Math.max(1, Math.floor(low / STEP) + 1); l * STEP < high; l++) {
        const level = l * STEP, line = lines[l] ??= [], ends = [];
        if ((a > level) !== (b > level)) ends.push(x + CELL * (level - a) / (b - a), y);
        if ((b > level) !== (e > level)) ends.push(x + CELL, y + CELL * (level - b) / (e - b));
        if ((d > level) !== (e > level)) ends.push(x + CELL * (level - d) / (e - d), y + CELL);
        if ((a > level) !== (d > level)) ends.push(x, y + CELL * (level - a) / (d - a));
        line.push(...ends);
      }
    }
    const draw = (ink, wide, alpha, each = 1) => lines.forEach((line, l) => {
      if (l % each) return;
      const idx = l % 4 === 0;
      g.beginPath();
      for (let n = 0; n < line.length; n += 4) { g.moveTo(line[n], line[n + 1]); g.lineTo(line[n + 2], line[n + 3]); }
      g.strokeStyle = ink; g.lineWidth = (idx ? 1.3 : 0.9) + wide; g.globalAlpha = alpha ?? +(idx ? c['topo-ai'] : c['topo-a']);
      g.stroke();
    });
    draw(c.ink, 0);
    // a peak that is struck: its own lines are orange, on a little of the same light, and it is gone soon
    for (const { f, level, age, x, y, half } of hills) {
      const v = f.down ? 1 : level ? Math.max(0, 1 - age / 0.45) : 0, app = f.note?.by === 'app' && !f.down;
      if (v) { g.save(); g.beginPath(); g.arc(x, y, half, 0, TAU); g.clip(); if (!app) { g.globalAlpha = 0.12 * v; g.fillStyle = c.orange; g.fillRect(x - half, y - half, half * 2, half * 2); } draw(c.orange, app ? 0.2 : 0.5, v, half < 24 ? 2 : 1); g.restore(); }
    }
    // the edge of each field, on the land
    g.globalAlpha = 1; g.lineWidth = 1.8;
    for (const { x, y, half, level, age, f } of hills) { g.strokeStyle = f.down || level && age < 0.32 ? c.orange : c.ink; g.beginPath(); g.arc(x, y, half - 0.8, 0, TAU); g.stroke(); }
    g.restore();
    // the edge of the map
    g.globalAlpha = 1; g.strokeStyle = c.ink; g.lineWidth = 3; g.beginPath(); g.arc(R, R, R - 1.5, 0, TAU); g.stroke();
  },
};
return look;
})(), "touch-pad": (() => {
// portfolio: the land is drawn one time, by the markup. Here its lines are drawn again in orange, only inside the contour of each finger. No line of it moves.
const lines = new WeakMap();
const look = {
  frame(part, fingers) {
    const canvas = part.querySelector('.glow-of'), W = canvas.clientWidth, H = canvas.clientHeight, k = Math.min(2, devicePixelRatio || 1), g = canvas.getContext('2d'), land = part.querySelector('.land');
    if (!W) return;
    if (canvas.width !== Math.round(W * k)) canvas.width = Math.round(W * k);
    if (canvas.height !== Math.round(H * k)) canvas.height = Math.round(H * k);
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H);
    if (!fingers.length) return;
    // the land fills the sheet as an svg with `slice` does
    const box = land.viewBox.baseVal, by = Math.max(W / box.width, H / box.height), key = `${W} ${H}`;
    let way = lines.get(land);
    if (way?.key !== key) {
      way = { key, path: new Path2D() };
      const into = new DOMMatrix([by, 0, 0, by, (W - box.width * by) / 2, (H - box.height * by) / 2]);
      for (const p of land.querySelectorAll('path:not(.x, .xo)')) way.path.addPath(new Path2D(p.getAttribute('d')), into);
      lines.set(land, way);
    }
    g.strokeStyle = getComputedStyle(part).getPropertyValue('--orange').trim(); g.lineWidth = 2.2;
    for (const f of fingers) { g.save(); g.beginPath(); g.arc(f.x * W, (1 - f.y) * H, 33, 0, 7); g.clip(); g.stroke(way.path); g.restore(); }
  },
};
return look;
})(), "harmony-pad": (() => {
// portfolio: nothing moves by itself. The row has its orange and the contour its place in the frame of the finger.
const look = {};
return look;
})(), "radar": (() => {
// portfolio: contours of one peak. No line of the land moves: the marks go round on it, and before one that sounds the line is orange, and it has an orange ring, until the note is over.
const TAU = Math.PI * 2, INKS = ['ink', 'orange', 'ground', 'quiet'];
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
const kept = new WeakMap();
/** What stands still is drawn one time for each size and each set of inks. */
function stands(g, key, paint) {
  let one = kept.get(g);
  key += ` ${g.canvas.width} ${g.canvas.height}`; // a page that is made larger has more dots in the same size
  if (one?.key !== key) { one = { key, on: Object.assign(document.createElement('canvas'), { width: g.canvas.width, height: g.canvas.height }) }; const p = one.on.getContext('2d'); p.setTransform(g.getTransform()); paint(p); kept.set(g, one); }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(one.on, 0, 0); g.restore();
}
const look = {
  frame(part, view) {
    const [g, c] = pen(part, view);
    if (!g) return;
    const { w, h, radius: R, rings } = view, x0 = view.left + view.centre, y0 = view.top + view.centre, A = t => t * TAU - TAU / 4, gap = R / rings.length;
    // the edge of a hill is not a circle: three slow waves go round it, and the lines between two contours follow both
    const far = (r, a) => r + Math.min(r * 0.1, 6) * (0.6 * Math.sin(2 * a + r / 70) + 0.45 * Math.sin(3 * a - r / 34) + 0.3 * Math.sin(7 * a + r / 21)), at = (r, a) => [x0 + Math.cos(a) * far(r, a), y0 + Math.sin(a) * far(r, a)];
    const line = (p, r, from = 0, to = TAU) => { const n = Math.max(4, Math.ceil((to - from) / TAU * 120)); p.beginPath(); for (let k = 0; k <= n; k++) p[k ? 'lineTo' : 'moveTo'](...at(r, from + (to - from) * k / n)); p.stroke(); };
    stands(g, `${w} ${h} ${rings.length} ${c.ink}`, p => {
      // the land goes on to the edge of the sheet
      p.strokeStyle = c.ink; p.globalAlpha = 0.42; p.lineWidth = 1;
      for (let r = gap * 0.34; r < Math.hypot(w, h) / 2 + gap; r += gap / 3) if (Math.abs(r / gap - Math.round(r / gap)) > 0.05 && (r < R || r > R * 1.24)) line(p, r);
      p.globalAlpha = 1; p.lineWidth = 2; for (const { radius: r } of rings) line(p, r);
    });
    for (const { radius: r, dots } of rings) {
      for (const { at: head, level: own } of dots) {
        g.strokeStyle = c.ink; g.lineWidth = 6; line(g, r, A(head - Math.min(0.3, 62 / (TAU * r))), A(head));
        if (own) { g.strokeStyle = c.orange; g.lineWidth = 1.5 + 3.5 * own; line(g, r, A(head), A(head + Math.min(0.3, 76 / (TAU * r)))); }
        const [x, y] = at(r, A(head)), disc = (s, ink) => { g.fillStyle = ink; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); };
        disc(own ? 15 : 10.5, c.ground); if (own) { g.lineWidth = 1 + 2 * own; g.beginPath(); g.arc(x, y, 12.5, 0, TAU); g.stroke(); } disc(8, c.ink);
      }
    }
    g.fillStyle = c.ink; g.fillRect(x0 - 6, y0 - 1.5, 12, 3); g.fillRect(x0 - 1.5, y0 - 6, 3, 12);
  },
};
return look;
})(), "bloom": (() => {
// portfolio: ridges, a rule and plates.
const INKS = ['ink', 'orange', 'ground', 'on-orange'];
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
    const { w, h, head, y, lines, heights, stages, past, next, chosen } = view;
    for (const s of stages) {
      if (s.stage === chosen?.stage) {
        g.fillStyle = c.orange; g.globalAlpha = 0.18; g.fillRect(s.from, 0, s.to - s.from, h); g.globalAlpha = 1; g.fillRect(s.from, 0, 3, h);
        g.save(); g.beginPath(); g.rect(s.from, h - 24, s.to - s.from, 14); g.clip(); g.strokeStyle = c.orange; g.lineWidth = 2; g.beginPath(); for (let x = s.from - 14; x < s.to; x += 7) { g.moveTo(x, h - 10); g.lineTo(x + 14, h - 24); } g.stroke(); g.restore();
      }
      g.fillStyle = c.ink; g.fillRect(s.from - 0.75, 0, 1.5, 12); g.fillRect(s.from - 0.75, h - 26, 1.5, 26); for (let q = 1; q < 5; q++) g.fillRect(s.from + (s.to - s.from) * q / 5 - 0.75, h - 9, 1.5, 9);
    }
    g.fillStyle = c.ink; g.fillRect(0, h - 3, w, 3);
    g.strokeStyle = c.ink;
    for (let k = 0; k < lines; k++) {
      const own = chosen?.line === k;
      way(g, next, k, y); g.lineWidth = own ? 4 : 1.8; g.stroke();
      way(g, past, k, y); g.lineWidth = own ? 11 : 4.5; g.stroke();
      if (own) { g.strokeStyle = c.orange; g.lineWidth = 5; g.stroke(); g.strokeStyle = c.ink; }
    }
    g.fillStyle = c.ground; g.fillRect(head - 3.5, 0, 7, h); g.fillStyle = c.orange; g.fillRect(head - 2, 0, 4, h);
    for (let k = 0; k < lines; k++) {
      const v = y(heights[k]), own = chosen?.line === k, s = own ? 11 : 6;
      g.fillStyle = c.ground; g.fillRect(head - s - 2, v - s - 2, 2 * s + 4, 2 * s + 4); g.fillStyle = c.ink; g.fillRect(head - s, v - s, 2 * s, 2 * s); if (!own) continue;
      g.fillStyle = c.orange; g.fillRect(head - s + 2, v - s + 2, 2 * s - 4, 2 * s - 4); g.fillStyle = c['on-orange']; g.fillRect(head - s * 0.5, v - 1.25, s, 2.5); g.fillRect(head - 1.25, v - s * 0.5, 2.5, s);
    }
  },
};
return look;
})(), "strip": (() => {
// portfolio: slips on the edge of a map.
const INKS = ['ink', 'orange', 'ground'];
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
    const other = others(part), plate = (x, top, wide, high, ink) => { g.fillStyle = ink; g.fillRect(x - wide / 2, top, wide, high); };
    g.fillStyle = c.ink; g.fillRect(0, 25, view.w, 3);
    for (const { x, on } of clearOf(view, 11)) g.fillRect(x - (on ? 1.5 : 0.75), on ? 6 : 18, on ? 3 : 1.5, on ? 20 : 8);
    for (const { i, x } of view.notes) if (other[i]) { plate(x, 0, 20, 28, c.ground); plate(x, 0, 14, 28, c.ink); } else { plate(x, 0, 13, 23, c.ground); plate(x, 2, 9, 21, c.ink); plate(x, 3.5, 6, 18, c.orange); }
  },
};
return look;
})(), "sphere": (() => {
// portfolio: a planet of contour lines. The land is worked out one time: a height for each place, and from it the lines, joined from piece to piece.
const TAU = Math.PI * 2, CELLS = 22, LEVELS = [0.12, 0.2, 0.28, 0.36, 0.44, 0.52, 0.6, 0.68, 0.76, 0.84, 0.92];
function* land(b) {
  const G = b.groups.length;
  const mid = b.groups.map((_, i) => { const y = 1 - 2 * (i + 0.5) / G, r = Math.sqrt(1 - y * y), t = i * 2.39996; return [Math.cos(t) * r, y, Math.sin(t) * r]; });
  // two hills beside each large one, so that no hill is a round one
  const hills = mid.flatMap(([x, y, z], i) => [[x, y, z, 0.86, 7], [x + 0.42 * Math.sin(i * 5 + 1), y + 0.4 * Math.cos(i * 3), z + 0.42 * Math.sin(i * 7 + 2), 0.5, 16], [x - 0.5 * Math.cos(i * 4 + 1), y - 0.36 * Math.sin(i * 6 + 2), z + 0.4 * Math.cos(i * 9), 0.36, 22]]).map(([x, y, z, h, k]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l, h, k]; });
  const height = (x, y, z) => { let h = 0.08 + 0.035 * Math.sin(5 * x + 3 * y) + 0.035 * Math.sin(6 * z - 4 * y + 1) + 0.02 * Math.sin(11 * x - 9 * z); for (const [a, c, d, t, k] of hills) h += t * Math.exp(-k * (1 - a * x - c * y - d * z)); return h; };
  // the ball as a cube with six sides, each a net of squares; a line crosses a square where the height does
  const lines = LEVELS.map(() => new Map()), place = (f, u, v) => { const a = Math.tan((u / CELLS - 0.5) * TAU / 4), c = Math.tan((v / CELLS - 0.5) * TAU / 4), p = [[1, a, c], [-1, a, c], [a, 1, c], [a, -1, c], [a, c, 1], [a, c, -1]][f], l = Math.hypot(...p); return p.map(n => n / l); };
  for (let f = 0; f < 6; f++) {
    const at = Array.from({ length: (CELLS + 1) ** 2 }, (_, i) => { const p = place(f, i % (CELLS + 1), i / (CELLS + 1) | 0); return [...p, height(...p)]; });
    for (let j = 0; j < CELLS; j++) { yield; for (let i = 0; i < CELLS; i++) {
      const k = j * (CELLS + 1) + i, c = [at[k], at[k + 1], at[k + CELLS + 2], at[k + CELLS + 1]];
      LEVELS.forEach((h, n) => {
        const cut = [];
        for (let e = 0; e < 4; e++) { const p = c[e], q = c[(e + 1) % 4]; if (p[3] > h !== q[3] > h) { const t = (h - p[3]) / (q[3] - p[3]), r = [0, 1, 2].map(d => p[d] + (q[d] - p[d]) * t), l = Math.hypot(...r); cut.push(r.map(d => d / l)); } }
        for (let e = 0; e + 1 < cut.length; e += 2) for (const [p, q] of [[cut[e], cut[e + 1]], [cut[e + 1], cut[e]]]) { const key = p.map(d => Math.round(d * 4000)).join(); (lines[n].get(key) ?? lines[n].set(key, []).get(key)).push([p, q, q.map(d => Math.round(d * 4000)).join()]); }
      });
    } }
  }
  const joined = [];
  for (const ends of lines) { yield; joined.push((() => { const all = [], used = new Set(); for (const start of ends.keys()) { if (used.has(start)) continue; let key = start; const run = [...ends.get(start)[0][0]]; used.add(start); for (;;) { const next = ends.get(key)?.find(s => !used.has(s[2])); if (!next) break; run.push(...next[1]); used.add(next[2]); key = next[2]; } if (ends.get(key)?.some(s => s[2] === start) && run.length > 9) run.push(run[0], run[1], run[2]); if (run.length > 9) all.push(Float32Array.from(run)); } return all; })()); }
  return joined;
}
const look = {
  frame(part, b) {
    const { g, R } = b, ink = b.ink('--ink'), ground = b.ink('--ground'), orange = b.ink('--orange'), edge = b.ink('--on-orange');
    if (!ink || !orange) return true; // the colours come with the style sheet
    const stroke = (colour, width, alpha, draw) => { g.strokeStyle = colour; g.lineWidth = width; g.globalAlpha = alpha; g.beginPath(); draw(); g.stroke(); };
    g.lineJoin = 'round';
    const lines = b.make(`portfolio ${b.groups.length}`, () => land(b)) ?? [];
    lines.forEach((own, n) => { if (n % 4 !== 1) stroke(ink, 0.9, 0.5, () => { for (const l of own) b.line(g, l, true); }); });
    lines.forEach((own, n) => { if (n % 4 === 1) stroke(ink, 2, 0.95, () => { for (const l of own) b.line(g, l, true); }); });
    stroke(ink, 1.2, 0.1 * b.hush, () => b.quiet(g, false));
    stroke(ink, 3, 1, () => g.arc(0, 0, R, 0, TAU));
    b.dust(g, { colour: () => ink, size: 1.15, alpha: a => a * 0.9 });
    stroke(ink, 1.3, 0.3 * b.hush, () => b.quiet(g, true));
    if (b.links.length) { stroke(edge, 5, 1, () => { for (const l of b.links) b.bow(g, l, true); }); stroke(orange, 2.6, 1, () => { for (const l of b.links) b.bow(g, l, true); }); }
    const own = i => b.named[i] && i !== b.chosen, sign = (k, more) => (g, x, y, r, i) => b.sign(g, b.group[i], x, y, r * k + more), faint = a => b.dim > 0.4 && a < 0.34;
    b.dots(g, { back: false, pick: own, shape: sign(1.6, 3.4), paint(g, q, alpha) { g.globalAlpha = faint(alpha) ? 0.5 : 1; g.fillStyle = ground; g.fill(); } });
    b.dots(g, { back: false, pick: own, shape: (g, x, y, r, i) => b.form(g, i, x, y, r * 1.6 + 1 + (b.state[i] ? 0.8 : 0), b.kindOf(i)), paint(g, q, alpha) { g.globalAlpha = faint(alpha) ? 0.3 : 1; g.fillStyle = ink; g.fill(); } });
    if (b.chosen >= 0 && b.z[b.chosen] > -0.05) {
      const x = b.x[b.chosen], y = b.y[b.chosen];
      g.lineCap = 'butt'; for (const r of b.rings) stroke(orange, 2, Math.min(1, r.alpha * 1.5), () => { for (let s = 0; s <= 40; s++) { const t = s / 40 * TAU, l = (r.r + 9) * (1 + 0.05 * Math.sin(2 * t + 1) + 0.03 * Math.sin(3 * t)); g.lineTo(x + Math.cos(t) * l, y + Math.sin(t) * l); } });
      // the sign of its group, larger and in the one colour: a cross would say that it is of the group with the cross
      g.lineCap = 'butt'; g.globalAlpha = 1; for (const [colour, r] of [[edge, 13.5], [orange, 10.5]]) { g.fillStyle = colour; g.beginPath(); b.sign(g, b.group[b.chosen], x, y, r); g.fill(); }
    }
    g.globalAlpha = 1;
  },
};
return look;
})(), "sphere-swap": (() => {
// portfolio: a planet of contour lines. The land is worked out one time: a height for each place, and from it the lines, joined from piece to piece.
const TAU = Math.PI * 2, CELLS = 22, LEVELS = [0.12, 0.2, 0.28, 0.36, 0.44, 0.52, 0.6, 0.68, 0.76, 0.84, 0.92];
function* land(b) {
  const G = b.groups.length;
  const mid = b.groups.map((_, i) => { const y = 1 - 2 * (i + 0.5) / G, r = Math.sqrt(1 - y * y), t = i * 2.39996; return [Math.cos(t) * r, y, Math.sin(t) * r]; });
  // two hills beside each large one, so that no hill is a round one
  const hills = mid.flatMap(([x, y, z], i) => [[x, y, z, 0.86, 7], [x + 0.42 * Math.sin(i * 5 + 1), y + 0.4 * Math.cos(i * 3), z + 0.42 * Math.sin(i * 7 + 2), 0.5, 16], [x - 0.5 * Math.cos(i * 4 + 1), y - 0.36 * Math.sin(i * 6 + 2), z + 0.4 * Math.cos(i * 9), 0.36, 22]]).map(([x, y, z, h, k]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l, h, k]; });
  const height = (x, y, z) => { let h = 0.08 + 0.035 * Math.sin(5 * x + 3 * y) + 0.035 * Math.sin(6 * z - 4 * y + 1) + 0.02 * Math.sin(11 * x - 9 * z); for (const [a, c, d, t, k] of hills) h += t * Math.exp(-k * (1 - a * x - c * y - d * z)); return h; };
  // the ball as a cube with six sides, each a net of squares; a line crosses a square where the height does
  const lines = LEVELS.map(() => new Map()), place = (f, u, v) => { const a = Math.tan((u / CELLS - 0.5) * TAU / 4), c = Math.tan((v / CELLS - 0.5) * TAU / 4), p = [[1, a, c], [-1, a, c], [a, 1, c], [a, -1, c], [a, c, 1], [a, c, -1]][f], l = Math.hypot(...p); return p.map(n => n / l); };
  for (let f = 0; f < 6; f++) {
    const at = Array.from({ length: (CELLS + 1) ** 2 }, (_, i) => { const p = place(f, i % (CELLS + 1), i / (CELLS + 1) | 0); return [...p, height(...p)]; });
    for (let j = 0; j < CELLS; j++) { yield; for (let i = 0; i < CELLS; i++) {
      const k = j * (CELLS + 1) + i, c = [at[k], at[k + 1], at[k + CELLS + 2], at[k + CELLS + 1]];
      LEVELS.forEach((h, n) => {
        const cut = [];
        for (let e = 0; e < 4; e++) { const p = c[e], q = c[(e + 1) % 4]; if (p[3] > h !== q[3] > h) { const t = (h - p[3]) / (q[3] - p[3]), r = [0, 1, 2].map(d => p[d] + (q[d] - p[d]) * t), l = Math.hypot(...r); cut.push(r.map(d => d / l)); } }
        for (let e = 0; e + 1 < cut.length; e += 2) for (const [p, q] of [[cut[e], cut[e + 1]], [cut[e + 1], cut[e]]]) { const key = p.map(d => Math.round(d * 4000)).join(); (lines[n].get(key) ?? lines[n].set(key, []).get(key)).push([p, q, q.map(d => Math.round(d * 4000)).join()]); }
      });
    } }
  }
  const joined = [];
  for (const ends of lines) { yield; joined.push((() => { const all = [], used = new Set(); for (const start of ends.keys()) { if (used.has(start)) continue; let key = start; const run = [...ends.get(start)[0][0]]; used.add(start); for (;;) { const next = ends.get(key)?.find(s => !used.has(s[2])); if (!next) break; run.push(...next[1]); used.add(next[2]); key = next[2]; } if (ends.get(key)?.some(s => s[2] === start) && run.length > 9) run.push(run[0], run[1], run[2]); if (run.length > 9) all.push(Float32Array.from(run)); } return all; })()); }
  return joined;
}
const look = {
  frame(part, b) {
    const { g, R } = b, ink = b.ink('--ink'), ground = b.ink('--ground'), orange = b.ink('--orange'), edge = b.ink('--on-orange');
    if (!ink || !orange) return true; // the colours come with the style sheet
    const stroke = (colour, width, alpha, draw) => { g.strokeStyle = colour; g.lineWidth = width; g.globalAlpha = alpha; g.beginPath(); draw(); g.stroke(); };
    g.lineJoin = 'round';
    const lines = b.make(`portfolio ${b.groups.length}`, () => land(b)) ?? [];
    lines.forEach((own, n) => { if (n % 4 !== 1) stroke(ink, 0.9, 0.5, () => { for (const l of own) b.line(g, l, true); }); });
    lines.forEach((own, n) => { if (n % 4 === 1) stroke(ink, 2, 0.95, () => { for (const l of own) b.line(g, l, true); }); });
    stroke(ink, 1.2, 0.1 * b.hush, () => b.quiet(g, false));
    stroke(ink, 3, 1, () => g.arc(0, 0, R, 0, TAU));
    b.dust(g, { colour: () => ink, size: 1.15, alpha: a => a * 0.9 });
    stroke(ink, 1.3, 0.3 * b.hush, () => b.quiet(g, true));
    if (b.links.length) { stroke(edge, 5, 1, () => { for (const l of b.links) b.bow(g, l, true); }); stroke(orange, 2.6, 1, () => { for (const l of b.links) b.bow(g, l, true); }); }
    const own = i => b.named[i] && i !== b.chosen, sign = (k, more) => (g, x, y, r, i) => b.sign(g, b.group[i], x, y, r * k + more), faint = a => b.dim > 0.4 && a < 0.34;
    b.dots(g, { back: false, pick: own, shape: sign(1.6, 3.4), paint(g, q, alpha) { g.globalAlpha = faint(alpha) ? 0.5 : 1; g.fillStyle = ground; g.fill(); } });
    b.dots(g, { back: false, pick: own, shape: (g, x, y, r, i) => b.form(g, i, x, y, r * 1.6 + 1 + (b.state[i] ? 0.8 : 0), b.kindOf(i)), paint(g, q, alpha) { g.globalAlpha = faint(alpha) ? 0.3 : 1; g.fillStyle = ink; g.fill(); } });
    if (b.chosen >= 0 && b.z[b.chosen] > -0.05) {
      const x = b.x[b.chosen], y = b.y[b.chosen];
      g.lineCap = 'butt'; for (const r of b.rings) stroke(orange, 2, Math.min(1, r.alpha * 1.5), () => { for (let s = 0; s <= 40; s++) { const t = s / 40 * TAU, l = (r.r + 9) * (1 + 0.05 * Math.sin(2 * t + 1) + 0.03 * Math.sin(3 * t)); g.lineTo(x + Math.cos(t) * l, y + Math.sin(t) * l); } });
      // the sign of its group, larger and in the one colour: a cross would say that it is of the group with the cross
      g.lineCap = 'butt'; g.globalAlpha = 1; for (const [colour, r] of [[edge, 13.5], [orange, 10.5]]) { g.fillStyle = colour; g.beginPath(); b.sign(g, b.group[b.chosen], x, y, r); g.fill(); }
    }
    g.globalAlpha = 1;
  },
};
return look;
})() };
