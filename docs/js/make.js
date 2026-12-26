// The tilt of a kit: a card leans to where the finger or the pointer is. Optional: without this file nothing leans, and all else is as it was.
//   Load it as a classic script at the end of the page: src="look/tilt.js". How far: --tilt in look.css, 0 to 10
// It writes two numbers on the card, one time in a frame, and measures only when it comes to another card. While a finger drags a slider the card stands still.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let card = null, box, most = 0, point = null, held = false;
  const set = (el, values) => { for (const [name, v] of Object.entries(values)) el.style.setProperty(name, v); };
  const leave = () => { if (card) { card.removeAttribute('data-tilting'); set(card, { '--tilt-x': 0, '--tilt-y': 0 }); } card = null; };
  const draw = () => {
    const at = point;
    point = null;
    if (!at || !card) return;
    const x = (at.x - box.left) / box.width * 2 - 1, y = (at.y - box.top) / box.height * 2 - 1, hold = v => Math.max(-1, Math.min(1, v)).toFixed(3);
    set(card, { '--tilt-x': (-hold(y) * most).toFixed(2), '--tilt-y': (hold(x) * most).toFixed(2) });
  };
  const move = e => {
    if (calm.matches || held) return;
    const path = e.composedPath(), over = path.find(n => n.matches?.('[data-cell]:not([data-played])')) ?? null;
    if (over !== card) {
      leave();
      if (over) { most = parseFloat(getComputedStyle(over).getPropertyValue('--tilt')) || 0; if (!most) return; box = over.getBoundingClientRect(); }
      card = over;
      card?.setAttribute('data-tilting', '');
    }
    if (!card) return;
    if (!point) requestAnimationFrame(draw);
    point = { x: e.clientX, y: e.clientY };
  };
  addEventListener('pointerdown', e => { if (e.composedPath().some(n => n.matches?.('input, select, textarea'))) { leave(); held = true; } else move(e); }, { passive: true });
  addEventListener('pointermove', move, { passive: true });
  calm.addEventListener('change', leave);
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, e => { held = false; if (e.pointerType !== 'mouse') leave(); }, { passive: true });
  addEventListener('scroll', leave, { passive: true, capture: true });
  document.addEventListener('pointerleave', leave);
}

'use strict';
{
const $core = (() => {
// toolkit parts, core 1: finds parts by data-part, elements by data-el, and puts the listeners of each part on one root.
// It makes no element, sets no class, reads no token. State is in ARIA and native attributes.
// data-controlled on a part: the app draws the state. The library then writes nothing there; it sends partchange and moves the focus.
//   import './button.js'; import { mount } from './core.js'; mount(document);
const PARTS = new Map(), KEY = Symbol.for('toolkit.lib.roots');
const EACH = '[data-part]';
const STATE = ['aria-checked', 'aria-pressed', 'aria-selected', 'aria-controls', 'disabled', 'hidden', 'min', 'max', 'data-text', 'data-at', 'data-count', 'data-controlled'];
let ids = 0;

/** A part file calls this one time. sync(el, root): bring one part in line with its markup. strokes(el): a finger draws on it, so it calls noThrow() of strokes.js; this runs with data-controlled too. on: {event: handler(e, root)}; opens(el, root): more to sync in el. */
function define(name, part) { PARTS.set(name, part); }

const all = (el, selector) => [...el.querySelectorAll(selector)];
// all in el, and el itself
const within = (el, selector) => [...el.matches?.(selector) ? [el] : [], ...all(el, selector)];
const named = (el, name) => el.querySelector(`[data-el="${name}"]`);
const set = (el, name, value) => { if (el.getAttribute(name) !== String(value)) el.setAttribute(name, value); };
const give = (el, name, value) => { if (!el.hasAttribute(name)) el.setAttribute(name, value); };
// the part of this kind that holds the target of an event
const partOf = (e, name) => e.target.closest?.(`[data-part="${name}"]`);
const idOf = (el, root) => { while (!el.id) { const id = `part-${++ids}`; if (!root.getElementById(id)) el.id = id; } return el.id; };
/** Can a person see it? Safari before 17.4 has no checkVisibility(). */
const isSeen = el => el.checkVisibility ? el.checkVisibility({ visibilityProperty: true }) : el.getClientRects().length > 0 && getComputedStyle(el).visibility === 'visible' && !el.closest('details:not([open]) > :not(summary)');
const is = (el, name) => el.getAttribute(name) === 'true';
const isOff = el => el.disabled || is(el, 'aria-disabled');
const isControlled = el => el.hasAttribute('data-controlled');
/** Sent before the state changes; false: the app keeps the state for itself (preventDefault, or data-controlled). */
const send = (el, detail) => el.dispatchEvent(new CustomEvent('partchange', { bubbles: true, cancelable: true, detail })) && !isControlled(el);
// the characters of the text that is there change; no node does
const write = (el, text) => {
  const node = [...el?.childNodes ?? []].find(n => n.nodeType === 3);
  if (node && node.data !== text) node.data = text;
};
/** A tap on a button that is on or off. */
function turn(el, state) {
  if (!el || isOff(el)) return;
  const on = !is(el, state);
  if (send(el, { on })) set(el, state, on);
}

// True when a listener of the app drew the part again: then that is the state, and only the focus went with the old element. find(part): the element that takes it.
function redrawn(el, item, id, root, focused, find) {
  const now = el.isConnected ? el : id && root.getElementById(id);
  if (now === el && el.contains(item)) return false;
  if (now) {
    sync(now);
    if (focused && (!root.activeElement || root.activeElement === document.body)) find(now)?.focus();
  }
  return true;
}

// Items of which one is chosen, or many: choice and tabs. kind: {items: selector, state: attribute, many, upDown: the vertical arrows move too}
const free = item => !isOff(item) && !item.hidden;
const chosen = (items, state) => items.find(i => is(i, state));
/** One tab stop per group: the chosen item, or the first that can take the focus. */
function rove(items, on) {
  const stop = on && free(on) ? on : items.find(free);
  for (const item of items) set(item, 'tabindex', item === stop ? 0 : -1);
}
const valueOf = item => item.getAttribute('value') ?? item.dataset.value ?? (item.id || item.textContent.trim());
function pick(group, item, root, { items, state, many = false }) {
  if (isOff(item) || (!many && is(item, state))) return;
  const value = valueOf(item), on = !many || !is(item, state), focused = item === root.activeElement, id = group.id, go = send(group, { value, on, item });
  if (redrawn(group, item, id, root, focused, now => all(now, items).find(i => valueOf(i) === value)) || !go) return;
  if (many) set(item, state, on);
  else for (const other of all(group, items)) set(other, state, other === item);
  sync(group);
}
function arrows(e, group, root, kind) {
  const item = e.target.closest?.(kind.items);
  if (!item || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  const list = all(group, kind.items).filter(free), at = list.indexOf(item), next = getComputedStyle(group).direction === 'rtl' ? -1 : 1;
  const to = { ArrowRight: at + next, ArrowLeft: at - next, Home: 0, End: list.length - 1, ...kind.upDown && { ArrowDown: at + 1, ArrowUp: at - 1 } }[e.key];
  if (to === undefined || !list.length) return;
  e.preventDefault();
  const goal = list[(to + list.length) % list.length];
  goal.focus();
  if (!kind.many) pick(group, goal, root, kind);
}

const look = (el, root) => { const part = PARTS.get(el.dataset.part); part?.strokes?.(el); if (!isControlled(el)) part?.sync?.(el, root); };
/** Bring `el`, and every part in it, in line with its markup. An app calls it after it sets the value of a range in code. */
function sync(el) {
  const root = el.getRootNode();
  for (const one of within(el, EACH)) look(one, root);
  for (const part of PARTS.values()) part.opens?.(el, root);
}

/** Put the listeners on a root: the document or a shadow root. Gives back stop(). A second mount on the same root throws, also from another copy of this file. */
function mount(root = document) {
  const roots = globalThis[KEY] ??= new Set();
  if (roots.has(root)) throw new Error('toolkit parts: this root is mounted already (are two copies of the library in the page?)');
  roots.add(root);
  const off = new AbortController(), { signal } = off;
  for (const part of PARTS.values()) for (const [type, handler] of Object.entries(part.on ?? {})) {
    // these do not bubble: they are heard on the way down
    root.addEventListener(type, e => handler(e, root), { signal, capture: ['close', 'cancel', 'invalid'].includes(type) });
  }
  sync(root);
  // a reset, and the way back: the browser puts values in after it, and says no input
  root.addEventListener('reset', ({ target }) => setTimeout(() => { if (target.isConnected) sync(target); }), { signal });
  addEventListener('pageshow', () => sync(root), { signal });
  // markup that comes later, and state that the app writes
  const seen = new MutationObserver(records => {
    // `added`: new, with all that is in it. `changed`: only the part itself is looked at, for an app may write a word for each step of a drag
    const added = new Set(), changed = new Set();
    const round = el => { for (let up = el?.closest(EACH); up; up = up.parentElement?.closest(EACH)) changed.add(up); };
    // an output outside the part: its words are of the part that has its `for`
    const spoken = out => { if (out) round(root.getElementById(out.getAttribute('for'))); };
    for (const r of records) {
      const at = /** @type {any} */ (r.target.nodeType === 1 ? r.target : r.target.parentElement);
      round(at);
      spoken(at?.closest('output[for]'));
      for (const node of r.addedNodes) if (node.nodeType === 1) { added.add(node); within(node, 'output[for]').forEach(spoken); }
    }
    // sync goes down: what is in an added element is done with it
    const inAdded = el => !!el && (added.has(el) || inAdded(el.parentElement));
    for (const el of added) if (el.isConnected && !inAdded(el.parentElement)) sync(el);
    for (const el of changed) if (el.isConnected && !inAdded(el)) look(el, root);
  });
  seen.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: STATE });
  return () => { off.abort(); seen.disconnect(); roots.delete(root); };
}
return { define, all, within, named, set, give, partOf, idOf, isSeen, isOff, isControlled, send, write, turn, redrawn, chosen, rove, pick, arrows, sync, mount };
})();
const $button = (() => {
// Button: native. The library adds one thing: a button with aria-pressed turns on and off.
const { define, partOf, turn } = $core;

define('button', {
  on: { click(e) { const el = partOf(e, 'button'); if (el?.hasAttribute('aria-pressed')) turn(el, 'aria-pressed'); } },
});
return {  };
})();
const $checkbox = (() => {
// Checkbox: native inputs in native labels. The library adds the one that leads the others (data-all). A set with no leader needs no code.
const { all, define, isControlled, partOf, send } = $core;

const LEADER = '[data-el="box"][data-all]';
const others = el => all(el, '[data-el="box"]:not([data-all])').filter(box => !box.disabled);
const follow = el => {
  const boxes = others(el), on = boxes.filter(box => box.checked).length, some = on > 0 && on < boxes.length;
  // with nothing to lead it is an input like another one
  if (boxes.length) for (const lead of all(el, LEADER)) { if (lead.checked !== (on === boxes.length)) lead.checked = !lead.checked; if (lead.indeterminate !== some) lead.indeterminate = some; }
};

define('checkbox', {
  sync: follow,
  on: {
    change(e) {
      const el = partOf(e, 'checkbox');
      if (!el) return;
      const on = e.target.checked;
      if (e.target.matches(LEADER) && send(el, { on })) for (const box of others(el)) box.checked = on;
      if (!isControlled(el)) follow(el);
    },
  },
});
return {  };
})();
const $choice = (() => {
// Choice: native buttons, one of many (radios) or many (data-many: pressed buttons).
// One of many has one tab stop, and an arrow key selects. With many, each item is a tab stop, and an arrow key only moves.
const { all, arrows, chosen, define, give, partOf, pick, rove } = $core;

const ITEMS = '[data-el="item"]';
const kind = el => { const many = el.hasAttribute('data-many'); return { items: ITEMS, state: many ? 'aria-pressed' : 'aria-checked', many, upDown: true }; };

define('choice', {
  sync(el) {
    const { state, many } = kind(el), items = all(el, ITEMS);
    give(el, 'role', many ? 'group' : 'radiogroup');
    for (const item of items) { if (!many) give(item, 'role', 'radio'); give(item, state, false); }
    if (!many) rove(items, chosen(items, state));
  },
  on: {
    click(e, root) { const el = partOf(e, 'choice'), item = el && e.target.closest(ITEMS); if (item) pick(el, item, root, kind(el)); },
    keydown(e, root) { const el = partOf(e, 'choice'); if (el) arrows(e, el, root, kind(el)); },
  },
});
return {  };
})();
const $entry = (() => {
// Entry: what field and select do in the same way. No part of its own: ui/take.py brings it with the two.
const { all, give, idOf, isControlled, named, partOf, send, set } = $core;

// One input with a label, a hint and an error: field and select
const judge = (el, late) => {
  const input = el && named(el, 'input'), error = el && named(el, 'error');
  if (!input || !error) return;
  const valid = input.validity.valid;
  // a person who still types is not told of an error; one that is there goes when it is repaired
  if (valid !== error.hidden && (valid || late) && send(el, { valid })) error.hidden = valid;
};

/** `name`: the data-part. */
const entry = name => ({
  sync(el, root) {
    const input = named(el, 'input'), label = named(el, 'label'), error = named(el, 'error');
    if (!input) return;
    if (label?.localName === 'label' && !label.contains(input)) give(label, 'for', idOf(input, root));
    const wrong = !!error && !error.hidden && error.textContent.trim() !== '';
    if (error) give(error, 'role', 'alert');
    // words that the app tied to the input itself stay
    const own = [named(el, 'hint'), error].filter(Boolean).map(x => idOf(x, root)), others = (input.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(id => id && !own.includes(id));
    const ids = [...others, ...own.filter(id => { const x = root.getElementById(id); return x && !x.hidden && x.textContent.trim(); })].join(' ');
    if (ids) set(input, 'aria-describedby', ids); else input.removeAttribute('aria-describedby');
    if (error) set(input, 'aria-invalid', wrong);
  },
  on: {
    input(e) { judge(partOf(e, name), false); },
    change(e) { judge(partOf(e, name), true); },
    invalid(e) { judge(partOf(e, name), true); },
    reset({ target }) { setTimeout(() => { for (const el of all(target, `[data-part="${name}"]`)) { const error = named(el, 'error'); if (error && !isControlled(el)) error.hidden = true; } }); },
  },
});
return { entry };
})();
const $field = (() => {
// Field: a native text input or textarea. What it does is in entry.js, for the select does the same: label, hint, error.
const { define } = $core;
const { entry } = $entry;

define('field', entry('field'));
return {  };
})();
const $sheet = (() => {
// Sheet: a native modal dialog. The library opens it, names it, keeps the focus inside and gives it back.
// Escape and a tap on the scrim take one path: requestClose(), so `cancel` comes first and the app can refuse.
const { all, define, give, idOf, isControlled, isSeen, named, partOf, send, set, within } = $core;

const LIGHT = 'closedBy' in (globalThis.HTMLDialogElement?.prototype ?? {});
// Chrome before 105, Safari before 15.6 and Firefox before 103 know the dialog and not `:modal`: matches() throws
const MODAL = CSS.supports('selector(:modal)') ? ':modal' : '[open]';
const FOCUS = 'a[href], button, input, select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable], [tabindex]';
// what the Tab key can reach: of the radios of one name, the browser stops at the checked one only
const stopsIn = sheet => {
  const list = all(sheet, FOCUS).filter(x => x.tabIndex >= 0 && !x.matches(':disabled') && !x.closest('[inert]') && isSeen(x));
  return list.filter(x => x.type !== 'radio' || x.checked || !list.some(y => y.type === 'radio' && y.checked && y.name === x.name && y.form === x.form));
};
const onScrim = e => {
  if (!e.target.matches?.(`[data-part="sheet"]${MODAL}`)) return false;
  const r = e.target.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
};
const ask = sheet => { if (isControlled(sheet)) send(sheet, { open: false }); else if (sheet.requestClose) sheet.requestClose(); else sheet.close(); };
let down = false;
// iOS sends a click only to an element that listens for one, or to a control; the document does not count. The one on the root does the work.
const listens = () => {};

define('sheet', {
  sync(el, root) {
    if (LIGHT) give(el, 'closedby', 'any');
    const head = named(el, 'heading'), known = (el.getAttribute('aria-labelledby') ?? '').split(/\s+/).some(id => id && root.getElementById(id));
    if (head && !known && !el.hasAttribute('aria-label')) set(el, 'aria-labelledby', idOf(head, root));
  },
  opens(el) {
    for (const opener of within(el, '[data-opens]')) give(opener, 'aria-haspopup', 'dialog');
    for (const sheet of within(el, '[data-part="sheet"]')) sheet.addEventListener('click', listens);
  },
  on: {
    pointerdown(e) { down = !(LIGHT && e.target.closedBy === 'any') && onScrim(e); },
    click(e, root) {
      // a press that began inside and ended on the scrim is not a tap on the scrim
      if (down && onScrim(e)) return ask(e.target);
      const opener = e.target.closest?.('[data-opens]'), sheet = opener && root.getElementById(opener.dataset.opens);
      if (sheet && !sheet.open) { if (isControlled(sheet)) send(sheet, { open: true }); else sheet.showModal(); }
      // a toast in the sheet has a close button of its own
      const close = e.target.closest?.('[data-el="close"]'), own = close?.closest('[data-part="sheet"], [data-part="toast"]');
      if (own?.matches('dialog')) { if (isControlled(own)) ask(own); else own.close(close.value); }
    },
    // the app draws `open`: Escape asks it. A second Escape with no tap between is not refused by the browser: then `close` tells the app
    cancel(e) { if (e.target.dataset?.part === 'sheet' && isControlled(e.target)) { e.preventDefault(); send(e.target, { open: false }); } },
    keydown(e, root) {
      const sheet = partOf(e, 'sheet');
      if (e.key !== 'Tab' || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !sheet?.matches(MODAL)) return;
      const stops = stopsIn(sheet), at = root.activeElement;
      if (stops.length && at !== (e.shiftKey ? stops[0] : stops.at(-1)) && !(e.shiftKey && at === sheet)) return;
      e.preventDefault();
      (e.shiftKey ? stops.at(-1) : stops[0])?.focus();
    },
    // the browser gives the focus back to the opener; when the app drew the opener again, that one is gone
    close(e, root) {
      const sheet = e.target, at = root.activeElement;
      if (sheet.dataset?.part === 'sheet' && (!at || at === document.body || sheet.contains(at))) root.querySelector(`[data-opens="${CSS.escape(sheet.id)}"]`)?.focus();
    },
  },
});
return {  };
})();
const $slider = (() => {
// Slider: a native range. The library writes --at (0 to 1), the app's words into the output, and aria-valuetext.
// The output is in the part, or anywhere in the page with for="<the id of the range>", and that id alone.
// data-ticks="10": partchange with { tick, from, value } at each new step, and data-held while a finger is on the range.
const { define, give, named, partOf, send, set, sync, within, write } = $core;

const last = new WeakMap(), held = new Set(); // range -> the step that its value was in; the sliders with a finger on them
// the step of the value now: 0 to data-ticks. Only the highest value is in the last one
function stepOf(part, range) {
  const min = +(range.min || 0), max = +(range.max || 100), n = +part.dataset.ticks;
  return max > min && n > 0 ? Math.floor((range.value - min) * n / (max - min)) : 0;
}
/** The slider with ticks whose range has the event. */
const ticked = e => { const part = partOf(e, 'slider'); return part?.hasAttribute('data-ticks') && named(part, 'input') === e.target ? part : null; };
// before a finger or a key moves it the value is read again: the app or the browser can have written another one since the last move
const read = e => { const part = ticked(e); if (part) last.set(e.target, stepOf(part, e.target)); return part; };
const letGo = () => { for (const part of held) part.removeAttribute('data-held'); held.clear(); };

define('slider', {
  sync(el, root) {
    const range = named(el, 'input');
    if (!range) return;
    const out = named(el, 'output') ?? (range.id && root.querySelector(`output[for="${CSS.escape(range.id)}"]`));
    const min = +(range.min || 0), max = +(range.max || 100), at = max > min ? (range.value - min) / (max - min) : 0;
    if (el.style.getPropertyValue('--at') !== String(at)) el.style.setProperty('--at', at);
    if (!out) return;
    if (el.dataset.text) write(out, el.dataset.text.replace('{value}', range.value));
    // the range says its own words: the output does not say them again
    give(out, 'aria-live', 'off');
    const words = out.textContent.trim();
    if (words) set(range, 'aria-valuetext', words); else range.removeAttribute('aria-valuetext');
  },
  // the first time that a slider with ticks is seen: where its value stands. Later nothing changes here, also when the app draws the state itself
  opens(el) { for (const part of within(el, '[data-part="slider"][data-ticks]')) { const range = named(part, 'input'); if (range && !last.has(range)) last.set(range, stepOf(part, range)); } },
  on: {
    input(e) {
      const el = partOf(e, 'slider'), part = ticked(e);
      if (el) sync(el);
      if (!part) return;
      const from = last.get(e.target), tick = stepOf(part, e.target);
      last.set(e.target, tick);
      // a value that no finger and no key gave (a screen reader) counts from the last one that was seen here
      if (from !== undefined && tick !== from) send(part, { tick, from, value: e.target.value });
    },
    pointerdown(e) { const part = read(e); if (part) { held.add(part); set(part, 'data-held', ''); } },
    // any finger that leaves: a range can lose its own with no event when the browser takes the touch for a scroll
    pointerup: letGo,
    pointercancel: letGo,
    keydown: read,
  },
});
return {  };
})();
const $strokes = (() => {
// Strokes: for a part that a finger draws on, and for a canvas of an app. No part of its own: ui/take.py brings it with each part that imports it, or by its name.
//   import { noThrow } from './strokes.js'; noThrow(canvas, 'canvas');
const drawnOn = new WeakMap(); // part -> where a stroke begins on it: [{ what, side }]

/** A finger that leaves the glass while it still moves is a throw for the browser, also where nothing scrolls, and the next tap on the page only ends it, with no click.
 *  So a part that a finger draws on uses that way itself. what: where a stroke begins, the elements with touch-action: none.
 *  side: only the way to the side counts, for elements with touch-action: pan-y; with pinch-zoom, two fingers stay with the browser.
 *  A second call, from an app too, adds a place; the same call again adds nothing. Where the app has touch-action: none round the part, all of it counts. */
function noThrow(part, what, side = false) {
  const places = drawnOn.get(part) ?? [], heard = places.length;
  if (!places.some(o => o.what === what && o.side === side)) places.push({ what, side });
  if (heard) return;
  drawnOn.set(part, places);
  const from = new Map(); // finger -> where it came down, and in which places
  const placesAt = el => places.filter(o => el.closest(o.what)), isMany = e => e.touches.length > 1;
  const move = e => {
    const two = isMany(e);
    // far: it went anywhere; side: to the side, alone; both stay until it lifts. pair: one of two that may not zoom (shut), to the side or not yet up or down
    // One finger alone may tremble by 5 px in a tap. With a second one the first px counts: when that is let through, the browser asks no more
    for (const t of e.changedTouches) {
      const at = from.get(t.identifier), x = t.clientX - at?.x, y = t.clientY - at?.y;
      if (!at || Math.hypot(x, y) <= (at.many || two ? 0 : 5)) continue;
      at.far = true;
      const lead = Math.abs(x) - Math.abs(y);
      if (two) at.pair = at.shut && (lead > 0 || at.pair !== false && lead > -5); else if (lead > 0) at.side = true;
    }
    if (!e.cancelable || e.defaultPrevented) return;
    const goes = side => [...e.changedTouches].some(t => { const at = from.get(t.identifier) ?? { far: true, side: true }; return side ? two ? at.pair : at.side : at.far; });
    if ((from.get(e.changedTouches[0].identifier)?.held ?? placesAt(e.target)).some(o => goes(o.side)) || goes(false) && isStuck(e.target.isConnected ? e.target : part)) e.preventDefault();
  };
  const second = e => { if (isMany(e)) for (const at of from.values()) at.many = true; }; // anywhere on the page
  const leave = e => {
    for (const t of e.changedTouches) from.delete(t.identifier);
    if (!from.size) part.ownerDocument.removeEventListener('touchstart', second, true);
    if (e.target === part || e.targetTouches.length) return;
    hears(e.target, 'removeEventListener');
  };
  const hears = (el, how = 'addEventListener') => { el[how]('touchmove', move, { passive: false }); for (const end of ['touchend', 'touchcancel']) el[how](end, leave, { passive: true }); };
  part.addEventListener('touchstart', e => {
    const { target } = e, held = placesAt(target), shut = held.some(o => o.side) && isStuck(target, /^(none|pan[^z]*)$/);
    for (const t of e.changedTouches) from.set(t.identifier, { x: t.clientX, y: t.clientY, held, many: isMany(e), shut });
    part.ownerDocument.addEventListener('touchstart', second, { capture: true, passive: true });
    // an app can draw the part anew under a finger, which still belongs to the old element
    if (target !== part) hears(target);
  }, { passive: true });
  hears(part);
}
// this element, or one round it, has touch-action: none (or what `no` says)
const isStuck = (el, no = /none/) => el?.nodeType === 1 && (no.test(getComputedStyle(el).touchAction) || isStuck(el.parentElement ?? el.getRootNode().host, no));
return { noThrow };
})();
const $switch = (() => {
// Switch: a native button with the role switch. A tap, Enter and Space turn it at once.
const { define, give, partOf, turn } = $core;

define('switch', {
  sync(el) { give(el, 'role', 'switch'); give(el, 'aria-checked', false); },
  on: { click(e) { turn(partOf(e, 'switch'), 'aria-checked'); } },
});
return {  };
})();
const $tabs = (() => {
// Tabs: native buttons in a tab list; aria-controls names the panel of each. An arrow key selects. Tabs can share one panel, and a panel can come later.
const { all, arrows, chosen, define, give, idOf, isControlled, isOff, partOf, pick, rove, set, sync } = $core;

const KIND = { items: '[data-el="tab"]', state: 'aria-selected' };
const panelOf = (tab, root) => root.getElementById(tab.getAttribute('aria-controls') ?? '');

define('tabs', {
  sync(el, root) {
    const tabs = all(el, KIND.items), on = chosen(tabs, KIND.state) ?? tabs.find(t => !isOff(t) && !t.hidden), panels = new Map();
    give(el, 'role', 'tablist');
    for (const tab of tabs) {
      give(tab, 'role', 'tab');
      set(tab, KIND.state, tab === on);
      const panel = panelOf(tab, root);
      if (panel && (tab === on || !panels.has(panel))) panels.set(panel, tab);
    }
    rove(tabs, on);
    for (const [panel, tab] of panels) {
      give(panel, 'role', 'tabpanel');
      set(panel, 'aria-labelledby', idOf(tab, root));
      if (panel.hidden !== (tab !== on)) panel.hidden = tab !== on;
    }
  },
  // the tabs of a panel that came after them
  opens(el, root) {
    if (!root.querySelectorAll || el === root) return;
    for (const bar of all(root, '[data-part="tabs"]')) if (!isControlled(bar) && !el.contains(bar) && all(bar, KIND.items).some(tab => { const panel = panelOf(tab, root); return panel && el.contains(panel) && !panel.hasAttribute('aria-labelledby'); })) sync(bar);
  },
  on: {
    click(e, root) { const el = partOf(e, 'tabs'), item = el && e.target.closest(KIND.items); if (item) pick(el, item, root, KIND); },
    keydown(e, root) { const el = partOf(e, 'tabs'); if (el) arrows(e, el, root, KIND); },
  },
});
return {  };
})();
const $dial = (() => {
// Dial: one value that a finger drags up and down. A native input has the value, its name, its limits and its steps, so keys and a screen reader have it; a look draws on --at.
// Three layouts, one behaviour: a dial (dial.html), a number (number-drag.html: the input is type=number, a tap types it) and a fader (fader.html: a track, and the drag is as long as the track).
// Where all of it is belongs to the library (dial.css), the same in each look. The library has no sound, no colour and no words.
// How it plays comes from github.com/apcanario/groovebox at 617f681: src/ui/components.tsx:13 and :193 (from anywhere on it, up is more, 220 px for all of it; it never turns with a circle),
// src/ui/App.tsx:483 (the tempo: 400 px), src/ui/components.tsx:360 (the fader: the track itself is the way; a touch alone changes nothing). The fine drag, the standard value, the wheel, the keys
// and the typing are of the library.
//   import './instruments/dial.js'; import { mount } from './core.js'; mount(document);
//   part.addEventListener('partchange', e => { const { value, at, by } = e.detail; … });   a value of the app: input.value = 40; sync(part)
const { define, give, idOf, isControlled, isOff, named, partOf, send, set, write } = $core;
const { noThrow } = $strokes;

const PART = 'dial', ROOTS = Symbol.for('toolkit.lib.roots');
const WAY = 220, NUMBER_WAY = 400;     // px from one end to the other
const SLOP = 3;                        // px that a finger that taps may move
const ASIDE = 72, FINE = 0.2;          // px to the side that make a drag fine, and how much of it counts then
const COVER = 26;                      // px round the value where a finger is on it
const BESIDE = 96;                     // px that the words beside a finger need, from the middle of the part
const TWICE = 350, NEAR = 24;          // ms and px between two taps that are one double tap
const fingers = new Map(), taps = new WeakMap(), rolled = new WeakMap(), before = new WeakMap(), heard = new WeakSet(); // pointerId -> finger; part -> its last tap; part -> the rest of the wheel; part -> the value before one types; elements with a listener of their own
let own = false, tapped = false;       // a change that the library itself sends; a focus that comes from a tap

const inputOf = part => named(part, 'input');
const isNumber = input => input.type === 'number';
const clamp = v => Math.min(1, Math.max(0, v));
const ends = input => [+(input.min || 0), +(input.max || 100)];
const stepOf = input => { const [min, max] = ends(input); return input.step === 'any' ? (max - min) / 100 : +(input.step || 1); };
const placeOf = (input, value = input.value) => { const [min, max] = ends(input); return max > min ? clamp((value - min) / (max - min)) : 0; };
/** The nearest value that the input takes. */
function near(input, value) {
  const [min, max] = ends(input), v = Math.min(max, Math.max(min, value));
  return input.step === 'any' ? v : Math.min(max, +(min + Math.round((v - min) / stepOf(input)) * stepOf(input)).toFixed(6));
}
const homeOf = input => { const [min, max] = ends(input), first = input.getAttribute('value'); return near(input, first === null || first === '' ? (min + max) / 2 : +first); };
const isMounted = part => globalThis[ROOTS]?.has(part.getRootNode());
const isTyping = part => part.hasAttribute('data-typing');
const offPart = part => isOff(part) || !inputOf(part) || isOff(inputOf(part));

/** What one sees and hears of the value. */
function show(part) {
  const input = inputOf(part), out = named(part, 'value'), at = String(+placeOf(input).toFixed(5));
  if (part.style.getPropertyValue('--at') !== at) part.style.setProperty('--at', at);
  if (part.dataset.text) out ? write(out, part.dataset.text.replace('{value}', input.value)) : set(input, 'aria-valuetext', part.dataset.text.replace('{value}', input.value));
  const words = out?.textContent.trim();
  if (words) set(input, 'aria-valuetext', words);
  if (part.hasAttribute('data-said')) say(part);
}
/** One change: the app hears it first, in the task of the input, and may refuse it. */
function change(part, value, by, fine = false) {
  const input = inputOf(part), to = near(input, value), was = by === 'type' || by === 'click' ? before.get(part) : +input.value;
  if (to === was) return false;
  if (!send(part, { value: to, at: placeOf(input, to), by, fine, item: input })) return false;
  input.value = to;
  before.set(part, to);
  show(part);
  return true;
}
/** The change is done: the native event, for a form and for an app that hears only the end. */
function done(part) { own = true; try { inputOf(part).dispatchEvent(new Event('change', { bubbles: true })); } finally { own = false; } }
const once = (part, value, by) => { const other = change(part, value, by); if (other) done(part); return other; };

// ---- a finger ----
/** Where the value stands: the output, or the digits of a number. Read when a finger comes down: nothing of it moves while the finger is there. */
function placeOfValue(part) {
  const input = inputOf(part), r = (named(part, 'value') ?? input).getBoundingClientRect();
  return isNumber(input) ? { left: r.left, right: r.left + r.width * 0.62, top: r.top, bottom: r.bottom } : { left: r.left, right: r.right, top: r.top - COVER, bottom: r.bottom + COVER };
}
const say = part => set(part, 'data-said', named(part, 'value')?.textContent.trim() ?? inputOf(part).value);
/** The left edge of what is seen round a part: of what cuts it, or of the window. */
function edgeOf(part) {
  for (let up = part.parentElement; up; up = up.parentElement) if (getComputedStyle(up).overflowX !== 'visible') return up.getBoundingClientRect().left;
  return 0;
}
/** A finger that covers the value gets its words beside it, until it is up: data-said, drawn by dial.css. They are at the left, for most thumbs come from the right; with no room there, at the right. */
function cover(part, f, e) {
  if (part.hasAttribute('data-said')) return;
  const { left, right, top, bottom } = f.words, over = e.pointerType !== 'mouse' && e.clientX > left && e.clientX < right && e.clientY > top && e.clientY < bottom;
  if (!over) return;
  part.toggleAttribute('data-right', (left + right) / 2 - BESIDE < edgeOf(part));
  say(part);
}
const isPlain = part => part.hasAttribute('data-plain');
const wayOf = (part, input) => {
  if (part.dataset.way === 'surface') return named(part, 'surface').getBoundingClientRect().height || WAY;
  const track = part.querySelector('[data-thumb]');
  return +part.dataset.way || (track ? named(part, 'surface').clientHeight - track.offsetHeight : 0) || (isNumber(input) ? NUMBER_WAY : WAY);
};
function lift(e, whole = true) {
  const f = fingers.get(e.pointerId);
  if (!f) return;
  fingers.delete(e.pointerId);
  const { part } = f;
  part.removeAttribute('data-down');
  part.removeAttribute('data-fine');
  part.removeAttribute('data-said');
  part.removeAttribute('data-right');
  if (f.told) done(part);
  if (f.moved || !whole || !part.isConnected || offPart(part)) return;
  if (isPlain(part)) return; // a tap changes nothing
  // a tap: two of them give the standard value. One on a number types it
  const last = taps.get(part), now = { at: e.timeStamp, x: e.clientX, y: e.clientY };
  if (last && now.at - last.at < TWICE && Math.hypot(now.x - last.x, now.y - last.y) < NEAR) { taps.delete(part); once(part, homeOf(inputOf(part)), 'home'); }
  else taps.set(part, now);
  if (isNumber(inputOf(part)) && !isControlled(part)) type(part);
}
function type(part) {
  const input = inputOf(part);
  input.focus({ preventScroll: true });
  input.select();
}
/** What is typed counts now. Nothing typed, or no number: as it was. */
function typed(part) {
  const input = inputOf(part), text = input.value, was = before.get(part);
  if (text !== '' && +text !== was) { if (change(part, +text, 'type')) return true; }
  if (was !== undefined && input.value !== String(was)) input.value = was;
  show(part);
  return false;
}
/** The browser says that a typed number is done, on Enter and when the focus goes: the limits come before any listener of the app hears it. What changed nothing is not said. */
function typedNow(e) {
  const part = partOf(e, PART);
  if (own || !part || e.target !== inputOf(part) || !isMounted(part) || isControlled(part)) return;
  if (offPart(part) || (isNumber(e.target) && !typed(part))) e.stopImmediatePropagation();
}
/** One notch of the wheel is a step, or a fiftieth of the whole. Only the dial that has the focus: a page that scrolls past turns nothing. */
function wheel(e) {
  const part = partOf(e, PART), input = part && inputOf(part), root = part?.getRootNode();
  if (!input || e.ctrlKey || root.activeElement !== input || offPart(part) || !isMounted(part)) return;
  e.preventDefault();
  if (isTyping(part)) typed(part);
  const [min, max] = ends(input), notch = e.shiftKey ? stepOf(input) : Math.max(stepOf(input), (max - min) / 50), way = -(e.deltaY || e.deltaX) * (e.deltaMode ? 33 : 1) / 100;
  const sum = (rolled.get(part) ?? 0) + way * notch, steps = input.step === 'any' ? sum : Math.trunc(sum / stepOf(input)) * stepOf(input);
  rolled.set(part, sum - steps);
  if (steps) once(part, +input.value + steps, 'wheel');
}

define(PART, {
  strokes(part) { noThrow(part, '[data-el="surface"]'); },
  sync(part) {
    const input = inputOf(part), surface = named(part, 'surface'), label = named(part, 'label'), out = named(part, 'value');
    if (!input || !surface) return;
    if (label && !input.hasAttribute('aria-label') && !input.labels?.length) give(input, 'aria-labelledby', [label, named(part, 'unit')].filter(Boolean).map(el => idOf(el, part.getRootNode())).join(' '));
    if (out) give(out, 'aria-live', 'off'); // the input says it: not a second time
    if (!isNumber(input)) give(input, 'aria-orientation', 'vertical');
    // a wheel that may stop the scroll is heard on the surface alone, and a change on the input itself, before the app
    if (!heard.has(surface)) { heard.add(surface); surface.addEventListener('wheel', wheel, { passive: false }); }
    if (!heard.has(input)) { heard.add(input); input.addEventListener('change', typedNow, true); }
    if (isTyping(part)) return;
    before.set(part, +input.value);
    show(part);
  },
  on: {
    pointerdown(e) {
      const part = partOf(e, PART), surface = part && named(part, 'surface');
      if (!surface?.contains(e.target) || e.button || offPart(part)) return;
      // a second finger on the same one is not heard, or takes it (data-last): then the first one is done
      const others = [...fingers].filter(([, f]) => f.part === part);
      if (others.length && !part.hasAttribute('data-last')) return;
      for (const [id, f] of others) { fingers.delete(id); if (f.told) done(part); }
      fingers.set(e.pointerId, { part, x: e.clientX, y: e.clientY, last: e.clientY, raw: null, way: 1, moved: false, told: false, words: placeOfValue(part) });
      if (!isControlled(part)) { set(part, 'data-down', ''); cover(part, fingers.get(e.pointerId), e); }
      // it has the finger until it goes up, also outside it and outside the window
      try { surface.setPointerCapture(e.pointerId); } catch { /* an event that a script made has no pointer */ }
    },
    pointermove(e) {
      const f = fingers.get(e.pointerId);
      if (!f) return;
      const { part } = f, input = inputOf(part);
      if (!e.buttons || !part.isConnected || offPart(part)) return lift(e, false);
      if (!f.moved) {
        const slop = isPlain(part) ? 0 : SLOP;
        if (Math.hypot(e.clientX - f.x, e.clientY - f.y) <= slop) return;
        if (isTyping(part)) { if (typed(part)) done(part); input.blur(); }
        Object.assign(f, { moved: true, raw: placeOf(input), way: wayOf(part, input), last: f.y + Math.max(-slop, Math.min(slop, e.clientY - f.y)) });
      }
      // far to the side, or with Shift, the same way counts a fifth. The value goes on from where it is
      const fine = !isPlain(part) && (e.shiftKey || Math.abs(e.clientX - f.x) > ASIDE);
      if (!isControlled(part)) part.toggleAttribute('data-fine', fine);
      f.raw += (f.last - e.clientY) / f.way * (fine ? FINE : 1);
      f.last = e.clientY;
      const [min, max] = ends(input), value = min + clamp(f.raw) * (max - min);
      if (change(part, value, 'hand', fine)) f.told = true;
      if (!isControlled(part)) cover(part, f, e);
    },
    pointerup: lift,
    pointercancel: e => lift(e, false),
    lostpointercapture: e => lift(e, false),
    // a tap gives it the keys, as on a range, and no mark of the focus
    mousedown(e) {
      const part = partOf(e, PART);
      if (!part || e.button || offPart(part) || !named(part, 'surface')?.contains(e.target)) return;
      e.preventDefault();
      part.removeAttribute('data-focus');
      tapped = true;
      if (!isNumber(inputOf(part))) inputOf(part).focus({ preventScroll: true });
      tapped = false;
    },
    keydown(e) {
      const part = partOf(e, PART), input = part && inputOf(part);
      if (!input || e.target !== input || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || offPart(part)) return;
      const number = isNumber(input), [min, max] = ends(input), step = stepOf(input), many = Math.max(step, (max - min) / 10);
      if (!number && !isControlled(part)) set(part, 'data-focus', '');
      // the browser says its change after this, and a form hears its Enter
      if (number && e.key === 'Enter') { setTimeout(() => { if (!isTyping(part)) return; if (typed(part)) done(part); input.select(); }); return; }
      if (number && e.key === 'Escape') { if (input.value === String(before.get(part)) && input.validity.valid) return; e.preventDefault(); input.value = before.get(part); input.select(); return; }
      const by = { ArrowUp: step, ArrowDown: -step, PageUp: many, PageDown: -many, ...!number && { ArrowRight: step, ArrowLeft: -step, Home: -Infinity, End: Infinity, Delete: 0, Backspace: 0 } }[e.key];
      if (by === undefined) return;
      e.preventDefault();
      if (number) typed(part);
      const from = +input.value;
      once(part, by === 0 ? homeOf(input) : by === Infinity ? max : by === -Infinity ? min : from + (e.shiftKey && Math.abs(by) === step ? Math.sign(by) * many : by), 'key');
      if (number) input.select();
    },
    // a screen reader sets a range itself, and says no key. What one types in a number waits for the end
    input(e) {
      const part = partOf(e, PART), input = part && inputOf(part);
      if (!input || e.target !== input || isNumber(input) || isControlled(part)) return;
      const to = +input.value, was = before.get(part);
      if (to === was) return;
      if (offPart(part) || !change(part, to, 'click')) { input.value = was; show(part); }
    },
    focusin(e) {
      const part = partOf(e, PART), input = part && inputOf(part);
      if (!input || e.target !== input) return;
      if (isNumber(input)) { before.set(part, +input.value); set(part, 'data-typing', ''); } else if (!tapped) set(part, 'data-focus', '');
    },
    focusout(e) {
      const part = partOf(e, PART), input = part && inputOf(part);
      if (!input || e.target !== input) return;
      part.removeAttribute('data-focus');
      if (!isNumber(input) || !isTyping(part)) return;
      if (!isControlled(part) && typed(part)) done(part);
      part.removeAttribute('data-typing');
    },
  },
});
return {  };
})();
const $random = (() => {
// Random numbers from a seed (mulberry32): the same seed gives the same numbers, in each app and on each phone.

/**
 * One row of numbers. `next` gives the next one, from 0 up to but not 1. `clone` gives a second row that goes on from here with the same numbers, on its own.
 * @typedef {{ next: () => number, clone: () => Rng }} Rng
 */

/**
 * @param {number} seed a whole number; only its last 32 bits count
 * @returns {Rng}
 */
function rng(seed) {
  let a = seed >>> 0;
  return {
    next() {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    clone: () => rng(a),
  };
}

/**
 * One item of the list. It takes one number.
 * @template T
 * @param {Rng} r
 * @param {readonly T[]} items not empty
 * @returns {T}
 */
const pick = (r, items) => items[Math.floor(r.next() * items.length)];

/**
 * The same list in a new order: it changes the list and gives it back. It takes one number less than the list is long.
 * @template T
 * @param {Rng} r
 * @param {T[]} items
 * @returns {T[]}
 */
function shuffle(r, items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(r.next() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
return { rng, pick, shuffle };
})();
const $colour = (() => {
// The colours of a kit. OKLCH for what a person means, sRGB for what a screen shows, WCAG for what one can read.
// The starter has four colours, and colours() finds them. A real look has up to forty, in pictures and gradients that nobody can list as pairs. So repaint() turns the hue and holds the luminance
// of each: a ratio of two colours is a ratio of their luminance, so what could be read in the look can be read in the kit.

const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
const bytes = hex => [0, 2, 4].map(i => parseInt(hex.replace('#', '').slice(i, i + 2), 16));
const hexOf = rgb => rgb.map(v => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0')).join('');
const toLight = v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
const toScreen = v => v <= .0031308 ? 12.92 * v : 1.055 * Math.max(0, v) ** (1 / 2.4) - .055;
function screen([l, c, h]) {
  const a = c * Math.cos(h * Math.PI / 180), b = c * Math.sin(h * Math.PI / 180);
  const [L, M, S] = [l + .3963377774 * a + .2158037573 * b, l - .1055613458 * a - .0638541728 * b, l - .0894841775 * a - 1.291485548 * b].map(v => v ** 3);
  return [4.0767416621 * L - 3.3077115913 * M + .2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - .3413193965 * S, -.0041960863 * L - .7034186147 * M + 1.707614701 * S].map(toScreen);
}
const oklchOf = rgb => {
  const [r, g, b] = rgb.map(toLight);
  const [l, m, s] = [.4122214708 * r + .5363325363 * g + .0514459929 * b, .2119034982 * r + .6806995451 * g + .1073969566 * b, .0883024619 * r + .2817188376 * g + .6299787005 * b].map(Math.cbrt);
  const A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s;
  return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360];
};
const oklch = hex => oklchOf(bytes(hex).map(v => v / 255));
/** The colour on a screen, with as much of its strength as a screen has at this lightness. */
function fit([l, c, h]) {
  const inside = rgb => rgb.every(v => v > -.001 && v < 1.001);
  if (inside(screen([l, c, h]))) return screen([l, c, h]);
  let low = 0, high = c;
  for (let i = 0; i < 12; i++) { const mid = (low + high) / 2; if (inside(screen([l, mid, h]))) low = mid; else high = mid; }
  return screen([l, low, h]);
}
const colour = lch => `#${hexOf(fit(lch))}`;
const lumOf = rgb => { const [r, g, b] = rgb.map(v => toLight(clamp(v, 0, 1))); return .2126 * r + .7152 * g + .0722 * b; };
const luminance = hex => lumOf(bytes(hex).map(v => v / 255));
const ratio = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
/** color-mix(in srgb, a part%, b), as the CSS of the look does it. */
const mix = (a, part, b) => { const [x, y] = [bytes(a), bytes(b)]; return `#${hexOf(x.map((v, i) => (v * part + y[i] * (100 - part)) / 25500))}`; };

// ---- the starter: four colours, and each pair of them that is painted ----
/** Each pair that a person must read or find: [what, one colour, the other, the least, whose colour repairs it]. The mixes are those of components.css and of more.css. */
function pairs({ ground, text, accent, line }) {
  const wash = mix(text, 9, ground), soft = mix(text, 74, ground);
  return [
    ['words', text, ground, 4.5, 'text'], ['words under a hand', text, mix(text, 20, ground), 4.5, 'text'],
    ['soft words', soft, ground, 4.5, 'text'], ['soft words on a wash', soft, wash, 4.5, 'text'],
    ['controls', line, ground, 3, 'line'], ['controls on a wash', line, wash, 3, 'line'],
    ['words on the first button', ground, mix(text, 86, line), 4.5, 'text'], ['words on the first button, pressed', ground, mix(text, 70, line), 4.5, 'text'],
    ['words on the main colour', ground, accent, 4.5, 'accent'], ['words on the main colour, near a hand', ground, mix(accent, 86, line), 4.5, 'accent'],
    ['words on the main colour, pressed', ground, mix(accent, 78, text), 4.5, 'accent'],
    ['a link on a wash', accent, wash, 4.5, 'accent'],
    ['words on a tint of the main colour', text, mix(accent, 24, ground), 4.5, 'text'],
  ];
}
const holds = (four, whose) => pairs(four).every(([, a, b, least, repairs]) => repairs !== whose || ratio(a, b) >= least);
const hueOf = kit => kit.ground < 0 ? 250 : 75;

/** Light and dark of a kit of the starter: { light: { ground, text, accent, line }, dark: … }. */
function colours(kit) {
  const far = Math.abs(kit.ground) / 10, hue = hueOf(kit), wish = oklch(kit.main), out = {};
  for (const mode of ['light', 'dark']) {
    const dark = mode === 'dark', away = dark ? 1 : -1;            // the way from the ground to the words
    const two = kit.blend === 'two' ? .05 : 0;                     // two colours need a ground that is not white and not black
    const four = { ground: colour(dark ? [.209 + .012 * far + two, .028 * far, hue] : [1 - .045 * far - two, .03 * far, hue]) };
    // from its place away from the ground, step by step, until it is as strong as the wish and each pair of it holds
    const go = (name, [l, c, h], enough) => { for (; ; l += away * .004) { four[name] = colour([clamp(l, 0, 1), c, h]); if ((dark ? l >= 1 : l <= 0) || enough(four[name]) && holds(four, name)) return; } };
    const strength = 11.9 + .34 * kit.contrast + .052 * kit.contrast ** 2; // of the words: 11.9:1 to 20.5:1, or all that there is. Under 11.9 the soft words, 74 % of them, have no 4.5:1
    four.accent = four.line = four.ground;
    go('text', [dark ? .5 : .6, .03 * far, hue], hex => ratio(hex, four.ground) >= strength);
    // a strong tint of the main colour can ask the words for more, and stronger words ask the others again
    for (let i = 0; i < 4 && !(i && ['text', 'line', 'accent'].every(name => holds(four, name))); i++) {
      if (i) go('text', oklch(four.text), () => true);
      go('line', [dark ? .3 : .9, .02 * far, hue], hex => ratio(hex, four.ground) >= 3.2 + .12 * kit.contrast);
      go('accent', wish, () => true);
    }
    out[mode] = four;
  }
  return out;
}

// ---- a real look ----
/** A colour of a token as [r, g, b, alpha], 0 to 1; null: it is none. */
function parse(css) {
  let m = /^#([0-9a-f]{3,8})$/i.exec(css);
  if (m) { const h = m[1].length < 5 ? [...m[1]].map(c => c + c).join('') : m[1]; return [0, 2, 4, 6].map(i => i < h.length ? parseInt(h.slice(i, i + 2), 16) / 255 : 1); }
  m = /^rgba?\(([^()]*)\)$/i.exec(css);
  if (!m) return null;
  const n = m[1].split(/[\s,/]+/).filter(Boolean).map(v => v.endsWith('%') ? parseFloat(v) / 100 : +v);
  return n.length < 3 || n.some(Number.isNaN) ? null : [n[0] / 255, n[1] / 255, n[2] / 255, n[3] ?? 1];
}
const print = (rgb, alpha) => alpha >= 1 ? `#${hexOf(rgb)}` : `rgb(${rgb.map(v => Math.round(clamp(v, 0, 1) * 255)).join(' ')} / ${Math.round(alpha * 1000) / 1000})`;
/** The colour of this strength and hue that has this luminance. */
function withLuminance(Y, c, h) {
  let low = 0, high = 1, rgb;
  for (let i = 0; i < 16; i++) { const mid = (low + high) / 2; rgb = fit([mid, c, h]); if (lumOf(rgb) < Y) low = mid; else high = mid; }
  return rgb;
}
const BLACK = Math.log(.05), WHITE = Math.log(1.05), height = Y => Math.log(Y + .05);
const turnOf = (a, b) => ((b - a) % 360 + 540) % 360 - 180;

function repaint(kit, look) {
  const { light, dark } = look.tokens, sets = { light: { ...light }, dark: { ...dark } }, all = { light, dark: { ...light, ...dark } }, four = {};
  const plain = !kit.main && !kit.ground && !kit.contrast && kit.blend === 'none';
  for (const mode of ['light', 'dark']) {
    const from = all[mode], role = name => parse(from[look.roles[name]] ?? '') ?? [0, 0, 0, 1];
    const old = Object.fromEntries(Object.entries(from).map(([name, value]) => [name, parse(value)]).filter(([, rgb]) => rgb));
    if (!plain) {
      const heights = Object.values(old).filter(rgb => rgb[3] === 1).map(rgb => height(lumOf(rgb))), low = Math.min(...heights), high = Math.max(...heights), night = lumOf(role('ground')) < lumOf(role('text'));
      // strong: the way from the darkest to the lightest colour becomes as long as it can be, so each ratio of two colours grows
      const share = kit.contrast / 10;
      let [to, up] = [low + (BLACK - low) * share, high + (WHITE - high) * share];
      // a tint needs a ground that is not white and not black. All the others go along, as far as there is place; what is missing makes each ratio smaller, and `spare` says how much this look has
      const far = Math.abs(kit.ground) / 10, want = Math.max(.1 * far, kit.blend === 'two' ? night ? .05 : .13 : 0), spare = Math.max(0, 1 - Math.log(4.7) / Math.log(Math.max(4.7, look.plates.least?.[mode] ?? 4.7)));
      const room = spare * (high - low);
      if (want) {
        if (night) { const floor = Math.min(Math.max(to, height(.075 * want)), to + (WHITE - up) + room); up = Math.min(WHITE, up + floor - to); four.held ||= floor < height(.075 * want) - .02; to = floor; }
        else { const roof = Math.max(Math.min(up, height(1 - want)), up - (to - BLACK) - room); to = Math.max(BLACK, to - (up - roof)); four.held ||= roof > height(1 - want) + .02; up = roof; }
      }
      const stretch = high > low ? (up - to) / (high - low) : 1;
      const accent = oklchOf(role('accent')), wish = kit.main ? oklch(kit.main) : accent, turn = turnOf(accent[2], wish[2]), grow = accent[1] > .02 ? clamp(wish[1] / accent[1], 0, 1.8) : 1;
      const paint = (rgb, name) => {
        let [, c, h] = oklchOf(rgb);
        const near = accent[1] < .03 ? name === look.roles.accent : c > .03 && Math.abs(turnOf(accent[2], h)) < 22;
        if (kit.main && c > .025 && (near || kit.turn === 'all')) { h += turn; c *= near ? grow : clamp(grow, .55, 1.25); }
        if (kit.main && near && accent[1] < .03) [c, h] = [wish[1], wish[2]];
        if (far && c < .055) {                                      // a grey, a paper, an ink: warm or cool, the ends less than the middle
          const add = .032 * far, x = c * Math.cos(h * Math.PI / 180) * (1 - far * .7) + add * Math.cos(hueOf(kit) * Math.PI / 180), y = c * Math.sin(h * Math.PI / 180) * (1 - far * .7) + add * Math.sin(hueOf(kit) * Math.PI / 180);
          [c, h] = [Math.hypot(x, y), Math.atan2(y, x) * 180 / Math.PI];
        }
        const Y = Math.exp(clamp(to + stretch * (height(lumOf(rgb)) - low), BLACK, WHITE)) - .05;
        return print(withLuminance(Y, c, (h + 360) % 360), rgb[3]);
      };
      for (const [name, value] of Object.entries(from)) {
        // a colour, or a line, a shadow or a gradient with colours in it
        const made = value.replace(/#[0-9a-f]{3,8}\b|rgba?\([^()]*\)/gi, one => { const rgb = parse(one); return rgb ? paint(rgb, name) : one; });
        if (made === value && mode === 'dark' && !(name in dark) && sets.light[name] === made) continue;
        if (mode === 'light') sets.light[name] = made; else if (made !== sets.light[name]) sets.dark[name] = made; else delete sets.dark[name];
      }
    }
    const now = { ...sets.light, ...mode === 'dark' ? sets.dark : {} };
    four[mode] = Object.fromEntries(['ground', 'text', 'accent', 'line'].map(name => { const rgb = parse(now[look.roles[name]] ?? '') ?? [0, 0, 0, 1]; return [name, `#${hexOf(rgb.slice(0, 3))}`]; }));
  }
  return { ...sets, four };
}
return { hexOf, oklch, fit, luminance, ratio, mix, pairs, colours, parse, repaint };
})();
const $kit = (() => {
// The model of a kit: what a person can choose, the seed, the address, and the values that it makes. No page here: the same file runs in Node.
// A kit is a small object of plain values. It begins with a look; each other field has "as drawn" for its first value. colour.js has the colours, effects.js the effects.
const { pick, rng } = $random;
const { colours, hexOf, fit, repaint } = $colour;

/** The faces. `file`: it is in the library, with its licence; else it is one of the system. `only`: the one size that it is drawn for. `single`: the library has one weight of it. */
const FACES = {
  own: { word: 'As drawn' },
  inter: { word: 'Inter', file: true, css: '"kit/Inter", system-ui, sans-serif' },
  tight: { word: 'Inter Tight', file: true, single: true, css: '"kit/Inter Tight", system-ui, sans-serif' },
  saira: { word: 'Saira', file: true, css: '"kit/Saira", system-ui, sans-serif' },
  garamond: { word: 'EB Garamond', file: true, single: true, css: '"kit/EB Garamond", Georgia, serif' },
  beam: { word: 'Beam', file: true, css: '"kit/Beam", system-ui, sans-serif' },
  eightbit: { word: 'Eightbit', file: true, single: true, only: 16, css: '"kit/Eightbit", ui-monospace, monospace' },
  system: { word: 'System', css: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
  serif: { word: 'System serif', css: 'ui-serif, "New York", Georgia, "Times New Roman", serif' },
  mono: { word: 'System mono', css: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace' },
};

/** The looks that one can start from, and what each drawing can carry beside its colours: the tokens of its spaces, its lines and its typeface. What is not here is not shown: the drawing has it in its pictures.
 * `no`: a field, or a value of one, that was tried on this drawing and is not good on it. */
const LOOKS = {
  starter: { corner: 2 },
  minimal: { corner: 0, face: ['face'], line: ['bar'], no: ['surface:metal'] },
  fantasy: { face: ['face'] },                                     // its rows are plates too, and the frame of a card is square
  scifi: { face: ['face'], no: ['shadow:hard', 'shadow:long', 'thick'] },   // its keys are open rings: a hard shadow has nothing to stand behind
  tube: { corner: 0, face: ['face'], line: ['thick'] },
  eightbit: { no: ['surface', 'blend', 'lean'] },                  // whole dots: nothing smooth goes over them
  academy: { corner: 0, face: ['sans'] },
  esc: { corner: 16, face: ['font'], space: ['gap', 'gap-wide'], no: ['ground'] },
  grv: { corner: 8, face: ['sans'], space: ['gap', 'key-gap', 'area-gap', 'group'] },
  portfolio: { corner: 0, face: ['mono'], line: ['band-rule', 'row-rule'] },
  ram: { corner: 0, face: ['body'], line: ['line-width', 'line-width-strong'], space: ['space-gap', 'space-snug', 'space-inner'] },
  rcl: { corner: 0, face: ['sans'], line: ['hair'] },
  rdr: { corner: 0, face: ['mono'] },
  rlx: { no: ['surface', 'blend', 'lean'] },
  rstr: { corner: 10, face: ['sans'], line: ['edge-width'], space: ['gap'], no: ['main', 'turn'] },   // black and white with the posters: no part has the main colour
  wado: { corner: 14, face: ['sans'] },
};
const MORE = { starter: ['lead', 'knob', 'title', 'line', 'space', 'face'] };

/** What one can choose, in the order of the address. A number has [least, most, step]; a word has its list, and the first one is "as drawn" or "none". */
const FIELDS = {
  look: Object.keys(LOOKS),
  main: 'colour', turn: ['all', 'main'], ground: [-10, 10, 1], contrast: [0, 10, 1], lead: ['words', 'main'],
  corner: [0, 24, 1], knob: ['round', 'corner'], line: [1, 3, 1], space: [75, 150, 25],
  face: Object.keys(FACES), size: [100, 125, 5], title: ['quiet', 'normal', 'loud'],
  depth: ['flat', 'raised', 'pressed', 'floating'], light: [0, 7, 1], height: [1, 10, 1],
  shadow: ['none', 'soft', 'long', 'hard', 'coloured', 'glow'], strength: [1, 10, 1],
  tilt: [0, 10, 1], thick: [0, 8, 1], lean: [0, 10, 1],
  surface: ['matt', 'gloss', 'glass', 'metal', 'paper', 'lines'],
  blend: ['none', 'two'], second: 'colour', angle: [0, 7, 1], edge: [0, 10, 1],
  motion: ['own', 'still', 'springy', 'slow'],
};
const BASE = { main: '', turn: 'all', ground: 0, contrast: 0, lead: 'words', corner: 0, knob: 'round', line: 1, space: 100, face: 'own', size: 100, title: 'normal', depth: 'flat', light: 7, height: 4, shadow: 'none', strength: 5, tilt: 0, thick: 0, lean: 0, surface: 'matt', blend: 'none', second: 'e0457b', angle: 1, edge: 0, motion: 'own' };
/** The kit that is this look and nothing more. */
const start = name => ({ look: name, ...BASE, corner: LOOKS[name].corner ?? 0, ...name === 'starter' ? { contrast: 6 } : {} });
const STARTER = start('starter');
/** The fields that this look can carry. */
const carries = (look, field, value) => !LOOKS[look].no?.some(n => n === field || n === `${field}:${value}`) && (field in LOOKS[look] || (MORE[look] ?? []).includes(field) || !['lead', 'knob', 'title', 'corner', 'line', 'space', 'face'].includes(field) && !(field === 'size' && ['eightbit', 'rlx'].includes(look)));

const clamp = (v, [least, most]) => Math.min(most, Math.max(least, v));
const HEX = /^[0-9a-f]{6}$/;
/** Any object as a kit: what is missing or wrong is as drawn, a number stays in its range, and a field that the look cannot carry is as drawn too. */
function whole(some = {}) {
  const look = Object.hasOwn(LOOKS, some.look ?? '') ? some.look : 'starter', kit = start(look);
  for (const [name, kind] of Object.entries(FIELDS)) {
    if (name === 'look' || !carries(look, name, some[name])) continue;
    const v = some[name];
    if (v == null) continue;
    if (kind === 'colour') { const hex = String(v).replace(/^#/, '').toLowerCase(); if (HEX.test(hex)) kit[name] = hex; }
    else if (typeof kind[0] === 'number') { if (v !== '' && Number.isFinite(+v)) kit[name] = clamp(kind[0] + Math.round((+v - kind[0]) / kind[2]) * kind[2], kind); }
    else if (kind.includes(v) && !(v === 'eightbit' && name === 'face' && look !== 'starter')) kit[name] = v;       // its letters are too wide for a drawing that was not made for them
  }
  return kit;
}

// ---- the address, and the seed ----
/** A kit as text: the look, and what is not as drawn. */
const write = kit => { const own = start(kit.look); return Object.keys(FIELDS).filter(name => name === 'look' || kit[name] !== own[name]).map(name => `${name}=${kit[name]}`).join('&'); };
const bareText = text => String(text).trim().replace(/^[^#]*#/, '');
/** The seed that a text is, or ''. */
const seedOf = text => { const seed = (new URLSearchParams(bareText(text)).get('seed') ?? bareText(text)).toLowerCase(); return SEED.test(seed) ? seed : ''; };
/** A kit from its text (an address, what stands after its #, or a seed). null: it is none of them. */
function read(text) {
  const pairs = Object.fromEntries(new URLSearchParams(bareText(text))), seed = seedOf(text);
  if (Object.keys(pairs).some(name => name in FIELDS)) return whole(pairs);
  return seed ? fromSeed(seed) : null;
}
const LETTERS = '23456789abcdefghjkmnpqrstuvwxyz', SEED = /^[2-9a-hjkmnp-z]{5}$/; // no 0, 1, i, l, o: a person writes it down
/** Five letters. `random` gives a number from 0 up to 1, as Math.random. */
const newSeed = random => Array.from({ length: 5 }, () => LETTERS[Math.floor(random() * LETTERS.length)]).join('');
const numberOf = text => { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h; };

/** Effects that go well together, two or three at most. A surprise takes one of them, so it never has all at once. */
const MIXES = [
  {}, {},
  { depth: 'raised', height: 4 }, { depth: 'raised', shadow: 'soft', surface: 'gloss', height: 5 }, { depth: 'pressed', height: 4 },
  { depth: 'floating', height: 6 }, { depth: 'floating', shadow: 'coloured', strength: 6, tilt: 5 },
  { shadow: 'hard', strength: 5 }, { shadow: 'hard', strength: 3 }, { shadow: 'long', strength: 5 }, { shadow: 'soft', strength: 6, tilt: 6 },
  { shadow: 'glow', strength: 6, edge: 4 }, { thick: 3, motion: 'springy' }, { thick: 4, surface: 'gloss', motion: 'springy' },
  { surface: 'metal', depth: 'raised', height: 3 }, { surface: 'glass', depth: 'floating', height: 5 }, { surface: 'paper', shadow: 'soft', strength: 3 }, { surface: 'lines', edge: 5 },
  { blend: 'two' }, { blend: 'two', depth: 'floating', height: 4 }, { lean: 5, shadow: 'long', strength: 4 }, { tilt: 8, motion: 'springy' },
];
/** The same five letters give the same kit, on each machine. Do not change the order of the lines: each one takes the next number. */
function fromSeed(seed) {
  const r = rng(numberOf(seed)), from = (a, b) => a + r.next() * (b - a), often = (chance, value, other) => r.next() < chance ? value : other;
  const look = pick(r, FIELDS.look), own = start(look), hue = from(0, 360);
  const some = { look, main: often(look === 'starter' ? 1 : .65, hexOf(fit([from(.42, .78), from(.08, .24), hue])), ''), turn: often(.75, 'all', 'main'), ground: often(.35, pick(r, [-1, 1]) * from(2, 10), 0), contrast: often(.3, from(2, 10), own.contrast) };
  const corner = pick(r, [0, 4, 8, 12, 16, 22]), line = pick(r, [1, 2, 3]), space = pick(r, FIELDS.space[0] === 75 ? [75, 100, 125, 150] : [100]), face = pick(r, FIELDS.face), size = pick(r, [100, 105, 110]);
  Object.assign(some, { corner: often(.4, corner, own.corner), line: often(.25, line, 1), space: often(.3, space, 100), face: often(look === 'starter' ? 1 : .2, face, 'own'), size: often(.2, size, 100), title: pick(r, FIELDS.title), lead: pick(r, FIELDS.lead) });
  const mixed = pick(r, MIXES), light = pick(r, [7, 7, 0, 1]), second = hexOf(fit([.62, .19, (hue + pick(r, [60, 90, 150, 300])) % 360])), angle = Math.floor(from(0, 8));
  // what an effect does not use stays as it is, so that the address is short
  return whole({ ...some, ...mixed, ...mixed.blend ? { second, angle } : {}, ...mixed.shadow && mixed.shadow !== 'glow' || mixed.depth ? { light } : {} });
}

// ---- the values ----
const pixels = value => /^-?[\d.]+px$/.test(value) ? parseFloat(value) : null;
/** The custom properties of a kit: { light: {name: value}, dark: {…}, four: the colours of the roles }. Light has all, dark has what differs. `look` is the look as build.py collected it. */
function tokens(kit, look) {
  if (kit.look === 'starter') return starter(kit);
  const { light, dark, four } = repaint(kit, look), able = LOOKS[kit.look], both = [light, dark];
  const scale = (names, by) => { if (by !== 1) for (const name of names ?? []) for (const set of both) { const px = pixels(set[name] ?? ''); if (px !== null) set[name] = `${Math.round(px * by * 10) / 10}px`; } };
  scale(able.line, 1 + (kit.line - 1) / 2);
  scale(able.space, Math.min(1.3, kit.space / 100));
  if (kit.face !== 'own') for (const name of able.face ?? []) light[name] = FACES[kit.face].css;
  if (kit.motion !== 'own') for (const set of both) for (const [name, value] of Object.entries(set)) {
    const time = /^([\d.]+)(m?s)$/.exec(value);
    if (time) set[name] = kit.motion === 'still' ? '1ms' : kit.motion === 'slow' ? `${Math.round(time[1] * (time[2] === 's' ? 1000 : 1) * 1.9)}ms` : value;
    else if (kit.motion === 'springy' && /^cubic-bezier\(/.test(value)) set[name] = 'cubic-bezier(.3, 1.5, .5, 1)';
  }
  return { light, dark, four };
}

function starter(kit) {
  const four = colours({ ...kit, main: kit.main || '1d57c4' }), face = FACES[kit.face === 'own' ? 'inter' : kit.face], size = face.only ?? 15;
  const large = face.only ? face.only * (kit.title === 'loud' ? 2 : 1) : Math.round(size * { quiet: 1.13, normal: 1.27, loud: 1.8 }[kit.title]);
  return {
    four, dark: { ...four.dark },
    light: {
      ...four.light, face: face.css, strong: '600', small: `${face.only ?? 13}px`, normal: `${size}px`, large: `${large}px`,
      unit: `${kit.space / 25}px`, corner: `${kit.corner}px`, weight: `${kit.line}px`, knob: kit.knob === 'round' ? '10px' : `${kit.corner}px`, depth: 'none',
      quick: { own: '120ms', still: '0ms', springy: '180ms', slow: '280ms' }[kit.motion],
      lead: `var(--${kit.lead === 'main' ? 'accent' : 'text'})`, 'lead-down': kit.lead === 'main' ? 'color-mix(in srgb, var(--accent) 78%, var(--text))' : 'color-mix(in srgb, var(--text) 70%, var(--line))',
    },
  };
}

/** What was not done as it was asked, one short sentence each. `made`: tokens(kit, look). */
function said(kit, made) {
  const { light, dark } = made.four, out = [], wish = kit.main && `#${kit.main}`;
  if (wish) {
    const other = mode => mode.accent.toLowerCase() !== wish;
    if (kit.look === 'starter') {
      if (other(light) && other(dark)) out.push(`So that one can read it, your colour is ${light.accent} by day and ${dark.accent} by night.`);
      else if (other(light)) out.push(`By day your colour is ${light.accent}, so that one can read it.`);
      else if (other(dark)) out.push(`By night your colour is ${dark.accent}, so that one can read it.`);
    } else if (kit.look === 'minimal') out.push(`This look shows the main colour only under a hand: ${light.accent} by day, ${dark.accent} by night.`);
    else out.push(`Your colour is as light as this look needs it: ${light.accent} by day, ${dark.accent} by night.`);
  }
  const only = FACES[kit.face].only;
  if (only) out.push(`${FACES[kit.face].word} is drawn for ${only} px, so its words are ${only} px.`);
  if (made.four.held) out.push('This look has little contrast to give, so the ground takes less colour than you asked.');
  return out;
}
return { FACES, LOOKS, FIELDS, start, STARTER, carries, whole, write, seedOf, read, newSeed, MIXES, fromSeed, tokens, said };
})();
const $effects = (() => {
// The effects of a kit as CSS: depth, shadow, 3D, surface, two colours, an edge that glows, and how it moves. All of it is in look.css; only the tilt needs tilt.js, and without it a kit is whole.
// The rule that keeps words readable: what lies under words goes the way of the ground and never the way of the ink. A gloss on a red plate with white words makes the plate darker, on a white one with black words lighter.
// Where it goes: build.py has put a mark in each layer that paints a button or a tile. With an effect the mark becomes a variable in front of what the look draws there: the look keeps its own.
const { LOOKS } = $kit;

/** Is there an effect that needs the marks? */
const effective = kit => kit.depth !== 'flat' || kit.shadow !== 'none' || kit.tilt > 0 || kit.lean > 0 || kit.thick > 0 || kit.surface !== 'matt' || kit.blend !== 'none' || kit.edge > 0;
/** The CSS of a look with its marks taken away, or made variables. */
const unmark = (css, on) => css.replace(/«([bt])([is])(:none)?»/g, (_, kind, layer, none) => on ? `var(--fx-${kind}${layer})${none ? '' : ', '}` : none ? ' none' : '');

const NO_SHADOW = '0 0 transparent', NO_LAYER = 'linear-gradient(transparent, transparent)';
/** Where the light comes from, 0 to 7: over, then with the clock. What it throws goes the other way. */
const away = light => { const a = light * Math.PI / 4; return [-Math.sin(a), Math.cos(a)].map(v => Math.round(v * 100) / 100); };
const px = v => `${Math.round(v * 10) / 10}px`;
// White where the ink is dark, black where the ink is light, and nothing in the other case. A button has its ink at hand (currentColor, in each state). A tile holds words of more than one colour, so it asks its own ink and that of the look, and where the two differ nothing is laid on it.
const lift = a => `oklch(from currentColor 1 0 0 / calc(${a} * clamp(0, (.62 - l) * 99, 1)))`, sink = a => `oklch(from currentColor 0 0 0 / calc(${a} * clamp(0, (l - .62) * 99, 1)))`;
const day = a => `oklch(from color-mix(in oklab, currentColor, var(--fx-ink)) 1 0 0 / calc(${a} * clamp(0, (.44 - l) * 99, 1)))`, night = a => `oklch(from color-mix(in oklab, currentColor, var(--fx-ink)) 0 0 0 / calc(${a} * clamp(0, (l - .74) * 99, 1)))`;
const grain = v => encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 ${v} 0 0 0 0 ${v} 0 0 0 0 ${v} 0 0 0 .3 -.09"/></filter><rect width="160" height="160" filter="url(#g)"/></svg>`);

/** What lies on a plate, under its words: [for a button, for a tile]. */
const SURFACES = {
  matt: ['', ''],
  gloss: [`linear-gradient(${lift(.6)}, ${lift(.22)} 48%, transparent 50%), linear-gradient(transparent 50%, ${sink(.26)} 52%, ${sink(.1)})`, `linear-gradient(165deg, ${day(.5)}, transparent 42%), linear-gradient(345deg, ${night(.35)}, transparent 55%)`],
  glass: [`linear-gradient(120deg, ${lift(.55)}, transparent 32% 62%, ${lift(.35)}), linear-gradient(120deg, transparent, ${sink(.22)} 40%, transparent 70%)`, `linear-gradient(120deg, ${day(.6)}, transparent 26% 52%, ${day(.32)} 53%, transparent 70%), linear-gradient(120deg, transparent 10%, ${night(.3)} 45%, transparent 75%)`],
  metal: [`linear-gradient(100deg, ${lift(.1)}, ${lift(.55)} 18%, ${lift(.08)} 34%, ${lift(.6)} 52%, ${lift(.12)} 74%, ${lift(.45)}), linear-gradient(100deg, transparent, ${sink(.28)} 18%, transparent 34%, ${sink(.32)} 52%, transparent 74%, ${sink(.22)})`, `repeating-linear-gradient(90deg, ${day(.1)} 0 1px, transparent 1px 3px), linear-gradient(100deg, transparent, ${day(.45)} 22%, transparent 40%, ${day(.4)} 66%, transparent), linear-gradient(100deg, transparent, ${night(.35)} 22%, transparent 40%, ${night(.3)} 66%, transparent)`],
  paper: ['', `url("data:image/svg+xml,${grain(.5)}")`],
  lines: [`repeating-linear-gradient(${lift(.3)} 0 1px, transparent 1px 3px), repeating-linear-gradient(${sink(.22)} 0 1px, transparent 1px 3px)`, `repeating-linear-gradient(${day(.35)} 0 1px, transparent 1px 4px), repeating-linear-gradient(${night(.4)} 0 1px, transparent 1px 4px)`],
};

/** The CSS of the effects of a kit; '' when it has none. `look` is the look as build.py collected it, `round` the corner of its tile. */
function effects(kit, look) {
  const corner = kit.look !== 'starter' && kit.corner !== (LOOKS[kit.look].corner ?? 0) ? kit.corner : null, plates = look.plates, out = [];
  const cell = 'div:where([data-cell])', named = ([list, pseudo]) => `${list.map(c => `.${c}`).join('')}${pseudo}`, all = kind => plates[kind].filter(p => p[0].length).map(named);
  if (corner !== null) {
    // a round button stays round, and a tile has the corner two steps larger than what lies in it
    const some = plates.button.filter(([, , r]) => r < 999).map(named);
    if (some.length) out.push(`${some.map(s => `${cell} ${s}${s.includes('::') ? '' : ':not(#x)'}`).join(', ')} { border-radius: ${corner}px; }`);
  }
  if (kit.size !== 100) out.push(`[data-cell] { zoom: ${kit.size / 100}; }`);
  const tile = corner !== null ? Math.round(corner * 1.25) : kit.look === 'starter' ? Math.max(kit.corner, 0) : plates.round;
  const role = name => `var(--${look.roles[name]})`;
  if (!effective(kit)) { if (corner !== null) out.push(roundTiles(tile)); return out.join('\n'); }

  const [x, y] = away(kit.light), h = kit.height, s = kit.strength, main = role('accent'), ink = role('text');
  const cast = [], inner = [], down = [], tileCast = [], tileInner = [];
  if (kit.thick) { cast.push(`0 ${px(kit.thick)} 0 var(--fx-side)`); down.push('0 1px 0 var(--fx-side)'); tileCast.push(`0 ${px(kit.thick)} 0 var(--fx-side)`); }
  const over = kit.thick;                                            // a shadow begins under the side of a thick plate
  if (kit.depth === 'raised') {
    inner.push(`inset ${px(-x * h * .35)} ${px(-y * h * .35)} ${px(h * .4)} rgb(255 255 255 / .55)`, `inset ${px(x * h * .35)} ${px(y * h * .35)} ${px(h * .4)} rgb(0 0 0 / .22)`);
    cast.push(`${px(x * h * .6)} ${px(y * h * .6 + over)} ${px(h * 1.3)} rgb(0 0 0 / .28)`);
    down.push(`inset ${px(x * h * .4)} ${px(y * h * .4)} ${px(h * .7)} rgb(0 0 0 / .3)`);
    tileCast.push(`${px(x * h)} ${px(y * h + over)} ${px(h * 2.4)} rgb(0 0 0 / .22)`); tileInner.push(`inset ${px(-x * 1.5)} ${px(-y * 1.5)} 2px rgb(255 255 255 / .6)`, `inset ${px(x * 1.5)} ${px(y * 1.5)} 2px rgb(0 0 0 / .18)`);
  }
  if (kit.depth === 'pressed') {
    // the light falls on the far edge of a hole
    inner.push(`inset ${px(x * h * .5)} ${px(y * h * .5)} ${px(h)} rgb(0 0 0 / .3)`, `inset ${px(-x * h * .3)} ${px(-y * h * .3)} ${px(h * .5)} rgb(255 255 255 / .35)`);
    down.push(`inset ${px(x * h * .8)} ${px(y * h * .8)} ${px(h * 1.4)} rgb(0 0 0 / .42)`);
    tileInner.push(`inset ${px(x * h * .9)} ${px(y * h * .9)} ${px(h * 1.8)} rgb(0 0 0 / .15)`, `inset ${px(-x * h * .4)} ${px(-y * h * .4)} ${px(h * .6)} rgb(255 255 255 / .4)`);
  }
  if (kit.depth === 'floating') {
    cast.push(`${px(x * h * 1.1)} ${px(y * h * 1.1 + over)} ${px(h * 2)} rgb(0 0 0 / .26)`, `${px(x * h * .3)} ${px(y * h * .3 + over)} ${px(h * .5)} rgb(0 0 0 / .16)`);
    down.push(`${px(x * h * .3)} ${px(y * h * .3)} ${px(h * .6)} rgb(0 0 0 / .3)`);
    tileCast.push(`${px(x * h * 2.6)} ${px(y * h * 2.6 + over)} ${px(h * 4.5)} rgb(0 0 0 / .26)`, `${px(x * h * .5)} ${px(y * h * .5 + over)} ${px(h)} rgb(0 0 0 / .14)`);
  }
  const steps = Math.round(2 + s * .8);
  const throws = {
    none: () => [],
    soft: by => [`${px(x * s * by)} ${px(y * s * by + over)} ${px(s * 2.6 * by)} rgb(0 0 0 / ${(.14 + s * .022).toFixed(2)})`],
    hard: by => [`${px(x * s * .8 * by)} ${px(y * s * .8 * by + over)} 0 ${ink}`],
    long: by => Array.from({ length: steps }, (_, i) => `${px(x * (i + 1) * 2 * by)} ${px(y * (i + 1) * 2 * by + over)} 0 color-mix(in srgb, color-mix(in srgb, ${main} 55%, ${ink}) ${Math.round(62 - 34 * i / steps)}%, transparent)`),
    coloured: by => [`${px(x * s * .9 * by)} ${px(y * s * .9 * by + over)} ${px(s * 2.4 * by)} color-mix(in srgb, ${main} ${40 + s * 4}%, transparent)`],
    // light is lighter than the thing that it comes from: a dark colour round a dark button is dirt
    glow: by => [`0 0 ${px(s * 1.3 * by * by)} color-mix(in srgb, color-mix(in oklab, ${main}, white 45%) ${40 + s * 4}%, transparent)`, `0 0 ${px(s * 3.4 * by * by)} color-mix(in srgb, color-mix(in oklab, ${main}, white 55%) ${24 + s * 3}%, transparent)`],
  }[kit.shadow];
  cast.push(...throws(.7)); tileCast.push(...throws(1.5));
  if (kit.edge) { const ring = by => [`0 0 0 1px ${main}`, `0 0 ${px(2 + kit.edge * by)} color-mix(in srgb, ${main} ${45 + kit.edge * 5}%, transparent)`]; cast.push(...ring(1)); down.push(...ring(1)); tileCast.push(...ring(2)); }

  const [button, page] = SURFACES[kit.surface], angle = kit.angle * 45;
  // two colours: only the hue of what lies under it changes (color), and the luminance stays where the look has it
  const two = kit.blend === 'two' ? a => `linear-gradient(${angle}deg, color-mix(in srgb, ${main} ${a}%, transparent), color-mix(in srgb, #${kit.second} ${a}%, transparent))` : null;
  // the mixing of the browser holds a brightness that is not quite the luminance: a little of the ground goes over it
  const even = `linear-gradient(${lift(.16)}, ${lift(.16)}), linear-gradient(${sink(.16)}, ${sink(.16)})`, evenPage = `linear-gradient(${day(.16)}, ${day(.16)}), linear-gradient(${night(.16)}, ${night(.16)})`;
  const layers = (surface, blend) => [surface, blend].filter(Boolean).join(', ') || NO_LAYER;
  const list = (...of) => of.flat().join(', ') || NO_SHADOW;
  const levelled = (surface, level) => two ? [surface, level].filter(Boolean).join(', ') : surface;
  const count = text => { let depth = 0, n = 1; for (const c of text) { if (c === '(') depth++; else if (c === ')') depth--; else if (c === ',' && !depth) n++; } return n; };
  const mode = surface => two ? `${[...Array(surface ? count(surface) : 0).fill('normal'), 'color', ...Array(6).fill('normal')].join(', ')}` : null;

  out.push(`[data-cell] {
  --fx-ink: ${ink};
  --fx-side: color-mix(in srgb, ${ink} 62%, ${role('ground')});
  --fx-bs: ${list(inner, cast)};
  --fx-down: ${list(down)};
  --fx-ts: ${list(tileInner)};
  --fx-bi: ${layers('', two?.(32))}; --fx-ti: ${layers('', two?.(34))};${two ? ` --fx-bm: ${mode('')}; --fx-tm: ${mode('')};` : ''}
  box-shadow: ${list(tileCast)};
}`);
  // a browser that does not know how to make a colour from another one has no surface, and all the rest
  if (kit.surface !== 'matt' || two) out.push(`@supports (color: oklch(from red l c h)) { [data-cell] { --fx-bi: ${layers(levelled(button, even), two?.(32))}; --fx-ti: ${layers(levelled(page, evenPage), two?.(34))};${two ? ` --fx-bm: ${mode(levelled(button, even))}; --fx-tm: ${mode(levelled(page, evenPage))};` : ''} } }`);
  if (two) out.push(`${all('button').map(s => `${cell} ${s}`).join(', ') || '.none'} { background-blend-mode: var(--fx-bm); }\n${all('tile').map(s => `${cell} > ${s}`).join(', ') || '.none'} { background-blend-mode: var(--fx-tm); }`);
  // at night the grain is black, and the two colours are weaker and not on a button, so that the ground does not come nearer to the words
  if (kit.surface === 'paper' || two) out.push(`@supports (color: oklch(from red l c h)) { [data-mode="dark"] [data-cell] {${two ? ` --fx-bi: ${layers(button, '')}; --fx-bm: normal;` : ''} --fx-ti: ${layers(levelled(kit.surface === 'paper' ? `url("data:image/svg+xml,${grain(0)}")` : page, evenPage), two?.(20))}; } }`);
  // a switch is known by its edge, and a glow round it would take that away
  out.push(`[data-cell] [role="switch"] { --fx-bs: ${list(inner)}; }
[data-cell] button:active { --fx-bs: var(--fx-down); }
[data-cell] button:focus-visible { --fx-bs: ${list(inner)}; }
[data-cell] :is(button:disabled, [aria-disabled="true"]) { --fx-bs: ${NO_SHADOW}; --fx-bi: ${NO_LAYER}; }`);
  // a plate goes down as far as it stands up. A button with no plate of its own stays: its word would go over what is drawn beside it
  const own = plates.button.filter(p => p[0].length).map(([list]) => `.${list.join('.')}`).join(', ') || '.none';
  if (kit.thick || kit.depth === 'floating' || kit.depth === 'raised') out.push(`[data-cell]:not([data-played]) button:is(${own}):active:not(:disabled) { translate: 0 ${px(kit.thick ? kit.thick - 1 : kit.depth === 'floating' ? 2 : 1)}; }`);
  if (kit.motion !== 'still') out.push(`[data-cell]:not([data-played]) button { transition: translate ${{ own: '90ms', springy: '320ms cubic-bezier(.3, 2.2, .5, 1)', slow: '260ms' }[kit.motion]}; }`);
  if (kit.lean || kit.tilt) {
    const lean = kit.lean * 1.4;
    // the dial and the number lean with the others. What a finger plays on stays straight: its places are measured
    if (kit.lean) out.push(`[data-cell]:is([data-cell="dial"], [data-cell="number-drag"], [data-cell="fader"], [data-cell="queued-switch"]) { transform: perspective(720px) rotateX(${px(lean * .45).replace('px', 'deg')}) rotateY(${px(-lean).replace('px', 'deg')}); }`);
    out.push(`[data-cell]:not([data-played]) { transform: perspective(720px) rotateX(calc(${px(lean * .45).replace('px', 'deg')} + var(--tilt-x, 0) * 1deg)) rotateY(calc(${px(-lean).replace('px', 'deg')} + var(--tilt-y, 0) * 1deg)); }`);
    if (kit.tilt) out.push(`[data-cell]:not([data-played]) { --tilt: ${kit.tilt}; transition: transform ${kit.motion === 'springy' ? '.5s cubic-bezier(.3, 1.8, .5, 1)' : kit.motion === 'still' ? '0s' : '.18s ease-out'}; }\n[data-cell][data-tilting] { transition: none; }`);
  }
  out.push(roundTiles(tile));
  out.push('@media (prefers-reduced-motion: reduce) { [data-cell][data-cell] { transform: none; transition: none; } [data-cell]:not([data-played]) button { translate: none !important; transition: none; } }');
  return out.join('\n');
}
const roundTiles = r => `[data-cell] { border-radius: ${r}px; }\n[data-cell] > :not(dialog, [data-part="toast"]) { border-radius: ${r}px; }`;
/** What a plate has that the look gives no layer: a shadow, and the surface on a plain colour. It comes before the look and has no weight, so each rule of the look wins. */
const ground = look => { const of = kind => look.plates[kind].filter(p => p[0].length).map(([list, pseudo]) => `:where([data-cell]) :where(${list.map(c => `.${c}`).join('')})${pseudo}`).join(', ') || '.none'; return `${of('button')} { box-shadow: var(--fx-bs); background-image: var(--fx-bi); }\n${of('tile')} { box-shadow: var(--fx-ts); background-image: var(--fx-ti); }\n`; };
return { effective, unmark, effects, ground };
})();
const $pack = (() => {
// A kit as files: the parts of the library as they are, the look that was made, a page that opens, and one zip. No page here: the same file runs in Node (make.mjs).
// `data` is what build.py collected through take.py: the files, the markup, and the CSS of the starter in pieces with the classes that each piece needs.
const { FACES, LOOKS, start, tokens, write } = $kit;
const { mix, ratio } = $colour;
const { effective, effects, ground, unmark } = $effects;

/** What a page of a kit has round its parts: for a real look a step away from the tile, so that one sees where it ends. */
const pageOf = (four, kit) => kit.look === 'starter' && !effective(kit) ? four.ground : mix(four.text, 8, mix(four.ground, 45, ratio(four.text, '#ffffff') > ratio(four.text, '#000000') ? '#ffffff' : '#000000'));

const utf8 = new TextEncoder();
const sorted = list => [...new Set(list)].sort((a, b) => a < b ? -1 : a > b ? 1 : 0);

// ---- which files: the same answer as take.py ----
/** The parts, and those that they are made of. */
const madeOf = (data, parts) => sorted(parts.flatMap(p => data.parts[p].made));
// what they are made of can be a helper with no page of its own (strokes.js)
const isPlayed = (data, p) => `instruments/${p}.js` in data.lib;
/** The drawings that come with these parts: a fader comes when dial and meter are there. */
const formsOf = (look, parts) => Object.keys(look.forms).filter(f => [look.forms[f].of].flat().every(p => parts.includes(p)));

/** What the look stands on, in the order of take.py. */
function under(data, parts) {
  const names = ['lib.css', ...parts.some(p => isPlayed(data, p)) ? ['instruments/instruments.css'] : [], ...['', 'instruments/'].flatMap(folder => parts.map(p => `${folder}${p}.css`))];
  return names.filter(n => n in data.lib);
}
function pieces(rules, words) {
  let out = '';
  for (const [text, needs, inner] of rules) {
    if (needs === 'in') { const css = pieces(inner, words); if (css.trim()) out += `${text}{${css}}`; }
    else if (!needs || !words || needs.some(one => one.every(c => words.has(c)))) out += text;
  }
  return out;
}
/** The drawing of a look for these parts, with no value in it: what a kit cannot change. */
function drawing(data, look, parts) {
  const forms = formsOf(look, parts);
  const words = new Set(forms.map(f => look.forms[f].html + (look.scripts[f] ?? '')).join('\n').match(/[\w-]+/g));
  let css = '';
  for (const sheet of look.sheets) if (sheet.always || sheet.classes.some(c => words.has(c))) css += `${pieces(sheet.rules, words).trim()}\n`;
  for (const f of forms) if (look.own[f]) css += `${look.own[f].pages}${pieces(look.own[f].rules).trim()}\n`;
  return look.name === 'starter' ? `${css}${pieces(data.more.rules, words).trim()}\n` : css;
}
const block = values => Object.entries(values).map(([name, value]) => `  --${name}: ${value};\n`).join('');
/** The values of a kit: all that changes when a person moves something, but the effects. `made`: tokens(kit, look). */
const values = made => `:where([data-cell]) {\n  color-scheme: light;\n${block(made.light)}}\n:where([data-mode="dark"]) :where([data-cell]) {\n  color-scheme: dark;\n${block(made.dark)}}\n`;
/** The drawing as this kit needs it: with an effect its marks are variables. */
const drawn = (data, look, parts, kit) => effective(kit) ? ground(look) + unmark(drawing(data, look, parts), true) : unmark(drawing(data, look, parts), false);
/** The box of a part. The starter is as high as its words. A real look is drawn for 230 px; some of its parts need more on a phone, and more again with other lines or letters. */
function cellOf(data, look, kit) {
  const real = look.name !== 'starter', other = real && ['corner', 'line', 'space', 'face', 'size'].some(f => kit[f] !== start(look.name)[f]);
  const tall = real ? (other ? ':where([data-cell]:not([data-played])) { height: 252px; }\n' : '') + Object.entries(look.plates.tall ?? {}).map(([form, h]) => `:where([data-cell="${form}"]) { height: ${Math.round(h * (other ? 1.35 : 1))}px; }\n`).join('') : ':where([data-cell="table"]) { height: 280px; }\n';
  return (real ? data.cell : data.cell.replace('height: 230px', 'min-height: 120px')).replace('/* The box of a part. Your own CSS says another height, and', '/* The box of a part.') + tall;
}
/** The lines that name the faces: those of the look, and the one that a person chose. `from` gives the address of a file. */
function faceRules(data, look, kit, from) {
  const id = kit.face === 'own' ? look.name === 'starter' ? 'inter' : '' : kit.face, own = data.faces[id];
  const mine = own ? own.files.map(([weight, file, body]) => `@font-face { font-family: "kit/${FACES[id].word}"; font-weight: ${weight}; font-display: swap; src: url(${from(file, body)}) format("woff2"); }\n`).join('') : '';
  return (look.name === 'starter' ? '' : look.faces.replace(/url\((fonts\/[^)]+)\)/g, (_, file) => `url(${from(file.slice(6), look.files[file][1])})`)) + mine;
}
const underCss = (data, parts) => under(data, parts).map(n => data.lib[n]).join('\n');

/** The library as one classic script, for a page that is opened from the disk: a browser loads no module from there. */
function oneScript(data, parts, look) {
  const order = [], add = path => {
    if (order.includes(path) || !(path in data.lib)) return;
    for (const [, to] of data.lib[path].matchAll(/^import (?:[^'"]* from )?'([^']+)';/gm)) add(new URL(to, `http://x/${path}`).pathname.slice(1));
    order.push(path);
  };
  for (const p of parts) add(isPlayed(data, p) ? `instruments/${p}.js` : `${p}.js`);
  add('core.js');
  const name = path => `$${path.split('/').pop().replace('.js', '').replaceAll('-', '_')}`;
  const wrap = (id, text) => {
    const code = text.replace(/^import '[^']+';\n/gm, '').replace(/^import (\{[^}]*\}) from '([^']+)';/gm, (_, what, from) => `const ${what.replaceAll(' as ', ': ')} = ${name(from)};`).replace(/^import \* as (\w+) from '([^']+)';/gm, (_, as, from) => `const ${as} = ${name(from)};`);
    const names = [...code.matchAll(/^export (?:const|let|function|async function) (\w+)/gm)].map(m => m[1]);
    return `const ${id} = (() => {\n${code.replace(/^export /gm, '')}\nreturn { ${names.join(', ')} };\n})();\n`;
  };
  const worn = formsOf(look, parts).filter(f => look.scripts[f]);
  return `'use strict';\n{\n${order.map(p => wrap(name(p), data.lib[p])).join('')}${worn.map(f => wrap(`$look_${name(f).slice(1)}`, look.scripts[f])).join('')}$core.mount(document);\n${worn.map(f => {
    const part = look.forms[f].of[0];
    return `for (const el of document.querySelectorAll('[data-cell="${f}"] [data-part="${part}"]')) ${name(part)}.wear(el, $look_${name(f).slice(1)}.look);\n`;
  }).join('')}}\n`;
}

/** A page of one kit with all in it, for the tools (plates.mjs, sweep.mjs) and the tests. */
function bare(data, kit, shown = Object.keys(data.parts), css = '') {
  const look = data.looks[kit.look], parts = madeOf(data, shown), forms = formsOf(look, parts).sort((a, b) => look.forms[a].played - look.forms[b].played);
  return `<!doctype html><meta name="viewport" content="width=device-width"><style>${faceRules(data, look, kit, (_, body) => `data:font/woff2;base64,${body}`)}${underCss(data, parts)}${cellOf(data, look, kit)}${values(tokens(kit, look))}${drawn(data, look, parts, kit)}${effects(kit, look)}
body { margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; padding: 16px; align-items: start; }${css}</style>${forms.map(f => look.forms[f].html).join('')}<script>${oneScript(data, parts, look)}</script>`;
}

// ---- the texts ----
const FOLLOW = `// light and dark, as the system says. For one of them always: write data-mode="dark" on <html>, and take these lines out
const dark = matchMedia('(prefers-color-scheme: dark)'), follow = () => { document.documentElement.dataset.mode = dark.matches ? 'dark' : 'light'; };
dark.addEventListener('change', follow); follow();`;
const grounds = (kit, { four }) => `background: ${pageOf(four.light, kit)}; }\n[data-mode="dark"] body { background: ${pageOf(four.dark, kit)}; }`;
const faceOf = (kit, made, look) => kit.look === 'starter' ? made.light.face : made.light[(LOOKS[kit.look].face ?? [])[0]] ?? Object.values(look.tokens.light).find(v => /^"[\w-]+\//.test(v)) ?? 'sans-serif';
const page = (kit, made, look, cells) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>My kit</title>
<link rel="stylesheet" href="look/look.css">
<style>
body { margin: 0; ${grounds(kit, made)}
main { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 24px; max-width: 1160px; margin: 0 auto; padding: 20px; align-items: start; }
h2 { margin: 0 0 6px; font: 14px/1.4 ${faceOf(kit, made, look).replaceAll('"', "'")}; color: ${made.four.light.text}; } [data-mode="dark"] h2 { color: ${made.four.dark.text}; }
</style>
<script>
${FOLLOW}
</script>
</head>
<body>
<main>
${cells}</main>
<script src="parts.js"></script>${kit.tilt ? '\n<script src="look/tilt.js"></script>' : ''}
</body>
</html>
`;

// the smallest page of one's own: one part, its modules, light and dark
const own = (kit, made, cell, form, imports, after) => `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>My page</title>
<link rel="stylesheet" href="look/look.css">
<style>
body { max-width: 480px; margin: 0 auto; padding: 20px; ${grounds(kit, made)}
</style>

<!-- from look/markup/${form}.html. The box with data-cell stays: the look begins there -->
${cell}
${kit.tilt ? '<script src="look/tilt.js"></script>\n' : ''}<script type="module">
${imports}import { mount } from './lib/core.js';
mount(document);
${after}document.addEventListener('partchange', e => console.log(e.target.dataset.part, e.detail));

${FOLLOW}
</script>
</html>
`;

const nameOf = kit => kit.look === 'starter' ? 'the starter' : `the look ${kit.look}`;
const facesOf = (data, kit, look) => [...Object.keys(look.files).filter(f => f.endsWith('.txt') && kit.look !== 'starter').map(f => `look/${f}`), ...licenceOf(data, kit) ? [`look/fonts/${licenceOf(data, kit)[0]}`] : []];
const licenceOf = (data, kit) => data.faces[kit.face === 'own' ? kit.look === 'starter' ? 'inter' : '' : kit.face]?.licence;
const readme = (data, kit, look, parts) => `# My kit

1. Open \`index.html\`: ${parts.length} parts, drawn from ${nameOf(kit)}, light and dark as your system says. It opens from your disk, with \`parts.js\`: that is \`lib/\` in one file.
2. A page of your own begins with \`own-page.html\`: one part, the style sheet, the modules, light and dark. Modules need a server: \`python3 -m http.server\` here, then open http://localhost:8000/own-page.html
3. One more part: copy its file from \`look/markup/\` whole, with the box \`data-cell\`, and import its module from \`lib/\`, or from \`lib/instruments/\`.
4. The words are a demo. Change them, and keep each \`data-part\` and \`data-el\`: the script finds the elements by them.
5. \`look/\` is yours: \`look.css\` begins with your values, and the effects are at its end.${kit.tilt ? ' `tilt.js` makes a card lean to the finger; without it all else is the same.' : ''}
6. \`lib/\` is the library. Do not edit it. In a clone of https://github.com/${data.repo} this names each file that is not as it was: \`python3 ui/take.py --check <this folder>/lib\`
7. A part makes no sound and stores nothing: your page listens to \`partchange\`.
8. \`DESIGN.md\` tells a coding agent your colours, sizes and rules.
9. To change the kit, open "Make your kit" with this after the address: \`#${write(kit)}\`
10. MIT licence, in \`lib/LICENSE\`. ${facesOf(data, kit, look).length ? `These have their own, and it stays with them: ${facesOf(data, kit, look).map(f => `\`${f}\``).join(', ')}.` : ''}${Object.values(look.forms).some(f => f.html.includes('data-credit')) ? ' Keep the attribute `data-credit` on a drawing: it names who made it.' : ''}
`;

function design(data, kit, look, made, parts) {
  const four = made.four, set = mode => Object.entries(four[mode]).map(([n, v]) => `    ${n}: "${v}"\n`).join('');
  const roles = mode => ['primary: accent', 'surface: ground', 'on-surface: text', 'outline: line'].map(r => { const [to, from] = r.split(': '); return `    ${to}: "{colors.${mode}.${from}}"\n`; }).join('');
  const face = JSON.stringify(faceOf(kit, made, look).replaceAll('kit/', '').replaceAll(`"${kit.look}/`, '"')), first = kit.lead === 'main' ? 'accent' : 'text', plain = kit.look === 'starter';
  const says = {
    depth: { flat: '', raised: `A button and a card stand up by ${kit.height} of 10: a light edge and a dark one.`, pressed: `A button and a card lie in the ground, ${kit.height} of 10 deep.`, floating: `A button and a card float over the ground, ${kit.height} of 10 high.` }[kit.depth],
    shadow: { none: '', soft: 'The shadow is soft.', long: 'The shadow is long, in the main colour, and fades.', hard: 'The shadow is hard, in the colour of the words.', coloured: 'The shadow is soft, in the main colour.', glow: 'A thing glows in the main colour.' }[kit.shadow],
    thick: kit.thick ? `A button is ${kit.thick} px thick, and a press pushes it down.` : '', lean: kit.lean ? 'A card is seen from the side; a surface that a finger plays on is not.' : '', tilt: kit.tilt ? 'A card leans to the finger that is on it.' : '',
    surface: kit.surface === 'matt' ? '' : `The surface is ${{ gloss: 'glossy', glass: 'like glass', metal: 'like metal', paper: 'like paper', lines: 'of thin lines, as on an old screen' }[kit.surface]}. It goes the way of the ground and never the way of the ink, so words stay readable.`,
    edge: kit.edge ? 'The edge glows in the main colour.' : '', blend: kit.blend === 'two' ? `Two colours go over it, the main one and #${kit.second}.` : '',
  };
  const effect = Object.values(says).filter(Boolean).join(' ');
  return `---
version: "alpha"
name: "my-kit"
description: "A kit from ${nameOf(kit)}, made with the page Make your kit."
colors:
  light:
${roles('light')}${set('light')}  dark:
${roles('dark')}${set('dark')}typography:
  body:
    fontFamily: ${face}
    fontSize: "${plain ? made.light.normal : '16px'}"
    fontWeight: 400
rounded:
  corner: "${kit.corner}px"
components:
  page:
    backgroundColor: "{colors.light.ground}"
    textColor: "{colors.light.text}"${plain ? `
  button-first:
    backgroundColor: "{colors.light.${first}}"
    textColor: "{colors.light.ground}"
    rounded: "{rounded.corner}"` : ''}
---

# My kit

## Overview

${plain ? 'One drawing, that of the starter of the library, with the values above.' : `${look.line} The drawing is that of the look ${kit.look}, with the values of this kit.`} All values are custom properties at the top of \`look/look.css\`.

## Colors

- **primary** is \`accent\`, the main colour. No decoration.
- **surface** is \`ground\`: what is behind everything.
- **on-surface** is \`text\`: the words.
- **outline** is \`line\`: rules and edges.

Words on the ground have ${ratio(four.light.text, four.light.ground).toFixed(1)}:1 by day and ${ratio(four.dark.text, four.dark.ground).toFixed(1)}:1 by night.${plain ? '' : ' The look has more colours than these: they are in `look/look.css`, by their names.'}

## Typography

${kit.face === 'own' ? `The typeface is that of ${nameOf(kit)}.` : `${FACES[kit.face].word}.${FACES[kit.face].single && FACES[kit.face].file ? ' There is one weight: a name is larger, and what is chosen has a plate or a line.' : ''}`} ${plain ? `Three sizes: ${made.light.small}, ${made.light.normal}, ${made.light.large}.` : 'The sizes are drawn in the parts.'}${kit.size === 100 ? '' : ` All of it is ${kit.size} % of the drawing.`}

## Layout

A part takes the width of the place that your page gives it. What one presses is 44 by 44 px or more.

## Elevation & Depth

${effect || `As ${nameOf(kit)} is drawn, and no effect more.`}

## Components

Take the markup of a part from \`look/markup/\`, and its behaviour from \`lib/\`.

${parts.map(p => `- **${p}**: ${data.parts[p].what}`).join('\n')}

## Do's and Don'ts

- Use the colours by their role. Do not add one.
- Do not say a state with colour alone.
- Do not take the focus mark away.
- With \`prefers-reduced-motion\` nothing tilts and nothing springs.
`;
}

// ---- the kit ----
const bytesOf = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
/** All files of a kit: Map of name -> bytes. The same kit and the same parts give the same bytes. */
function files(data, kit, chosen) {
  const look = data.looks[kit.look], parts = madeOf(data, chosen), named = parts.filter(p => p in data.parts), made = tokens(kit, look), out = new Map(), put = (name, body) => out.set(name, typeof body === 'string' ? utf8.encode(body) : body);
  const forms = formsOf(look, parts), hashes = {}, markup = f => look.forms[f].html;
  const shown = [...forms.filter(f => !look.forms[f].played), ...forms.filter(f => look.forms[f].played)], title = f => f[0].toUpperCase() + f.slice(1).replaceAll('-', ' ');
  put('README.md', readme(data, kit, look, named));
  put('index.html', page(kit, made, look, shown.map(f => `<section>\n<h2>${title(f)}</h2>\n${markup(f)}</section>\n`).join('')));
  const one = shown[0], worn = look.scripts[one] ? look.forms[one].of[0] : '', needs = [look.forms[one].of].flat();
  put('own-page.html', own(kit, made, markup(one), one, needs.filter(p => isPlayed(data, p) || `${p}.js` in data.lib).map(p => `import './lib/${isPlayed(data, p) ? 'instruments/' : ''}${p}.js';\n`).join(''), worn ? `import { wear } from './lib/instruments/${worn}.js';\nimport { look } from './look/${one}.js';\nwear(document.querySelector('[data-part="${worn}"]'), look);\n` : ''));
  put('parts.js', oneScript(data, parts, look));
  put('DESIGN.md', design(data, kit, look, made, named));
  put('look/look.css', `${under(data, parts).map(n => `@import "../lib/${n}";\n`).join('')}/* My kit: ${write(kit)} */\n${faceRules(data, look, kit, file => `fonts/${file}`)}${cellOf(data, look, kit)}${values(made)}${drawn(data, look, parts, kit)}${effects(kit, look) ? `/* The effects */\n${effects(kit, look)}\n` : ''}`);
  if (kit.tilt) put('look/tilt.js', data.tilt);
  for (const f of forms) put(`look/markup/${f}.html`, markup(f));
  // a script of the look that belongs to no form draws in all of them (the posters of rstr)
  for (const [name, body] of Object.entries(look.scripts)) if (forms.includes(name) || !(name in look.forms)) put(`look/${name}.js`, body);
  // the typefaces with their licences, and the licence of a drawing by somebody else
  if (kit.look !== 'starter') for (const [name, [plain, body]] of Object.entries(look.files)) put(`look/${name}`, plain ? body : bytesOf(body));
  const face = data.faces[kit.face === 'own' ? kit.look === 'starter' ? 'inter' : '' : kit.face];
  if (face) { put(`look/fonts/${face.licence[0]}`, face.licence[1]); for (const [, file, body] of face.files) put(`look/fonts/${file}`, bytesOf(body)); }
  for (const name of sorted(chosen.flatMap(p => data.parts[p].files))) { put(`lib/${name}`, data.lib[name]); hashes[name] = sha256(out.get(`lib/${name}`)); }
  put('lib/lock.json', `${JSON.stringify({ repo: data.repo, path: data.path, ...data.tag ? { tag: data.tag } : {}, commit: data.commit, files: hashes }, null, 2)}\n`);
  return out;
}

/** SHA-256 as hex. The browser has one, but not for a page that was opened from an address without HTTPS. */
function sha256(body) {
  const primes = [], root = (n, p) => (n ** (1 / p) % 1) * 2 ** 32 | 0;
  for (let n = 2; primes.length < 64; n++) if (primes.every(p => n % p)) primes.push(n);
  const K = primes.map(p => root(p, 3)), H = primes.slice(0, 8).map(p => root(p, 2)), W = new Int32Array(64);
  const size = body.length, all = new Uint8Array((size + 9 + 63) >> 6 << 6), view = new DataView(all.buffer), turn = (x, n) => x >>> n | x << 32 - n;
  all.set(body); all[size] = 128; view.setUint32(all.length - 8, Math.floor(size / 2 ** 29)); view.setUint32(all.length - 4, size * 8 >>> 0);
  for (let at = 0; at < all.length; at += 64) {
    for (let i = 0; i < 64; i++) W[i] = i < 16 ? view.getInt32(at + i * 4) : (turn(W[i - 2], 17) ^ turn(W[i - 2], 19) ^ W[i - 2] >>> 10) + W[i - 7] + (turn(W[i - 15], 7) ^ turn(W[i - 15], 18) ^ W[i - 15] >>> 3) + W[i - 16];
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const x = h + (turn(e, 6) ^ turn(e, 11) ^ turn(e, 25)) + (e & f ^ ~e & g) + K[i] + W[i] | 0, y = (turn(a, 2) ^ turn(a, 13) ^ turn(a, 22)) + (a & b ^ a & c ^ b & c) | 0;
      [a, b, c, d, e, f, g, h] = [x + y | 0, a, b, c, d + x | 0, e, f, g];
    }
    [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = H[i] + v | 0; });
  }
  return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
}

const TABLE = Array.from({ length: 256 }, (_, n) => { for (let i = 0; i < 8; i++) n = n & 1 ? 0xEDB88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
const crc = body => { let c = ~0; for (const b of body) c = TABLE[(c ^ b) & 255] ^ c >>> 8; return ~c >>> 0; };
/** One zip, all in the folder `folder`, not pressed together: a kit is small, and each program reads it. */
function zip(all, folder) {
  const parts = [], list = [];
  let at = 0, listed = 0;
  for (const [name, body] of all) {
    const path = utf8.encode(`${folder}/${name}`), sum = crc(body);
    const head = (sign, more) => { const v = new DataView(new ArrayBuffer(sign === 0x04034b50 ? 30 : 46)), o = more ? 2 : 0; v.setUint32(0, sign, true); if (more) v.setUint16(4, 20, true); v.setUint16(4 + o, 20, true); v.setUint16(6 + o, 0x800, true); v.setUint16(12 + o, 0x5c21, true); /* 1 January 2026: the same kit, the same bytes */ v.setUint32(14 + o, sum, true); v.setUint32(18 + o, body.length, true); v.setUint32(22 + o, body.length, true); v.setUint16(26 + o, path.length, true); if (more) v.setUint32(42, at, true); return new Uint8Array(v.buffer); };
    const local = head(0x04034b50), entry = head(0x02014b50, true);
    parts.push(local, path, body); list.push(entry, path);
    at += local.length + path.length + body.length; listed += entry.length + path.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, all.size, true); end.setUint16(10, all.size, true); end.setUint32(12, listed, true); end.setUint32(16, at, true);
  const out = new Uint8Array(at + listed + 22);
  let to = 0;
  for (const piece of [...parts, ...list, new Uint8Array(end.buffer)]) { out.set(piece, to); to += piece.length; }
  return out;
}
return { pageOf, madeOf, formsOf, drawing, values, drawn, cellOf, faceRules, underCss, oneScript, bare, files, sha256, zip };
})();
const $maker = (() => {
// The page "Make your kit". The kit is one object (kit.js); each control writes one field of it, and draw() brings all in line: the parts, the controls, the sentence, the address.
const { mount, sync } = $core;
const { FACES, FIELDS, LOOKS, carries, fromSeed, newSeed, read, said, seedOf, start, tokens, whole, write } = $kit;
const { effective, effects } = $effects;
const { cellOf, drawn, faceRules, files, madeOf, pageOf, underCss, values, zip } = $pack;

const $ = id => document.getElementById(id), data = window.kitData ?? JSON.parse($('k-data').textContent);
const make = (tag, props = {}, ...inside) => { const el = Object.assign(document.createElement(tag), props); el.append(...inside); return el; };
const attrs = (el, all) => { for (const [k, v] of Object.entries(all)) el.setAttribute(k, v); return el; };
const upper = word => word[0].toUpperCase() + word.slice(1);

// ---- the looks: each is packed until somebody asks for it ----
const packed = data.looks, waits = {};
data.looks = {};
const open = name => waits[name] ??= (async () => {
  // in the documentation each look is a file of its own; in the page that is one file it is packed
  if (!packed[name].pack) { const got = await fetch(`make/${name}.json`); if (!got.ok) throw new Error(got.status); data.looks[name] = await got.json(); return; }
  const bytes = Uint8Array.from(atob(packed[name].pack), c => c.charCodeAt(0));
  data.looks[name] = JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text());
})();

// ---- the parts, live: one shadow root for light and one for dark, with the CSS that the kit will have ----
const parts = madeOf(data, data.shown), hosts = {}, faced = new Set();
for (const host of document.querySelectorAll('.host')) {
  const mode = host.parentElement.dataset.of, root = host.attachShadow({ mode: 'open' }), [under, look, still, more] = Array.from({ length: 4 }, () => make('style'));
  // the values first: the drawing stands on them, and has the same weight. The effects come last
  root.append(under, look, still, more, attrs(make('div', { className: 'page' }), { 'data-mode': mode }));
  hosts[mode] = { root, under, look, still, more, page: root.lastChild, stop: null };
}
const write_ = (el, css) => { if (el.textContent !== css) el.textContent = css; };
let shown = '', drawnFor = '';
function show(made) {
  const look = data.looks[kit.look], css = values(made), fx = effects(kit, look), forms = data.shown.filter(f => look.forms[f]), key = `${kit.look} ${effective(kit)}`;
  // a face is loaded when it is first used
  if (!faced.has(kit.look + kit.face)) { faced.add(kit.look + kit.face); document.head.append(make('style', { textContent: faceRules(data, look, kit, (_, body) => `data:font/woff2;base64,${body}`) })); }
  const drawing = key === drawnFor ? null : drawn(data, look, parts, kit), boxes = `${underCss(data, parts)}\n${cellOf(data, look, kit)}\n.page { display: grid; gap: ${kit.look === 'starter' && !effective(kit) ? 0 : 16}px; padding: ${kit.look === 'starter' && !effective(kit) ? 0 : 16}px; } [data-cell="dial"] { height: 230px; }`;
  for (const [mode, host] of Object.entries(hosts)) {
    write_(host.under, boxes); write_(host.look, css); write_(host.more, fx);
    if (drawing !== null) host.still.textContent = drawing;
    host.page.style.background = pageOf(made.four[mode], kit);
    if (shown !== kit.look) { host.stop?.(); host.page.innerHTML = forms.map(f => look.forms[f].html).join(''); host.stop = mount(host.root); }
  }
  drawnFor = key; shown = kit.look; document.documentElement.dataset.kit = write(kit);
}

// ---- the kit, and the way back ----
let kit = start('starter'), seed = '', timer, asked = 0, coming = null, ready = Promise.resolve();   // coming: the kit whose look is still on its way
const past = [];                                                    // [kit as text, seed] before each change
let settled = write(kit), settledSeed = '';
/** A change that is done: one step of Undo. While a finger moves a slider nothing is kept. */
function settle() {
  const now = write(kit);
  if (now === settled) return;
  past.push([settled, settledSeed]);
  if (past.length > 200) past.shift();
  [settled, settledSeed] = [now, seed];
  $('k-undo').disabled = false;
  address();
}
/** The kit is `next`. A look that is still packed comes first; when somebody asks for another one meanwhile, that one counts. */
const become = (next, done, from) => ready = turnTo(next, done, from);
async function turnTo(next, done, from) {
  const turn = ++asked;
  coming = null;
  if (!data.looks[next.look]) {
    coming = next;
    $('k-start').setAttribute('aria-busy', 'true');
    try { await open(next.look); } catch { delete waits[next.look]; tell(packed[next.look].pack ? 'This browser cannot unpack a look. It needs one from 2023 or newer.' : 'The look did not come. Is the network there? Then choose it again.'); return; } finally { $('k-start').removeAttribute('aria-busy'); }
    if (turn !== asked) return;
    coming = null;
  }
  kit = next; seed = from;
  draw();
  if (done) settle();
}
const change = (some, done = true, from = seed) => become(whole({ ...coming ?? kit, ...some }), done || !!coming, from);
function undo() {
  if (coming) { asked++; coming = null; draw(); return; }             // the look that is on its way does not come
  finish();                                                          // a slider that a finger still holds, and a move that waits for its frame
  const last = past.pop();
  if (!last) return;
  asked++;
  [settled, settledSeed] = last;
  kit = read(settled); seed = settledSeed;
  $('k-undo').disabled = !past.length;
  draw(); address();
}
const link = () => `${location.href.split('#')[0]}#${write(kit)}`;
function address() { try { history.replaceState(null, '', `#${write(kit)}`); } catch { /* a page in a frame with no address of its own */ } }

// ---- the controls ----
const part = (v, none) => v === 0 ? none : `${v}`;
const words = { ground: v => v === 0 ? 'as drawn' : `${v < 0 ? 'cool' : 'warm'} ${Math.abs(v)}`, contrast: v => v, corner: v => v === start(kit.look).corner && kit.look !== 'starter' ? 'as drawn' : `${v} px`, line: v => `${v} of 3`, space: v => `${v} %`, size: v => `${v} %`, height: v => v, strength: v => v, tilt: v => part(v, 'none'), lean: v => part(v, 'none'), thick: v => v ? `${v} px` : 'flat', edge: v => part(v, 'none') };
/** Many moves of a finger are one drawing in a frame. */
let next = null;
const soon = some => { if (!next) requestAnimationFrame(() => { const all = next; next = null; change(all, false); }); next = { ...next, ...some }; };
const finish = () => { if (next) { const all = next; next = {}; change(all, false); } settle(); };
for (const box of document.querySelectorAll('[data-range]')) {
  const field = box.dataset.range, id = `f-${field}`, [least, most, step] = FIELDS[field], ends = box.dataset.ends.split('|');
  const input = attrs(make('input', { type: 'range', id }), { min: least, max: most, step, 'data-el': 'input' });
  attrs(box, { 'data-part': 'slider' });
  box.append(attrs(make('label', { className: 'say', htmlFor: id, textContent: box.dataset.name }), { 'data-el': 'label' }), attrs(make('output'), { 'data-el': 'output', for: id }), input, make('div', { className: 'ends' }, ...ends.map(w => make('span', { textContent: w }))));
  input.addEventListener('input', () => soon({ [field]: input.value }));
  input.addEventListener('change', finish);
}
const PICTURES = ['depth', 'shadow', 'surface'];
for (const box of document.querySelectorAll('[data-pick]')) {
  const field = box.dataset.pick, own = box.dataset.words?.split('|'), id = `n-${field}`;
  const list = attrs(make('div'), { 'data-part': 'choice', 'aria-labelledby': id });
  FIELDS[field].forEach((value, i) => {
    const item = attrs(make('button', { type: 'button', value }), { 'data-el': 'item' });
    if (PICTURES.includes(field)) item.append(attrs(make('i', { className: 'demo' }), { 'data-is': value }));
    item.append(field === 'face' ? FACES[value].word : own?.[i] ?? upper(value));
    if (field === 'face' && FACES[value].css) item.style.fontFamily = FACES[value].css;
    list.append(item);
  });
  box.className = 'ask-one';
  box.append(make('span', { id, textContent: box.dataset.name }), list);
  list.addEventListener('partchange', e => change({ [field]: e.detail.value }));
}
const PLACES = ['Over', 'Over, right', 'Right', 'Under, right', 'Under', 'Under, left', 'Left', 'Over, left'], ARROWS = '↑↗→↘↓↙←↖';
for (const box of document.querySelectorAll('[data-wheel]')) {
  const field = box.dataset.wheel, id = `n-${field}`, list = attrs(make('div', { className: 'wheel' }), { 'data-part': 'choice', 'aria-labelledby': id });
  PLACES.forEach((name, i) => list.append(attrs(make('button', { type: 'button', value: String(i), textContent: ARROWS[i] }), { 'data-el': 'item', 'aria-label': name })));
  box.className = 'ask-one';
  box.append(make('span', { id, textContent: box.dataset.name }), list);
  list.addEventListener('partchange', e => change({ [field]: e.detail.value }));
}
for (const name of Object.keys(LOOKS)) {
  const dots = make('span', { className: 'dots' });
  for (const c of packed[name].dots) dots.append(attrs(make('i'), { style: `background:${c}` }));
  $('k-start').append(attrs(make('button', { type: 'button', value: name }, dots, upper(name)), { 'data-el': 'item' }));
}
// another look keeps the colour and the effects: so one sees the same kit in another drawing
const KEPT = ['main', 'turn', 'ground', 'depth', 'light', 'height', 'shadow', 'strength', 'tilt', 'thick', 'lean', 'surface', 'blend', 'second', 'angle', 'edge', 'motion'];
$('k-start').addEventListener('partchange', e => { e.preventDefault(); become(whole({ look: e.detail.value, ...Object.fromEntries(KEPT.map(f => [f, kit[f]])) }), true, seed); });
$('k-again').addEventListener('click', () => become(start(kit.look), true, seed));
for (const input of document.querySelectorAll('[data-colour]')) { input.addEventListener('input', () => soon({ [input.dataset.colour]: input.value })); input.addEventListener('change', finish); }
$('k-hex').addEventListener('input', e => { if (/^#?[0-9a-f]{6}$/i.test(e.target.value.trim())) soon({ main: e.target.value.trim() }); });
$('k-hex').addEventListener('change', () => { const text = $('k-hex').value.trim(); finish(); $('k-hex').value = nowMain(); if (!/^#?[0-9a-f]{6}$/i.test(text)) tell('Write the colour as six digits, such as #1d3b2a, or use the picker.'); });
$('k-turn').addEventListener('partchange', e => { document.querySelector('.maker').dataset.show = e.detail.value; });
$('k-undo').addEventListener('click', undo);
document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && !e.composedPath()[0].matches?.('input[type="text"], textarea')) { e.preventDefault(); undo(); } });
$('k-surprise').addEventListener('click', () => { const word = newSeed(Math.random); become(fromSeed(word), true, word); });
$('k-open').addEventListener('submit', e => {
  e.preventDefault();
  const text = $('k-text').value.trim(), next = read(text);
  if (!next) return tell('This is no seed and no address of a kit. A seed has five letters or digits, as k7f3q.');
  become(next, true, seedOf(text));
});
for (const button of document.querySelectorAll('[data-link]')) button.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(link()); tell('The address is copied. It holds the whole kit.'); $('k-sum').textContent = 'The address is copied.'; }
  catch { $('k-take').close(); document.querySelector('[value="look"]').click(); $('k-text').value = link(); $('k-text').focus(); $('k-text').select(); tell('Copy it from the field: the browser did not let the page do it.'); }
});
addEventListener('hashchange', () => {
  const next = read(location.hash);
  if (next && write(next) !== write(kit)) become(next, true, seedOf(location.hash));
  else address();                                                         // also when it was none: the address is always that of the kit
});
// the link to the controls moves the focus and leaves the address
document.querySelector('.skip').setAttribute('href', '#k-desk');
document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); $('k-desk').focus(); });

// ---- one drawing of all ----
let told = '';
function tell(text, stay = true) { clearTimeout(timer); $('k-said').textContent = text; if (stay) timer = setTimeout(() => { $('k-said').textContent = told; }, 6000); }
const nowMain = () => kit.main ? `#${kit.main}` : madeNow.four.light.accent;
let madeNow;
function draw() {
  const made = madeNow = tokens(kit, data.looks[kit.look]);
  show(made);
  for (const box of document.querySelectorAll('[data-range]')) {
    const field = box.dataset.range, input = box.querySelector('input'), value = kit[field];
    if (+input.value !== value) input.value = value;
    const text = String(words[field](value)), out = box.querySelector('output');
    if (out.textContent !== text) out.textContent = text;
    sync(box);
  }
  for (const box of document.querySelectorAll('[data-pick] > [data-part], [data-wheel] > [data-part]')) choose(box, String(kit[box.parentElement.dataset.pick ?? box.parentElement.dataset.wheel]));
  // what this drawing cannot carry is not shown, and what an effect does not use neither
  for (const box of document.querySelectorAll('[data-range], [data-pick]')) box.hidden = !carries(kit.look, box.dataset.range ?? box.dataset.pick);
  for (const item of document.querySelectorAll('[data-pick] button')) item.hidden = !carries(kit.look, item.closest('[data-pick]').dataset.pick, item.value) || item.value === 'eightbit' && kit.look !== 'starter';
  $('k-main').closest('.ask-one').hidden = !carries(kit.look, 'main');
  for (const box of document.querySelectorAll('[data-if]')) box.hidden = !box.dataset.if.split(' ').some(f => !['none', 'flat'].includes(kit[f]));
  choose($('k-start'), kit.look);
  write_($('k-line'), packed[kit.look].line);
  $('k-main').value = nowMain(); $('k-second').value = `#${kit.second}`;
  if (document.activeElement !== $('k-hex')) $('k-hex').value = nowMain();
  $('k-seed').hidden = !(seed && write(fromSeed(seed)) === write(kit)); $('k-seed').textContent = `Seed ${seed}`;
  told = said(kit, made).join(' ');
  if ($('k-said').textContent !== told) tell(told, false);
}
function choose(box, value) { for (const item of box.children) item.setAttribute('aria-checked', String(item.value === value)); sync(box); }

// ---- take it ----
const boxes = () => [...$('k-take').querySelectorAll('input')], wanted = () => boxes().filter(b => b.checked).map(b => b.value);
for (const [name, part] of Object.entries(data.parts)) $(part.played ? 'k-instruments-list' : 'k-standard').append(make('label', { title: part.what }, make('input', { type: 'checkbox', value: name, checked: data.shown.includes(name) }), upper(name.replaceAll('-', ' '))));
function count() {
  const list = wanted(), all = madeOf(data, list).filter(p => p in data.parts), more = all.length - list.length;
  $('k-zip').disabled = !list.length;
  $('k-sum').textContent = list.length ? `${list.length} parts${more ? `, and ${more} that they need` : ''}` : 'Choose a part.';
}
$('k-take').addEventListener('change', count);
$('k-take').addEventListener('click', e => { const which = e.target.closest('.plain[value]')?.getAttribute('value'); if (which) { for (const b of boxes()) b.checked = which === 'all' || which === 'shown' && data.shown.includes(b.value); count(); } });
$('k-zip').addEventListener('click', async () => {
  await ready;                                                       // the look that somebody chose, and not the one before
  const body = zip(files(data, kit, wanted()), 'my-kit'), url = URL.createObjectURL(new Blob([body], { type: 'application/zip' }));
  const a = make('a', { href: url, download: 'my-kit.zip' });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  $('k-sum').textContent = `my-kit.zip, ${Math.round(body.length / 1024)} kB. Unpack it and open index.html.`;
});
count();

const first = read(location.hash), begin = first ?? start('starter');
if (first) seed = settledSeed = seedOf(location.hash);
settled = write(begin);
if (!globalThis[Symbol.for('toolkit.lib.roots')]?.has(document)) mount(document);   // the frame of the documentation did it already
become(begin, false, seed).then(() => {
  if (location.hash) address();
  if (location.hash.length > 1 && !first) tell('The address had no kit in it. This is the starter.');
  document.documentElement.dataset.ready = '';
});
return {  };
})();
const $page = (() => {
// The frame of the site: copy, the search, the list of needs, and the examples that run in pages of their own (try.js). With no script each of them is a link or a list.
// The parts of the frame (tabs, disclosure, field, sheet, button) are the library's own.
const { mount } = $core;

const KEY = Symbol.for('toolkit.lib.roots');
if (!globalThis[KEY]?.has(document)) mount(document); // the board did it already where there is one

const make = (tag, more = {}, ...inside) => { const el = Object.assign(document.createElement(tag), more); el.append(...inside); return el; };

// ---- copy
const heard = make('p', { className: 'hush', role: 'status' });
document.body.append(heard);
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* no permission, or no https */ }
  const box = make('textarea', { value: text, className: 'hush' });
  document.body.append(box);
  box.select();
  const done = document.execCommand('copy');
  box.remove();
  return done;
}
document.addEventListener('click', async e => {
  const button = e.target.closest('.copy');
  if (!button) return;
  // the button under the part copies the first example, which is further down
  const { of } = button.dataset, here = (of ? document.querySelector(`.example iframe[src$="/${of}"]`)?.closest('.example') : button.closest('figure'))?.querySelector('pre code');
  // the example of a form can stand on the page of another part
  const code = here?.textContent ?? await fetch(`${button.dataset.from}.json`).then(r => r.json()).then(part => part.examples.find(e => e.page.endsWith(`/${of}`)).code, () => '');
  // with the empty page round it: what is copied there works when it is pasted into a new file
  const text = of ? [...document.querySelectorAll('.code code')].find(c => c.textContent.includes('<!-- the example -->')).textContent.replace('<!-- the example -->', () => code) : code;
  const done = !!code && await copy(text), word = button.dataset.word ??= button.textContent;
  button.focus();
  button.textContent = heard.textContent = done ? 'Copied' : 'Select it';
  if (!done && here) getSelection().selectAllChildren(here);
  setTimeout(() => { button.textContent = word; heard.textContent = ''; }, 2000);
});
document.addEventListener('click', e => {
  const more = e.target.closest('.more');
  if (more) { const open = more.getAttribute('aria-expanded') !== 'true'; more.setAttribute('aria-expanded', open); more.dataset.word ??= more.textContent; more.textContent = open ? 'Show less' : more.dataset.word; }
  // the list of sections closes when it was used, or left
  const sections = document.querySelector('.here[open]');
  if (sections && (e.target.closest('.here a') || !e.target.closest('.here'))) sections.open = false;
});

// ---- the live part: all looks at once, and one form of the part at a time on a phone
const allLooks = document.getElementById('all-looks'), themes = document.getElementById('themes');
allLooks?.addEventListener('click', () => { const open = allLooks.getAttribute('aria-expanded') !== 'true'; allLooks.setAttribute('aria-expanded', open); allLooks.dataset.word ??= allLooks.textContent; allLooks.textContent = open ? 'One row' : allLooks.dataset.word; });
if (themes) { const edges = () => { themes.toggleAttribute('data-before', themes.scrollLeft > 2); themes.toggleAttribute('data-after', themes.scrollLeft + themes.clientWidth < themes.scrollWidth - 2); }; themes.addEventListener('scroll', edges, { passive: true }); new ResizeObserver(edges).observe(themes); }
const forms = document.querySelector('.forms'), tiles = document.getElementById('played');
if (forms) {
  const names = [...forms.children].map(item => item.value), first = document.querySelector('.copy.first');
  // the button copies what is on the screen
  const follow = () => { const on = forms.querySelector('[aria-checked="true"]'); if (!first) return; first.hidden = !on?.dataset.of; if (on?.dataset.of) Object.assign(first.dataset, { of: on.dataset.of, from: on.dataset.from }); };
  new MutationObserver(follow).observe(forms, { subtree: true, attributeFilter: ['aria-checked'] });
  follow();
  forms.addEventListener('partchange', e => tiles.scrollTo({ left: names.indexOf(e.detail.value) * (tiles.clientWidth + 12), behavior: 'instant' }));
  // the focus can go to another form with a key: then its name is on
  tiles.addEventListener('scroll', () => { const at = Math.round(tiles.scrollLeft / (tiles.clientWidth + 12)); [...forms.children].forEach((item, i) => { if (item.getAttribute('aria-checked') !== String(i === at)) item.setAttribute('aria-checked', i === at); }); }, { passive: true });
}

// ---- what a person says, against what a page says
const EMPTY = new Set('a an and are as at be by can for from i in is it its me my need of on or person so something that the their then there they this to want what when which who will with you your'.split(' '));
const wordsOf = text => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
// "slides" and "sliding" are "slide": the ends of a word count for nothing
const root = word => word.length > 4 ? word.replace(/(?:ings?|ed|es|s|e)$/, '') : word;
const asked = text => { const all = wordsOf(text), some = all.filter(w => !EMPTY.has(w)); return [...new Set(some.length ? some : all)]; };
const setOf = text => { const all = [...new Set(wordsOf(text))]; return { all, roots: new Set(all.map(root)) }; };
/** How well a text has a word: 1, or a little less when one only begins so. */
const has = (words, word) => words.roots.has(root(word)) ? 1 : word.length > 2 && words.all.some(w => w.startsWith(word)) ? 0.7 : 0;

const find = document.getElementById('find'), query = document.getElementById('query'), results = document.getElementById('results'), count = document.getElementById('count');
let pages;
const read = () => pages ??= fetch(`${find.dataset.from}search.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(list => list.map(page => ({
  ...page, sets: [[setOf(page.name), 8 / Math.sqrt(setOf(page.name).all.length || 1)], [setOf(page.names.join(' ')), 6], [setOf(page.is), 4], [setOf(page.group ?? ''), 3], [setOf(page.words), 1]], said: page.needs.map(need => [need, setOf(need)]),
}))).catch(e => { pages = undefined; throw e; });
function rank(list, text) {
  const want = asked(text);
  if (!want.length) return [];
  // a word that few pages have says more
  const worth = want.map(w => Math.log(1 + list.length / (1 + list.filter(p => p.sets.some(([set]) => has(set, w)) || p.said.some(([, set]) => has(set, w))).length)));
  return list.map(page => {
    const needs = page.said.map(([need, set]) => [need, want.reduce((sum, w, i) => sum + has(set, w) * worth[i], 0)]).sort((a, b) => b[1] - a[1]);
    let hit = 0, score = 0;
    want.forEach((w, i) => {
      const all = [...page.sets.map(([set, weight]) => has(set, w) * weight), ...page.said.map(([, set]) => has(set, w) * 5)], best = Math.max(...all);
      if (best) hit += 1;
      // of two that are equal, the one that says the word in more places, and then the one with the shorter line (sort)
      score += (best + new Set(all).size / 100) * worth[i];
    });
    // half of the words, or it is there by chance
    if (hit * 2 < want.length) return { score: 0 };
    return { page, need: needs[0]?.[1] ? needs[0][0] : '', score: score * (hit / want.length) ** 2 + (needs[0]?.[1] ?? 0) * 3 + (page.name.toLowerCase() === text.trim().toLowerCase() ? 100 : 0) };
  }).filter(r => r.score > 0).sort((a, b) => b.score - a.score || a.need.length - b.need.length).slice(0, 6);
}
const rows = (list, text) => {
  const want = asked(text).filter(w => w.length > 3), marked = line => line.split(/([\p{L}\p{N}]+)/u).map(w => want.some(one => wordsOf(w).length && has(setOf(w), one)) ? make('mark', { textContent: w }) : w);
  return list.map(({ page, need }) => make('li', {}, make('a', { href: find.dataset.from + page.to, textContent: page.name }), ...page.group ? [make('small', { textContent: page.group })] : [], ...page.is ? [make('p', {}, ...marked(page.is))] : [], ...need ? [make('p', { className: 'need' }, 'When ', ...marked(need))] : []));
};
async function answer() {
  const text = query.value;
  let list;
  try { list = rank(await read(), text); } catch { count.textContent = 'The list did not load. Try it again.'; return; }
  if (text !== query.value) return;
  // with no word yet: all parts, each group under its name
  if (!text.trim()) list = (await read()).filter(page => page.to.startsWith('parts/')).map(page => ({ page: { ...page, is: '' }, need: '' }));
  results.replaceChildren(...rows(list, text).flatMap((row, i) => { const { group } = list[i].page; if (text.trim()) return [row]; row.querySelector('small')?.remove(); return group === list[i - 1]?.page.group ? [row] : [make('li', { className: 'of', textContent: group }), row]; }));
  count.textContent = !text.trim() ? 'All parts' : list.length ? `${list.length} found` : 'Nothing has these words. Say it in another way, or ';
  if (!list.length) count.append(make('a', { href: `${find.dataset.from}which.html`, textContent: 'see all needs' }));
}
// the link goes to the list of needs when there is no script
document.addEventListener('click', e => { if (e.target.closest('a[data-opens="find"]')) { e.preventDefault(); answer(); if (query.value) query.select(); } });
query.addEventListener('input', answer);
query.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); results.querySelector('a')?.click(); } });
results.addEventListener('click', e => { if (e.target.closest('a')) find.close(); });

// ---- which section a person reads: in the foot of a phone, and in the list of parts
const marks = [...document.querySelectorAll(':is(.here, .side) a[href^="#"]')];
if (marks.length) {
  const at = [...new Set(marks.map(a => a.hash.slice(1)))].map(id => document.getElementById(id));
  let wait = 0;
  const look = () => { wait = 0; const now = at.findLast(h => h.getBoundingClientRect().top < innerHeight / 3); for (const a of marks) a.toggleAttribute('data-now', !!now && a.hash === `#${now.id}`); };
  addEventListener('scroll', () => { wait ||= requestAnimationFrame(look); }, { passive: true });
  const own = document.querySelector('.side [aria-current="page"]'), side = own?.closest('.side');
  if (side) side.scrollTop = own.offsetTop - 120;
}

// the files of the library are to be kept, and not to be read
for (const a of document.querySelectorAll('.files a')) a.download = '';

// ---- the list of needs gets shorter while a person types
const need = document.getElementById('need');
if (need) {
  need.closest('[data-part]').hidden = false;
  const found = document.getElementById('found'), hint = found.textContent, groups = [...document.querySelectorAll('.needs')].map(box => ({ box, own: setOf(box.querySelector('h3').textContent + ' ' + (box.querySelector(':scope > p')?.textContent ?? '')), items: [...box.querySelectorAll('li')].map(li => [li, setOf(li.textContent)]) }));
  const heads = [...document.querySelectorAll('main > h2')], near = make('ul', { className: 'results' });
  need.closest('[data-part]').after(near);
  const filter = async () => {
    const text = need.value, want = asked(text);
    near.replaceChildren();
    let shown = 0, lines = 0;
    for (const { box, own, items } of groups) {
      const whole = want.every(w => has(own, w));
      let some = whole;
      for (const [li, set] of items) { li.hidden = !whole && !want.every(w => has(set, w) || has(own, w)); some ||= !li.hidden; lines += !li.hidden; }
      box.hidden = !some;
      shown += some;
    }
    // no line has all the words: the parts that come near, as the search has them
    if (!shown) {
      const list = await read().then(all => rank(all, text), () => []);
      if (text !== need.value) return;
      near.replaceChildren(...rows(list, text));
      for (const { box, items } of groups) { box.hidden = list.length > 0; for (const [li] of items) li.hidden = false; }
      found.textContent = list.length ? 'No line has all these words. These come near' : 'Nothing has these words. This is the whole list';
    }
    for (const head of heads) { let el = head.nextElementSibling, any = false; while (el && el.localName !== 'h2') { any ||= !el.hidden; el = el.nextElementSibling; } head.hidden = !any; }
    if (shown) found.textContent = want.length ? `${lines} ${lines === 1 ? 'need' : 'needs'}, ${shown} ${shown === 1 ? 'answer' : 'answers'}` : hint;
  };
  need.addEventListener('input', filter);
  filter();
}

// ---- the examples
const frames = [...document.querySelectorAll('.live iframe')];
const left = (frame, to) => { frame.closest('figure').querySelector('.left').textContent = to; };
addEventListener('message', e => {
  const frame = frames.find(f => f.contentWindow === e.source), { high, to } = e.data?.example ?? {};
  if (!frame) return;
  if (high) frame.height = Math.max(high, 48);
  if (to) left(frame, `It left the page for ${to}`);
});
// a browser that cannot hold an example in its page: it is put back
for (const frame of frames) {
  const src = frame.getAttribute('src');
  let loads = 0;
  frame.addEventListener('load', () => { if ((loads += 1) % 2 === 0) { left(frame, 'It left the page'); frame.src = src; } });
}

// ---- the row of instruments on the first page is a way in: a tap goes to the page of the part, and plays there
const row = document.querySelector('#played[data-links]');
if (row?.shadowRoot) for (const item of row.shadowRoot.children) if (item.firstElementChild) item.firstElementChild.inert = true;
return {  };
})();
}
