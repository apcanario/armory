[Layout and overlays](../components.md#layout-and-overlays)

# Grid

(In progress)

Equal columns, as many as have room.

It works, but not each theme draws it yet.

## The component

### Cards of one kind

**Good.** Three equal cards and one over the whole width; on a phone all stand under each other.

grid.cards.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/grid.css">
<style>
.card { padding: 16px; border: 1px solid; }
</style>

<div data-part="grid" data-el="grid">
<section class="card"><h2>Rye</h2><p>12 loaves</p></section>
<section class="card"><h2>Wheat</h2><p>30 loaves</p></section>
<section class="card"><h2>Oats</h2><p>8 loaves</p></section>
<section class="card" data-wide><h2>Rolls</h2><p>140, in two boxes</p></section>
</div>
```

## Build with AI

Give your AI this address and tell it what you want.

```
Read https://armory-kit.com/llms.txt and use Grid from armory to build: [what you want]
```

## Install

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all components of your app in one call. With `--look minimal`, or another theme to take, its drawing comes too, into `lib/look/`.

Install:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py grid --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`art.js`](../try/lib/art.js)
- [`lib.css`](../try/lib/lib.css)
- [`grid.css`](../try/lib/grid.css)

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

- Cards or tiles of one kind stand in equal columns on a page or in a panel (Seen in [README.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/ar-32/README.md), Cases: grid)

### Not when

- The cells have columns with names, as a price list has
  
  **Then: [Table](../parts/table.md)**. A screen reader says the name of the column, and a grid does not.
- The facts of one thing, as names and values
  
  **Then: [Record facts](../parts/record-facts.md)**. It ties each value to its name.
- A few buttons side by side
  
  **Then: [Stack](../parts/stack.md)**. Equal columns would pull them apart.
- The content is pictures that open large
  
  **Then: [Gallery](../parts/gallery.md)**. It has that, and the keys for it.

**Other components send you here when**

- Things of the same kind stand in equal columns (Rather than [Stack](stack.md): a row does not make its lines equal)

## How to use it

### Your app gives

- The cells in the order that one reads them
- What a cell looks like: the grid draws no box

**The markup alone, with no script**

grid.html:

```html
<div data-part="grid" data-el="grid" data-min="small">
<div>Rye: 12 loaves</div>
<div>Wheat: 30 loaves</div>
<div>Oats: 8 loaves</div>
<div>Rolls: 140</div>
<div data-wide>All of it goes out at 6 in the morning</div>
</div>
```

## React

[How to take it](../frameworks.md#react): `take.py grid --react`.

grid.jsx:

```jsx
import { Grid } from './lib/react/grid.js';

export function Example() {
  return (
    <Grid data-min="small">
      <div>Rye: 12 loaves</div>
      <div>Wheat: 30 loaves</div>
      <div>Oats: 8 loaves</div>
      <div>Rolls: 140</div>
      <div data-wide="">All of it goes out at 6 in the morning</div>
    </Grid>
  );
}
```

## Get the most out of it

### Words

- None: it has no words of its own

### Limits

- No app has it yet, and four themes draw it: rcl, esc, portfolio and grv
- No fixed number of columns, and no cell that spans two of three
- Only tried in Chromium
- No person has tested it with a screen reader

### A table made of a grid

**Not so.** Nobody hears which column a number is in, and on a phone the columns fall apart; take a table.

grid.bad-table.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/grid.css">

<div data-part="grid" data-el="grid" data-min="small">
<div>Bread</div><div>Count</div><div>Price</div>
<div>Rye</div><div>12</div><div>3.20</div>
</div>
```

### Beside it

[Stack](../parts/stack.md), [Table](../parts/table.md), [Record facts](../parts/record-facts.md)

## Keys and access

- A screen reader reads the cells in the order of the markup, which is the order on the screen
- It has no role: it is not a table and not an ARIA grid

## What it is made of

### Elements

- **grid**: any element; it is the component. Each child is a cell: any element or component. `data-wide` on a child: it takes the whole width

#### Takes

- **`data-min`**: optional: "small" (a column of 10em or more) or "large" (24em or more); else 16em
- **`data-gap`**: optional: "small" or "large"

#### Layout

`grid.css`: as many equal columns as have room; `data-min` says how narrow one can be. No size of the window in it

#### Roles

those of what is in it: it is no table and no ARIA grid

### States

- **rest**: as it is
- **cell widths**: `[data-min]`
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

- the space between two cells, the same across and down

### Status

- **State**: (In progress)
- **Since**: [`dff6b89a`](https://github.com/apcanario/toolkit/commit/dff6b89a), 2026-12-30
- **Tested by a person with a screen reader**: Not yet

**In the changelog**

- Version 0.7.0 (2026-12-30)

**Where it comes from**

The comparison with other kits of 28 December 2026 (AR-24.9), and the row AR-32: Ant Design (Grid, Masonry) and MUI (Grid) have it

## Themes

- **Drawn in**: esc, grv, portfolio, rcl
- **From its values alone, with take.py and not on this page**: minimal, ram, wado, rdr, academy, rlx, fantasy, scifi, eightbit, tube
- **Not drawn yet in**: rstr

Version 0.7.0. Commit [54cbd45](https://github.com/apcanario/toolkit/commit/54cbd45558d109dd10e74f45948dc639cb8e256a).
