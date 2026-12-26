[Inputs and selection](../index.md#inputs-and-selection)

# Choice

Stable

A few named values, all in sight: a person picks one of them, or some of them, and it counts at once.

## Use it when

- One of two to seven short values is on, and the others stay in sight (Seen in [esc index.html](https://github.com/apcanario/esc/blob/070c8f4/index.html): #mode, Listen, Play or Breathe, with `data-part="choice"`)
- Some of them can be on at the same time (Seen in [esc index.html](https://github.com/apcanario/esc/blob/070c8f4/index.html): #amb, "Ambient sounds", with `data-part="choice"` and `data-many`)
- A list is made shorter by group, level or form (Seen in [wado-ryu site/index.html](https://github.com/apcanario/wado-ryu/blob/5b5b03a/site/index.html): the FilterPill rows of `KumiteDrillsLibrary()`, where the first pill of a row is "All")
- A setting has two values, and each has a name of its own (Seen in [rstr src/app/App.tsx](https://github.com/apcanario/rstr/blob/652497f/src/app/App.tsx): modeRow, Light or Dark)

## Not when

- It is only on or off
  
  **Then: [Switch](../parts/switch.md)**. "On" and "Off" as two buttons take two places to say one thing.
- A panel under it changes with it
  
  **Then: [Tabs](../parts/tabs.md)**. With tabs a screen reader hears that there is a panel, and its name.
- The values are steps of one amount, from less to more, and there are more than five
  
  **Then: [Slider](../parts/slider.md)**. A person drags to a place and does not read ten words.
- The things come in the order of time, in rows of the same steps
  
  **Then: [Step grid](../parts/step-grid.md)**. There one stroke draws over many, and a mark shows what plays now.
- It is on or off, and it waits for the next bar of the music
  
  **Then: [Queued switch](../parts/queued-switch.md)**. A choice counts at once.
- The items are small pictures, and the chosen one shows large
  
  **Then: [Gallery](../parts/gallery.md)**. It is this choice with the large place, its words and its link.
- A tap opens the thing or starts it
  
  **Then: [Card](../parts/card.md)**. Nothing stays chosen then: it is a link or a button on a card.
- A person picks a place on a plan or in a picture: a seat, a point of a map
  
  **Then: Nothing here**. The items stand in a row and have no place of their own.
- One of some named values waits for the next bar of the music
  
  **Then: Nothing here**. The queued switch knows on and off only. The app shows what waits, and refuses the change of the choice until the bar is there.
- There are more than about seven, or the list grows
  
  **Then: [Select](../parts/select.md)**. The part shows all of them and has no way to fold or scroll.
- A form sends some of them, or each needs a line of words
  
  **Then: [Checkbox](../parts/checkbox.md)**. A pressed button sends nothing.
- A form sends the value to a server
  
  **Then: [Radio](../parts/radio.md)**. The items are buttons, and a form does not send them.
- A long list gets short with some groups of choices at the same time
  
  **Then: [Facets](../parts/facets.md)**. It says at each choice how many are left, before the tap.
- Five or more groups are on or off over one picture, and the row must stay one line of a phone
  
  **Then: [Filter rail](../parts/filter-rail.md)**. It shows a small mark for each, and the names and counts in a list that opens.

**Other parts send you here when**

- One of some buttons stays chosen (Rather than [Button](button.md): a person must hear how many there are and which one it is)
- A few short values stand beside each other, and each acts at once (Rather than [Checkbox](checkbox.md): a box and its words need a line of their own)
- There are two to five steps, and each has a name (Rather than [Dial](dial.md): a knob hides the names of the places that it is not on)
- There is one group with two to five choices (Rather than [Facets](facets.md): a sheet, chips and a line with a number are too much for one tap)
- All good answers are known, and there are up to about seven (Rather than [Field](field.md): to pick is faster than to type, and nobody can write it wrong)
- There are three or four groups and nothing else to filter (Rather than [Filter rail](filter-rail.md): all of them have room as buttons, and one tap less)
- It is about units, a currency or a country (Rather than [Language](language.md): the words stay in the same language, and nothing has to hold the place)
- It is one of some named values, and it can count at once (Rather than [Queued switch](queued-switch.md): this part knows on and off only)
- The values are short, stand beside each other and act at once (Rather than [Radio](radio.md): it is the same group with less place, and it acts now; radios are sent with a form)
- There are two to about seven answers, and they fit on the page (Rather than [Select](select.md): all of them are in sight, and one tap is enough)
- There are two to five steps, and each has a name (Rather than [Slider](slider.md): then all names are in sight, and one tap is enough)
- The two values have names of their own (Rather than [Switch](switch.md): "Light" and "Dark": nobody can say which of them is "on")
- A person can also choose "as the system" (Rather than [Theme](theme.md): three answers do not fit in a button that turns)
- It sets a value and shows no panel (Rather than [Tabs](tabs.md): one of many with no panel is a radio group)
- One of them stays chosen (Rather than [Card](card.md): a card has no state that says which of them it is. The items of a choice can hold a picture)
- It sets a value (Rather than [Tiles](tiles.md): an open panel is no value, and a value that a second tap takes away surprises)
- One of the lines is chosen, as a setting (Rather than [Row](row.md): `aria-current` says where a person is, and not what they picked)
- It picks some things for a next step (Rather than [Tick row](tick-row.md): many of a set that a button then uses are choices)
- The choice sets a colour or a size of the thing (Rather than [Gallery](gallery.md): that is a value; let the listener change the picture)
- One picks one of the pictures, and it stays chosen (Rather than [Picture dictionary](picture-dictionary.md): here a tap shows a sign and chooses nothing)
- The page says right or wrong (Rather than [Questions](questions.md): a person must choose an answer then, and the app must know the right one)
- The fields are choices that stay (Rather than [Bands](bands.md): a hit is not a choice: nothing stays chosen)
- The fields are choices of a form (Rather than [Handpan](handpan.md): a hit is not a choice: nothing stays chosen)
- The places are answers of a form (Rather than [Radar](radar.md): a ring round a list of answers says that they repeat, and they do not)
- It is one group of things with no order in time (Rather than [Step grid](step-grid.md): a grid of one row says that the third one comes after the second)
- The lanes are commands or answers (Rather than [Touch pad](touch-pad.md): a lane hears a finger that slides through; a command wants one clear tap)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### One of three, and some of three

**Good.** Both kinds on one page: with the first a tap takes the place of the one before, with the second each tap stands for itself.

choice.walk.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<style>
/* a look draws the state. With no look this line does */
:is([aria-checked="true"], [aria-pressed="true"]) { font-weight: bold; box-shadow: inset 0 0 0 2px; }
</style>

<div data-part="choice" data-el="choice" aria-label="Length">
<button type="button" data-el="item" value="short">Short</button>
<button type="button" data-el="item" value="middle" aria-checked="true">Middle</button>
<button type="button" data-el="item" value="long">Long</button>
</div>
<div data-part="choice" data-el="choice" data-many aria-label="On the way">
<button type="button" data-el="item" value="hills">Hills</button>
<button type="button" data-el="item" value="water" aria-pressed="true">Water</button>
<button type="button" data-el="item" value="shade">Shade</button>
</div>
<p>A middle walk with water.</p>

<script type="module">
import './lib/choice.js';
import { mount } from './lib/core.js';

const [length, way] = document.querySelectorAll('[data-part="choice"]');
let long = 'middle';
const has = new Set(['water']), say = () => { document.querySelector('p').textContent = `A ${long} walk${has.size ? ` with ${[...has].join(' and ')}` : ''}.`; };
length.addEventListener('partchange', e => { long = e.detail.value; say(); });
// with data-many each item says on or off
way.addEventListener('partchange', e => { if (e.detail.on) has.add(e.detail.value); else has.delete(e.detail.value); say(); });
mount(document);
</script>
```

### On and off as two values

**Not so.** One thing that is on or off is a switch: here a person reads three words to learn one.

choice.bad-on-off.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<style>
/* a look draws the state. With no look this line does */
[aria-checked="true"] { font-weight: bold; box-shadow: inset 0 0 0 2px; }
</style>

<p id="wind">Sound of the wind</p>
<div data-part="choice" data-el="choice" aria-labelledby="wind">
<button type="button" data-el="item" value="on">On</button>
<button type="button" data-el="item" value="off" aria-checked="true">Off</button>
</div>

<script type="module">
import './lib/choice.js';
import { mount } from './lib/core.js';

// one switch with the name "Sound of the wind" says the same
mount(document);
</script>
```

**The markup alone, with no script**

choice.html:

```html
<div data-part="choice" data-el="choice" aria-label="Level">
<button type="button" data-el="item" value="low">Low</button>
<button type="button" data-el="item" value="mid" aria-checked="true">Mid</button>
<button type="button" data-el="item" value="high">High</button>
</div>
<div data-part="choice" data-el="choice" data-many aria-label="Sounds">
<button type="button" data-el="item" value="rain" aria-pressed="true">Rain</button>
<button type="button" data-el="item" value="wind">Wind</button>
<button type="button" data-el="item" value="sea" aria-pressed="true">Sea</button>
</div>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py choice --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`choice.js`](../try/lib/choice.js)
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

- A name for the group (`aria-label`, or `aria-labelledby` with the heading over it)
- Two or more buttons with a value and a word
- Which one is chosen at the start: `aria-checked="true"`, or with `data-many` `aria-pressed="true"` on each
- `data-many` on the part, when more than one can be on
- What the value does, in the listener of `partchange`. A tap on the one that is chosen already sends nothing

## Words

- One or two words for a value, of the same kind: "Low, Mid, High", and not "Low, Loud, On"
- The name of the group is a noun, and it is not said again in each item
- The item that takes a filter away is the first one, and its word is "All"

## Keys and access

| Key | What it does |
|---|---|
| `arrows` | the next item, round the end; they pass over an item that is off. One of many: the item is chosen too |
| `Home, End` | the first and the last item |
| `Tab` | one stop for one of many; each item for many |

- One of many is heard as radio buttons with the name of the group and "2 of 3"
- For one of many the keyboard stops one time at the group, and a move to an item chooses it too: do not start slow or loud work with it
- With `data-many` each item is a stop and is heard as pressed or not
- A nav cannot be the part: its own role stays, and nobody hears a group of radio buttons. Take a div

## What it is made of

### Elements

- **choice**: any element; it is the part, named by `aria-label` or `aria-labelledby`. `data-many`: many of the items
- **item**: a button, 2 or more; its value is `value`, `data-value`, id or its words

#### Order

- **item**: left to right: low before high. What does not fit goes on in the next line

### States

- **rest**: as it is
- **hover**: `item:hover`
- **focus**: `item:focus-visible`
- **pressed**: `item:active`
- **chosen**: `item[aria-checked="true"]`, with `data-many` `item[aria-pressed="true"]`
- **disabled**: `item:disabled`, `item[aria-disabled="true"]`

### Events

- **`partchange`**: {value, on, item}, before the change. `preventDefault()` leaves the state to the app

### Rules

#### The library never

- moves or makes a thumb: a front end draws it from `aria-checked`
- tells a segmented look from chips: that is the front end's class

#### The library writes

- role radiogroup or group
- role radio on the items
- `aria-checked` or `aria-pressed`
- tabindex on the items, one of many only

#### When your app draws the state (data-controlled)

the app writes the roles, `aria-checked` or `aria-pressed`, and tabindex; the library sends `partchange` and moves the focus

#### A look draws

- each state above in each mode; chosen differs in more than its colour
- a focus mark with 3:1 against the ground
- a hit area of 44 by 44 px or more
- text at 4.5:1
- no motion with prefers-reduced-motion other than opacity

## Limits

- It sends nothing with a form
- With one of many a person cannot take the choice back to none: write an item for it, such as "All" or "None". A row of filters where a second tap lets go needs `data-many`
- The items stand in one row or break into rows as the look says: nothing scrolls
- Before the script runs the items are plain buttons with no state that one hears
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: stable
- **Since**: [`361cd11`](https://github.com/apcanario/toolkit/commit/361cd11), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Switch](../parts/switch.md), [Tabs](../parts/tabs.md), [Slider](../parts/slider.md), [Step grid](../parts/step-grid.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
