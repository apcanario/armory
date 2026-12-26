[Actions](../index.md#actions)

# Danger

Trial

The button for what cannot be taken back, with what goes away and the way back beside it.

## Use it when

- A tap deletes a thing for good, and all that is in it (Seen in [ram www/js/app.js](https://github.com/apcanario/ram/blob/95a79eb/www/js/app.js): `confirmDelete()`, which asks one time before a category goes)

## Not when

- A person can take it back
  
  **Then: [Toast](../parts/toast.md)**. Let it go away at one tap and offer "Undo": that is faster, and nobody taps yes without reading.
- It is the usual end of a task
  
  **Then: [Button](../parts/button.md)**. A form that means danger each day means nothing after a week.
- The person stands in the middle of other work, and must answer now
  
  **Then: [Sheet](../parts/sheet.md)**. The page waits then; put this part into the sheet.

**Other parts send you here when**

- What it does cannot be taken back (Rather than [Button](button.md): it has another form and another place than the button that one taps each day)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Three recordings

**Good.** The words of both buttons can be read alone, and the two are far from each other.

danger.recordings.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="danger" data-el="danger">
<p data-el="text">3 recordings go away, and nobody can bring them back.</p>
<button type="button" data-part="button" data-el="keep">Keep them</button>
<button type="button" data-part="button" data-el="act">Delete 3 recordings</button>
</div>
<p role="status" id="said"></p>

<script type="module">
import './lib/button.js';
import { mount } from './lib/core.js';

const said = document.getElementById('said');
document.querySelector('[data-el="keep"]').addEventListener('click', () => { said.textContent = 'All 3 are still here.'; });
document.querySelector('[data-el="act"]').addEventListener('click', () => { said.textContent = '3 recordings are gone.'; });
mount(document);
</script>
```

### Yes and no

**Not so.** Who reads only the buttons does not know what goes away.

danger.bad-yes.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="danger" data-el="danger">
<p data-el="text">Are you sure?</p>
<button type="button" data-part="button" data-el="act">Yes</button>
<button type="button" data-part="button" data-el="keep">No</button>
</div>

<script type="module">
import './lib/button.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

**The markup alone, with no script**

danger.html:

```html
<div data-part="danger" data-el="danger">
<p data-el="text">3 recordings go away, and nobody can bring them back.</p>
<button type="button" data-part="button" data-el="keep">Keep them</button>
<button type="button" data-part="button" data-el="act">Delete 3 recordings</button>
</div>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Button comes too: the examples have it. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py button --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`button.js`](../try/lib/button.js)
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

- What goes away, in numbers or names
- The work itself, on click
- The focus after it: the thing that had it is gone
- Where it stands: at the end, and never in the place where the main button was a moment ago

## Words

- The button says the verb and the thing, with their number, and not "OK" or "Yes"
- The way back says what stays: "Keep them", and not "Cancel"
- The line over them says if it can come back

## Keys and access

- The words carry it: a form and a colour are not heard
- Both are buttons, in the order: the way back, then the act

## What it is made of

### Elements

- **danger**: any element; it is the part
- **text**: optional: what goes away, and if it can come back. Without it the button stands alone
- **keep**: optional: a button, the way back. It comes first
- **act**: a button with a verb and the thing: "Delete 3 recordings"

#### Order

- **keep, act**: as one reads: the way back first, the act last

### States

- **rest**: as it is
- **of keep and act**: hover, focus, pressed, disabled and busy as button

### Events

- **click**: native, on each of the two

### Rules

#### The library never

- has code for it: the two are the part button
- asks again: a sheet does that

#### A look draws

- the act in a form that no other control of the look has, so that one knows it with no colour
- the act last and apart from keep: 12 px or more
- the act not as the main button of the look
- a focus mark with 3:1 against the ground
- a hit area of 44 by 44 px or more
- text at 4.5:1
- no motion with prefers-reduced-motion other than opacity

## Limits

- No public app runs on this part yet: so it is a trial
- It does not ask a second time, and does not hold a tap back
- In a row of a list write the button alone, with the name of the thing in it
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: trial
- **Since**: [`ffec0da`](https://github.com/apcanario/toolkit/commit/ffec0da), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Button](../parts/button.md), [Sheet](../parts/sheet.md), [Toast](../parts/toast.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
