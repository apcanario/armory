[Feedback and status](../index.md#feedback-and-status)

# Toast

Trial

A short note that something is done, over the page for some seconds, with one button that can take it back.

## Use it when

- Something went away at one tap, and a person can take it back (Seen in [ram www/js/app.js](https://github.com/apcanario/ram/blob/95a79eb/www/js/app.js): `undoToast()`, "Deleted" with Undo, which stays 6 s)
- Work that goes on by itself is done, and a person is somewhere else in the app by then (Seen in [ram www/js/filing.js](https://github.com/apcanario/ram/blob/95a79eb/www/js/filing.js): `parkedToast()`, which says into which group a note went)

## Not when

- A person must answer before anything goes on
  
  **Then: [Sheet](../parts/sheet.md)**. A toast goes away by itself, and no answer is an answer then.
- A value is not right
  
  **Then: [Field](../parts/field.md)**. The error must stay, beside the value, until it is repaired.
- It is always true, such as "no network"
  
  **Then: [Alert](../parts/alert.md)**. It stays in the page as long as it is so.
- One sees the result where the finger is, and nothing is lost
  
  **Then: Nothing here**. A tick that turns on says it already: a note says it a second time.
- It shows how far the work is
  
  **Then: The native `<progress>`**. A note cannot be changed step by step: each new word is said again.

**Other parts send you here when**

- A person can take it back (Rather than [Danger](danger.md): let it go away at one tap and offer "Undo": that is faster, and nobody taps yes without reading)
- A note shows and goes after a time (Rather than [Hidden controls](hidden-controls.md): a toast is read, not touched)
- It says that something happened (Rather than [Picked card](picked-card.md): the card stays until a person closes it)
- It only says that something is done (Rather than [Sheet](sheet.md): a person who has to close each message stops to read them)
- A small thing goes away, and it can come back (Rather than [Sheet](sheet.md): do it, and give a button that takes it back: no question before each tap)
- It can go away by itself after some seconds (Rather than [Alert](alert.md): an alert keeps its place, and the page is longer for it)
- Something is done, and there is no answer (Rather than [Work steps](work-steps.md): it says so one time and goes away)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Off the list, and back

**Good.** Nobody is asked before the tap, and the tap can be taken back.

toast.undo.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<style>
/* a look draws the note and says where it stands. With no look these lines do */
[aria-disabled="true"] { opacity: 0.5; }
[data-el="note"] { inset: auto 16px 16px; margin: 0; }
</style>

<button type="button" data-part="button" data-el="opener" data-toasts="said" data-text="Milk is off the list">Take milk off</button>
<div data-part="toast" data-el="toast" id="said">
<div data-el="note" popover="manual">
<span data-el="text">Milk is off the list</span>
<button type="button" data-part="button" data-el="action">Undo</button>
<button type="button" data-part="button" data-el="close" aria-label="Close">×</button>
</div>
</div>
<p id="list">Bread, tea, milk</p>

<script type="module">
import './lib/button.js';
import './lib/toast.js';
import { mount } from './lib/core.js';

const list = document.querySelector('#list'), take = document.querySelector('[data-toasts]');
let before;
document.querySelector('[data-part="toast"]').addEventListener('partchange', e => {
  const { open, why } = e.detail;
  // the note comes: the milk goes, and the button has nothing more to do
  if (open) {
    before = list.textContent;
    list.textContent = before.replace(', milk', '');
    take.setAttribute('aria-disabled', 'true');
  }
  // why it closes: "action" is the button of the note. "close" and "time" leave the list as it is
  if (why === 'action') {
    list.textContent = before;
    take.removeAttribute('aria-disabled');
  }
});
mount(document);
</script>
```

### An error that goes away

**Not so.** The person must do something, and after six seconds nothing on the page says what.

toast.bad-error.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<label for="mail">Your address</label>
<input id="mail" type="email" value="kim@">
<button type="button" data-part="button" data-el="opener" data-toasts="failed" data-text="The address is not complete">Send</button>
<div data-part="toast" data-el="toast" id="failed">
<div data-el="note" popover="manual">
<span data-el="text">The address is not complete</span>
<button type="button" data-part="button" data-el="close" aria-label="Close">×</button>
</div>
</div>

<script type="module">
import './lib/button.js';
import './lib/toast.js';
import { mount } from './lib/core.js';

// a field has a place for this error, and it stays there until the address is right
mount(document);
</script>
```

**The markup alone, with no script**

toast.html:

```html
<button type="button" data-part="button" data-el="opener" data-toasts="saved" data-text="Saved to Friday">Save</button>
<div data-part="toast" data-el="toast" id="saved">
<div data-el="note" popover="manual">
<span data-el="text">Saved</span>
<button type="button" data-part="button" data-el="action">Undo</button>
<button type="button" data-part="button" data-el="close" aria-label="Close"></button>
</div>
</div>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Button comes too: the examples have it. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py toast button --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`button.js`](../try/lib/button.js)
- [`toast.js`](../try/lib/toast.js)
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

- The region, in the page from the start and empty of news: a screen reader hears only what comes into a region that it knows
- The words: `data-text` on the opener, which takes the place of what stands in the note, or toast(part, words, opener) in code
- One button for the action, and what it does: in the listener of `partchange`, when why is "action"
- Another way to the same action. The note goes away, and some people read slowly
- `aria-disabled="true"` on the opener when it has nothing more to do, or the same note comes again
- `--foot` in the page, when something stands at its foot: the note stays clear of it

## Words

- What is done, in up to six words: "Milk is off the list"
- The action is one verb: "Undo"
- No "successfully", and no thanks

## Keys and access

| Key | What it does |
|---|---|
| `Escape` | closes it while the focus is in it; the focus goes back to the opener |

- A screen reader says the words when it is free, and does not move there
- The time stands still while the focus or a mouse is in the note, and in a page that is out of sight
- The note does not take the focus. A person with a keyboard finds it at its place in the page: put the region soon after what opens it

## What it is made of

### Elements

- **toast**: any element with an id, always in the page, one per page; it is the part and the live region. `data-time` in ms (6000); 0: it stays
- **note**: `popover="manual"`, one; it holds the rest
- **text**: the words: the app's text node is there from the start
- **action**: optional: a button
- **close**: a button; needed with `data-time="0"`

#### What opens it

any element with `data-toasts="<id>"` and `data-text="<words>"`, or toast(el, words, opener) in code

#### Order

- **action, close**: left to right: the close button is the last one

#### The rule

one at a time: a new note takes the place of the old one. The time stops while the focus or a pointer is in the note, and begins again after. It does not run out in a hidden tab. A finger that is down beside the note goes through it until its click, so a note that slides in under it does not take the tap

### States

- **closed**: `note:not(:popover-open)`
- **open**: `note:popover-open`
- **opening**: @starting-style
- **closing**: transition-behavior: allow-discrete

### Events

- **`partchange`**: {open: true, text}, then {open: false, why: 'time' | 'close' | 'action'}, before the change. `preventDefault()` leaves the state to the app

### Rules

#### The library never

- takes the focus
- makes a node
- has a queue: an old note says something that is not true now

#### The library writes

- role status
- the text of `text`
- pointer-events on the note, while a finger is down beside it

#### When your app draws the state (data-controlled)

the app shows and closes the note and has the time; the library sends `partchange` for the opener, the buttons and Escape. It does not let a finger through then

#### A look draws

- the note over the page, clear of `--foot` (what the page keeps free at its foot)
- `display` on `:popover-open` only, or the note always shows
- a focus mark with 3:1 against the ground
- a hit area of 44 px for action and close
- text at 4.5:1
- no motion with prefers-reduced-motion other than opacity

## Limits

- Little use yet: one public app has the case, with code of its own. So it is a trial
- One at a time: a new note takes the place of the old one, and its Undo with it
- One region for a page
- Six seconds are short for some people: `data-time="0"` lets it stay, and it needs its close button then
- With no script it does not come
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: trial
- **Since**: [`361cd11`](https://github.com/apcanario/toolkit/commit/361cd11), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Alert](../parts/alert.md), [Sheet](../parts/sheet.md), [Field](../parts/field.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
