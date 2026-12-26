'use strict';
{
const $core = (() => {
const PARTS = new Map(), KEY = Symbol.for('toolkit.lib.roots');
const EACH = '[data-part]';
const STATE = ['aria-checked', 'aria-pressed', 'aria-selected', 'aria-controls', 'disabled', 'hidden', 'min', 'max', 'data-text', 'data-at', 'data-count', 'data-controlled'];
let ids = 0;

function define(name, part) { PARTS.set(name, part); }

const all = (el, selector) => [...el.querySelectorAll(selector)];
const within = (el, selector) => [...el.matches?.(selector) ? [el] : [], ...all(el, selector)];
const named = (el, name) => el.querySelector(`[data-el="${name}"]`);
const set = (el, name, value) => { if (el.getAttribute(name) !== String(value)) el.setAttribute(name, value); };
const give = (el, name, value) => { if (!el.hasAttribute(name)) el.setAttribute(name, value); };
const partOf = (e, name) => e.target.closest?.(`[data-part="${name}"]`);
const idOf = (el, root) => { while (!el.id) { const id = `part-${++ids}`; if (!root.getElementById(id)) el.id = id; } return el.id; };
const isSeen = el => el.checkVisibility ? el.checkVisibility({ visibilityProperty: true }) : el.getClientRects().length > 0 && getComputedStyle(el).visibility === 'visible' && !el.closest('details:not([open]) > :not(summary)');
const is = (el, name) => el.getAttribute(name) === 'true';
const isOff = el => el.disabled || is(el, 'aria-disabled');
const isControlled = el => el.hasAttribute('data-controlled');
const send = (el, detail) => el.dispatchEvent(new CustomEvent('partchange', { bubbles: true, cancelable: true, detail })) && !isControlled(el);
const write = (el, text) => {
  const node = [...el?.childNodes ?? []].find(n => n.nodeType === 3);
  if (node && node.data !== text) node.data = text;
};
function turn(el, state) {
  if (!el || isOff(el)) return;
  const on = !is(el, state);
  if (send(el, { on })) set(el, state, on);
}

function redrawn(el, item, id, root, focused, find) {
  const now = el.isConnected ? el : id && root.getElementById(id);
  if (now === el && el.contains(item)) return false;
  if (now) {
    sync(now);
    if (focused && (!root.activeElement || root.activeElement === document.body)) find(now)?.focus();
  }
  return true;
}

const free = item => !isOff(item) && !item.hidden;
const chosen = (items, state) => items.find(i => is(i, state));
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
function sync(el) {
  const root = el.getRootNode();
  for (const one of within(el, EACH)) look(one, root);
  for (const part of PARTS.values()) part.opens?.(el, root);
}

function mount(root = document) {
  const roots = globalThis[KEY] ??= new Set();
  if (roots.has(root)) throw new Error('toolkit parts: this root is mounted already (are two copies of the library in the page?)');
  roots.add(root);
  const off = new AbortController(), { signal } = off;
  for (const part of PARTS.values()) for (const [type, handler] of Object.entries(part.on ?? {})) {
    root.addEventListener(type, e => handler(e, root), { signal, capture: ['close', 'cancel', 'invalid'].includes(type) });
  }
  sync(root);
  root.addEventListener('reset', ({ target }) => setTimeout(() => { if (target.isConnected) sync(target); }), { signal });
  addEventListener('pageshow', () => sync(root), { signal });
  const seen = new MutationObserver(records => {
    const added = new Set(), changed = new Set();
    const round = el => { for (let up = el?.closest(EACH); up; up = up.parentElement?.closest(EACH)) changed.add(up); };
    const spoken = out => { if (out) round(root.getElementById(out.getAttribute('for'))); };
    for (const r of records) {
      const at = /** @type {any} */ (r.target.nodeType === 1 ? r.target : r.target.parentElement);
      round(at);
      spoken(at?.closest('output[for]'));
      for (const node of r.addedNodes) if (node.nodeType === 1) { added.add(node); within(node, 'output[for]').forEach(spoken); }
    }
    const inAdded = el => !!el && (added.has(el) || inAdded(el.parentElement));
    for (const el of added) if (el.isConnected && !inAdded(el.parentElement)) sync(el);
    for (const el of changed) if (el.isConnected && !inAdded(el)) look(el, root);
  });
  seen.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: STATE });
  return () => { off.abort(); seen.disconnect(); roots.delete(root); };
}
return { define, all, within, named, set, give, partOf, idOf, isSeen, isOff, isControlled, send, write, turn, redrawn, chosen, rove, pick, arrows, sync, mount };
})();
const $entry = (() => {
const { all, give, idOf, isControlled, named, partOf, send, set } = $core;

const judge = (el, late) => {
  const input = el && named(el, 'input'), error = el && named(el, 'error');
  if (!input || !error) return;
  const valid = input.validity.valid;
  if (valid !== error.hidden && (valid || late) && send(el, { valid })) error.hidden = valid;
};

const entry = name => ({
  sync(el, root) {
    const input = named(el, 'input'), label = named(el, 'label'), error = named(el, 'error');
    if (!input) return;
    if (label?.localName === 'label' && !label.contains(input)) give(label, 'for', idOf(input, root));
    const wrong = !!error && !error.hidden && error.textContent.trim() !== '';
    if (error) give(error, 'role', 'alert');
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
const $button = (() => {
const { define, partOf, turn } = $core;

define('button', {
  on: { click(e) { const el = partOf(e, 'button'); if (el?.hasAttribute('aria-pressed')) turn(el, 'aria-pressed'); } },
});
return {  };
})();
const $choice = (() => {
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
const $switch = (() => {
const { define, give, partOf, turn } = $core;

define('switch', {
  sync(el) { give(el, 'role', 'switch'); give(el, 'aria-checked', false); },
  on: { click(e) { turn(partOf(e, 'switch'), 'aria-checked'); } },
});
return {  };
})();
const $slider = (() => {
const { define, give, named, partOf, send, set, sync, within, write } = $core;

const last = new WeakMap(), held = new Set(); // range -> the step that its value was in; the sliders with a finger on them
function stepOf(part, range) {
  const min = +(range.min || 0), max = +(range.max || 100), n = +part.dataset.ticks;
  return max > min && n > 0 ? Math.floor((range.value - min) * n / (max - min)) : 0;
}
const ticked = e => { const part = partOf(e, 'slider'); return part?.hasAttribute('data-ticks') && named(part, 'input') === e.target ? part : null; };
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
    give(out, 'aria-live', 'off');
    const words = out.textContent.trim();
    if (words) set(range, 'aria-valuetext', words); else range.removeAttribute('aria-valuetext');
  },
  opens(el) { for (const part of within(el, '[data-part="slider"][data-ticks]')) { const range = named(part, 'input'); if (range && !last.has(range)) last.set(range, stepOf(part, range)); } },
  on: {
    input(e) {
      const el = partOf(e, 'slider'), part = ticked(e);
      if (el) sync(el);
      if (!part) return;
      const from = last.get(e.target), tick = stepOf(part, e.target);
      last.set(e.target, tick);
      if (from !== undefined && tick !== from) send(part, { tick, from, value: e.target.value });
    },
    pointerdown(e) { const part = read(e); if (part) { held.add(part); set(part, 'data-held', ''); } },
    pointerup: letGo,
    pointercancel: letGo,
    keydown: read,
  },
});
return {  };
})();
const $tabs = (() => {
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
const $sheet = (() => {
const { all, define, give, idOf, isControlled, isSeen, named, partOf, send, set, within } = $core;

const LIGHT = 'closedBy' in (globalThis.HTMLDialogElement?.prototype ?? {});
const MODAL = CSS.supports('selector(:modal)') ? ':modal' : '[open]';
const FOCUS = 'a[href], button, input, select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable], [tabindex]';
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
      if (down && onScrim(e)) return ask(e.target);
      const opener = e.target.closest?.('[data-opens]'), sheet = opener && root.getElementById(opener.dataset.opens);
      if (sheet && !sheet.open) { if (isControlled(sheet)) send(sheet, { open: true }); else sheet.showModal(); }
      const close = e.target.closest?.('[data-el="close"]'), own = close?.closest('[data-part="sheet"], [data-part="toast"]');
      if (own?.matches('dialog')) { if (isControlled(own)) ask(own); else own.close(close.value); }
    },
    cancel(e) { if (e.target.dataset?.part === 'sheet' && isControlled(e.target)) { e.preventDefault(); send(e.target, { open: false }); } },
    keydown(e, root) {
      const sheet = partOf(e, 'sheet');
      if (e.key !== 'Tab' || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || !sheet?.matches(MODAL)) return;
      const stops = stopsIn(sheet), at = root.activeElement;
      if (stops.length && at !== (e.shiftKey ? stops[0] : stops.at(-1)) && !(e.shiftKey && at === sheet)) return;
      e.preventDefault();
      (e.shiftKey ? stops.at(-1) : stops[0])?.focus();
    },
    close(e, root) {
      const sheet = e.target, at = root.activeElement;
      if (sheet.dataset?.part === 'sheet' && (!at || at === document.body || sheet.contains(at))) root.querySelector(`[data-opens="${CSS.escape(sheet.id)}"]`)?.focus();
    },
  },
});
return {  };
})();
const $disclosure = (() => {
const { all, define, give, idOf, isOff, partOf, send, set } = $core;

const folds = new WeakMap(); // the fold that a details waits for

const elementOf = (el, name) => all(el, `[data-el="${name}"]`).find(x => x.parentElement.closest('[data-part]') === el);
const isOpen = button => button.getAttribute('aria-expanded') === 'true';
function sync(el, root) {
  const button = el.localName !== 'details' && elementOf(el, 'head'), body = button && elementOf(el, 'body');
  if (!body) return;
  give(button, 'aria-expanded', false);
  give(button, 'aria-controls', idOf(body, root));
  body.inert = !isOpen(button);
  el.toggleAttribute('data-open', isOpen(button));
}

define('disclosure', {
  sync,
  on: {
    click(e, root) {
      const head = e.defaultPrevented ? null : e.target.closest?.('[data-el="head"]'), part = head && partOf(e, 'disclosure');
      if (part && part.localName !== 'details' && elementOf(part, 'head') === head) {
        const open = !isOpen(head);
        if (!isOff(head) && send(part, { open })) { set(head, 'aria-expanded', open); sync(part, root); }
        return;
      }
      const summary = e.target.closest?.('summary'), el = summary?.parentElement;
      if (!el || el !== partOf(e, 'disclosure') || e.defaultPrevented) return;
      const own = e.target.closest('a[href], button, input, select, textarea');
      if (own && summary.contains(own)) return;
      const fold = { open: !el.open || folds.has(el) };
      if (!send(el, fold)) return e.preventDefault();
      folds.delete(el);
      if (fold.open ? el.open : fold.until) e.preventDefault();
      if (fold.open || !fold.until) return;
      folds.set(el, fold);
      const end = () => { if (folds.get(el) === fold) { folds.delete(el); el.open = false; } };
      Promise.resolve(fold.until).then(end, end);
    },
  },
});
return {  };
})();
const $pager = (() => {
const { all, define, give, isOff, named, partOf, redrawn, send, set, sync, write } = $core;

const place = el => {
  const count = el.hasAttribute('data-count') ? +el.dataset.count || 0 : Infinity;
  return { count, at: Math.min(Math.max(+el.dataset.at || 1, 1), count) };
};

define('pager', {
  sync(el) {
    const { at, count } = place(el), text = el.dataset.text;
    give(el, 'role', 'group');
    for (const button of all(el, '[data-step]')) { const to = at + +button.dataset.step; set(button, 'aria-disabled', to < 1 || to > count); }
    if (text && (count < Infinity || !text.includes('{count}'))) write(named(el, 'output'), text.replace('{at}', at).replace('{count}', count));
  },
  on: {
    click(e, root) {
      const el = partOf(e, 'pager'), button = el && e.target.closest('[data-step]');
      if (!button || isOff(button)) return;
      const { step } = button.dataset, at = place(el).at + +step, focused = button === root.activeElement, id = el.id, go = send(el, { at });
      if (redrawn(el, button, id, root, focused, now => now.querySelector(`[data-step="${CSS.escape(step)}"]`)) || !go) return;
      el.dataset.at = at;
      sync(el);
    },
  },
});
return {  };
})();
const $field = (() => {
const { define } = $core;
const { entry } = $entry;

define('field', entry('field'));
return {  };
})();
const $toast = (() => {
const { define, give, isControlled, isOff, named, partOf, send, write } = $core;

const TIME = 6000, timers = new WeakMap(), from = new WeakMap();
const noteOf = el => named(el, 'note');
const isOpen = el => !!noteOf(el)?.matches(':popover-open');
const stop = el => { clearTimeout(timers.get(el)); timers.delete(el); };

function hide(el, why, root) {
  stop(el);
  if (!isOpen(el) || !send(el, { open: false, why })) return;
  const note = noteOf(el), had = note.contains(root.activeElement), back = from.get(el);
  note.hidePopover();
  if (had && back?.isConnected) back.focus();
}
function start(el) {
  stop(el);
  const time = +(el.dataset.time ?? TIME), root = el.getRootNode(), note = noteOf(el);
  if (!time || !note || note.contains(root.activeElement) || note.matches(':hover')) return;
  timers.set(el, setTimeout(() => { if (el.isConnected) document.hidden ? start(el) : hide(el, 'time', root); }, time));
}
const shown = new Set();
let later;
const through = (value, e) => { clearTimeout(later); for (const note of shown) if (!e?.composedPath().includes(note)) note.style.pointerEvents = note.isConnected ? value : (shown.delete(note), ''); };
const down = e => { through(''); through('none', e); }, click = () => through('');
const up = () => { later = setTimeout(click, 400); }; // the click of a touch comes after this, and a swipe has none
function toast(el, text, opener) {
  if (opener) from.set(el, opener);
  if (!send(el, { open: true, text })) return;
  const note = noteOf(el);
  if (!isOpen(el)) note.showPopover();
  shown.add(note);
  for (const [type, on] of Object.entries({ pointerdown: down, click, pointerup: up, pointercancel: up })) document.addEventListener(type, on, true); // the same one is added one time only
  if (text) write(named(el, 'text'), text);
  start(el);
}
const inNote = e => { const el = partOf(e, 'toast'); return el && !isControlled(el) && isOpen(el) ? el : null; };

define('toast', {
  sync(el) { give(el, 'role', 'status'); },
  on: {
    click(e, root) {
      const opener = e.target.closest?.('[data-toasts]'), el = opener && root.getElementById(opener.dataset.toasts);
      if (el && !isOff(opener)) toast(el, opener.dataset.text, opener);
      const button = e.target.closest?.('[data-el="close"], [data-el="action"]'), own = button && partOf(e, 'toast');
      if (own) hide(own, button.dataset.el, root);
    },
    keydown(e, root) { const el = partOf(e, 'toast'); if (el && e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); hide(el, 'close', root); } },
    focusin(e) { const el = inNote(e); if (el) stop(el); },
    focusout(e) { const el = inNote(e); if (el && !el.contains(e.relatedTarget)) queueMicrotask(() => start(el)); },
    pointerover(e) { const el = inNote(e); if (el) stop(el); },
    pointerout(e) { const el = inNote(e); if (el && !el.contains(e.relatedTarget)) queueMicrotask(() => start(el)); },
  },
});
return { toast };
})();
const $select = (() => {
const { define } = $core;
const { entry } = $entry;

define('select', entry('select'));
return {  };
})();
const $search = (() => {
const { define, give, isControlled, named, partOf, send } = $core;

const show = el => { const input = named(el, 'input'), clear = named(el, 'clear'); if (input && clear && clear.hidden !== !input.value) clear.hidden = !input.value; };
function empty(el) {
  const input = named(el, 'input');
  if (!input.value || input.disabled || input.readOnly) return;
  if (send(el, { value: '' })) { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); }
  input.focus();
}

define('search', {
  sync(el) { const found = named(el, 'found'); if (found) give(found, 'role', 'status'); show(el); },
  on: {
    input(e) { const el = partOf(e, 'search'); if (el && !isControlled(el)) show(el); },
    click(e) { if (e.target.closest?.('[data-el="clear"]')) { const el = partOf(e, 'search'); if (el) empty(el); } },
    keydown(e) { const el = e.key === 'Escape' && !e.isComposing && !e.defaultPrevented && partOf(e, 'search'); if (el && e.target === named(el, 'input') && e.target.value) { e.preventDefault(); empty(el); } },
  },
});
return {  };
})();
const $checkbox = (() => {
const { all, define, isControlled, partOf, send } = $core;

const LEADER = '[data-el="box"][data-all]';
const others = el => all(el, '[data-el="box"]:not([data-all])').filter(box => !box.disabled);
const follow = el => {
  const boxes = others(el), on = boxes.filter(box => box.checked).length, some = on > 0 && on < boxes.length;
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
const $table = (() => {
const { all, define, give, idOf, named, partOf, send } = $core;

const word = (row, at) => { const cell = row.cells[at]; return cell?.dataset.value ?? cell?.textContent.trim() ?? ''; };
function compare(a, b, number, down) {
  const [x, y] = number ? [a, b].map(v => v === '' ? NaN : Number(v)) : [a, b], none = v => number ? Number.isNaN(v) : v === '';
  if (none(x) || none(y)) return none(x) - none(y);
  return (number ? x - y : x.localeCompare(y, undefined, { numeric: true })) * (down ? -1 : 1);
}

define('table', {
  sync(el, root) {
    const caption = named(el, 'grid')?.caption;
    give(el, 'tabindex', 0);
    give(el, 'role', 'region');
    if (caption && !el.hasAttribute('aria-label')) give(el, 'aria-labelledby', idOf(caption, root));
  },
  on: {
    click(e) {
      const el = partOf(e, 'table'), head = e.target.closest?.('button') && e.target.closest('thead th');
      if (!el || !head) return;
      const at = head.cellIndex, order = head.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
      if (!send(el, { column: at, order })) return;
      for (const th of all(el, 'thead th')) if (th === head) th.setAttribute('aria-sort', order); else th.removeAttribute('aria-sort');
      const number = head.hasAttribute('data-number');
      for (const body of head.closest('table').tBodies) body.append(...[...body.rows].sort((a, b) => compare(word(a, at), word(b, at), number, order === 'descending')));
    },
  },
});
return {  };
})();
const $page = (() => {
const { mount } = $core;

const KEY = Symbol.for('toolkit.lib.roots');
if (!globalThis[KEY]?.has(document)) mount(document); // the board did it already where there is one

const make = (tag, more = {}, ...inside) => { const el = Object.assign(document.createElement(tag), more); el.append(...inside); return el; };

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
  const { of } = button.dataset, here = (of ? document.querySelector(`.example iframe[src$="/${of}"]`)?.closest('.example') : button.closest('figure'))?.querySelector('pre code');
  const code = here?.textContent ?? await fetch(`${button.dataset.from}.json`).then(r => r.json()).then(part => part.examples.find(e => e.page.endsWith(`/${of}`)).code, () => '');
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
  const sections = document.querySelector('.here[open]');
  if (sections && (e.target.closest('.here a') || !e.target.closest('.here'))) sections.open = false;
});

const allLooks = document.getElementById('all-looks'), themes = document.getElementById('themes');
allLooks?.addEventListener('click', () => { const open = allLooks.getAttribute('aria-expanded') !== 'true'; allLooks.setAttribute('aria-expanded', open); allLooks.dataset.word ??= allLooks.textContent; allLooks.textContent = open ? 'One row' : allLooks.dataset.word; });
if (themes) { const edges = () => { themes.toggleAttribute('data-before', themes.scrollLeft > 2); themes.toggleAttribute('data-after', themes.scrollLeft + themes.clientWidth < themes.scrollWidth - 2); }; themes.addEventListener('scroll', edges, { passive: true }); new ResizeObserver(edges).observe(themes); }
const forms = document.querySelector('.forms'), tiles = document.getElementById('played');
if (forms) {
  const names = [...forms.children].map(item => item.value), first = document.querySelector('.copy.first');
  const follow = () => { const on = forms.querySelector('[aria-checked="true"]'); if (!first) return; first.hidden = !on?.dataset.of; if (on?.dataset.of) Object.assign(first.dataset, { of: on.dataset.of, from: on.dataset.from }); };
  new MutationObserver(follow).observe(forms, { subtree: true, attributeFilter: ['aria-checked'] });
  follow();
  forms.addEventListener('partchange', e => tiles.scrollTo({ left: names.indexOf(e.detail.value) * (tiles.clientWidth + 12), behavior: 'instant' }));
  tiles.addEventListener('scroll', () => { const at = Math.round(tiles.scrollLeft / (tiles.clientWidth + 12)); [...forms.children].forEach((item, i) => { if (item.getAttribute('aria-checked') !== String(i === at)) item.setAttribute('aria-checked', i === at); }); }, { passive: true });
}

const EMPTY = new Set('a an and are as at be by can for from i in is it its me my need of on or person so something that the their then there they this to want what when which who will with you your'.split(' '));
const wordsOf = text => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
const root = word => word.length > 4 ? word.replace(/(?:ings?|ed|es|s|e)$/, '') : word;
const asked = text => { const all = wordsOf(text), some = all.filter(w => !EMPTY.has(w)); return [...new Set(some.length ? some : all)]; };
const setOf = text => { const all = [...new Set(wordsOf(text))]; return { all, roots: new Set(all.map(root)) }; };
const has = (words, word) => words.roots.has(root(word)) ? 1 : word.length > 2 && words.all.some(w => w.startsWith(word)) ? 0.7 : 0;

const find = document.getElementById('find'), query = document.getElementById('query'), results = document.getElementById('results'), count = document.getElementById('count');
let pages;
const read = () => pages ??= fetch(`${find.dataset.from}search.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(list => list.map(page => ({
  ...page, sets: [[setOf(page.name), 8 / Math.sqrt(setOf(page.name).all.length || 1)], [setOf(page.names.join(' ')), 6], [setOf(page.is), 4], [setOf(page.group ?? ''), 3], [setOf(page.words), 1]], said: page.needs.map(need => [need, setOf(need)]),
}))).catch(e => { pages = undefined; throw e; });
function rank(list, text) {
  const want = asked(text);
  if (!want.length) return [];
  const worth = want.map(w => Math.log(1 + list.length / (1 + list.filter(p => p.sets.some(([set]) => has(set, w)) || p.said.some(([, set]) => has(set, w))).length)));
  return list.map(page => {
    const needs = page.said.map(([need, set]) => [need, want.reduce((sum, w, i) => sum + has(set, w) * worth[i], 0)]).sort((a, b) => b[1] - a[1]);
    let hit = 0, score = 0;
    want.forEach((w, i) => {
      const all = [...page.sets.map(([set, weight]) => has(set, w) * weight), ...page.said.map(([, set]) => has(set, w) * 5)], best = Math.max(...all);
      if (best) hit += 1;
      score += (best + new Set(all).size / 100) * worth[i];
    });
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
  if (!text.trim()) list = (await read()).filter(page => page.to.startsWith('parts/')).map(page => ({ page: { ...page, is: '' }, need: '' }));
  results.replaceChildren(...rows(list, text).flatMap((row, i) => { const { group } = list[i].page; if (text.trim()) return [row]; row.querySelector('small')?.remove(); return group === list[i - 1]?.page.group ? [row] : [make('li', { className: 'of', textContent: group }), row]; }));
  count.textContent = !text.trim() ? 'All parts' : list.length ? `${list.length} found` : 'Nothing has these words. Say it in another way, or ';
  if (!list.length) count.append(make('a', { href: `${find.dataset.from}which.html`, textContent: 'see all needs' }));
}
document.addEventListener('click', e => { if (e.target.closest('a[data-opens="find"]')) { e.preventDefault(); answer(); if (query.value) query.select(); } });
query.addEventListener('input', answer);
query.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); results.querySelector('a')?.click(); } });
results.addEventListener('click', e => { if (e.target.closest('a')) find.close(); });

const marks = [...document.querySelectorAll(':is(.here, .side) a[href^="#"]')];
if (marks.length) {
  const at = [...new Set(marks.map(a => a.hash.slice(1)))].map(id => document.getElementById(id));
  let wait = 0;
  const look = () => { wait = 0; const now = at.findLast(h => h.getBoundingClientRect().top < innerHeight / 3); for (const a of marks) a.toggleAttribute('data-now', !!now && a.hash === `#${now.id}`); };
  addEventListener('scroll', () => { wait ||= requestAnimationFrame(look); }, { passive: true });
  const own = document.querySelector('.side [aria-current="page"]'), side = own?.closest('.side');
  if (side) side.scrollTop = own.offsetTop - 120;
}

for (const a of document.querySelectorAll('.files a')) a.download = '';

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

const frames = [...document.querySelectorAll('.live iframe')];
const left = (frame, to) => { frame.closest('figure').querySelector('.left').textContent = to; };
addEventListener('message', e => {
  const frame = frames.find(f => f.contentWindow === e.source), { high, to } = e.data?.example ?? {};
  if (!frame) return;
  if (high) frame.height = Math.max(high, 48);
  if (to) left(frame, `It left the page for ${to}`);
});
for (const frame of frames) {
  const src = frame.getAttribute('src');
  let loads = 0;
  frame.addEventListener('load', () => { if ((loads += 1) % 2 === 0) { left(frame, 'It left the page'); frame.src = src; } });
}

const row = document.querySelector('#played[data-links]');
if (row?.shadowRoot) for (const item of row.shadowRoot.children) if (item.firstElementChild) item.firstElementChild.inert = true;
return {  };
})();
}
