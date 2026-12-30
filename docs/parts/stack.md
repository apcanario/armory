[Layout and overlays](../components.md#layout-and-overlays)

# Stack

(In progress)

Things under each other, or side by side, with the same space between two.

It works, but not each theme draws it yet.

## The component

### A small block of settings

**Good.** One outer column, and two rows in it: a title with its button at the other end, and two buttons side by side.

stack.settings.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/stack.css">

<div data-part="stack" data-el="stack" data-gap="large">
<div data-part="stack" data-el="stack" data-way="row" data-spread>
<h2>Delivery</h2>
<button type="button">Change</button>
</div>
<div data-part="stack" data-el="stack" data-gap="small">
<p>Monday and Thursday</p>
<p>Before noon, to the back door</p>
</div>
<hr data-el="line">
<div data-part="stack" data-el="stack" data-way="row">
<button type="button">Save</button>
<button type="button">Cancel</button>
</div>
</div>
```

## Build with AI

Give your AI this address and tell it what you want.

```
Read https://armory-kit.com/llms.txt and use Stack from armory to build: [what you want]
```

## Install

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all components of your app in one call. With `--look minimal`, or another theme to take, its drawing comes too, into `lib/look/`.

Install:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py stack --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`art.js`](../try/lib/art.js)
- [`lib.css`](../try/lib/lib.css)
- [`stack.css`](../try/lib/stack.css)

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

- A title, some facts and two buttons stand under each other with one rhythm (Seen in [README.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/ar-32/README.md), Cases: stack)
- Buttons or short things stand side by side and go to a new line on a phone (Seen in [README.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/ar-32/README.md), Cases: stack)

### Not when

- Things of the same kind stand in equal columns
  
  **Then: [Grid](../parts/grid.md)**. A row does not make its lines equal.
- The things are the fields and keys of a form
  
  **Then: [Form](../parts/form.md)**. It knows errors and the foot.
- It is running text with headings
  
  **Then: [Prose](../parts/prose.md)**. Text has its own spaces.

**Other components send you here when**

- A few buttons side by side (Rather than [Grid](grid.md): equal columns would pull them apart)

## How to use it

### Your app gives

- The things in the order that one reads them
- One heading level that fits the page, if there is a heading

**The markup alone, with no script**

stack.html:

```html
<div data-part="stack" data-el="stack">
<div>Monday, 9 to 12: bread and rolls</div>
<hr data-el="line">
<div>Thursday, 9 to 12: cakes and everything for the weekend</div>
</div>
```

## React

[How to take it](../frameworks.md#react): `take.py stack --react`.

stack.jsx:

```jsx
import { Stack, StackLine } from './lib/react/stack.js';

export function Example() {
  return (
    <Stack>
      <div>Monday, 9 to 12: bread and rolls</div>
      <StackLine />
      <div>Thursday, 9 to 12: cakes and everything for the weekend</div>
    </Stack>
  );
}
```

## Get the most out of it

### Words

- None: it has no words of its own

### Limits

- No app has it yet, and four themes draw it: rcl, esc, portfolio and grv
- In a row that goes on in a new line, a line between two things can stand at the end of a line
- A table, a chart, a toolbar and the like get 16em or more in a stack; a box of your own that is a size container has no width in a row, unless you give it one
- Only tried in Chromium
- No person has tested it with a screen reader

### Long text in a row

**Not so.** Long sentences side by side break where the screen likes, and the line between them hangs at the end of a row; put them in a column.

stack.bad-nesting.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/stack.css">

<div data-part="stack" data-el="stack" data-way="row">
<p>Monday and Thursday, before noon, to the back door, and please ring two times.</p>
<hr data-el="line">
<p>Ask for the baker.</p>
</div>
```

### Beside it

[Grid](../parts/grid.md), [Prose](../parts/prose.md), [Button group](../parts/button-group.md)

## Keys and access

- A screen reader reads the things in the order of the markup, which is the order on the screen
- The hr is heard as a separator

## What it is made of

### Elements

- **stack**: any element; it is the component. What stands in it is the app's: any elements, also components and other stacks
- **line**: optional: a native hr between two of them, that divides

#### Takes

- **`data-way`**: optional: "row": side by side, on as many lines as they need
- **`data-gap`**: optional: "small" or "large"
- **`data-align`**: optional: "start": each child is as wide as its own content, and not as the stack; a table, a chart, a toolbar and the like, which have no width of their own content, keep the whole width. In a row: the children stand at the top, and not in the middle
- **`data-spread`**: optional: in a row, the first at its start and the last at its end

#### Layout

`stack.css`: a column, or with `data-way="row"` a row that goes on in a new line. The margins of the children are 0

#### Roles

those of what is in it; the hr is a separator

### States

- **rest**: as it is
- **row**: `[data-way="row"]`
- **gap**: `[data-gap]`
- **dense**: optional: inside `[data-size="dense"]`, for a mouse: smaller gaps

### Events

None.

### Rules

#### The library never

- has code for it: the contract is this file and its layout
- changes the order of what is in it
- cuts what is in it

#### A theme draws

- the space between two children
- a line that is seen and divides

### Status

- **State**: (In progress)
- **Since**: [`dff6b89a`](https://github.com/apcanario/toolkit/commit/dff6b89a), 2026-12-30
- **Tested by a person with a screen reader**: Not yet

**In the changelog**

- Version 0.7.0 (2026-12-30)

**Where it comes from**

The comparison with other kits of 28 December 2026 (AR-24.9), and the row AR-32: Ant Design (Flex, Space, Divider), MUI (Stack, Divider) and shadcn/ui (Separator) have it

## Themes

- **Drawn in**: esc, grv, portfolio, rcl
- **From its values alone, with take.py and not on this page**: minimal, ram, wado, rdr, academy, rlx, fantasy, scifi, eightbit, tube
- **Not drawn yet in**: rstr

Version 0.7.0. Commit [54cbd45](https://github.com/apcanario/toolkit/commit/54cbd45558d109dd10e74f45948dc639cb8e256a).
