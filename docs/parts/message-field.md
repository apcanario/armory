[Inputs and selection](../components.md#inputs-and-selection)

# Message field

(In progress)

A field to write a message, that grows with its words and sends them in one step.

It works, but not each theme draws it yet.

## The component

### A question to a program

**Good.** While the answer comes the button is off and the words stay.

message-field.question.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/message-field.css">

<form data-part="message-field" data-el="message-field">
<label data-el="label" for="question">Your question</label>
<div data-el="box"><textarea data-el="field" id="question" name="question" rows="1" autocomplete="off"></textarea>
<button data-el="send">Ask</button></div>
<p data-el="hint">Enter asks. Shift and Enter make a new line</p>
</form>
<p role="status"></p>

<script type="module">
import './lib/message-field.js';
import { mount } from './lib/core.js';

mount(document);
const form = document.querySelector('form'), ask = form.querySelector('[data-el="send"]'), told = document.querySelector('[role="status"]');
form.addEventListener('partchange', e => {
  // the words stay in the field while the answer comes
  ask.setAttribute('aria-disabled', 'true');
  told.textContent = `You asked: ${e.detail.text}`;
  setTimeout(() => ask.removeAttribute('aria-disabled'), 1500);
});
</script>
```

## Build with AI

Give your AI this address and tell it what you want.

```
Read https://armory-kit.com/llms.txt and use Message field from armory to build: [what you want]
```

## Install

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all components of your app in one call. With `--look minimal`, or another theme to take, its drawing comes too, into `lib/look/`.

Install:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py message-field --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`art.js`](../try/lib/art.js)
- [`message-field.js`](../try/lib/message-field.js)
- [`lib.css`](../try/lib/lib.css)
- [`message-field.css`](../try/lib/message-field.css)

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

- A person writes short messages one after the other, and each goes out with no press of a button (Seen in [README.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/ar-33/README.md), The cases: a shop and its customer write about an order)

### Not when

- One long text in a form, sent with the other fields
  
  **Then: [Field](../parts/field.md)**. There a person writes lines, and nothing may go out too early.
- A note on a thing, with answers under it
  
  **Then: [Comments](../parts/comments.md)**. It has its own field, and keeps the words till the write is done.
- A text with headings, lists or links
  
  **Then: [Text editor](../parts/text-editor.md)**. A message is words alone.
- One line to find something
  
  **Then: [Search](../parts/search.md)**. It is no message.

## How to use it

### Your app gives

- A label that says to whom
- A listener for `partchange` that sends detail.text
- A call of `sync()` after you set value: you empty the field, or put a text back
- No form round it: the component is a form, and no form stands inside another one
- `aria-disabled` on the button while you cannot take a message
- To get the most out of it: a hint that says how a message goes out and how a new line is made

**The markup alone, with no script**

message-field.html:

```html
<form data-part="message-field" data-el="message-field">
<label data-el="label" for="message">Message to Mill Bakery</label>
<div data-el="box"><textarea data-el="field" id="message" name="message" rows="1" dir="auto" autocomplete="off"></textarea>
<button data-part="button" data-kind="main" data-el="send">Send</button></div>
<p data-el="hint">Enter sends. Shift and Enter make a new line</p>
</form>
```

## React

[How to take it](../frameworks.md#react): `take.py message-field --react`.

message-field.jsx:

```jsx
import { useState } from 'react';
import { MessageField, MessageFieldBox, MessageFieldField, MessageFieldHint, MessageFieldLabel, MessageFieldSend } from './lib/react/message-field.js';

export function Example() {
  const [value, setValue] = useState('');
  return (
    <MessageField>
      <MessageFieldLabel htmlFor="message">Message to Mill Bakery</MessageFieldLabel>
      <MessageFieldBox>
        <MessageFieldField id="message" name="message" rows={1} dir="auto" value={value} onInput={e => setValue(e.currentTarget.value)} />
        <MessageFieldSend data-part="button" data-kind="main">Send</MessageFieldSend>
      </MessageFieldBox>
      <MessageFieldHint>Enter sends. Shift and Enter make a new line</MessageFieldHint>
    </MessageField>
  );
}
```

## Get the most out of it

### Words

- The label: "Message to Mill Bakery", "Your question"
- The button: "Send", or "Ask" for a question to a program

### Limits

- No app has it yet, and four themes draw it: rcl, esc, portfolio and grv
- On a phone the key for a new line sends: a new line needs a keyboard with a shift key
- No file and no picture: take upload beside it
- A draft is gone when the page is closed
- After a send Ctrl+Z does not bring the words back
- Only tried in Chromium
- No person has tested it with a screen reader

### An address

**Not so.** An address has lines, and it would go out after the first one: take field.

message-field.bad-address.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/message-field.css">

<form data-part="message-field" data-el="message-field">
<label data-el="label" for="address">Your address</label>
<div data-el="box"><textarea data-el="field" id="address" name="address" rows="1"></textarea>
<button data-el="send">Save</button></div>
</form>

<script type="module">
import './lib/message-field.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

### Beside it

[Message list](../parts/message-list.md), [Field](../parts/field.md), [Comments](../parts/comments.md), [Text editor](../parts/text-editor.md), [Search](../parts/search.md), [At name](../parts/at-name.md)

## Keys and access

| Key | What it does |
|---|---|
| `Enter` | sends |
| `Shift+Enter` | a new line (native) |
| `Tab` | to the field, then to the button (native) |

- It is a text field with its label
- A key sends, and a key makes a new line, and the hint says which
- A person who composes letters, as in Japanese, sends nothing by that
- The focus stays in the field after a send

## What it is made of

### Elements

- **message-field**: a form; it is the component
- **label**: in it: the label of the field
- **box**: in it: the field and the button
- **field**: in the box: a textarea with a name and `rows="1"`
- **send**: in the box: the button that sends, a button of the form
- **hint**: optional: what the keys do

#### Layout

`message-field.css`: the button at the end of the field, on the line of the last words; with no room it goes under the field. The most height: `--message-field-high`

#### Order

- **field, send**: as one reads: the field is before the button

#### The rule

the field grows with its words up to `--message-field-high`, then it scrolls. Enter sends, and not while a person composes letters (IME), with a key that is held, or with Ctrl, Alt or Meta. Nothing is sent when there are spaces alone, when the field is disabled or read only, or the button is off. The form never loads a page

### States

- **rest**: as it is
- **hover**: `field:hover`, `send:hover`
- **focus**: `field:focus-visible`
- **disabled**: `field:disabled`
- **read only**: `field:read-only`
- **off**: `send[aria-disabled="true"]`: the app is busy, and the words stay
- **dense**: optional: inside `[data-size="dense"]`, for a mouse: smaller, and a target of 24 by 24 px or more

### Events

- **`partchange`**: {text}: send it. The text has no spaces or lines at its ends. The field is empty right after it; `preventDefault()` keeps the words. After you set value, call `sync()`
- **input**: native, with each character

### Rules

#### The library never

- sends a message to a server
- saves a draft
- makes a list of the messages

#### The library writes

- the height of the field, in its style
- value of the field: empty after it was taken
- `dir="auto"` on the field, when it is missing
- the focus: on the field after a send

#### When your app draws the state (data-controlled)

the app writes value and calls `sync()`; the component sets the height and the focus

#### A theme draws

- the edge and the ground of a field
- the main button beside it
- the focus with 3:1 against the ground
- 44 px or more high, 24 or more when dense
- text at 4.5:1

### Status

- **State**: (In progress)
- **Since**: [`23e5493a`](https://github.com/apcanario/toolkit/commit/23e5493a), 2026-12-30
- **Tested by a person with a screen reader**: Not yet

**In the changelog**

- Version 0.7.0 (2026-12-30)

**Where it comes from**

The comparison with other kits of 28 December 2026 (AR-24.9): shadcn/ui and @ant-design/x have chat components

## Themes

- **Drawn in**: esc, grv, portfolio, rcl
- **From its values alone, with take.py and not on this page**: minimal, ram, wado, rdr, academy, rlx, fantasy, scifi, eightbit, tube
- **Not drawn yet in**: rstr

Version 0.7.0. Commit [54cbd45](https://github.com/apcanario/toolkit/commit/54cbd45558d109dd10e74f45948dc639cb8e256a).
