{
  const data = {"lib":"[hidden] { display: none !important; }\n:where(html:has([data-part=\"sheet\"]:modal)) { overflow: hidden; }\n:where(input:not([type=\"range\"], [type=\"checkbox\"], [type=\"radio\"]), textarea, select) { font-size: max(16px, 1em); }\n[data-part=\"search\"] input::-webkit-search-cancel-button { display: none; }\n:where([data-part=\"table\"]) { overflow: auto; max-width: 100%; }\n:where([data-part=\"table\"] table) { width: 100%; border-collapse: separate; border-spacing: 0; }\n:where([data-part=\"table\"]) :where(th, td) { text-align: start; white-space: nowrap; }\n:where([data-part=\"table\"]) :where(th, td)[data-number] { text-align: end; font-variant-numeric: tabular-nums; }\n:where([data-part=\"table\"] caption) { position: sticky; inset-inline-start: 0; width: max-content; text-align: start; }\n:where([data-part=\"table\"] thead th) { position: sticky; top: 0; z-index: 1; }\n:where([data-part=\"table\"] tr > :first-child) { position: sticky; inset-inline-start: 0; }\n:where([data-part=\"table\"] thead tr > :first-child) { z-index: 2; }","frame":":host { all: initial; display: block; }\n[data-grid] { display: grid; height: 100%; gap: 4px 12px; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: 230px 214px 214px 214px 214px 214px; }\n[data-item]:where(:not(button)) { display: grid; grid-template: minmax(0, 1fr) 24px / minmax(0, 1fr); gap: 6px; min-width: 0; min-height: 0; contain: size; content-visibility: auto; }\n[data-cell] { all: initial; forced-color-adjust: none; print-color-adjust: exact; -webkit-print-color-adjust: exact; display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); min-width: 0; min-height: 0; }\n[data-cell] > [data-part=\"toast\"] { order: 1; }\n[data-form] { display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); grid-template-rows: 366px 366px 220px 158px 180px 180px 236px 266px 222px 266px 366px 320px; }\n:host([data-mode=\"dark\"]) [data-cell] [type=\"date\"] { color-scheme: dark; }\n:host([data-mode=\"light\"]) [data-cell] { color-scheme: light; }\n@media (min-width: 720px) { [data-form] { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: 394px 220px 180px 266px 266px 366px; } }\n@media (min-width: 1000px) { [data-form] { grid-template: \"a b c\" 220px \"a b d\" 158px / minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr); } [data-form] > [data-item] { grid-area: auto; } [data-form] > :nth-child(-n+2) { grid-row: 1 / 3; } [data-form] { grid-auto-rows: 236px 266px 366px; } [data-form] > [data-item=\"table\"] { grid-column: span 2; } }\n[data-board] { display: block; }\n[data-board-group] { display: block; }\n[data-board-name] { min-height: 82px; } [data-board-group=\"actions\"] > [data-board-name] { min-height: 44px; }\n[data-board-tiles] { display: grid; gap: 8px 12px; grid-template-columns: repeat(2, minmax(0, 1fr)); }\n[data-board-tiles] > [data-item] { grid-area: auto; min-height: 230px; }\n[data-board-tiles] > :is([data-board-plain], [data-board-wide]) { grid-column: 1 / -1; }\n[data-board-tiles] > :is([data-item=\"text-field\"], [data-item=\"typed-fields\"], [data-item=\"alert\"]) { min-height: 366px; } [data-board-tiles] > [data-item=\"fixed-fields\"] { min-height: 232px; } [data-board-tiles] > [data-item=\"form-buttons\"] { min-height: 172px; } [data-board-tiles] > [data-item=\"card\"] { min-height: 244px; }\n[data-board-tiles] > :is([data-item=\"select\"], [data-item=\"search\"]) { min-height: 180px; } [data-board-tiles] > [data-item=\"danger\"] { min-height: 236px; } [data-board-tiles] > :is([data-item=\"checkbox\"], [data-item=\"link\"]) { min-height: 266px; } [data-board-tiles] > [data-item=\"radio\"] { min-height: 222px; } [data-board-tiles] > [data-item=\"table\"] { min-height: 320px; }\n@media (prefers-reduced-motion: reduce) { [data-board-tiles] > :is([data-item=\"text-field\"], [data-item=\"typed-fields\"], [data-item=\"fixed-fields\"], [data-item=\"checkbox\"], [data-item=\"radio\"]) :is(input, textarea) { will-change: transform; } }\n@media (max-width: 359px) { [data-board-tiles] { grid-template-columns: minmax(0, 1fr); } }\n@media (min-width: 720px) {\n[data-board-tiles] { gap: 12px 16px; } [data-board-tiles] > :is([data-board-plain], [data-board-wide]) { grid-column: auto; }\n[data-board-tiles] > :is([data-item=\"text-field\"], [data-item=\"typed-fields\"]) { min-height: 394px; } [data-board-tiles] > [data-item=\"table\"] { min-height: 366px; }\n}\n@media (min-width: 1000px) { [data-board-tiles] { grid-template-columns: repeat(auto-fill, minmax(288px, 1fr)); } }\n@media (max-width: 359px) { [data-grid] { grid-template-columns: minmax(0, 1fr); grid-template-rows: 230px; grid-auto-rows: 214px; } }\n@media (min-width: 720px) {\n[data-grid] { gap: 8px 16px; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: 226px repeat(3, minmax(210px, 1fr)); }\n}\n@media (min-width: 1000px) {\n[data-grid] { grid-template-areas: \"button choice switch slider slider\" \"tabs tabs sheet disclosure pager\" \"field card sheet row toast\"; grid-template-rows: minmax(226px, 1.1fr) minmax(204px, 1fr) minmax(204px, 1fr); grid-template-columns: repeat(5, minmax(0, 1fr)); }\n[data-grid] > [data-item] { grid-area: var(--item); }\n}\n@media (min-width: 1700px) {\n[data-grid] { gap: 12px 20px; grid-template-areas: \"button choice switch slider slider tabs\" \"sheet disclosure disclosure pager field field\" \"sheet card card row row toast\"; grid-template-rows: minmax(226px, 1fr) minmax(214px, 1fr) minmax(214px, 1fr); grid-template-columns: repeat(6, minmax(0, 1fr)); }\n}\n[data-item=\"button\"]{--item:button}[data-item=\"choice\"]{--item:choice}[data-item=\"switch\"]{--item:switch}[data-item=\"slider\"]{--item:slider}[data-item=\"tabs\"]{--item:tabs}[data-item=\"sheet\"]{--item:sheet}[data-item=\"disclosure\"]{--item:disclosure}[data-item=\"pager\"]{--item:pager}[data-item=\"field\"]{--item:field}[data-item=\"card\"]{--item:card}[data-item=\"row\"]{--item:row}[data-item=\"toast\"]{--item:toast}:where([data-part=\"slider\"]){--at:0.7}[data-grid]{display:block!important}[data-grid]>[data-item]{display:block!important;height:100%;contain:none!important;content-visibility:visible!important}[data-cell]{height:100%}[data-cell=\"drawer\"]{contain:layout paint}","fronts":{"minimal":{"name":"minimal","new":{"modes":[],"parts":[]},"invented":true},"esc":{"name":"esc","new":{"modes":["light"],"parts":["switch","pager","field","row","toast"]}},"ram":{"name":"ram","new":{"modes":["dark"],"parts":["switch","slider"]}},"wado":{"name":"wado","new":{"modes":[],"parts":["switch","slider","tabs","pager","toast"]}},"rdr":{"name":"rdr","new":{"modes":["light"],"parts":["switch","sheet","disclosure","field","row","toast"]}},"academy":{"name":"academy","new":{"modes":[],"parts":["choice","switch","slider","field","toast"]}},"rstr":{"name":"rstr","new":{"modes":["light"],"parts":["disclosure","row","toast"]}},"rlx":{"name":"rlx","new":{"modes":[],"parts":["button","choice","switch","slider","tabs","sheet","disclosure","pager","field","card","row","toast"]}},"grv":{"name":"grv","new":{"modes":["dark"],"parts":["disclosure","row","toast"]}},"portfolio":{"name":"portfolio","new":{"modes":[],"parts":["choice","switch","slider","sheet","field","toast"]}},"rcl":{"name":"rcl","new":{"modes":[],"parts":["slider","toast"]}},"fantasy":{"name":"fantasy","new":{"modes":[],"parts":[]},"invented":true},"scifi":{"name":"scifi","new":{"modes":[],"parts":[]},"invented":true},"eightbit":{"name":"eightbit","new":{"modes":[],"parts":[]},"invented":true},"tube":{"name":"tube","new":{"modes":[],"parts":[]},"invented":true}}}, base = new URL('../looks/', document.currentScript.src), live = document.getElementById('live');
  const names = [...live.querySelectorAll('.played-cap')].map(cap => cap.slot);
  if (names.length) data.played.bare = Object.fromEntries(names.map(name => [name, data.played.bare[name]])); else delete data.played;
  document.head.append(Object.assign(document.createElement('script'), { type: 'application/json', id: 'fronts', textContent: JSON.stringify(data) }));

  const KEY = 'library look', kept = (() => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } })();
  if (data.fronts[kept?.theme] && !new URLSearchParams(location.search).has('theme')) try { history.replaceState(null, '', `?${new URLSearchParams(kept)}${location.hash}`); } catch { /* a page with no address of its own */ }

  const get = async (path, as) => { const r = await fetch(new URL(path, base)); if (!r.ok) throw new Error(`${path}: ${r.status}`); return r[as](); };
  const came = (tag, more) => new Promise((done, no) => { document.head.append(Object.assign(document.createElement(tag), more, { onload: done, onerror() { this.remove(); no(new Error(more.href ?? more.src)); } })); });
  const faces = name => { const { href } = new URL(`${name}/page.css`, base); return [...document.querySelectorAll('link[rel="stylesheet"]')].some(link => link.href === href) ? null : came('link', { rel: 'stylesheet', href }); };
  const line = document.getElementById('look-line'), bar = document.getElementById('themes');
  globalThis.switchboard = {
    async load(name) {
      const [css, look] = await Promise.all([get(`${name}/${live.dataset.css ?? 'look'}.css`, 'text'), get(`${name}/${live.dataset.page}.json`, 'json'), faces(name)]);
      if (names.length && !globalThis.switchboardLooks?.[name]) await came('script', { src: new URL(`${name}/instruments.js`, base).href });
      return { css, ...look };
    },
    shown({ theme, mode }) {
      const look = data.fronts[theme], chip = bar.querySelector(`[value="${theme}"]`);
      const text = look.invented ? 'A playground look, yours to take' : 'The look of an app, yours to take';
      if (line.textContent !== text) line.textContent = text;
      try { sessionStorage.setItem(KEY, JSON.stringify({ theme, mode })); } catch { /* private: the look stays for this page */ }
      if (chip && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: chip.getBoundingClientRect().left - bar.getBoundingClientRect().left + bar.scrollLeft - (bar.clientWidth - chip.offsetWidth) / 2 });
    },
  };
}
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
const $contents = (() => {
const { all, define, isControlled, send, set } = $core;

const PART = 'contents', SLACK = 40; // px: a place that is this near under the line is read already
const following = new Set(), roots = new WeakSet();
const linksOf = el => all(el, '[data-el="link"]');
function placeOf(link, root) {
  const name = link.getAttribute('href')?.slice(1) ?? '';
  try { return root.getElementById(name) ?? root.getElementById(decodeURIComponent(name)); } catch { return null; }
}

function mark(el) {
  linksOf(el).forEach((link, i) => {
    if (i + 1 === +el.dataset.at) set(link, 'aria-current', el.dataset.current ?? 'true'); else if (link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
  });
}
function paneOf(place) {
  for (let at = place?.parentElement; at && at !== document.body; at = at.parentElement) if (at.scrollHeight > at.clientHeight && /auto|scroll/.test(getComputedStyle(at).overflowY)) return at;
  return null;
}
function read(el, root) {
  const over = root.getElementById(el.dataset.under ?? '') ?? el.closest('[data-el="bar"]'), places = linksOf(el).map(link => placeOf(link, root)), pane = paneOf(places.find(Boolean));
  const box = pane?.getBoundingClientRect(), line = el.dataset.line ? (box?.top ?? 0) + (box?.height ?? innerHeight) * parseFloat(el.dataset.line) / 100 : Math.max(0, over?.getBoundingClientRect().bottom ?? 0, box?.top ?? 0) + SLACK;
  let at = 0;
  places.forEach((place, i) => {
    if (place?.getClientRects().length) at = place.getBoundingClientRect().top <= line ? i + 1 : at || 1;
  });
  return at;
}
function follow(root) {
  for (const el of following) {
    if (!el.isConnected || !el.hasAttribute('data-follow')) { following.delete(el); continue; }
    if (el.getRootNode() !== root) continue;
    const at = read(el, root);
    if (at && at !== +el.dataset.at && send(el, { at, link: linksOf(el)[at - 1], by: 'scroll' })) { el.dataset.at = at; mark(el); }
  }
}
function hear(root) {
  if (roots.has(root)) return;
  roots.add(root);
  root.addEventListener('scroll', e => { if (e.target !== root && following.size) follow(root); }, { capture: true, passive: true });
}

define(PART, {
  sync(el, root = el.getRootNode()) {
    if (el.hasAttribute('data-follow') && !isControlled(el)) {
      if (!following.has(el)) { following.add(el); hear(root); }
      if (!el.hasAttribute('data-at')) el.dataset.at = read(el, root) || 1;
    } else following.delete(el);
    if (el.hasAttribute('data-at')) mark(el);
  },
  on: { scroll(e, root) { if (following.size) follow(root); } },
});
return { placeOf };
})();
const $reader = (() => {
const { placeOf } = $contents;
const { all, define, isSeen, named, partOf, send, set, sync, write } = $core;

const PART = 'reader', STEP = '[data-el="step"]';
const drawn = new WeakMap(); // reader -> the place, the whole and the count that it shows: what a link opened after the last step stays open until one of them changes
let hand = false; // the last press was of a finger or a mouse: Space scrolls the page then, and does not open the list
const stepsOf = el => all(el, STEP).filter(step => step.parentElement.closest('[data-part]') === el), isWhole = el => el.hasAttribute('data-whole');
const stepOf = (el, target) => stepsOf(el).find(step => step.contains(target));
const shut = el => { const menu = named(el, 'menu'); if (menu?.open) menu.open = false; };

function head(el) {
  const at = +el.dataset.at, step = stepsOf(el)[at - 1];
  if (at > 1 || isWhole(el)) return (named(step, 'head') ?? step).scrollIntoView();
  let pane = step.parentElement;
  while (pane && pane !== document.body && !(pane.scrollHeight > pane.clientHeight && /auto|scroll/.test(getComputedStyle(pane).overflowY))) pane = pane.parentElement;
  (pane && pane !== document.body ? pane : window).scrollTo(0, 0);
  if (el.hasAttribute('data-top')) return;
  const top = (named(step, 'head') ?? step).getBoundingClientRect().top;
  if (top > (pane && pane !== document.body ? pane.getBoundingClientRect().bottom : innerHeight)) (named(step, 'head') ?? step).scrollIntoView();
}
function lost(el) {
  const at = /** @type {any} */ (el.getRootNode()).activeElement;
  return !!at && at !== document.body && !isSeen(at);
}
function follow(el, step) {
  const at = step && named(step, 'head');
  if (at?.hasAttribute('tabindex') && lost(el)) at.focus({ preventScroll: true });
}
function move(el, to, by) {
  const count = stepsOf(el).length, at = Math.min(Math.max(to, 1), count);
  if (at !== +el.dataset.at && !send(el, { at, count, by })) return false;
  el.dataset.at = at;
  drawn.delete(el);
  sync(el);
  return true;
}
function turnWhole(el, on) {
  if (!send(el, { whole: on, at: +el.dataset.at })) return false;
  el.toggleAttribute('data-whole', on);
  shut(el);
  sync(el);
  if (!hand && lost(el)) named(el, 'menu')?.querySelector('summary')?.focus({ preventScroll: true });
  if (!on || +el.dataset.at > 1) head(el);
  return true;
}
function reveal(target) {
  const el = target.closest(`[data-part="${PART}"]`), step = el && stepOf(el, target);
  if (el && step && !isWhole(el)) { const at = stepsOf(el).indexOf(step) + 1; if (at && at !== +el.dataset.at && !move(el, at, 'link')) return; }
  if (el && target.closest('[data-el="end"]')) el.setAttribute('data-end', '');
  for (let round = target.closest('details'); round; round = round.parentElement?.closest('details')) round.open = true;
  if (el) { shut(el); follow(el, step); }
  target.scrollIntoView();
}

define(PART, {
  sync(el) {
    const steps = stepsOf(el), count = steps.length;
    if (!count) return;
    const at = Math.min(Math.max(Math.trunc(el.dataset.at) || 1, 1), count), whole = isWhole(el), contents = el.querySelector('[data-part="contents"]');
    set(el, 'data-at', at);
    set(el, 'data-count', count);
    steps.forEach((step, i) => step.toggleAttribute('data-on', whole || i + 1 === at));
    if (contents) { set(contents, 'data-at', at); contents.toggleAttribute('data-follow', whole); sync(contents); }
    const link = contents && all(contents, '[data-el="link"]')[at - 1];
    write(named(el, 'number'), String(at));
    if (link) write(named(el, 'title'), (named(link, 'words') ?? link).textContent);
    for (const bar of all(el, '[data-el="progress"]')) { const share = (at / count).toFixed(4); if (bar.style.getPropertyValue('--at') !== share) bar.style.setProperty('--at', share); }
    const button = named(el, 'whole'), now = `${at} ${whole} ${count}`;
    if (button) set(button, 'aria-pressed', whole);
    if (drawn.get(el) !== now) { drawn.set(el, now); el.toggleAttribute('data-end', whole || at === count); }
  },
  on: {
    pointerdown() { hand = true; },
    keydown() { hand = false; },
    click(e, root) {
      for (const menu of all(root, `[data-part="${PART}"] [data-el="menu"][open]`)) if (!menu.contains(e.target) && !menu.closest('[hidden]')) menu.open = false;
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="#"]'), el = link && partOf(e, PART), target = el && placeOf(link, root);
      if (!target || !el.contains(target)) return;
      e.preventDefault();
      const at = link.dataset.el === 'link' ? stepsOf(el).indexOf(stepOf(el, target)) + 1 : 0;
      if (!at || isWhole(el)) return reveal(target);
      shut(el);
      if (move(el, at, 'link')) { follow(el, stepsOf(el)[at - 1]); head(el); }
    },
    partchange(e) {
      const el = partOf(e, PART), { on, at } = e.detail ?? {};
      if (!el || el === e.target || e.defaultPrevented) return;
      if (e.target.dataset.el === 'whole' && typeof on === 'boolean') { if (!turnWhole(el, on)) e.preventDefault(); }
      else if (e.target.dataset.part === 'contents' && e.detail.by === 'scroll' && !move(el, at, 'scroll')) e.preventDefault();
    },
  },
});
return { reveal };
})();
const $drawer = (() => {
const { all, define, give, isControlled, isSeen, named, partOf, send, set, within } = $core;

const PART = 'drawer', OPEN = `[data-part="${PART}"][data-open]`;
const heard = new WeakMap(); // root -> the media queries that it hears
const used = new WeakMap(); // drawer -> the opener that a person used
const held = new WeakMap(); // drawer -> the page behind it that it holds inert
const holders = new WeakMap(); // that page -> the open drawers that hold it. One that the app made inert has none, and stays so
const isSide = el => !!el.dataset.side && matchMedia(el.dataset.side).matches;
const headOf = group => named(group, 'head'), isUnfolded = group => headOf(group)?.getAttribute('aria-expanded') === 'true';
const of = (root, name, el) => all(root, `[data-${name}="${CSS.escape(el.id)}"]`);
const listens = () => {};

function hold(el, page) {
  const was = held.get(el);
  if (was === page) return;
  if (was) {
    held.delete(el);
    holders.get(was).delete(el);
    if (![...holders.get(was)].some(other => other.isConnected)) { holders.delete(was); was.inert = false; }
  }
  if (!page || page.inert && !holders.has(page)) return;
  holders.set(page, (holders.get(page) ?? new Set()).add(el));
  held.set(el, page);
  page.inert = true;
}
function draw(el, root, open) {
  el.toggleAttribute('data-open', open);
  for (const scrim of of(root, 'scrim', el)) { scrim.toggleAttribute('data-open', open); scrim.addEventListener('click', listens); }
  for (const opener of of(root, 'drawer', el)) set(opener, 'aria-expanded', open);
  set(el, 'aria-hidden', !open && !isSide(el));
  hold(el, open && !isSide(el) ? root.getElementById(el.dataset.behind ?? '') : null);
}
function open(el, root) {
  if (!send(el, { open: true, group: null })) return;
  draw(el, root, true);
  all(el, '[aria-current]').filter(item => !item.closest('[hidden]')).pop()?.scrollIntoView({ block: 'center' });
  named(el, 'close')?.focus();
}
function shut(el) {
  if (!el.hasAttribute('data-open') || !send(el, { open: false, group: null })) return false;
  draw(el, el.getRootNode(), false);
  return true;
}
const back = (el, root) => { if (shut(el)) [used.get(el), ...of(root, 'drawer', el)].find(opener => opener?.isConnected && isSeen(opener))?.focus({ preventScroll: true }); };
const others = group => { const set_ = group.closest('[data-accordion]'); return set_ ? all(set_, '[data-el="group"]').filter(other => !other.contains(group) && isUnfolded(other)) : []; };
function unfold(group) {
  for (const other of others(group)) set(headOf(other), 'aria-expanded', false);
  set(headOf(group), 'aria-expanded', true);
}

define(PART, {
  sync(el, root = el.getRootNode()) {
    const media = el.dataset.side, known = heard.get(root) ?? heard.set(root, new Set()).get(root);
    if (media && !known.has(media)) { known.add(media); matchMedia(media).addEventListener('change', () => { for (const one of all(root, `[data-part="${PART}"]`)) if (one.dataset.side === media && !shut(one) && !isControlled(one)) draw(one, root, one.hasAttribute('data-open')); }); }
    if (isSide(el) && el.hasAttribute('data-open')) shut(el);
    draw(el, root, el.hasAttribute('data-open'));
    for (const group of all(el, '[data-el="group"]')) if (headOf(group)) give(headOf(group), 'aria-expanded', false);
    for (const one of within(el, '[data-accordion]')) all(one, '[data-el="group"]').filter(isUnfolded).slice(1).forEach(group => set(headOf(group), 'aria-expanded', false));
  },
  opens(el, root) {
    for (const at of within(el, '[data-drawer], [data-scrim]')) { const one = root.getElementById(at.dataset.drawer ?? at.dataset.scrim); if (one && !isControlled(one)) draw(one, root, one.hasAttribute('data-open')); }
  },
  on: {
    click(e, root) {
      const at = e.target.closest?.('[data-drawer], [data-scrim]');
      if (at) {
        const el = root.getElementById(at.dataset.drawer ?? at.dataset.scrim);
        if (!el) { at.removeAttribute('data-open'); if (at.dataset.drawer) set(at, 'aria-expanded', false); return; }
        if (el.dataset.part !== PART) return;
        if (!at.dataset.drawer || el.hasAttribute('data-open')) return back(el, root);
        used.set(el, at);
        return open(el, root);
      }
      const el = partOf(e, PART), head = el && e.target.closest('[data-el="head"]'), group = head?.closest('[data-el="group"]');
      if (!el) return;
      if (e.target.closest('[data-el="close"]')) return back(el, root);
      if (group && headOf(group) === head) {
        const on = !isUnfolded(group), closes = on ? others(group) : [];
        if (send(el, { open: on, group, closes })) on ? unfold(group) : set(head, 'aria-expanded', false);
      } else if (!e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.target.closest('a[href]')) shut(el);
    },
    keydown(e, root) {
      if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('dialog:modal') && !root.querySelector('dialog:modal')) for (const el of all(root, OPEN)) { e.preventDefault(); back(el, root); }
    },
  },
});
return { shut, unfold };
})();
const $continue = (() => {
const { define, named, set } = $core;

function resume(el, place) {
  const link = named(el, 'link'), start = named(el, 'start'), words = named(el, 'words');
  if (place) {
    set(link, 'href', place.href);
    if (words && words.textContent !== place.words) words.textContent = place.words;
  }
  link.hidden = !place;
  if (start) start.hidden = !!place;
}

define('continue', {});
return { resume };
})();
const $wide = (() => {
const { define, give, isControlled, named, set } = $core;

const PART = 'wide', AIR = 12; // px of the empty margin that stay in view before the drawing
const seen = new WeakSet(), stops = new WeakSet(); // the frames that are heard; those that this file made a stop for the keyboard
const cueOf = el => el.nextElementSibling?.dataset.el === 'cue' ? el.nextElementSibling : null;

function edges(el) {
  const rest = el.scrollWidth - el.clientWidth, x = el.scrollLeft + (getComputedStyle(el).direction === 'rtl' ? rest : 0);
  const left = x > (+el.dataset.begin || 0) + 1, right = x < rest - 1, more = (left ? 'l' : '') + (right ? 'r' : '');
  if (more) set(el, 'data-more', more); else if (el.hasAttribute('data-more')) el.removeAttribute('data-more');
}
function begin(el) {
  const drawing = named(el, 'drawing');
  if (!drawing || el.hasAttribute('data-begin')) return;
  const width = drawing.getBoundingClientRect().width, from = Math.max(0, (+el.dataset.from || 0) * width - AIR);
  el.scrollLeft = Math.max(from, (+el.dataset.to || 0) * width - el.clientWidth);
  set(el, 'data-begin', from);
}
function measure(el) {
  if (!el.clientWidth) return;
  const more = el.scrollWidth > el.clientWidth + 1, cue = cueOf(el);
  if (cue && cue.hidden === more) cue.hidden = !more;
  if (more && !el.hasAttribute('tabindex') && (el.ariaLabel || el.hasAttribute('aria-labelledby'))) { stops.add(el); set(el, 'tabindex', 0); give(el, 'role', 'region'); }
  else if (!more && stops.delete(el)) el.removeAttribute('tabindex');
  if (more) begin(el);
  edges(el);
}
const sizes = new ResizeObserver(list => { for (const { target } of list) if (!isControlled(target)) measure(target); });

define(PART, {
  sync(el) {
    if (!seen.has(el)) { seen.add(el); el.addEventListener('scroll', () => edges(el), { passive: true }); sizes.observe(el); }
    measure(el);
  },
});
return {  };
})();
const $copy = (() => {
const { define, isOff, named, partOf, send } = $core;

const PART = 'copy', SAID = 1600, HELD = 8000; // ms that the button says it: done, and refused, for then a person has something to do
const shown = new WeakMap(); // button -> what it says now for a while: { words, own: its words at rest, timer }
const waits = new WeakSet(); // the clipboard has not answered yet

function wordsIn(button) {
  const texts = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) { const text = /** @type {Text} */ (texts.currentNode); if (text.data.trim()) return text; }
  return null;
}
function say(el, button, state, words) {
  const text = wordsIn(button), was = shown.get(button);
  clearTimeout(was?.timer);
  if (state) {
    button.dataset.state = state;
    shown.set(button, { words, own: was ? was.own : text?.data, timer: setTimeout(() => say(el, button), state === 'copied' ? SAID : HELD) });
    if (text) text.data = words;
  } else {
    delete button.dataset.state;
    shown.delete(button);
    if (text && text.data === was?.words) text.data = was.own;
  }
  const said = named(el, 'said');
  if (said) said.textContent = words ?? '';
}

define(PART, {
  on: {
    click(e) {
      const el = partOf(e, PART), button = el && e.target.closest('[data-el="button"]'), from = button && named(el, 'text');
      if (!from || isOff(button) || button.dataset.state === 'copied' || waits.has(button)) return;
      const text = from.value ?? from.textContent, [done, refused] = (el.dataset.words ?? 'Copied|Selected: copy it by hand').split('|');
      if (!send(el, { text })) return;
      const late = setTimeout(() => waits.delete(button), HELD), answered = () => { clearTimeout(late); waits.delete(button); };
      const ok = () => { answered(); say(el, button, 'copied', done); };
      const no = () => {
        answered();
        if (from.select) from.select(); else getSelection().selectAllChildren(from);
        say(el, button, 'refused', refused);
      };
      waits.add(button);
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(ok, no); else no();
    },
  },
});
return {  };
})();
const $theme = (() => {
const { define, isOff, partOf, send, set } = $core;

const PART = 'theme', MODES = ['dark', 'light'];
const pageOf = (el, root) => (el.dataset.for && root.getElementById(el.dataset.for)) || document.documentElement;
const bySystem = () => matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

define(PART, {
  sync(el, root = el.getRootNode()) {
    const page = pageOf(el, root), name = el.dataset.attribute;
    if (name && !MODES.includes(page.getAttribute(name))) set(page, name, bySystem());
  },
  on: {
    click(e, root) {
      const el = partOf(e, PART);
      if (!el || isOff(el)) return;
      const page = pageOf(el, root), name = el.dataset.attribute ?? 'data-theme', chosen = page.getAttribute(name), now = MODES.includes(chosen) ? chosen : bySystem();
      const value = now === 'dark' ? 'light' : 'dark';
      if (send(el, { value })) set(page, name, value);
    },
  },
});
return {  };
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
const $board = (() => {
const { mount } = $core;

const FACES = 600, LATE = 10_000, PAUSE = 300, SLOW = 1000, READ = 8000; // ms: how long a look waits for its faces, a person for a look, what is under the grid for a pause; when a slow look is said, and how long words stay
const { lib, frame, fronts, played } = JSON.parse(document.getElementById('fronts').textContent), hook = globalThis.switchboard ?? {};
const page = document.documentElement, host = document.getElementById('grid'), grid = host.shadowRoot, bar = document.getElementById('themes'), items = bar.getElementsByClassName('switch');
const names = Object.keys(fronts), whole = !!grid.querySelector('[data-board]'); // whole: all parts by their groups in this one root (groups() of board_build.py), those of a form too
const asked = new URLSearchParams(location.search);
const sheetOf = css => { const s = new CSSStyleSheet(); s.replaceSync(css); return s; };
const template = html => { const t = document.createElement('template'); t.innerHTML = html; return t; };
const ALWAYS = [lib, frame].map(sheetOf), PLAYED = sheetOf(played?.css ?? '');
const CUT = sheetOf(':host, *, *::before, *::after, *::backdrop { transition: none !important; animation: none !important; }');

const read = text => /^[0-9a-f]{1,4}-?[0-9a-f]{0,4}$/i.test(text ?? '') ? parseInt(text.replace('-', ''), 16) >>> 0 : null, chance = () => crypto.getRandomValues(new Uint32Array(1))[0];
const said = seed => seed.toString(16).toUpperCase().padStart(8, '0').replace(/^(....)/, '$1-'), seeds = [];
let seed = said(read(asked.get('seed')) ?? chance());
const throws = name => !!fronts[name].own?.draw, later = globalThis.requestIdleCallback ?? (f => setTimeout(f, 60));
function throwOf(front) { for (const one of Object.values(front.markup)) front.own.draw(one.content, read(seed)); }
host.dataset.seed = seed;
function another(next, back = false) {
  if (!back) seeds.push(seed);
  seed = now.seed = next;
  for (const at of [host, ...marked()]) at.dataset.seed = seed;
  later(() => { for (const front of Object.values(fronts)) if (front.markup && front.own?.draw) throwOf(front); });
  seedShown();
  stay();
  queueMicrotask(() => { for (const follow of after) follow(false); });
}
const hosts = [];
const marked = () => hosts.flatMap(f => f());
const starts = (root, name) => fronts[name].own?.start(root) ?? (() => {});
function seedShown() {
  const bar = document.getElementById('seed');
  if (!bar) return;
  const on = throws(now.theme);
  page.toggleAttribute('data-throws', on);
  bar.hidden = !on;
  bar.querySelector('output').textContent = `#${seed}`;
  bar.querySelector('[value="back"]').disabled = !seeds.length;
}

const still = grid.querySelector('[data-look]'), dressed = still.dataset.look;
const instruments = played ?? { css: '', bare: {} };
function spread(html, bare) {
  const own = template(html), live = template(bare).content;
  for (const at of ['field', 'lane', 'finger', 'step', 'row', 'channel', 'mark', 'entry', 'sphere'].map(name => `[data-el="${name}"]:not([data-centre])`)) {
    const one = own.content.querySelector(at);
    if (at.includes('"mark"') && one?.closest('[data-el="sphere"]')) continue; // the ring of a ball is one, and comes with its ball
    const many = (at.includes('"step"') && live.querySelector('[data-el="row"]') || live).querySelectorAll(at).length;
    for (let i = 1; one && i < many; i++) one.after(one.cloneNode(true));
    if (!many) one?.remove();
  }
  for (const el of own.content.querySelectorAll('[data-el]')) if (!live.querySelector(`[data-el="${el.dataset.el}"]`)) el.removeAttribute('data-el');
  return own;
}
function take(name, { css, markup, under, instruments: own }) {
  const front = fronts[name];
  front.markup = Object.fromEntries(Object.entries(markup).map(([part, html]) => [part, template(html)]));
  front.under = under;
  front.worn = {};
  const made = new Map(), once = css => made.get(css) ?? made.set(css, sheetOf(css)).get(css);
  for (const [part, { html, css }] of Object.entries(own ?? {})) if (instruments.bare[part]) { front.markup[part] = spread(html, instruments.bare[part]); front.worn[part] = once(css); }
  [front.sheet, front.form] = css.split('/*form*/').map(sheetOf);
  front.own = globalThis.switchboardFronts?.[name];
  if (front.own?.draw) later(() => throwOf(front));
}
for (const name of names) if (fronts[name].markup) take(name, { css: still.textContent, ...fronts[name] });

const within = (ms, promise) => { let late; return Promise.race([promise, new Promise((_, no) => { late = setTimeout(no, ms, new Error('too late')); })]).finally(() => clearTimeout(late)); };
const faces = name => Promise.all([...document.fonts].filter(f => f.family.replace(/["']/g, '').startsWith(`${name}/`)).map(f => f.load().catch(() => {})));
const loads = {};
const load = name => fronts[name].sheet ? Promise.resolve() : loads[name] ??= (async () => {
  const look = await within(LATE, hook.load(name));
  await within(FACES, faces(name)).catch(() => {});
  take(name, look);
})().catch(e => { delete loads[name]; throw e; });
const near = name => { if (fronts[name]) load(name).then(() => warm([name]), () => {}); };

const outer = (root, places) => [root, ...places].flatMap(at => [...at.children]).filter(el => !el.dataset.el && !el.parentElement?.matches('select, table') && !('own' in el.dataset)); // the options and the rows are the app's, and what says so (data-own): no look stamps them
const cellsOf = root => [...root.querySelectorAll('[data-cell]')].map(cell => {
  const live = {};
  for (const el of cell.querySelectorAll('[data-el]')) (live[el.dataset.el] ??= []).push(el);
  return { cell, part: cell.dataset.cell, live, stamped: outer(cell, cell.querySelectorAll('[data-el]')) };
});
const cells = cellsOf(grid);
const move = 'moveBefore' in Element.prototype ? (to, el, before) => to.moveBefore(el, before) : (to, el, before) => to.insertBefore(el, before);

function dress(one, name) {
  const { cell, live, stamped } = one, stamp = fronts[name].markup[one.part].content.cloneNode(true), places = [...stamp.querySelectorAll('[data-el]')], used = {};
  one.stamped = outer(stamp, places);
  cell.append(stamp);
  for (const place of places) {
    const name = place.dataset.el, el = live[name][used[name] = (used[name] ?? -1) + 1];
    el.className = place.className;
    if (!el.matches('dialog, [popover], [data-part="toast"]')) move(place.parentNode, el, place);
    el.append(...place.childNodes);
    place.remove();
  }
  for (const old of stamped) old.remove();
}
const plain = part => whole && !!grid.querySelector(`[data-board-plain] > [data-cell="${part}"]`);
const sheets = (name, form) => [...ALWAYS, fronts[name].sheet, ...form && fronts[name].form ? [fronts[name].form] : []];
const worn = (name, part) => fronts[name].worn?.[part] && [PLAYED, ...sheets(name), fronts[name].worn[part]];
const draws = (name, part) => !fronts[name].markup || !!fronts[name].markup[part];
const invented = name => !!fronts[name].invented;
const scripts = new WeakMap(); // root -> what stops the script of the look in it
const far = new Set(), late = new Set(), OPEN = 'dialog[open], :popover-open';
function overtake(list) {
  if (!list.length) return;
  atOnce(grid);
  for (const one of list) { late.delete(one); dress(one, now.theme); one.cell.style.contentVisibility = ''; }
  scripts.get(grid)?.();
  scripts.set(grid, starts(grid, now.theme));
}
if (whole) {
  const seen = new IntersectionObserver(list => {
    for (const { target, isIntersecting, boundingClientRect } of list) if (isIntersecting || !boundingClientRect.height) far.delete(target); else far.add(target);
    overtake([...late].filter(one => !far.has(one.cell.parentElement)));
  }, { rootMargin: '10% 0px' });
  for (const { cell } of cells) seen.observe(cell.parentElement);
}
function wear(root, cells, name, form) {
  const focus = root.activeElement, caret = focus?.matches('input[type="text"], input[type="password"], input[type="search"], textarea') && [focus.selectionStart, focus.selectionEnd, focus.selectionDirection];
  root.adoptedStyleSheets = [...sheets(name, form), CUT];
  for (const el of [...root.children]) if (el.matches('style, link')) el.remove();
  scripts.get(root)?.();
  const all = whole && root === grid;
  if (all) late.clear();
  for (const one of cells) {
    const { cell, part } = one, has = draws(name, part), wait = all && has && far.has(cell.parentElement) && !(focus && cell.contains(focus)) && !cell.querySelector(OPEN);
    if (all) { cell.parentElement.style.display = has ? '' : 'none'; cell.style.contentVisibility = wait ? 'hidden' : ''; }
    if (wait) late.add(one); else if (has) dress(one, name);
  }
  scripts.set(root, starts(root, name));
  if (focus && root.activeElement !== focus) { focus.focus({ preventScroll: true }); if (caret) focus.setSelectionRange(...caret); }
}
const settled = (root, name, form) => { if (root.adoptedStyleSheets.includes(CUT)) root.adoptedStyleSheets = sheets(name, form); };
function atOnce(root) {
  const put = (...cut) => { root.adoptedStyleSheets = [...root.adoptedStyleSheets.filter(s => s !== CUT), ...cut]; };
  put(CUT);
  requestAnimationFrame(() => setTimeout(put));
}
const lock = root => { for (const sheet of root.querySelectorAll('dialog')) new MutationObserver(() => page.toggleAttribute('data-sheet-open', sheet.open)).observe(sheet, { attributeFilter: ['open'] }); };

const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', picked = {};
const now = { theme: dressed, mode: host.dataset.mode, part: null, seed };
const after = [];
const modeOf = name => { const has = ['light', 'dark'].filter(m => !fronts[name].new.modes.includes(m)); return picked[name] ?? (has.length === 1 ? has[0] : system); };
const address = () => `?${new URLSearchParams({ theme: now.theme, mode: now.mode, ...now.part && { part: now.part }, ...(throws(now.theme) || now.part && Object.keys(fronts).some(throws)) && { seed } })}${location.hash}`;
const stay = () => { try { history.replaceState(history.state, '', address()); } catch { /* a frame with no address of its own */ } };

let turn = 0, rest, below = dressed, fresh = true;
function show(theme, mode = now.part ? now.mode : modeOf(theme)) {
  const front = fronts[theme], other = theme !== now.theme, swap = other || (still.isConnected && !!front.sheet);
  if (fresh && !swap && mode !== host.dataset.mode) atOnce(grid);
  fresh = false;
  host.dataset.mode = page.dataset.mode = mode;
  if (swap) wear(grid, cells, theme, whole);
  Object.assign(now, { theme, mode });
  for (const item of items) item.setAttribute('aria-checked', item.value === theme);
  for (const group of bar.children) { const at = [...group.querySelectorAll('.switch')].findIndex(item => item.value === theme); group.toggleAttribute('data-on', at >= 0); if (at >= 0) group.style.setProperty('--i', at); }
  document.getElementById('mode').setAttribute('aria-pressed', mode === 'dark');
  seedShown();
  stay();
  for (const follow of after) follow(other);
  hook.shown?.({ theme, mode });
  const mine = ++turn;
  requestAnimationFrame(() => setTimeout(() => {
    if (turn !== mine) return;
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(page).getPropertyValue('--ground');
    settled(grid, theme, whole);
  }));
  clearTimeout(rest);
  rest = setTimeout(() => {
    overtake([...late]);
    const under = document.getElementById('under');
    if (under && front.under && below !== theme) { under.innerHTML = front.under; below = theme; }
  }, PAUSE);
}

let wanted = null, words = 0;
function tell(text) {
  clearTimeout(words);
  const said = document.getElementById('said');
  if (said && said.textContent !== text) said.textContent = text;
}
function settle() {
  wanted = null;
  tell('');
  for (const item of items) item.removeAttribute('aria-busy');
}
function want(name, mode) {
  settle();
  if (fronts[name].sheet || name === now.theme) return show(name, mode);
  wanted = name;
  for (const item of items) if (item.value === name) item.setAttribute('aria-busy', 'true');
  words = setTimeout(() => tell(`Loading ${fronts[name].name}`), SLOW);
  load(name).then(() => { if (wanted === name) { settle(); show(name, mode); } }, error => {
    if (wanted !== name) return;
    settle();
    if (!hook.failed?.(name, error)) { tell(`${fronts[name].name} did not load. Try it again.`); words = setTimeout(() => tell(''), READ); }
  });
}

for (const a of bar.querySelectorAll('a')) {
  const item = Object.assign(document.createElement('button'), { className: a.className, type: 'button', value: a.dataset.value });
  item.dataset.el = 'item';
  item.append(...a.childNodes);
  a.replaceWith(item);
}
bar.dataset.part = 'choice';

const first = names.includes(asked.get('theme')) ? asked.get('theme') : names[0];
if (['light', 'dark'].includes(asked.get('mode'))) picked[first] = asked.get('mode');
if (first !== dressed && !fronts[first].sheet) show(dressed);
want(first);
mount(grid);
mount(document);
lock(grid);

bar.addEventListener('partchange', e => { e.preventDefault(); want(e.detail.value); });
bar.addEventListener('click', e => { if (wanted && e.target.closest('.switch')?.value === now.theme) settle(); });
for (const type of ['pointerover', 'pointerdown', 'focusin']) bar.addEventListener(type, e => near(e.target.closest('.switch')?.value));
document.getElementById('seed')?.addEventListener('click', e => { const button = e.target.closest('button'); if (button?.value === 'new') another(said(chance())); else if (button && seeds.length) another(seeds.pop(), true); });
document.getElementById('mode').addEventListener('partchange', e => { e.preventDefault(); picked[now.theme] = e.detail.on ? 'dark' : 'light'; show(now.theme, picked[now.theme]); });
document.addEventListener('keydown', e => {
  const at = e.composedPath()[0], name = names[e.key - 1];
  if (!name || e.ctrlKey || e.metaKey || e.altKey || at.matches?.('input:not([type="range"]), textarea, select, [contenteditable]')) return;
  want(name);
});
const next = e => e.target.closest?.('[data-el="next"]') && names[(names.indexOf(wanted ?? now.theme) + 1) % names.length];
grid.addEventListener('click', e => { const name = next(e); if (name) want(name); });
for (const type of ['pointerover', 'focusin']) grid.addEventListener(type, e => { const name = next(e); if (name) near(name); });
document.addEventListener('touchstart', () => {}, { passive: true });

const drawn = () => new Promise(done => requestAnimationFrame(() => setTimeout(done))), warmed = new Set([dressed]);
async function warm(list) {
  list = list.filter(name => !warmed.has(name) && name !== now.theme);
  if (!list.length || !host.clientWidth) return;
  for (const name of list) warmed.add(name);
  const away = document.createElement('div'), root = away.attachShadow({ mode: 'closed' });
  away.inert = true;
  away.ariaHidden = 'true';
  away.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:9;width:${host.clientWidth}px;height:100%;overflow:hidden;opacity:.001;pointer-events:none`;
  root.append(grid.querySelector('[data-board], [data-grid]').cloneNode(true));
  const copies = cellsOf(root);
  document.body.append(away);
  for (const name of list) {
    away.dataset.mode = modeOf(name);
    root.adoptedStyleSheets = [...sheets(name, whole), CUT];
    for (const one of copies) if (draws(name, one.part)) dress(one, name);
    await drawn();
    await drawn();
  }
  away.remove();
}
const here = names.filter(name => fronts[name].sheet);
Promise.all(here.map(faces)).then(() => warm(here));
load(dressed).then(() => { if (now.theme === dressed && still.isConnected && fronts[dressed].own) { scripts.get(grid)?.(); scripts.set(grid, starts(grid, dressed)); seedShown(); stay(); } if (now.theme === dressed) for (const follow of after) follow(false); }, () => {});
function begun() { requestAnimationFrame(() => requestAnimationFrame(() => { for (const id of ['grid', 'form']) { const root = document.getElementById(id)?.shadowRoot; if (root?.host.getBoundingClientRect()) root.querySelector('[data-begin]')?.remove(); } })); }
if (document.readyState === 'complete') begun(); else addEventListener('load', begun, { once: true });
return { asked, hosts, starts, instruments, load, cellsOf, dress, plain, sheets, worn, draws, invented, wear, settled, atOnce, lock, now, after, address, stay, want };
})();
const $beside = (() => {

const root = document.getElementById('grid').shadowRoot;
let top = 0;
root.addEventListener('click', () => { top = scrollY; }, true);
root.addEventListener('click', e => {
  if (scrollY !== top) scrollTo({ top, behavior: 'instant' });
  const link = e.target.closest?.('a[href]');
  if (!link) return;
  e.preventDefault();
  const way = link.closest('[data-part="continue"]'), place = root.getElementById(link.hash.slice(1)), pane = place?.closest('[data-el="pane"]');
  if (way) { const [last, start] = ['link', 'start'].map(name => way.querySelector(`[data-el="${name}"]`)), other = link === last ? start : last; last.hidden = other === start; start.hidden = !last.hidden; other.focus({ preventScroll: true }); }
  if (pane) { pane.lastElementChild.style.marginBottom = `${pane.clientHeight}px`; pane.scrollTop += place.getBoundingClientRect().top - pane.getBoundingClientRect().top; }
});
root.addEventListener('partchange', e => { if (e.target.dataset.part === 'theme') { e.preventDefault(); document.getElementById('mode').click(); } });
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
