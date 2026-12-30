[Reading and media](../components.md#reading-and-media)

# Prose

(In progress)

The text of a page: headings, paragraphs, lists, a quote, code, small text, links.

It works, but not each theme draws it yet.

## The component

### The terms of a shop

**Good.** Plain HTML, and the levels of the headings go down one at a time.

prose.terms.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/prose.css">

<article data-part="prose" data-el="prose">
<h1>Orders</h1>
<p>An order is ours when you have the number. Keep it: <code>A-114</code>.</p>
<h2>Days</h2>
<ol>
<li>Order until 18:00.</li>
<li>We bake at night.</li>
<li>You fetch it from 7:00.</li>
</ol>
<blockquote><p>What is not fetched goes to the food bank.</p></blockquote>
<h2>Price</h2>
<p>The list is <a href="#list">in the shop</a>. <small>With tax.</small></p>
</article>
```

## Build with AI

Give your AI this address and tell it what you want.

```
Read https://armory-kit.com/llms.txt and use Prose from armory to build: [what you want]
```

## Install

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all components of your app in one call. With `--look minimal`, or another theme to take, its drawing comes too, into `lib/look/`.

Install:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py prose --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`art.js`](../try/lib/art.js)
- [`lib.css`](../try/lib/lib.css)
- [`prose.css`](../try/lib/prose.css)

Then put an example into an empty page beside `lib/`, and serve the folder: `python3 -m http.server`. A browser loads no module from a file that is opened by itself. “Copy a whole page”, over the live component, has this page round the example already.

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

## Why use it

### Use it when

- A page of help, terms or a story that a person reads from the top (Seen in [README.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/ar-32/README.md), Cases: prose)
- Text comes from a file or a database as plain HTML with no names (Seen in [README.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/ar-32/README.md), Cases: prose)

### Not when

- A piece of code of many lines that a person copies
  
  **Then: Nothing here**. Prose only wraps it: there is no colour and no button to copy.
- A person writes the text
  
  **Then: [Text editor](../parts/text-editor.md)**. This only shows it.
- The facts of one thing, as names and values
  
  **Then: [Record facts](../parts/record-facts.md)**. It ties each value to its name.

**Other components send you here when**

- It is running text with headings (Rather than [Stack](stack.md): text has its own spaces)

## How to use it

### Your app gives

- Native elements, with no class and no `data-el`
- One h1 on a page, and no level that is jumped over
- For a wide table the component table, inside the text

**The markup alone, with no script**

prose.html:

```html
<article data-part="prose" data-el="prose">
<h2>How we take an order</h2>
<p>Write to us <a href="#form">with the form</a> until <code>18:00</code>. What comes later is baked a day later.</p>
<h3>What we need</h3>
<ul>
<li>Your name</li>
<li>The day</li>
</ul>
<blockquote><p>Bread that is ordered is baked.</p></blockquote>
<hr>
<p><small>Prices are on the list in the shop.</small></p>
</article>
```

## React

[How to take it](../frameworks.md#react): `take.py prose --react`.

prose.jsx:

```jsx
import { Prose } from './lib/react/prose.js';

export function Example() {
  return (
    <Prose>
      <h2>How we take an order</h2>
      <p>
        {"Write to us "}
        <a href="#form">with the form</a>
        {" until "}
        <code>18:00</code>
        . What comes later is baked a day later.
      </p>
      <h3>What we need</h3>
      <ul>
        <li>Your name</li>
        <li>The day</li>
      </ul>
      <blockquote>
        <p>Bread that is ordered is baked.</p>
      </blockquote>
      <hr />
      <p>
        <small>Prices are on the list in the shop.</small>
      </p>
    </Prose>
  );
}
```

## Get the most out of it

### Words

- Headings that say what stands under them
- A link says where it goes, and not "here"

### Limits

- No app has it yet, and four themes draw it: rcl, esc, portfolio and grv
- A native table is left as the browser draws it, and a wide one makes the page wider: take the component table
- A definition list and a picture with words under it have no drawing of their own
- Only tried in Chromium
- No person has tested it with a screen reader

### A level is jumped

**Not so.** A fourth level under a first one says that two are missing, to a person who goes through a page by its headings; take h2.

prose.bad-levels.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/prose.css">

<article data-part="prose" data-el="prose">
<h1>Orders</h1>
<h4>Days</h4>
<p>We bake at night.</p>
</article>
```

### Beside it

[Contents](../parts/contents.md), [Record facts](../parts/record-facts.md), [Text editor](../parts/text-editor.md)

## Keys and access

- The elements are native, so a screen reader hears headings, lists and a quote
- A link in the text has a line under it, and is told from the words by more than its colour

## What it is made of

### Elements

- **prose**: an article, a section or a div; it is the component. In it native h1 to h6, p, ul, ol, li, blockquote, code, pre, small, a, hr, figure and img, with no `data-el`: they are the app's text. A component in it keeps its own drawing

#### Takes

- **`data-wide`**: optional: the whole width, and not a line of 40em at most

#### Layout

`prose.css`: a line is never longer than 40em, a long word breaks, pre wraps, an img is never wider than the text

#### Roles

those of the native elements. The app writes the levels of the headings in one order: the library changes none

### States

- **rest**: as it is
- **a link**: an a in the text: with a line under it, and the focus mark of the theme by key
- **dense**: optional: inside `[data-size="dense"]`, for a mouse: smaller

### Events

None.

### Rules

#### The library never

- has code for it: the contract is this file and its layout
- changes the level of a heading
- draws an element of a component that stands in the text

#### A theme draws

- a heading so that its level is told by its size
- a quote so that it is told from the text around it in more than its colour
- a link in a line of text: told from the words in more than its colour, and a focus mark
- text at 4.5:1

### Status

- **State**: (In progress)
- **Since**: [`dff6b89a`](https://github.com/apcanario/toolkit/commit/dff6b89a), 2026-12-30
- **Tested by a person with a screen reader**: Not yet

**In the changelog**

- Version 0.7.0 (2026-12-30)

**Where it comes from**

The comparison with other kits of 28 December 2026 (AR-24.9), and the row AR-32: Ant Design (Typography), MUI (Typography) and shadcn/ui (Typography) have it

## Themes

- **Drawn in**: esc, grv, portfolio, rcl
- **From its values alone, with take.py and not on this page**: minimal, ram, wado, rdr, academy, rlx, fantasy, scifi, eightbit, tube
- **Not drawn yet in**: rstr

Version 0.7.0. Commit [54cbd45](https://github.com/apcanario/toolkit/commit/54cbd45558d109dd10e74f45948dc639cb8e256a).
