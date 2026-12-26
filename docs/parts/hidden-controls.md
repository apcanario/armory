[Layout and overlays](../index.md#layout-and-overlays)

# Hidden controls

Trial

A surface whose controls go away so that a person sees what is under them, and come back at a touch.

## Use it when

- The thing to look at fills the screen and the controls lie over it: a scene, a video, a photo, a page to read (Seen in [esc engine/main.js](https://github.com/apcanario/esc/blob/070c8f4/engine/main.js): `see()` and the listener of pointerdown in `init()`)
- The controls go by themselves after some seconds with no touch, and the app can say not now (Seen in [esc engine/main.js](https://github.com/apcanario/esc/blob/070c8f4/engine/main.js): `arm()`)

## Not when

- One block opens and closes at its own button
  
  **Then: [Disclosure](../parts/disclosure.md)**. There the button stays and says what it does; here a touch anywhere acts.
- The controls lie over the page for one task and then leave
  
  **Then: [Sheet](../parts/sheet.md)**. A sheet holds the focus and has a way out that a person can see.
- A note shows and goes after a time
  
  **Then: [Toast](../parts/toast.md)**. A toast is read, not touched.
- The page has a form or a thing that must be found at once
  
  **Then: Nothing here**. What is away must be found by a touch that says nothing: only for a person who chose that mode.

**Other parts send you here when**

- All controls go away so that a person sees what is under them (Rather than [Disclosure](disclosure.md): here the button stays, and one block opens at it)
- The controls lie over a picture, and go away while nobody touches them (Rather than [Sheet](sheet.md): a sheet lies over the page for one task, and waits until it is closed)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Controls over a place to read, away after five seconds

**Good.** One mode that the person chose; a touch brings all back.

hidden-controls.reading.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<style>[data-part="hidden-controls"] { min-height: 240px; padding: 16px; } [data-part="hidden-controls"] button { transition: opacity .3s, visibility 0s; } [data-part="hidden-controls"][data-hidden] button { opacity: 0; visibility: hidden; transition: opacity .3s, visibility 0s .3s; }</style>
<div data-part="hidden-controls" data-el="hidden-controls" data-armed data-after="5">
<button type="button">Next</button>
<div data-keep>A place that is read or played</div>
</div>

<script type="module">
import './lib/hidden-controls.js';
import { mount } from './lib/core.js';
mount(document);
</script>
```

### A form whose fields go away

**Not so.** A person who writes needs the fields: nothing here is looked at.

hidden-controls.bad-form.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<style>[data-part="hidden-controls"] { min-height: 240px; padding: 16px; } [data-part="hidden-controls"] input, [data-part="hidden-controls"] button { transition: opacity .3s, visibility 0s; } [data-part="hidden-controls"][data-hidden] :is(input, button) { opacity: 0; visibility: hidden; transition: opacity .3s, visibility 0s .3s; }</style>
<form data-part="hidden-controls" data-el="hidden-controls" data-armed data-after="5">
<label>Name <input name="name"></label>
<button type="button">Send</button>
</form>

<script type="module">
import './lib/hidden-controls.js';
import { mount } from './lib/core.js';
mount(document);
</script>
```

**The markup alone, with no script**

hidden-controls.html:

```html
<div data-part="hidden-controls" data-el="hidden-controls" data-armed data-after="5">
<button type="button">Next</button>
<div data-keep>A place that is read or played</div>
</div>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py hidden-controls --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`hidden-controls.js`](../try/lib/hidden-controls.js)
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

- A control that turns the mode on and off, in the surface, with its state in `aria-pressed`
- `data-armed` while the mode is on
- `data-keep` on each place that is played or read and is no native control
- The seconds, or none
- A no to `time` while something of its own is open

## Words

- None of its own
- The control that turns it on says what it does, not what it is: "See", "Full screen"

## Keys and access

| Key | What it does |
|---|---|
| `any key but one with Control, Alt or Meta, a function key and a key of the machine (volume, media)` | while the controls are away: it brings them back, and the focus goes back to the control that had it. Enter, Space, Escape and Tab do nothing else then. While they are shown: the seconds begin again |

- The mode is a choice of the person, never the state at the start
- A person with a keyboard gets out as one with a finger: a key brings the controls back, and the focus is where it was
- Nothing goes away under a finger that is down, and the touch that brings the controls back presses none of them
- While the controls are away they take no touch and no focus: the look must do that with visibility, not with opacity alone
- A person who wants less motion gets a fade and no move

## What it is made of

### Elements

- **hidden-controls**: the surface: an element that holds the controls and all that a touch can reach, often the body; it is the part. `data-armed`: the app turned it on. `data-after`: seconds with no finger on it and no key after which the controls go; none: they stay until a touch on a free place
- **keep**: optional, and no `data-el`: `data-keep` on a place that is played or read and is no native control (an instrument, a sheet, its scrim). A touch on it never sends the controls away

### States

- **off**: no `data-armed`: the part does nothing
- **shown**: `data-armed`
- **hidden**: `data-armed` and `data-hidden`: the controls are away

### Events

- **`partchange`**: { hidden, by } before the change, in the task of the touch or of the timer; `preventDefault()` keeps it as it is. by: touch, key, or time (`data-after`). After a no to `time` the app is asked again after the same seconds

#### Calls

- **`stay(part)`**: the seconds begin again now: when something of the app ends that held the controls

```js
import { stay } from './lib/hidden-controls.js';
```

### Rules

#### The library never

- hides an element itself: it writes one attribute
- decides when it is on: the app writes `data-armed`
- sends the controls away under a finger that is on a control

#### The library writes

- `data-hidden`
- the focus, after a key brought the controls back

#### When your app draws the state (data-controlled)

`data-controlled`: the app writes `data-hidden` in its listener; the library still counts the seconds and reads the attribute

#### A look draws

- the controls as they go and come: a fade, with no move for a person who wants less motion
- while they are away the controls take no touch (pointer-events). The part stops the click of the touch that brings them back, so that touch presses none of them
- what stays: the thing that the person looks at

## Limits

- Esc alone has it: the entry rule of a standard part asks for two apps

## Status

- **State**: trial
- **Since**: [`014954e`](https://github.com/apcanario/toolkit/commit/014954e), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Disclosure](../parts/disclosure.md), [Sheet](../parts/sheet.md), [Toast](../parts/toast.md), [Scenes](../parts/scenes.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

**Where it comes from**

https://github.com/apcanario/esc at 070c8f4, `engine/main.js`: `arm()`, `see()`, and the listener of pointerdown in `init()`; `style.css`: body.see.hush

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
