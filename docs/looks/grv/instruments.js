(globalThis.switchboardLooks ??= {})["grv"] = { "handpan": (() => {
// grv: a ring runs out in the cap while the note rings, and the dial turns to the cap.
const RING = 600;
const moves = new WeakMap();
const run = (el, frames, options) => { moves.get(el)?.cancel(); moves.set(el, el.animate(frames, options)); };

function point(hub, field) {
  if (field === hub) return;
  const a = hub.getBoundingClientRect(), b = field.getBoundingClientRect();
  const want = Math.atan2(b.x + b.width / 2 - a.x - a.width / 2, a.y + a.height / 2 - b.y - b.height / 2) * 180 / Math.PI, now = parseFloat(hub.style.getPropertyValue('--to')) || 0;
  // the short way round
  hub.style.setProperty('--to', `${now + ((want - now) % 360 + 540) % 360 - 180}deg`);
}
const look = {
  hit(field, note, still) {
    const s = note.strength, from = { opacity: note.by === 'app' ? 0.55 : 1, strokeDashoffset: 0 };
    run(field.querySelector('.ring'), still ? [from, { opacity: 0, strokeDashoffset: 0 }] : [from, { ...from, strokeDashoffset: 100 }], { duration: RING * (0.5 + 0.6 * s), easing: still ? 'ease-in' : 'linear' });
    const lamp = field.querySelector('.led'), lit = { backgroundColor: 'var(--orange)', boxShadow: '0 0 0 2px color-mix(in srgb, var(--orange) 45%, transparent)' };
    if (lamp && note.by !== 'app') run(lamp, [lit, { ...lit, offset: 0.6 }, {}], { duration: 420 });
    point(field.closest('[data-part]').querySelector('[data-centre]'), field);
  },
  // the ticks round the dial: the level of all that sounds
  frame(part, fields) {
    const level = Math.min(1, Math.max(0, ...fields.map(f => f.level)) / 0.8), lit = part.querySelector('.lit');
    lit.style.opacity = level ? 1 : 0;
    const want = String(Math.round(level * 40));
    if (lit.dataset.of !== want) { lit.dataset.of = want; lit.setAttribute('d', (lit.all ??= lit.getAttribute('d').split(/(?=M)/)).slice(0, want).join('')); }
  },
};
return look;
})(), "touch-pad": (() => {
// grv: nothing moves by itself. The hairs and the dot are where the value is, in the frame of the finger.
const look = {};
return look;
})(), "harmony-pad": (() => {
// grv: nothing moves by itself. The lane is lit and the ring is under the finger in its frame.
const look = {};
return look;
})(), "radar": (() => {
// grv: flat colours. A hit: the cap has the colour of its instrument and an orange edge, and its line is lit on both sides of it.
const TAU = Math.PI * 2, HUES = ['coral', 'yellow', 'teal', 'blue', 'purple', 'orange'], INKS = [...HUES, 'win', 'wmut', 'wtx'];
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
    const { radius: R, rings, marks } = view, x0 = view.left + view.centre, y0 = view.top + view.centre, A = t => t * TAU - TAU / 4;
    g.strokeStyle = c.wmut; g.lineWidth = 1.5; for (const { at, on } of marks) if (on) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + Math.cos(A(at)) * R * 1.05, y0 + Math.sin(A(at)) * R * 1.05); g.stroke(); }
    rings.forEach(({ radius: r, dots }, i) => {
      const hue = c[HUES[i % 6]], ring = () => { g.beginPath(); g.arc(x0, y0, r, 0, TAU); g.stroke(); };
      g.lineWidth = 2; g.strokeStyle = `color-mix(in srgb, ${c.wmut} 45%, ${c.win})`; ring();
      for (const { at, level: own } of dots) {
        const long = Math.min(0.3, 58 / (TAU * r)), x = x0 + Math.cos(A(at)) * r, y = y0 + Math.sin(A(at)) * r;
        g.lineCap = 'round'; g.strokeStyle = `color-mix(in srgb, ${hue} 52%, ${c.win})`; g.lineWidth = 7; g.beginPath(); g.arc(x0, y0, r, A(at - long), A(at)); g.stroke();
        const lit = Math.min(1, own * 1.6), cap = (a, b, ink, round) => { g.fillStyle = ink; g.beginPath(); g.roundRect(-a, -b, 2 * a, 2 * b, round); g.fill(); };
        g.lineCap = 'butt'; if (lit) { const reach = Math.min(0.2, 34 / (TAU * r)); g.globalAlpha = lit; g.strokeStyle = hue; g.lineWidth = 7; g.beginPath(); g.arc(x0, y0, r, A(at - reach), A(at + reach)); g.stroke(); g.globalAlpha = 1; }
        // the cap lies across its line
        g.save(); g.translate(x, y); g.rotate(A(at));
        if (lit) { g.globalAlpha = lit; cap(15, 10.5, c.orange, 5); g.globalAlpha = 1; }
        cap(12.5, 8, c.win, 4); cap(11, 6.5, c.wtx, 3); if (lit) { g.globalAlpha = lit; cap(11, 6.5, hue, 3); g.globalAlpha = 1; }
        g.fillStyle = c.win; g.fillRect(-7, -0.9, 14, 1.8);
        g.restore();
      }
    });
    g.fillStyle = c.wtx; g.beginPath(); g.arc(x0, y0, 3, 0, TAU); g.fill();
  },
};
return look;
})(), "bloom": (() => {
// grv: flat lines and caps in a dark window.
const TAU = Math.PI * 2, HUES = ['coral', 'yellow', 'teal', 'blue', 'purple', 'orange'], INKS = [...HUES, 'win', 'wline', 'wmut', 'wtx'];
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
    const { h, head, y, lines, heights, stages, past, next, chosen } = view;
    for (const s of stages) {
      if (s.stage === chosen?.stage) { g.fillStyle = `color-mix(in srgb, ${c.wtx} 26%, ${c.win})`; g.fillRect(s.from, 0, s.to - s.from, h); g.fillStyle = c.orange; g.fillRect(s.from, 8, s.to - s.from, 6); g.fillRect(s.from, h - 14, s.to - s.from, 6); }
      g.fillStyle = `color-mix(in srgb, ${c.wmut} 40%, ${c.win})`; g.fillRect(Math.round(s.from), 0, 1.5, h);
    }
    g.lineCap = 'round';
    for (let k = 0; k < lines; k++) {
      const hue = c[HUES[k % 6]], own = chosen?.line === k;
      way(g, next, k, y); g.strokeStyle = hue; g.lineWidth = own ? 11 : 7; g.stroke(); g.strokeStyle = c.win; g.lineWidth = own ? 7 : 4.4; g.stroke();
      way(g, past, k, y); g.strokeStyle = hue; g.lineWidth = own ? 11 : 7; g.stroke();
    }
    g.fillStyle = c.wtx; g.fillRect(head - 1, 0, 2, h);
    for (let k = 0; k < lines; k++) {
      const v = y(heights[k]), own = chosen?.line === k;
      g.fillStyle = c.win; g.beginPath(); g.arc(head, v, own ? 12 : 10, 0, TAU); g.fill();
      g.fillStyle = c[HUES[k % 6]]; g.beginPath(); g.arc(head, v, own ? 9 : 7.5, 0, TAU); g.fill();
      if (own) { g.strokeStyle = c.orange; g.lineWidth = 3; g.beginPath(); g.arc(head, v, 12, 0, TAU); g.stroke(); }
    }
  },
};
return look;
})(), "strip": (() => {
// grv: caps on a scale.
const TAU = Math.PI * 2, HUES = ['coral', 'yellow', 'teal', 'blue', 'purple', 'orange'], INKS = [...HUES, 'win', 'wmut', 'wtx'];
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
    const other = others(part), dim = `color-mix(in srgb, ${c.wmut} 55%, ${c.win})`;
    for (const { x, on } of clearOf(view, 12)) { g.fillStyle = on ? c.wmut : dim; g.beginPath(); g.roundRect(x - (on ? 1.25 : 0.75), on ? 3 : 11, on ? 2.5 : 1.5, on ? 22 : 6, 1); g.fill(); }
    for (const { i, x } of view.notes) {
      g.fillStyle = c.win; g.beginPath(); if (other[i]) g.roundRect(x - 8, 0, 16, 28, 5); else g.arc(x, 14, 11, 0, TAU); g.fill();
      g.fillStyle = other[i] ? c.wtx : c[HUES[i % 6]]; g.beginPath(); if (other[i]) g.roundRect(x - 6, 1, 12, 26, 3.5); else g.arc(x, 14, 8.5, 0, TAU); g.fill();
    }
  },
};
return look;
})(), "sphere": (() => {
// grv: a trackball in its well. The well and its ticks stand; the ball has dimples in rows, and lamps in them.
const TAU = Math.PI * 2, DIMPLES = Array.from({ length: 330 }, (_, i) => { const y = 1 - 2 * (i + 0.5) / 330, r = Math.sqrt(1 - y * y), t = i * 2.39996; return [Math.cos(t) * r, y, Math.sin(t) * r]; });
const look = {
  frame(part, b) {
    const { g, R, v } = b, win = b.ink('--win'), orange = b.ink('--orange'), track = b.ink('--track'), cap = b.ink('--wtx');
    if (!win || !orange) return true; // the colours come with the style sheet
    const round = r => { g.beginPath(); g.arc(0, 0, r, 0, TAU); }, W = Math.max(R, b.R0) + 11;
    // the well in the plate: its lower edge has the light
    g.globalAlpha = 1; round(W); g.fillStyle = track; g.fill(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(0, 0, W, TAU * 0.52, TAU * 0.98); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(0, 0, W, 0.06, TAU / 2 - 0.06); g.stroke();
    // the ticks: as many are lit as the ball is near
    const lit = (b.zoom - 0.6) / 2.8, from = TAU * 0.375, long = TAU * 0.75; g.lineCap = 'round'; g.lineWidth = 2.5;
    for (let i = 0; i <= 40; i++) { const a = from + i / 40 * long, on = i / 40 <= lit + 0.001; g.strokeStyle = on ? orange : b.ink('--mut'); g.globalAlpha = on ? 1 : 0.35; g.beginPath(); g.moveTo(Math.cos(a) * (W + 5), Math.sin(a) * (W + 5)); g.lineTo(Math.cos(a) * (W + 10), Math.sin(a) * (W + 10)); g.stroke(); }
    const wire = (front, alpha) => { g.strokeStyle = b.ink(front ? '--wtx' : '--mut'); g.lineWidth = 1.2; g.globalAlpha = alpha * b.hush; g.beginPath(); b.quiet(g, front); g.stroke(); g.globalAlpha = 1; };
    wire(false, 0.14);
    // the ball: dark, dull, with a soft light at the top left and its own shade in the well
    g.globalAlpha = 1; round(R + 4); g.fillStyle = 'rgba(0,0,0,.24)'; g.fill();
    const c = g.createRadialGradient(-R * 0.42, -R * 0.5, 0, -R * 0.1, -R * 0.12, R * 1.12); c.addColorStop(0, 'rgba(255,255,255,.46)'); c.addColorStop(0.34, 'rgba(255,255,255,.2)'); c.addColorStop(0.7, 'rgba(255,255,255,.03)'); c.addColorStop(1, 'rgba(0,0,0,.5)');
    round(R); g.fillStyle = win; g.fill(); round(R); g.fillStyle = c; g.fill();
    const hole = b.word(b.ink('--dimple')), light = b.word('#fff'), r = R * 0.024;
    b.write(g, 'dimples', put => { for (const [x, y, z] of DIMPLES) { b.turn(x, y, z); if (v[2] < 0.14) continue; const X = v[0] * R, Y = -v[1] * R, s = r * (0.55 + 0.45 * v[2]); put(X + 1, Y + 1.2, s, light, 0.42 * Math.max(0.1, 0.5 - 0.6 * X / R - 0.6 * Y / R)); put(X, Y, s, hole, 1); } });
    b.dust(g, { colour: () => b.ink('--led'), size: 1.1, alpha: a => a * 0.9 });
    wire(true, 0.36);
    if (b.links.length) for (let q = 0; q < b.groups.length; q++) { g.beginPath(); for (const l of b.links) if (l.group === q) b.bow(g, l, true); g.globalAlpha = 1; g.lineWidth = 1.8; g.strokeStyle = b.hue(q); g.stroke(); }
    // the lamps: a seat, the light, and its middle
    const own = i => b.named[i] && i !== b.chosen, lamp = (k, more) => (g, x, y, r) => { const s = r * k + more; g.moveTo(x + s, y); g.arc(x, y, s, 0, TAU); }, faint = a => b.dim > 0.4 && a < 0.34 ? 0.3 : 1;
    b.dots(g, { back: false, pick: own, shape: lamp(2.6, 1), paint(g, q, alpha) { g.globalAlpha = 0.2 * faint(alpha); g.fillStyle = b.hue(q); g.fill(); } });
    b.dots(g, { back: false, pick: own, shape: (g, x, y, r, i) => b.form(g, i, x, y, r * 1.25 + 1 + (b.state[i] ? 1 : 0)), paint(g, q, alpha) { g.globalAlpha = faint(alpha); g.fillStyle = b.hue(q); g.fill(); } });
    b.dots(g, { back: false, pick: i => own(i) && b.r[i] > 1.6 && !b.state[i], shape: lamp(0.5, 0), paint(g, q, alpha) { g.globalAlpha = 0.65 * faint(alpha); g.fillStyle = 'white'; g.fill(); } });
    if (b.chosen >= 0 && b.z[b.chosen] > -0.05) {
      const x = b.x[b.chosen], y = b.y[b.chosen];
      g.lineWidth = 1.8; g.strokeStyle = orange; for (const r of b.rings) { g.globalAlpha = Math.min(1, r.alpha * 1.4); g.beginPath(); g.arc(x, y, r.r + 7, 0, TAU); g.stroke(); }
      g.globalAlpha = 1; for (const [s, colour] of [[12, win], [10.5, cap], [6, orange]]) { g.fillStyle = colour; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
    }
    g.globalAlpha = 1;
  },
};
return look;
})(), "sphere-swap": (() => {
// grv: a trackball in its well. The well and its ticks stand; the ball has dimples in rows, and lamps in them.
const TAU = Math.PI * 2, DIMPLES = Array.from({ length: 330 }, (_, i) => { const y = 1 - 2 * (i + 0.5) / 330, r = Math.sqrt(1 - y * y), t = i * 2.39996; return [Math.cos(t) * r, y, Math.sin(t) * r]; });
const look = {
  frame(part, b) {
    const { g, R, v } = b, win = b.ink('--win'), orange = b.ink('--orange'), track = b.ink('--track'), cap = b.ink('--wtx');
    if (!win || !orange) return true; // the colours come with the style sheet
    const round = r => { g.beginPath(); g.arc(0, 0, r, 0, TAU); }, W = Math.max(R, b.R0) + 11;
    // the well in the plate: its lower edge has the light
    g.globalAlpha = 1; round(W); g.fillStyle = track; g.fill(); g.lineWidth = 1.5; g.strokeStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(0, 0, W, TAU * 0.52, TAU * 0.98); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(0, 0, W, 0.06, TAU / 2 - 0.06); g.stroke();
    // the ticks: as many are lit as the ball is near
    const lit = (b.zoom - 0.6) / 2.8, from = TAU * 0.375, long = TAU * 0.75; g.lineCap = 'round'; g.lineWidth = 2.5;
    for (let i = 0; i <= 40; i++) { const a = from + i / 40 * long, on = i / 40 <= lit + 0.001; g.strokeStyle = on ? orange : b.ink('--mut'); g.globalAlpha = on ? 1 : 0.35; g.beginPath(); g.moveTo(Math.cos(a) * (W + 5), Math.sin(a) * (W + 5)); g.lineTo(Math.cos(a) * (W + 10), Math.sin(a) * (W + 10)); g.stroke(); }
    const wire = (front, alpha) => { g.strokeStyle = b.ink(front ? '--wtx' : '--mut'); g.lineWidth = 1.2; g.globalAlpha = alpha * b.hush; g.beginPath(); b.quiet(g, front); g.stroke(); g.globalAlpha = 1; };
    wire(false, 0.14);
    // the ball: dark, dull, with a soft light at the top left and its own shade in the well
    g.globalAlpha = 1; round(R + 4); g.fillStyle = 'rgba(0,0,0,.24)'; g.fill();
    const c = g.createRadialGradient(-R * 0.42, -R * 0.5, 0, -R * 0.1, -R * 0.12, R * 1.12); c.addColorStop(0, 'rgba(255,255,255,.46)'); c.addColorStop(0.34, 'rgba(255,255,255,.2)'); c.addColorStop(0.7, 'rgba(255,255,255,.03)'); c.addColorStop(1, 'rgba(0,0,0,.5)');
    round(R); g.fillStyle = win; g.fill(); round(R); g.fillStyle = c; g.fill();
    const hole = b.word(b.ink('--dimple')), light = b.word('#fff'), r = R * 0.024;
    b.write(g, 'dimples', put => { for (const [x, y, z] of DIMPLES) { b.turn(x, y, z); if (v[2] < 0.14) continue; const X = v[0] * R, Y = -v[1] * R, s = r * (0.55 + 0.45 * v[2]); put(X + 1, Y + 1.2, s, light, 0.42 * Math.max(0.1, 0.5 - 0.6 * X / R - 0.6 * Y / R)); put(X, Y, s, hole, 1); } });
    b.dust(g, { colour: () => b.ink('--led'), size: 1.1, alpha: a => a * 0.9 });
    wire(true, 0.36);
    if (b.links.length) for (let q = 0; q < b.groups.length; q++) { g.beginPath(); for (const l of b.links) if (l.group === q) b.bow(g, l, true); g.globalAlpha = 1; g.lineWidth = 1.8; g.strokeStyle = b.hue(q); g.stroke(); }
    // the lamps: a seat, the light, and its middle
    const own = i => b.named[i] && i !== b.chosen, lamp = (k, more) => (g, x, y, r) => { const s = r * k + more; g.moveTo(x + s, y); g.arc(x, y, s, 0, TAU); }, faint = a => b.dim > 0.4 && a < 0.34 ? 0.3 : 1;
    b.dots(g, { back: false, pick: own, shape: lamp(2.6, 1), paint(g, q, alpha) { g.globalAlpha = 0.2 * faint(alpha); g.fillStyle = b.hue(q); g.fill(); } });
    b.dots(g, { back: false, pick: own, shape: (g, x, y, r, i) => b.form(g, i, x, y, r * 1.25 + 1 + (b.state[i] ? 1 : 0)), paint(g, q, alpha) { g.globalAlpha = faint(alpha); g.fillStyle = b.hue(q); g.fill(); } });
    b.dots(g, { back: false, pick: i => own(i) && b.r[i] > 1.6 && !b.state[i], shape: lamp(0.5, 0), paint(g, q, alpha) { g.globalAlpha = 0.65 * faint(alpha); g.fillStyle = 'white'; g.fill(); } });
    if (b.chosen >= 0 && b.z[b.chosen] > -0.05) {
      const x = b.x[b.chosen], y = b.y[b.chosen];
      g.lineWidth = 1.8; g.strokeStyle = orange; for (const r of b.rings) { g.globalAlpha = Math.min(1, r.alpha * 1.4); g.beginPath(); g.arc(x, y, r.r + 7, 0, TAU); g.stroke(); }
      g.globalAlpha = 1; for (const [s, colour] of [[12, win], [10.5, cap], [6, orange]]) { g.fillStyle = colour; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
    }
    g.globalAlpha = 1;
  },
};
return look;
})() };
