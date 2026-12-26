[Lists and data](../index.md#lists-and-data)

# Grouped list

Trial

Rows under their headings, the first few of each group in view, and one button for each group that brings the older ones.

## Use it when

- Things wait in some groups, and the newest are what a person looks for (Seen in [ram www/js/app.js](https://github.com/apcanario/ram/blob/95a79eb/www/js/app.js): `parkedGroup()`, five rows and "+N older")
- One list in a sheet must stay short (Seen in [ram www/js/app.js](https://github.com/apcanario/ram/blob/95a79eb/www/js/app.js): `lookInParked()`)

## Not when

- Each group must open and close
  
  **Then: [Disclosure](../parts/disclosure.md)**. Here a heading is no button, and the first rows are always in view.
- A person looks for one row by its words
  
  **Then: The native `<input>`**. A search finds it; a button that shows more does not.
- All rows have the same weight
  
  **Then: [Row](../parts/row.md)**. Steps or an index must not hide their end.
- The rows come from a server, page after page
  
  **Then: [Pager](../parts/pager.md)**. The button shows all that is left, one time.

**Other parts send you here when**

- A list is long, and the first lines are always in sight (Rather than [Disclosure](disclosure.md): a closed disclosure shows nothing of the list)
- The list is long and only the newest rows matter (Rather than [Edit list](edit-list.md): this part shows all rows, each with its buttons)
- The list is long, and only the newest lines of each group matter (Rather than [Row](row.md): rows alone are all in sight; that part shows the first of them and a button for the rest)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Two groups that wait

**Good.** The newest two of each are enough on most days.

grouped-list.waiting.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="grouped-list" data-el="grouped-list" data-show="2">
<section data-el="group" data-value="house"><h3 data-el="heading">House</h3><ul data-el="rows"><li data-el="row"><button type="button">Fix the tap</button></li><li data-el="row"><button type="button">Paint the door</button></li><li data-el="row"><button type="button">Oil the hinge</button></li><li data-el="row"><button type="button">Clean the lamp</button></li></ul><button type="button" data-el="more" data-text="+{n} older">+2 older</button></section>
<section data-el="group" data-value="post"><h3 data-el="heading">Post</h3><ul data-el="rows"><li data-el="row"><button type="button">Answer the letter</button></li></ul><button type="button" data-el="more" data-text="+{n} older" hidden>+0 older</button></section>
</div>

<script type="module">
import './lib/grouped-list.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

### The steps of a recipe

**Not so.** A person needs each step: nothing may be hidden.

grouped-list.bad-steps.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="grouped-list" data-el="grouped-list" data-show="2">
<ol data-el="rows"><li data-el="row">Heat the oven</li><li data-el="row">Mix the flour</li><li data-el="row">Bake for an hour</li></ol><button type="button" data-el="more" data-text="{n} more steps">1 more steps</button>
</div>

<script type="module">
import './lib/grouped-list.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

**The markup alone, with no script**

grouped-list.html:

```html
<div data-part="grouped-list" data-el="grouped-list" data-show="2">
<section data-el="group" data-value="house"><h3 data-el="heading">House</h3><ul data-el="rows"><li data-el="row"><button type="button">Fix the tap</button></li><li data-el="row"><button type="button">Paint the door</button></li><li data-el="row"><button type="button">Oil the hinge</button></li><li data-el="row"><button type="button">Clean the lamp</button></li></ul><button type="button" data-el="more" data-text="+{n} older">+2 older</button></section>
<section data-el="group" data-value="post"><h3 data-el="heading">Post</h3><ul data-el="rows"><li data-el="row"><button type="button">Answer the letter</button></li></ul><button type="button" data-el="more" data-text="+{n} older" hidden>+0 older</button></section>
</div>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py grouped-list --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`grouped-list.js`](../try/lib/grouped-list.js)
- [`lib.css`](../try/lib/lib.css)

Then put an example into an empty page beside `lib/`, and serve the folder: `python3 -m http.server`. A browser loads no module from a file that is opened by itself.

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

- The groups and the rows in their order
- The words of the button, with {n} for the number
- With `data-controlled`: the rows, after `partchange`, and a promise in `e.detail.until`

## Words

- The button says how many and what they are: "+2 older"
- A heading is a noun

## Keys and access

| Key | What it does |
|---|---|
| `Enter, Space` | on more: the rows come, and the focus is on the first one that can take it (native) |

- The button goes away when it is used, and the focus goes to the first row that came
- A hidden row is hidden for a screen reader too
- Headings are real headings, so a person can jump from group to group

## What it is made of

### Elements

- **grouped-list**: any element; it is the part. `data-show`: how many rows of a group are in view, 5 when it says nothing
- **group**: optional, 0 or more: any element with `data-value` for the app. With none, the part is the one group
- **heading**: optional: the name of the group
- **rows**: ul or ol
- **row**: li, in the order of the app
- **more**: a button in the group. `data-text="+{n} older"`: its words

### States

- **short**: `more[hidden]`
- **closed**: `:not([data-open])` on the group
- **open**: `[data-open]` on the group: all rows, no button
- **row out of view**: `row[hidden]`
- **focus**: `more:focus-visible`
- **pressed**: `more:active`

### Events

- **`partchange`**: { open: true, value, item (the group), until } before the rows come; `preventDefault()` keeps them away. until: only with `data-controlled`, the promise that ends when the app has drawn the rows

### Rules

#### The library never

- sorts or groups
- loads rows
- closes a group again: an app that wants that takes `data-open` away and calls `sync()`
- counts what is in view

#### The library writes

- hidden on the rows and on more
- `data-open` on the group
- the words of more

#### When your app draws the state (data-controlled)

the app draws the rows that are in view, more and its words: a long list is not in the page before a person asks for it. The library sends `partchange`, and gives the focus to the first new row when `until` ends

#### A look draws

- the heading of a group
- the line between rows, or the space
- more
- a focus mark with 3:1 against the ground
- a hit area of 44 by 44 px or more
- text at 4.5:1

## Limits

- There is no way back to the short list in the part
- Rows that nobody can focus take no focus: then it is lost with the button

## Status

- **State**: trial
- **Since**: [`014954e`](https://github.com/apcanario/toolkit/commit/014954e), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Row](../parts/row.md), [Disclosure](../parts/disclosure.md), [Tick row](../parts/tick-row.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

**Where it comes from**

https://github.com/apcanario/ram at 95a79eb: `www/js/app.js`:672 (parkedGroup), :535 (lookInParked: one list with no groups). Of the library: the focus on the first row that comes

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
