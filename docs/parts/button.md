[Actions](../index.md#actions)

# Button

Stable

Something to do here and now, or a tool that stays on while a person works with it.

## Use it when

- A tap starts something on this page (Seen in [rstr src/app/App.tsx](https://github.com/apcanario/rstr/blob/652497f/src/app/App.tsx): the button `data-testid="shuffle"`, which makes a new design)
- A tool stays on while a person works, and its word does not change (Seen in [rstr src/app/App.tsx](https://github.com/apcanario/rstr/blob/652497f/src/app/App.tsx): the row "Locks", four buttons with `aria-pressed` that hold a part of the design)
- An action that each person knows by its picture, in a row that has no room for its word (Seen in [esc index.html](https://github.com/apcanario/esc/blob/070c8f4/index.html): #go, a round button with the name "Play or pause" and no word in it)

## Not when

- A tap goes to another page or another address
  
  **Then: [Link](../parts/link.md)**. A link can be opened in a new window, copied and sent; a button cannot.
- What it does cannot be taken back
  
  **Then: [Danger](../parts/danger.md)**. It has another form and another place than the button that one taps each day.
- It is a setting that has a name and is on or off
  
  **Then: [Switch](../parts/switch.md)**. A switch shows both states and says "on" or "off"; a pressed button looks like a tool in the hand.
- One of some buttons stays chosen
  
  **Then: [Choice](../parts/choice.md)**. A person must hear how many there are and which one it is.
- A tap changes the panel under it
  
  **Then: [Tabs](../parts/tabs.md)**. The panel then has the name of its tab, and the keyboard stops one time at the row.
- It turns a thing on or off, and that waits for the next bar of the music
  
  **Then: [Queued switch](../parts/queued-switch.md)**. A button has no picture for "it waits".
- One thing has a second, rarer action, and there is no room for another button
  
  **Then: [Long press](../parts/long-press.md)**. A button does one thing at a tap; that part adds what a hold does.
- The words of the button come from a person, and its place is fixed
  
  **Then: [Fit](../parts/fit.md)**. A long name is cut in a button; that part makes the words smaller until they are in it.
- It copies a text that stands beside it
  
  **Then: [Copy](../parts/copy.md)**. That part says that it is done, and selects the text when the browser refuses.

**Other parts send you here when**

- It is the usual end of a task (Rather than [Danger](danger.md): a form that means danger each day means nothing after a week)
- It is the only way to something that a person needs (Rather than [Long press](long-press.md): nobody sees that a thing can be held)
- It waits for a server (Rather than [Queued switch](queued-switch.md): a button has `aria-busy` for work that takes a time that nobody knows)
- It is a tool in a row of tools, and a person puts it away after the work (Rather than [Switch](switch.md): a button with `aria-pressed` is a tool in the hand; a switch is a setting that is still there tomorrow)
- It does something and the address stays (Rather than [Link](link.md): a person opens a link in a new window, copies it and sends it: nothing of that works with "Save")

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### One to start, one that stays on

**Good.** The first does something at each tap; the second is a tool, and its word is the same in both states.

button.start.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<style>
/* a look draws the state. With no look this line does */
[aria-pressed="true"] { font-weight: bold; box-shadow: inset 0 0 0 2px; }
</style>

<button type="button" data-part="button" data-el="button" value="water">Water the plant</button>
<button type="button" data-part="button" data-el="button" value="remind" aria-pressed="false">Remind me</button>
<p>Water today: 0.</p>

<script type="module">
import './lib/button.js';
import { mount } from './lib/core.js';

let times = 0, remind = false;
const water = document.querySelector('[value="water"]'), say = () => { document.querySelector('p').textContent = `Water today: ${times}.${remind ? ' A reminder comes tomorrow.' : ''}`; };
water.addEventListener('click', () => { times += 1; say(); });
// a button with aria-pressed says its new state before it changes
document.querySelector('[value="remind"]').addEventListener('partchange', e => { remind = e.detail.on; say(); });
mount(document);
</script>
```

### A button that is a link

**Not so.** It leaves the page: nobody can open it in a new window, and with no script it is dead.

button.bad-link.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<button type="button" data-part="button" data-el="button">Opening hours</button>

<script type="module">
import './lib/button.js';
import { mount } from './lib/core.js';

// <a href="/hours/">Opening hours</a> does this with no script
document.querySelector('[data-part="button"]').addEventListener('click', () => { location.href = '/hours/'; });
mount(document);
</script>
```

**The markup alone, with no script**

button.html:

```html
<button type="button" data-part="button" data-el="button">Start</button>
<button type="button" data-part="button" data-el="button" aria-pressed="true">Repeat</button>
<button type="button" data-part="button" data-el="button" disabled>Later</button>
<button type="button" data-part="button" data-el="button" aria-pressed="false" aria-label="Play"></button>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py button --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`button.js`](../try/lib/button.js)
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

- `type="button"`, or in a form it sends the form
- `aria-pressed="false"` or "true" in the markup, when it stays on. With no `aria-pressed` the library does nothing, and it is a plain button
- `aria-label`, when there is only a picture in it
- `aria-busy="true"` while its work goes on, and what happens to a second tap then: the library lets it through

## Words

- A verb, or a verb and a noun, in one to three words: "Save day"
- A button that stays on keeps its word: "Repeat", and not "Repeat on" and "Repeat off"
- No "OK": say what it does

## Keys and access

- It is a native button: a keyboard, a switch and a screen reader reach it with no more work
- One that stays on is heard as a toggle button, pressed or not pressed
- A button that is off is passed over. When a person must hear why it is off, write `aria-disabled="true"` with the reason beside it, and let your own click listener do nothing: the browser still sends the click

## What it is made of

### Elements

- **button**: one button or a; it is the part. A variant (main, quiet, icon) is the front end's own class: the library does not read it

#### Order

- **button**: as one reads: the main button first, above the others or at their left. The place of the group is the look's own

### States

- **rest**: as it is
- **hover**: `:hover`
- **focus**: `:focus-visible`
- **pressed**: `:active`
- **disabled**: `:disabled`, `[aria-disabled="true"]`
- **busy**: `[aria-busy="true"]`
- **on**: `[aria-pressed="true"]`

### Events

- **click**: native
- **`partchange`**: {on}, before the change; only with `aria-pressed`. `preventDefault()` leaves the state to the app

### Rules

#### The library never

- sets a style, a class or a size
- acts on pointerdown
- stops a native click

#### The library writes

- `aria-pressed`

#### When your app draws the state (data-controlled)

the app writes `aria-pressed`

#### A look draws

- each state above in each mode
- a focus mark with 3:1 against the ground
- a hit area of 44 by 44 px or more
- text at 4.5:1
- no motion with prefers-reduced-motion other than opacity

## Limits

- Main, quiet and round are classes of a look, so a button changes its weight with the look: the library has no word for it
- With no script a button that stays on does not turn
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: stable
- **Since**: [`034ebda`](https://github.com/apcanario/toolkit/commit/034ebda), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Switch](../parts/switch.md), [Choice](../parts/choice.md), [Sheet](../parts/sheet.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
