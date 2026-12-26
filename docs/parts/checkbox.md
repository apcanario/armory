[Inputs and selection](../index.md#inputs-and-selection)

# Checkbox

Trial

A thing in a form that is on or off, or some of a few things. It counts when the form is sent.

## Use it when

- A person picks some of a few things, and a form sends them (A pattern of [WAI-ARIA: checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/))
- A person ticks what is done in a list (Seen in [2026-12-23-components.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/2026-12-23-components.md), tick row: ram ticks a task and a line goes through it)

## Not when

- It acts at once, with no form to send
  
  **Then: [Switch](../parts/switch.md)**. A person who ticks a box looks for the button that saves it.
- Only one of them can be on
  
  **Then: [Radio](../parts/radio.md)**. Two boxes that turn each other off do what nobody expects of a box.
- A few short values stand beside each other, and each acts at once
  
  **Then: [Choice](../parts/choice.md)**. A box and its words need a line of their own.
- There are more than about ten
  
  **Then: Nothing here**. No part has a list where one looks for many and picks them. Put them in groups first.

**Other parts send you here when**

- A form sends some of them, or each needs a line of words (Rather than [Choice](choice.md): a pressed button sends nothing)
- It waits for a person who taps Save (Rather than [Queued switch](queued-switch.md): nobody knows when that is: a bar comes by itself, and soon)
- More than one can be on (Rather than [Radio](radio.md): a radio that is on goes off only when another one goes on)
- It is one thing that is on or off (Rather than [Radio](radio.md): two radios with yes and no are one box)
- A person picks some of them, not one (Rather than [Select](select.md): a list where one picks many needs a key that is held, and nobody finds it)
- It counts only after a tap on Save, or a form sends it (Rather than [Switch](switch.md): a switch acts at once and sends nothing with a form)
- One wrong step does harm, as in a plan of medicines (Rather than [Step grid](step-grid.md): one stroke turns many steps, and nothing asks)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Some of four days

**Good.** All are in sight, a tap on the words counts, and the first box shows when only some are on.

checkbox.days.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<fieldset data-part="checkbox" data-el="set">
<legend data-el="label">Water the plants on</legend>
<label data-el="item"><input data-el="box" type="checkbox" data-all><span data-el="words">All four days</span></label>
<label data-el="item"><input data-el="box" type="checkbox" name="day" value="mon" checked><span data-el="words">Monday</span></label>
<label data-el="item"><input data-el="box" type="checkbox" name="day" value="wed"><span data-el="words">Wednesday</span></label>
<label data-el="item"><input data-el="box" type="checkbox" name="day" value="fri" checked><span data-el="words">Friday</span></label>
<label data-el="item"><input data-el="box" type="checkbox" name="day" value="sun"><span data-el="words">Sunday</span></label>
</fieldset>

<script type="module">
import './lib/checkbox.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

### A box that says no

**Not so.** To be off means yes here: nobody knows what they agree to.

checkbox.bad-not.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="checkbox" data-el="set">
<label data-el="item"><input data-el="box" type="checkbox" name="no-news"><span data-el="words">Do not send me no news</span></label>
</div>

<script type="module">
import './lib/checkbox.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

**The markup alone, with no script**

checkbox.html:

```html
<fieldset data-part="checkbox" data-el="set">
<legend data-el="label">Remind me of</legend>
<label data-el="item"><input data-el="box" type="checkbox" data-all><span data-el="words">All three</span></label>
<label data-el="item"><input data-el="box" type="checkbox" name="remind" value="stretch" checked><span data-el="words">Stretch</span></label>
<label data-el="item"><input data-el="box" type="checkbox" name="remind" value="write"><span data-el="words">Write</span></label>
<label data-el="item"><input data-el="box" type="checkbox" name="remind" value="run" checked><span data-el="words">Long run</span></label>
</fieldset>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py checkbox --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`checkbox.js`](../try/lib/checkbox.js)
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

- A native input in a label, with its words: a tap on the words counts too
- A fieldset with a legend, for two boxes or more
- Name and value on each box: a form sends no box that is off
- `data-all` on a box that leads the others, when there are four or more of them

## Words

- Say what is so when it is on: "Send me news", and not "Do not send me news"
- One line for each, and all of one set in the same form
- The legend asks or names them: "Remind me of"
- The leader says what it takes: "All four"

## Keys and access

| Key | What it does |
|---|---|
| `Space` | turns it (native) |

- It is heard as a checkbox with its words, on, off, or partly
- The legend is read with the first box that a person comes to
- Each box is a stop of the keyboard

## What it is made of

### Elements

- **set**: a fieldset; it is the part. For one box alone any element
- **label**: optional: the legend, for two boxes or more
- **item**: a label: it holds the box and its words, and all of it can be tapped
- **box**: an input of the type checkbox. One with `data-all` leads the others
- **words**: the name of the box

### States

- **rest**: as it is
- **on**: `input:checked`
- **some of them**: input:indeterminate
- **hover**: `item:hover`
- **focus**: `input:focus-visible`
- **pressed**: `item:active`
- **disabled**: `input:disabled`

### Events

- **change**: native
- **`partchange`**: {on}, after a tap on the leader and before the others turn. `preventDefault()` leaves them as they are

### Rules

#### The library never

- acts at once on what the box means: a form sends it. For what acts at once: switch
- has code for a set with no leader

#### The library writes

- checked on the others, after a tap on the leader
- checked and indeterminate on the leader. A box that is off does not count

#### When your app draws the state (data-controlled)

the app writes checked and indeterminate

#### A look draws

- on, off and some of them, so that one sees which is which without colour
- a mark of 24 to 28 px, and an edge with 3:1
- a focus mark with 3:1 against the ground
- a height of 44 px or more for each item
- text at 4.5:1
- no motion with prefers-reduced-motion other than opacity

## Limits

- No public app runs on this part yet: so it is a trial
- The leader is off until the script runs: the page cannot say "some of them" in its markup
- No error of its own: with required the browser shows one, in its own words
- One level: a leader does not lead another one
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: trial
- **Since**: [`ffec0da`](https://github.com/apcanario/toolkit/commit/ffec0da), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Radio](../parts/radio.md), [Switch](../parts/switch.md), [Choice](../parts/choice.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
