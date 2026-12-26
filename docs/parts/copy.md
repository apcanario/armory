[Actions](../index.md#actions)

# Copy

Trial

A text with a button that puts all of it on the clipboard.

## Use it when

- A person takes a prompt or a command to another program (Seen in [learning kit/mdcourse.py](https://github.com/apcanario/learning/blob/9daef92/kit/mdcourse.py): `brief_box()`, a brief with "Copy brief")
- A code is typed somewhere else, and a mistake costs time (Seen in [2026-12-23-components.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/2026-12-23-components.md), The page: copy box: copies a text with one tap; code and coupon pages)

## Not when

- A person shares the page
  
  **Then: Nothing here**. The share sheet of the phone does that, and the library has no part for it.
- The text is one word in a sentence
  
  **Then: Nothing here**. A button for each word is more to read than the word.
- A person changes the text first
  
  **Then: [Field](../parts/field.md)**. Then it is a field; the copy part can stand round it.

**Other parts send you here when**

- It copies a text that stands beside it (Rather than [Button](button.md): that part says that it is done, and selects the text when the browser refuses)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### A command

**Good.** The text is seen before it is copied.

copy.command.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/copy.css">

<div data-part="copy" data-el="copy" data-words="Copied|Selected: copy it by hand">
<pre data-el="text">python3 armory/ui/take.py copy --into lib</pre>
<button type="button" data-el="button">Copy command</button>
<span data-el="said" role="status"></span>
</div>

<script type="module">
import './lib/copy.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

### A button that says nothing

**Not so.** A sign with no name: a screen reader says "button", and nobody sees what is copied.

copy.bad-icon.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="copy" data-el="copy">
<span data-el="text" hidden>https://example.org/a-long-address</span>
<button type="button" data-el="button">&#x29C9;</button>
</div>

<script type="module">
import './lib/copy.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

**The markup alone, with no script**

copy.html:

```html
<div data-part="copy" data-el="copy">
<pre data-el="text">Write the first page of a course on rivers.</pre>
<button type="button" data-el="button">Copy prompt</button>
<span data-el="said" role="status"></span>
</div>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py copy --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`copy.js`](../try/lib/copy.js)
- [`lib.css`](../try/lib/lib.css)
- [`copy.css`](../try/lib/copy.css)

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

- The text, in the page: with no script a person can still select it
- A page from https or localhost: elsewhere the browser refuses, and the text is selected instead
- The empty element that a screen reader hears it from

## Words

- A verb and what is copied: "Copy prompt"
- The words after it are short, or the button jumps

## Keys and access

| Key | What it does |
|---|---|
| `Enter, Space` | native, on the button |

- The button keeps the focus, and its words change under it
- "Copied" is told when the element said is there; without it not each screen reader says it

## What it is made of

### Elements

- **copy**: any element round the two; it is the part
- **text**: what is copied: its text, or the value of a field
- **button**: a button with words, a sign beside them if you like
- **said**: optional: an empty element with `role="status"`. A screen reader hears from it what the button says

#### Takes

- **`data-words`**: optional: "Copied|Selected: copy it by hand", what the button says after it did, and when the browser refuses

#### Layout

`copy.css`: the element said is for the ear alone. Nothing else

### States

- **rest**: as it is
- **copied**: `button[data-state="copied"]`, for 1.6 s. No second copy until then
- **refused**: `button[data-state="refused"]`: the text is selected, and the button says so for 8 s
- **hover**: `:hover`
- **focus**: `:focus-visible`
- **pressed**: `:active`

### Events

- **`partchange`**: {text}, before it is copied

### Rules

#### The library never

- reads the clipboard
- adds a line to the text

#### The library writes

- the words of the button, and its own again: those that it had, or new ones that the app wrote meanwhile
- `data-state` on the button
- the text of said
- the selection, when the browser refuses

#### When your app draws the state (data-controlled)

the app copies and says it; the library sends `partchange`

#### A look draws

- copied in more than its colour: the words do that
- a button that keeps its size when its words change
- a focus mark with 3:1 against the ground
- a hit area of 44 by 44 px or more
- text at 4.5:1
- no motion with prefers-reduced-motion other than opacity

## Limits

- Trial: one app has it
- An old browser with no clipboard only selects the text
- In a shadow root the browser does not say what is selected

## Status

- **State**: trial
- **Since**: [`12b62dc`](https://github.com/apcanario/toolkit/commit/12b62dc), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Button](../parts/button.md), [Field](../parts/field.md), [Toast](../parts/toast.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

**Where it comes from**

https://github.com/apcanario/learning at 9daef92: `kit/shell.js`:347 to :353. Of the library: the live region

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
