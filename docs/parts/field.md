[Inputs and selection](../index.md#inputs-and-selection)

# Field

Stable

Words or a number that a person types, with its name, a hint, and an error that says how to repair it.

## Use it when

- A person gives a thing its name, or changes it (Seen in [groovebox src/ui/sheets.tsx](https://github.com/apcanario/groovebox/blob/762b969/src/ui/sheets.tsx): #section-name, with a button "Rename")
- The words of the person are the content (Seen in [rstr src/app/App.tsx](https://github.com/apcanario/rstr/blob/652497f/src/app/App.tsx): `Field()`, a line of the poster, drawn while it is typed)
- A few words are repaired in a small sheet (Seen in [ram www/index.html](https://github.com/apcanario/ram/blob/95a79eb/www/index.html): #act-input, with the label "The words")
- A list gets shorter while a person types (Seen in [wado-ryu site/index.html](https://github.com/apcanario/wado-ryu/blob/5b5b03a/site/index.html): `GlossaryView()`, the search in the glossary)

## Not when

- All good answers are known, and there are up to about seven
  
  **Then: [Choice](../parts/choice.md)**. To pick is faster than to type, and nobody can write it wrong.
- All good answers are known, there are many, and one list with all of them is enough
  
  **Then: [Select](../parts/select.md)**. The browser shows the list, and goes to the letters that one types.
- A person picks one of many from a list that gets shorter under the input
  
  **Then: Nothing here**. The library has the input and not the list to pick from: no combobox. A field alone can make a list on the page shorter.
- It is about more than one value, or about the whole form
  
  **Then: [Alert](../parts/alert.md)**. An error at one input says that this one is wrong.
- The words look for something and are not kept
  
  **Then: [Search](../parts/search.md)**. It has a button that empties it, and says how much was found.
- It is a date
  
  **Then: The native `<input type=date>`**. The browser has the calendar and the order of day and month of the person.
- A number is found by ear or by eye, and not known before
  
  **Then: [Dial: number](../parts/dial.md#forms)**. A drag tries many values in one move.
- More or less of something, with no exact number
  
  **Then: [Slider](../parts/slider.md)**. Nobody knows that a sound is at 43.
- There are some names in a list, and each can be written, moved and taken out
  
  **Then: [Edit list](../parts/edit-list.md)**. One field knows no row, no order and no way back for a row that went.
- The words look through things of more than one kind
  
  **Then: [Find all](../parts/find-all.md)**. What fits stands under it in groups, each with its count.

**Other parts send you here when**

- A person changes the text first (Rather than [Copy](copy.md): then it is a field; the copy part can stand round it)
- A person knows the number and writes it, in a form (Rather than [Dial](dial.md): a field has a hint and an error, and nobody has to find out that one can drag)
- A person knows the name of the thing (Rather than [Facets](facets.md): one word is quicker than groups; a field can also be one of the groups here)
- A person looks for one thing by its name (Rather than [Filter rail](filter-rail.md): a search is faster than a filter)
- It is one short list, under about 30 lines (Rather than [Find all](find-all.md): all of it is in view: a field over the list makes it shorter)
- A person writes a value, and nothing is looked for (Rather than [Find all](find-all.md): nothing has to stand under it)
- The words are the answer, and they are kept (Rather than [Search](search.md): a sign that empties it stands too near to what a person wrote)
- A person knows the value and writes it faster than they find it (Rather than [Select](select.md): a year of birth is four keys, and a list of a hundred lines)
- A person knows the number (Rather than [Slider](slider.md): to hit 1987 on a line of 300 px takes luck)
- A person looks for one thing by its name (Rather than [Sphere](sphere.md): a search is faster; the ball shows ten names at a time)
- A person looks for one thing by its name (Rather than [Thread](thread.md): a closed year does not show what is in it)
- One value is wrong (Rather than [Alert](alert.md): the words belong to the input: there they are read with it)
- A value is not right (Rather than [Toast](toast.md): the error must stay, beside the value, until it is repaired)
- The answer is written (Rather than [Questions](questions.md): a text needs a field)
- A person types a number (Rather than [Handpan](handpan.md): a form wants a value that one can read and correct)
- The two amounts are exact numbers, such as a width and a height (Rather than [Touch pad](touch-pad.md): a finger is about 40 px wide)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Three digits

**Good.** The hint comes before the mistake, and the error says how to repair it. It comes when a person leaves the field, and goes while they type.

field.locker.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="field" data-el="field">
<label data-el="label" for="locker">Locker</label>
<input data-el="input" id="locker" type="text" inputmode="numeric" pattern="[0-9]{3}" required autocomplete="off">
<p data-el="hint">Three digits, on the door</p>
<p data-el="error" hidden>Write three digits, as 042.</p>
</div>

<script type="module">
import './lib/field.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

### A rule of your own

**Good.** The browser cannot know which names are taken: the app says it with `setCustomValidity()`, and the rest is the same.

field.own-rule.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="field" data-el="field">
<label data-el="label" for="team">Name of the team</label>
<input data-el="input" id="team" type="text" required autocomplete="off">
<p data-el="hint">Red Kites and Night Owls are taken</p>
<p data-el="error" hidden>Write a name that no team has.</p>
</div>

<script type="module">
import './lib/field.js';
import { mount } from './lib/core.js';

const input = document.querySelector('[data-el="input"]'), taken = ['red kites', 'night owls'];
// on the input itself, so that the rule is there before the library looks at it. An empty string: it is valid
input.addEventListener('input', () => input.setCustomValidity(taken.includes(input.value.trim().toLowerCase()) ? 'taken' : ''));
mount(document);
</script>
```

### An error that does not help

**Not so.** Nothing says what a good code looks like, not before the mistake and not after it.

field.bad-error.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="field" data-el="field">
<label data-el="label" for="code">Code</label>
<input data-el="input" id="code" type="text" pattern="[A-Z]{2}-[0-9]{4}" required autocomplete="off">
<p data-el="error" hidden>Invalid value.</p>
</div>

<script type="module">
import './lib/field.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

**The markup alone, with no script**

field.html:

```html
<div data-part="field" data-el="field">
<label data-el="label" for="day">Day</label>
<input data-el="input" id="day" type="text" inputmode="numeric" pattern="[1-9]|[12][0-9]|3[01]" required value="24" autocomplete="off">
<p data-el="hint">1 to 31</p>
<p data-el="error" hidden>Write 1 to 31.</p>
</div>
```

## Take it

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py field --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`entry.js`](../try/lib/entry.js)
- [`field.js`](../try/lib/field.js)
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

- A label: always, and always in sight
- The rule: required, pattern, type, or `setCustomValidity()` for a rule of your own
- The words of the hint and of the error, with hidden on the error
- Type, inputmode and autocomplete: they decide which keyboard a phone shows and what it fills in
- Place under the input for the error, so that nothing moves: the look has it, a page of your own must

## Words

- The label is a noun: "Locker"
- The hint says what a good answer looks like, and it stays: "Three digits, on the door"
- The error says what to write: "Write three digits, as 042.", and not "Invalid value"
- The words in an empty input (placeholder) are no label and no hint: they go away at the first letter

## Keys and access

- The label is the name of the input, and a tap on it goes there
- The hint and the error are read with the input
- The error is said when it comes, and the input is heard as not valid
- The look shows an error in more than its colour: the front check asks for it

## What it is made of

### Elements

- **field**: any element; it is the part
- **input**: input or textarea
- **label**: a label
- **hint**: optional: words that are always there
- **error**: optional: the app's words, hidden while the value is valid

#### Order

- **label, input**: as one reads: the name is over the input or at its left

#### The rule

a native one (required, pattern, type), or the app's own with `setCustomValidity()`. The error shows when the person leaves the field or sends the form, and goes while they type

### States

- **rest**: as it is
- **hover**: `input:hover`
- **focus**: `input:focus-visible`
- **empty**: `input:placeholder-shown`
- **not valid**: `input[aria-invalid="true"]`
- **disabled**: `input:disabled`
- **read only**: `input:read-only`

### Events

- **input**: native
- **change**: native
- **`partchange`**: {valid}, before the error shows or goes. `preventDefault()` leaves it to the app

### Rules

#### The library never

- has words of its own
- changes what a person typed
- tells of an error while the person still types

#### The library writes

- for on the label, id where one is missing
- `aria-describedby` from the hint and the error that show
- `aria-invalid`, only with an error element
- role alert on the error
- hidden on the error

#### When your app draws the state (data-controlled)

the app writes all of these

#### A look draws

- label, text, hint and error
- not valid in more than its colour
- place for the error, so that nothing moves
- a focus mark with 3:1 against the ground
- a height of 44 px or more
- text at 4.5:1; 16 px or more in the input (`lib.css` holds it)

## Limits

- None of the nine public apps has a rule in a field yet (required, pattern, setCustomValidity): the error is tried in tests only
- One input with one label: no group of fields, and no error for the whole form
- No search with a list under it, no mask, no button that shows a password
- Text of 16 px or more, or iOS zooms into the page: `lib.css` holds it
- Before the script runs the hint is not tied to the input
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: stable
- **Since**: [`361cd11`](https://github.com/apcanario/toolkit/commit/361cd11), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Choice](../parts/choice.md), [Slider](../parts/slider.md), [Sheet](../parts/sheet.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
