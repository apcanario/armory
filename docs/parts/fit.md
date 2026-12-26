[Layout and overlays](../index.md#layout-and-overlays)

# Fit

Trial

A name of one line that gets smaller until it is in its box, and is cut only at the smallest size that can be read.

## Use it when

- A person types the names, and the tile or button has a fixed place (Seen in [ram www/js/fit.js](https://github.com/apcanario/ram/blob/95a79eb/www/js/fit.js): `fit()`, on tiles, chips and buttons)
- Large type in a narrow column (Seen in [2026-12-23-components.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/2026-12-23-components.md), part 1, "Behaviour with no look of its own": ram, rstr, grv and portfolio have it)

## Not when

- It is a sentence
  
  **Then: Nothing here**. Text breaks into lines; small text in one line is worse to read.
- The box has a known width and the words are the app's own
  
  **Then: Nothing here**. A size in cqi or `clamp()` needs no script.
- The names of a group must have one size
  
  **Then: Nothing here**. Each element is fitted alone.

**Other parts send you here when**

- The words of the button come from a person, and its place is fixed (Rather than [Button](button.md): a long name is cut in a button; that part makes the words smaller until they are in it)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Two names on buttons

**Good.** The long one is a little smaller, the short one keeps its size.

fit.names.html:

```html
<style>
[data-el="words"] { display: block; width: 150px; font: 400 24px/1.3 sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
</style>

<button type="button" data-part="fit" data-el="words">Garden and balcony</button>
<button type="button" data-part="fit" data-el="words">Coaching</button>

<script type="module">
import './lib/fit.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

### A sentence

**Not so.** It ends in three dots at 12 px: let it break.

fit.bad-sentence.html:

```html
<style>
[data-el="words"] { display: block; width: 200px; font: 400 24px/1.3 sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
</style>

<p data-part="fit" data-el="words">A sentence that a person must read to the end is not a name: it breaks into lines.</p>

<script type="module">
import './lib/fit.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

**The markup alone, with no script**

fit.html:

```html
<button type="button" data-part="fit" data-el="words">Garden and balcony</button>
<button type="button" data-part="button" data-fit="14" data-el="words">Coaching</button>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py fit --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`fit.js`](../try/lib/fit.js)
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

- One line: nowrap, and what cuts it
- A call of `fitAll()` after it wrote words, changed the width or showed a view

## Words

- Short names first: this is the net, not the plan

## Keys and access

- The words are whole for a screen reader, also when they are cut
- A person who makes the text larger gets less of it on names that are at their limit: keep the smallest size at 12 px or more

## What it is made of

### Elements

- **words**: any element with words in one line, with `data-part="fit"`, or with `data-fit` when it is another part already. The number in `data-fit` is the smallest size in px; with none it is 12

### States

- **fits**: as it is
- **smaller**: font-size in the style of the element
- **cut**: at the smallest size, with text-overflow of the front end

### Events

None.

#### Calls

- **fitAll(root, selector)**: each one in `root` again, also `root` itself. The app calls it when it wrote other words, when the width changes, when a hidden view is shown, and when document.fonts is ready. selector: another mark than `[data-fit]`
- **fit(el, floor)**: one element

```js
import { fit, fitAll } from './lib/fit.js';
```

### Rules

#### The library never

- makes words larger
- breaks a line
- goes under the smallest size
- listens to the size of the page

#### The library writes

- font-size in the style of the element, in whole px under the size of the front end

#### When your app draws the state (data-controlled)

no difference: there is no state

#### A look draws

- white-space: nowrap, overflow: hidden, text-overflow: ellipsis and the full size, in a style sheet: the part takes a font-size in the style of the element away
- text that can be read at the smallest size

## Limits

- It reads and writes for each px: keep it for some dozens of names, not for a table
- It does not see that a box got another width: the app says it
- Words in a face of whole dots get sizes between two dots

## Status

- **State**: trial
- **Since**: [`014954e`](https://github.com/apcanario/toolkit/commit/014954e), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Button](../parts/button.md), [Card](../parts/card.md), [Row](../parts/row.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

**Where it comes from**

https://github.com/apcanario/ram at 95a79eb: `www/js/fit.js`

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
