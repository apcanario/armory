(globalThis.switchboardLooks ??= {})["esc"] = { "handpan": (() => {
// esc: the field is lit and fades (engine/main.js:138, flash()), and a ring of light leaves it (:151, pulse()). There the ring goes to 2.4 times the field; here it is gone at 1.3, so that eight notes in a second do not cross.
const moves = new WeakMap();
const run = (el, frames, options) => { moves.get(el)?.cancel(); moves.set(el, el.animate(frames, options)); };
const look = {
  hit(field, note, still) {
    // between lit and not lit no ink can be read, so the light goes through that in 60 ms, and the name turns with it
    const top = 0.62 + 0.33 * note.strength;
    run(field.querySelector('.lamp'), [{ opacity: top }, { opacity: 0.85 * top, offset: 0.34 }, { opacity: 0.24, offset: 0.4 }, { opacity: 0 }], { duration: 620 });
    run(field.querySelector('.nm'), [{ color: 'var(--on-lit)' }, { color: 'var(--on-lit)', offset: 0.38, easing: 'step-end' }, { color: 'var(--fg)', offset: 0.385 }, { color: 'var(--fg)' }], { duration: 620 });
    run(field.querySelector('.pulse'), still ? [{ opacity: 0.7 }, { opacity: 0 }] : [{ opacity: 0.7, transform: 'none' }, { opacity: 0, transform: 'scale(1.3)' }], { duration: 480, easing: 'ease-out' });
  },
};
return look;
})(), "touch-pad": (() => {
// esc: nothing moves by itself. The pearl is where the value is, and the ring of light round the finger, in its frame.
const look = {};
return look;
})(), "harmony-pad": (() => {
// esc: nothing moves by itself. The chip sinks and the ring is under the finger, in its frame.
const look = {};
return look;
})(), "radar": (() => {
// esc: the grooves, the light in them and the pearls. A hit: a ring of light leaves its pearl, thin, and is gone at three times its size.
const TAU = Math.PI * 2, INKS = ['cut', 'edge-of', 'light-of', 'ring', 'pearl-a', 'pearl-b', 'pearl-c'];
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
/** The same ink with no strength, so that a light goes out in its own tone. */
const clear = (g, ink) => { g.fillStyle = ink; const s = g.fillStyle; return s[0] === '#' ? `${s}00` : s.startsWith('rgba') ? s.replace(/[\d.]+\)$/, '0)') : s.replace(/( \/ [\d.]+)?\)$/, ' / 0)'); };
const look = {
  frame(part, view, still) {
    const [g, c] = pen(part, view);
    if (!g) return;
    const { w, h, radius: R, rings } = view, x0 = view.left + view.centre, y0 = view.top + view.centre, A = t => t * TAU - TAU / 4, arc = (p, r, a, b) => { p.beginPath(); p.arc(x0, y0, r, a, b); p.stroke(); };
    stands(g, `${w} ${h} ${rings.length} ${c.cut}`, p => {
      for (const { radius: r } of rings) { p.lineWidth = 5; p.strokeStyle = c.cut; arc(p, r, 0, TAU); p.lineWidth = 1; p.strokeStyle = c['edge-of']; arc(p, r + 2.5, 0, TAU); arc(p, Math.max(0, r - 2.5), TAU * 0.1, TAU * 0.4); }
      p.fillStyle = c['edge-of']; p.beginPath(); p.arc(x0, y0, 4, 0, TAU); p.fill();
    });
    for (const { radius: r, dots } of rings) for (const { at, level } of dots) {
      // the light in the groove: as long as a finger is wide, on each ring
      const long = Math.min(0.36, 78 / (TAU * r)), light = g.createConicGradient(A(at - long), x0, y0);
      light.addColorStop(0, clear(g, c['light-of'])); light.addColorStop(long * 0.96, c['light-of']); light.addColorStop(1, c['light-of']);
      g.strokeStyle = light; g.lineWidth = 4 + 1.5 * level; arc(g, r, A(at - long + 0.004), A(at)); // the two ends of a round gradient meet at its beginning
      const x = x0 + Math.cos(A(at)) * r, y = y0 + Math.sin(A(at)) * r;
      if (level) { g.globalAlpha = level; g.strokeStyle = c.ring; g.lineWidth = 2 + 2 * level; g.beginPath(); g.arc(x, y, still ? 13 : 9 + 13 * (1 - level), 0, TAU); g.stroke(); }
      g.globalAlpha = 1;
      const pearl = g.createRadialGradient(x - 2.5, y - 3, 0, x, y, 7.5);
      pearl.addColorStop(0, c['pearl-a']); pearl.addColorStop(0.45, c['pearl-a']); pearl.addColorStop(1, c['pearl-b']);
      g.fillStyle = pearl; g.strokeStyle = c['pearl-c']; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill(); g.stroke();
    }
  },
};
return look;
})(), "bloom": (() => {
// esc: the troughs, their light and the pearls. Nothing glows but what a hand has picked.
const TAU = Math.PI * 2, INKS = ['cut', 'edge-of', 'light-of', 'pane', 'line', 'ring', 'pearl-a', 'pearl-b', 'pearl-c'];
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
      if (s.stage === chosen?.stage) { g.fillStyle = c.pane; g.strokeStyle = c['light-of']; g.lineWidth = 1.5; g.beginPath(); g.roundRect(s.from + 2, 9, s.to - s.from - 4, h - 18, 14); g.fill(); g.stroke(); g.fillStyle = c['light-of']; for (const v of [15, h - 20]) { g.beginPath(); g.roundRect(s.from + 12, v, s.to - s.from - 24, 5, 2.5); g.fill(); } }
      g.fillStyle = c['edge-of']; g.beginPath(); g.roundRect(s.from - 1, h - 26, 2, 14, 1); g.fill();
    }
    g.lineCap = 'round';
    for (let k = 0; k < lines; k++) {
      const wide = chosen?.line === k ? 3 : 0;
      // the empty trough: a cut, and the light on its lower side
      way(g, next, k, v => y(v) + 1.6); g.strokeStyle = c['edge-of']; g.lineWidth = 3.5 + wide / 2; g.stroke();
      way(g, next, k, y); g.strokeStyle = c.cut; g.lineWidth = 3.5 + wide / 2; g.stroke();
      way(g, past, k, y); g.lineWidth = 7 + wide; g.stroke();
      way(g, past, k, y); g.strokeStyle = c['light-of']; g.lineWidth = 4 + wide; g.stroke();
    }
    g.fillStyle = c.line; g.fillRect(head - 1, 14, 2, h - 28);
    for (let k = 0; k < lines; k++) {
      const v = y(heights[k]), own = chosen?.line === k, r = own ? 8 : 6.5, pearl = g.createRadialGradient(head - r * 0.35, v - r * 0.4, 0, head, v, r + 0.5);
      if (own) { g.strokeStyle = c.ring; g.lineWidth = 2.5; g.beginPath(); g.arc(head, v, 12.5, 0, TAU); g.stroke(); }
      pearl.addColorStop(0, c['pearl-a']); pearl.addColorStop(0.45, c['pearl-a']); pearl.addColorStop(1, c['pearl-b']);
      g.fillStyle = pearl; g.strokeStyle = c['pearl-c']; g.lineWidth = 1.5; g.beginPath(); g.arc(head, v, r, 0, TAU); g.fill(); g.stroke();
    }
  },
};
return look;
})(), "strip": (() => {
// esc: lights in a trough, and one pearl.
const INKS = ['step-of', 'light-of', 'pearl-a', 'pearl-b', 'pearl-c'];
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
    const other = others(part);
    for (const { x, on } of clearOf(view, 10)) { g.fillStyle = on ? c['light-of'] : c['step-of']; g.beginPath(); g.roundRect(x - (on ? 0.75 : 0.5), on ? 7 : 12, on ? 1.5 : 1, on ? 14 : 4, 1); g.fill(); }
    for (const { i, x } of view.notes) {
      if (!other[i]) { g.fillStyle = c['light-of']; g.beginPath(); g.roundRect(x - 3.5, 4, 7, 20, 3.5); g.fill(); continue; }
      const a = 8, b = 8, pearl = g.createRadialGradient(x - 2.5, 14 - b * 0.4, 0, x, 14, b + 1);
      pearl.addColorStop(0, c['pearl-a']); pearl.addColorStop(0.45, c['pearl-a']); pearl.addColorStop(1, c['pearl-b']);
      g.fillStyle = pearl; g.strokeStyle = c['pearl-c']; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x - a, 14 - b, 2 * a, 2 * b, a); g.fill(); g.stroke();
    }
  },
};
return look;
})(), "sphere": (() => {
// esc: a ball of glass, half full of the lagoon. The light is at the top left, as on the pan; the water is level at each turn.
const TAU = Math.PI * 2;
const look = {
  frame(part, b, still, now) {
    const { g, R } = b, fg = b.ink('--fg'), deep = b.ink('--deep'), lit = b.ink('--lit');
    if (!fg || !deep) return true; // the colours come with the style sheet
    const light = part.getRootNode().host?.dataset.mode === 'light', glow = (x, y, r, from, to, stops) => { const c = g.createRadialGradient(x, y, 0, from ?? x, to ?? y, r); for (const [at, colour] of stops) c.addColorStop(at, colour); return c; };
    const white = a => `rgba(255,255,255,${a})`, dark = a => `rgba(${light ? '8,72,98' : '3,30,45'},${a})`;
    const round = r => { g.beginPath(); g.arc(0, 0, r, 0, TAU); };
    // its shade on the page, and the light that goes through it to the foot
    g.save(); g.scale(1, 0.16); g.fillStyle = glow(R * 0.14, R * 6.9, R * 0.95, R * 0.14, R * 6.9, [[0, dark(light ? 0.34 : 0.55)], [1, dark(0)]]); g.fillRect(-R * 1.2, R * 5.6, R * 2.6, R * 2.4); g.restore();
    round(R); g.fillStyle = glow(-R * 0.35, -R * 0.45, R * 1.45, 0, 0, light ? [[0, white(0.92)], [0.55, white(0.42)], [1, white(0.18)]] : [[0, white(0.3)], [0.55, white(0.1)], [1, dark(0.3)]]); g.fill();
    // the water: a level, and what is under it
    g.save(); round(R * 0.965); g.clip();
    const at = R * 0.02, wide = Math.sqrt(0.965 ** 2 - 0.02 ** 2) * R, wave = still ? 0 : now * 0.0009, rise = R * 0.17, sea = () => { for (let i = 0; i <= 24; i++) { const x = -wide + i / 12 * wide; g.lineTo(x, at + Math.sin(i * 0.8 + wave) * R * 0.012 * Math.sin(i / 24 * Math.PI)); } };
    g.beginPath(); sea(); g.lineTo(wide * 1.1, R); g.lineTo(-wide * 1.1, R); g.closePath(); g.fillStyle = deep; g.globalAlpha = 0.6; g.fill();
    g.beginPath(); g.ellipse(0, at, wide, rise, 0, 0, TAU); g.fillStyle = white(light ? 0.42 : 0.2); g.globalAlpha = 1; g.fill();
    g.fillStyle = glow(R * 0.25, R * 0.75, R * 0.95, 0, R * 0.9, [[0, white(light ? 0.55 : 0.26)], [1, white(0)]]); g.fillRect(-R, 0, 2 * R, R);
    g.restore();
    const thread = (front, alpha) => { if (!b.links.length) return; g.strokeStyle = light ? 'white' : fg; g.lineCap = 'round'; g.beginPath(); for (const l of b.links) b.bow(g, l, front); if (b.slow < 2) { g.globalAlpha = alpha * (light ? 0.8 : 0.4); g.lineWidth = 4; g.stroke(); } g.strokeStyle = light ? lit : fg; g.globalAlpha = alpha * 0.85; g.lineWidth = 1.2; g.stroke(); };
    // the quiet arcs: hairs of light, drowned behind
    const hair = (front, alpha) => { g.strokeStyle = fg; g.lineWidth = 1; g.globalAlpha = alpha * b.hush; g.beginPath(); b.quiet(g, front); g.stroke(); };
    hair(false, 0.06); thread(false, 0.24);
    b.dots(g, { front: false, pick: i => b.named[i], paint(g, q, alpha) { g.globalAlpha = Math.min(0.5, alpha * 1.5); g.fillStyle = fg; g.fill(); } });
    hair(true, light ? 0.2 : 0.24); thread(true, 0.85);
    b.dust(g, { sides: 'both', colour: () => fg, alpha: (a, i) => b.z[i] < 0 ? Math.min(0.5, a * 1.5) : a * 0.8 });
    // the pearls: the body, then the light on all of them
    const pearls = i => b.named[i] && i !== b.chosen, big = k => (g, x, y, r, i) => { const R = r * 1.5 + 0.8, X = x - k * R * 0.3, Y = y - k * R * 0.34; if (!k) b.form(g, i, X, Y, R); else if (!b.state[i]) { g.moveTo(X + R * 0.42, Y); g.arc(X, Y, R * 0.42, 0, TAU); } };
    b.dots(g, { back: false, pick: pearls, shape: big(0), paint(g, q, alpha) { g.globalAlpha = Math.min(1, alpha * 1.25); g.fillStyle = b.hue(q); g.fill(); } });
    b.dots(g, { back: false, pick: pearls, shape: big(1), paint(g, q, alpha) { g.globalAlpha = Math.min(1, alpha * 1.1); g.fillStyle = white(0.8); g.fill(); } });
    if (b.chosen >= 0 && b.z[b.chosen] > -0.05) {
      const x = b.x[b.chosen], y = b.y[b.chosen], r = b.r[b.chosen] * 1.5 + 4;
      g.strokeStyle = b.ink('--ring'); g.lineWidth = 1.5; for (const ring of b.rings) { g.globalAlpha = Math.min(1, ring.alpha * 1.3); g.beginPath(); g.arc(x, y, ring.r + 4, 0, TAU); g.stroke(); }
      g.globalAlpha = 1; g.fillStyle = lit; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = white(0.85); g.beginPath(); g.arc(x - r * 0.3, y - r * 0.34, r * 0.3, 0, TAU); g.fill();
    }
    // the front of the glass: its edge, the window at the top left, a light that comes back at the foot right
    g.globalAlpha = 1;
    round(R); g.fillStyle = glow(0, 0, R, 0, 0, [[0.8, white(0)], [0.95, white(light ? 0.3 : 0.1)], [1, white(light ? 0.8 : 0.36)]]); g.fill();
    g.strokeStyle = white(light ? 0.95 : 0.55); g.lineWidth = 1.2; round(R); g.stroke();
    g.save(); g.rotate(-0.72); g.beginPath(); g.ellipse(0, -R * 0.79, R * 0.36, R * 0.1, 0, 0, TAU); g.fillStyle = white(light ? 0.95 : 0.5); g.fill(); g.restore();
    g.lineCap = 'round'; g.lineWidth = R * 0.035; g.strokeStyle = white(light ? 0.9 : 0.34); g.beginPath(); g.arc(0, 0, R * 0.9, 0.42, 1.12); g.stroke();
    return !still && b.R > 0 && part.dataset.rest === undefined && part.dataset.turn !== 'off';
  },
};
return look;
})(), "sphere-swap": (() => {
// esc: a ball of glass, half full of the lagoon. The light is at the top left, as on the pan; the water is level at each turn.
const TAU = Math.PI * 2;
const look = {
  frame(part, b, still, now) {
    const { g, R } = b, fg = b.ink('--fg'), deep = b.ink('--deep'), lit = b.ink('--lit');
    if (!fg || !deep) return true; // the colours come with the style sheet
    const light = part.getRootNode().host?.dataset.mode === 'light', glow = (x, y, r, from, to, stops) => { const c = g.createRadialGradient(x, y, 0, from ?? x, to ?? y, r); for (const [at, colour] of stops) c.addColorStop(at, colour); return c; };
    const white = a => `rgba(255,255,255,${a})`, dark = a => `rgba(${light ? '8,72,98' : '3,30,45'},${a})`;
    const round = r => { g.beginPath(); g.arc(0, 0, r, 0, TAU); };
    // its shade on the page, and the light that goes through it to the foot
    g.save(); g.scale(1, 0.16); g.fillStyle = glow(R * 0.14, R * 6.9, R * 0.95, R * 0.14, R * 6.9, [[0, dark(light ? 0.34 : 0.55)], [1, dark(0)]]); g.fillRect(-R * 1.2, R * 5.6, R * 2.6, R * 2.4); g.restore();
    round(R); g.fillStyle = glow(-R * 0.35, -R * 0.45, R * 1.45, 0, 0, light ? [[0, white(0.92)], [0.55, white(0.42)], [1, white(0.18)]] : [[0, white(0.3)], [0.55, white(0.1)], [1, dark(0.3)]]); g.fill();
    // the water: a level, and what is under it
    g.save(); round(R * 0.965); g.clip();
    const at = R * 0.02, wide = Math.sqrt(0.965 ** 2 - 0.02 ** 2) * R, wave = still ? 0 : now * 0.0009, rise = R * 0.17, sea = () => { for (let i = 0; i <= 24; i++) { const x = -wide + i / 12 * wide; g.lineTo(x, at + Math.sin(i * 0.8 + wave) * R * 0.012 * Math.sin(i / 24 * Math.PI)); } };
    g.beginPath(); sea(); g.lineTo(wide * 1.1, R); g.lineTo(-wide * 1.1, R); g.closePath(); g.fillStyle = deep; g.globalAlpha = 0.6; g.fill();
    g.beginPath(); g.ellipse(0, at, wide, rise, 0, 0, TAU); g.fillStyle = white(light ? 0.42 : 0.2); g.globalAlpha = 1; g.fill();
    g.fillStyle = glow(R * 0.25, R * 0.75, R * 0.95, 0, R * 0.9, [[0, white(light ? 0.55 : 0.26)], [1, white(0)]]); g.fillRect(-R, 0, 2 * R, R);
    g.restore();
    const thread = (front, alpha) => { if (!b.links.length) return; g.strokeStyle = light ? 'white' : fg; g.lineCap = 'round'; g.beginPath(); for (const l of b.links) b.bow(g, l, front); if (b.slow < 2) { g.globalAlpha = alpha * (light ? 0.8 : 0.4); g.lineWidth = 4; g.stroke(); } g.strokeStyle = light ? lit : fg; g.globalAlpha = alpha * 0.85; g.lineWidth = 1.2; g.stroke(); };
    // the quiet arcs: hairs of light, drowned behind
    const hair = (front, alpha) => { g.strokeStyle = fg; g.lineWidth = 1; g.globalAlpha = alpha * b.hush; g.beginPath(); b.quiet(g, front); g.stroke(); };
    hair(false, 0.06); thread(false, 0.24);
    b.dots(g, { front: false, pick: i => b.named[i], paint(g, q, alpha) { g.globalAlpha = Math.min(0.5, alpha * 1.5); g.fillStyle = fg; g.fill(); } });
    hair(true, light ? 0.2 : 0.24); thread(true, 0.85);
    b.dust(g, { sides: 'both', colour: () => fg, alpha: (a, i) => b.z[i] < 0 ? Math.min(0.5, a * 1.5) : a * 0.8 });
    // the pearls: the body, then the light on all of them
    const pearls = i => b.named[i] && i !== b.chosen, big = k => (g, x, y, r, i) => { const R = r * 1.5 + 0.8, X = x - k * R * 0.3, Y = y - k * R * 0.34; if (!k) b.form(g, i, X, Y, R); else if (!b.state[i]) { g.moveTo(X + R * 0.42, Y); g.arc(X, Y, R * 0.42, 0, TAU); } };
    b.dots(g, { back: false, pick: pearls, shape: big(0), paint(g, q, alpha) { g.globalAlpha = Math.min(1, alpha * 1.25); g.fillStyle = b.hue(q); g.fill(); } });
    b.dots(g, { back: false, pick: pearls, shape: big(1), paint(g, q, alpha) { g.globalAlpha = Math.min(1, alpha * 1.1); g.fillStyle = white(0.8); g.fill(); } });
    if (b.chosen >= 0 && b.z[b.chosen] > -0.05) {
      const x = b.x[b.chosen], y = b.y[b.chosen], r = b.r[b.chosen] * 1.5 + 4;
      g.strokeStyle = b.ink('--ring'); g.lineWidth = 1.5; for (const ring of b.rings) { g.globalAlpha = Math.min(1, ring.alpha * 1.3); g.beginPath(); g.arc(x, y, ring.r + 4, 0, TAU); g.stroke(); }
      g.globalAlpha = 1; g.fillStyle = lit; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = white(0.85); g.beginPath(); g.arc(x - r * 0.3, y - r * 0.34, r * 0.3, 0, TAU); g.fill();
    }
    // the front of the glass: its edge, the window at the top left, a light that comes back at the foot right
    g.globalAlpha = 1;
    round(R); g.fillStyle = glow(0, 0, R, 0, 0, [[0.8, white(0)], [0.95, white(light ? 0.3 : 0.1)], [1, white(light ? 0.8 : 0.36)]]); g.fill();
    g.strokeStyle = white(light ? 0.95 : 0.55); g.lineWidth = 1.2; round(R); g.stroke();
    g.save(); g.rotate(-0.72); g.beginPath(); g.ellipse(0, -R * 0.79, R * 0.36, R * 0.1, 0, 0, TAU); g.fillStyle = white(light ? 0.95 : 0.5); g.fill(); g.restore();
    g.lineCap = 'round'; g.lineWidth = R * 0.035; g.strokeStyle = white(light ? 0.9 : 0.34); g.beginPath(); g.arc(0, 0, R * 0.9, 0.42, 1.12); g.stroke();
    return !still && b.R > 0 && part.dataset.rest === undefined && part.dataset.turn !== 'off';
  },
};
return look;
})() };
