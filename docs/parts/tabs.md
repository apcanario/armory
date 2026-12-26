[Navigation](../index.md#navigation)

# Tabs

Stable

Two or more views of the same thing, one at a time, in one place of the page.

## Use it when

- Groups of settings change one thing, and that thing stays in sight while a person goes from group to group (Seen in [rstr src/app/App.tsx](https://github.com/apcanario/rstr/blob/652497f/src/app/App.tsx): ADV_TABS, and the tablist under the panel and the poster)
- One panel shows the settings of one voice at a time (Seen in [rdr index.html](https://github.com/apcanario/rdr/blob/db0bd61/index.html): #tabsL, five tabs with one #panel)
- A small app has two or three main views of equal weight, with no address of their own (Seen in [ram www/index.html](https://github.com/apcanario/ram/blob/88dd6d4/www/index.html): the tablist "ram" and its three tabpanels)

## Not when

- All panels can be closed, and a person sees the things first and then opens one
  
  **Then: [Tiles](../parts/tiles.md)**. One tab is always chosen, and its panel always shows.
- Each view is a page with its own address
  
  **Then: [Link](../parts/link.md)**. The library never changes the address; a row of links in a nav does.
- It sets a value and shows no panel
  
  **Then: [Choice](../parts/choice.md)**. One of many with no panel is a radio group.
- The views are steps that come in an order
  
  **Then: [Pager](../parts/pager.md)**. Tabs say that any order is right.
- One block opens and closes
  
  **Then: [Disclosure](../parts/disclosure.md)**. Tabs always show one panel.
- The names do not fit in one row at 320 px
  
  **Then: [Select](../parts/select.md)**. The part has no way to scroll or fold a row, so words are cut.
- The names are headings of one long page
  
  **Then: [Contents](../parts/contents.md)**. All of the text stays there, and the list goes along with the scroll.

**Other parts send you here when**

- A tap changes the panel under it (Rather than [Button](button.md): the panel then has the name of its tab, and the keyboard stops one time at the row)
- A panel under it changes with it (Rather than [Choice](choice.md): with tabs a screen reader hears that there is a panel, and its name)
- Each choice shows another view of the same thing (Rather than [Facets](facets.md): a filter takes things away; it does not change what one sees of them)
- One of the groups is seen at a time (Rather than [Filter rail](filter-rail.md): here several are on together)
- One place is shown at a time (Rather than [Contents](contents.md): a scroll has nothing to follow then; for a text with an order take a reader)
- It goes between views of one thing in one place (Rather than [Link](link.md): the views have no address)
- There are two to five views, each has a name, and any order is right (Rather than [Pager](pager.md): then all names are in sight, and a person goes to the one that they want with one tap)
- One of some panels always shows (Rather than [Disclosure](disclosure.md): here all can be closed, and an open one pushes the next heading down)
- It has some groups, and a person goes back and forth between them and the page (Rather than [Sheet](sheet.md): a panel that stays in the page needs no opening and closing)
- One panel must always show (Rather than [Tiles](tiles.md): here a second tap closes it, and then nothing is open)
- There are three worlds or more (Rather than [Sphere swap](sphere-swap.md): one corner holds one ball. Tabs name all of them)
- One of the two has no links and no groups (Rather than [Sphere swap](sphere-swap.md): only a ball can wait as a small ball)
- The parts have no order (Rather than [Reader](reader.md): a reader says next and previous)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Three views

**Good.** Equal views of one plan, short names.

tabs.views.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="tabs" data-el="tabs" aria-label="Plan">
<button type="button" data-el="tab" value="day" aria-controls="plan-day" aria-selected="true">Day</button>
<button type="button" data-el="tab" value="week" aria-controls="plan-week">Week</button>
<button type="button" data-el="tab" value="year" aria-controls="plan-year">Year</button>
</div>
<div data-el="panel" id="plan-day"><h3 data-el="title">Thu 24 Dec</h3><p data-el="text">Stretch, write, run.</p></div>
<div data-el="panel" id="plan-week" hidden><h3 data-el="title">Week 52</h3><p data-el="text">Three days are free.</p></div>
<div data-el="panel" id="plan-year" hidden><h3 data-el="title">2027</h3><p data-el="text">Two trips and one race.</p></div>

<script type="module">
import './lib/tabs.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

### Tabs as a menu

**Not so.** Each tab opens another page: these are links.

tabs.bad-menu.html:

```html
<div data-part="tabs" data-el="tabs" aria-label="Site">
<button type="button" data-el="tab" value="/work/" aria-controls="page" aria-selected="true">Work</button>
<button type="button" data-el="tab" value="/about/" aria-controls="page">About</button>
<button type="button" data-el="tab" value="/contact/" aria-controls="page">Contact</button>
</div>
<div data-el="panel" id="page"><h3 data-el="title">Loading</h3><p data-el="text">The next page comes.</p></div>

<script type="module">
import './lib/tabs.js';
import { mount } from './lib/core.js';

// the tab leaves the page. A link does that with no script, and opens in a new window too
document.querySelector('[data-part="tabs"]').addEventListener('partchange', e => location.assign(e.detail.value));
mount(document);
</script>
```

**The markup alone, with no script**

tabs.html:

```html
<div data-part="tabs" data-el="tabs" aria-label="Views">
<button type="button" data-el="tab" value="day" aria-controls="view-day" aria-selected="true">Day</button>
<button type="button" data-el="tab" value="week" aria-controls="view-week">Week</button>
<button type="button" data-el="tab" value="year" aria-controls="view-year">Year</button>
</div>
<div data-el="panel" id="view-day"><h3 data-el="title">Thu 24 Dec</h3><p data-el="text">Stretch, write, run.</p></div>
<div data-el="panel" id="view-week" hidden><h3 data-el="title">Week 52</h3><p data-el="text">Three days are free.</p></div>
<div data-el="panel" id="view-year" hidden><h3 data-el="title">2027</h3><p data-el="text">Two trips and one race.</p></div>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py tabs --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`tabs.js`](../try/lib/tabs.js)
- [`lib.css`](../try/lib/lib.css)

Then put an example into an empty page beside `lib/`, and serve the folder: `python3 -m http.server`. A browser loads no module from a file that is opened by itself. “Copy a whole page”, under the live part, has this page round the example already.

index.html:

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A page</title>
</head>
<body>
<!-- the example -->
</body>
</html>
```

## Your app gives

- A name for the group (`aria-label`)
- For each tab the id of its panel (`aria-controls`); tabs can share one panel
- Which tab is chosen at the start (`aria-selected`), and hidden on each panel that is not its own
- What is in a panel: the library never loads it. An app that fills it late does so in its listener of `partchange`

## Words

- One or two words for a tab, a noun and no verb
- No number in the name: write the count in the panel

## Keys and access

| Key | What it does |
|---|---|
| `Left, Right` | the next tab, round the end, and its panel |
| `Home, End` | the first and the last tab |
| `Tab` | one stop for all tabs |

- The keyboard stops one time at the group, and a move to a tab shows its panel at once
- The panel has the name of its tab
- An app that draws the state itself (`data-controlled`) also writes the roles; the library still moves the focus

## What it is made of

### Elements

- **tabs**: any element; it is the part, named by `aria-label`
- **tab**: a button, 2 or more, with `aria-controls="<id of a panel>"`
- **panel**: any element with that id, in the same root, not in the part. Tabs can share one

#### Order

- **tab**: left to right. Over the panel or under it: that is the look's own

### States

- **rest**: as it is
- **hover**: `tab:hover`
- **focus**: `tab:focus-visible`
- **pressed**: `tab:active`
- **chosen**: `tab[aria-selected="true"]`
- **disabled**: `tab:disabled`
- **panel off**: `panel[hidden]`

### Events

- **`partchange`**: {value, on, item}, before the change. `preventDefault()` leaves the state to the app

### Rules

#### The library never

- draws or moves a line under a tab
- loads the content of a panel
- changes the address

#### The library writes

- role tablist, tab, tabpanel
- `aria-selected`
- tabindex on the tabs
- `aria-labelledby` and hidden on the panels

#### When your app draws the state (data-controlled)

the app writes the roles, `aria-selected`, tabindex, and which panel is hidden

#### A look draws

- each state above in each mode; chosen differs in more than its colour
- the panel
- a focus mark with 3:1 against the ground
- a hit area of 44 by 44 px or more
- text at 4.5:1
- no motion with prefers-reduced-motion other than opacity

## Limits

- Before the script runs the tabs are buttons with no role
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: stable
- **Since**: [`361cd11`](https://github.com/apcanario/toolkit/commit/361cd11), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Choice](../parts/choice.md), [Pager](../parts/pager.md), [Disclosure](../parts/disclosure.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
