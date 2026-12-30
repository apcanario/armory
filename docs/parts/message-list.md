[Lists and data](../components.md#lists-and-data)

# Message list

(In progress)

The messages of a talk, the newest at the end, with who wrote each, when, and how it stands.

It works, but not each theme draws it yet.

## The component

### A talk about an order

**Good.** A message goes out, one that fails says so and goes again, and an answer grows word by word.

message-list.order.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/message-list.css">
<link rel="stylesheet" href="./lib/message-field.css">
<style>[data-part="message-list"] { --message-list-high: 260px } [data-el="list"] { gap: 12px } [data-el="head"] { gap: 8px } [data-mine] [data-el="words"] { border-inline-end: 3px solid; padding-inline-end: 8px }</style>

<div data-part="message-list" data-el="message-list">
<div data-el="log" role="log" aria-live="off" aria-label="Messages with Mill Bakery">
<ol data-el="list" role="list">
<li data-el="day"><time datetime="2026-12-24">Today</time></li>
<li data-el="message" data-value="m1">
<p data-el="head"><span data-el="by">Mill Bakery</span><time datetime="2026-12-24T08:12">08:12</time></p>
<p data-el="words">Twelve rye loaves are on the way.</p></li>
</ol></div>
<button type="button" data-el="more" hidden>New messages</button>
<p data-el="said" role="status"></p>
</div>
<form data-part="message-field" data-el="message-field">
<label data-el="label" for="message">Message to Mill Bakery</label>
<div data-el="box"><textarea data-el="field" id="message" name="message" rows="1" autocomplete="off"></textarea>
<button data-el="send">Send</button></div>
<p data-el="hint">Enter sends. Shift and Enter make a new line. A message with "no" in it does not go out the first time</p>
</form>

<template id="one"><li data-el="message">
<p data-el="head"><span data-el="by"></span><time></time></p>
<p data-el="words"></p>
<p data-el="state"><span data-el="sent">Sent</span><span data-el="waits" hidden>Waits to go out</span><span data-el="failed" hidden>Not sent</span><button type="button" data-el="again" hidden>Send again</button></p></li></template>

<script type="module">
import './lib/message-list.js';
import './lib/message-field.js';
import { mount } from './lib/core.js';

mount(document);
const list = document.querySelector('[data-part="message-list"]'), form = document.querySelector('[data-part="message-field"]');
const later = ms => new Promise(done => setTimeout(done, ms));

// your server takes a message, and answers this
const failed = new Set();
const write = async text => {
  await later(300);
  if (/\bno\b/i.test(text) && !failed.has(text)) { failed.add(text); return false; }
  return true;
};

// each word goes in as text, so nothing in it is run
function add(by, words, mine) {
  const li = document.getElementById('one').content.firstElementChild.cloneNode(true);
  li.querySelector('[data-el="by"]').textContent = by;
  li.querySelector('[data-el="words"]').textContent = words;
  li.querySelector('time').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  if (mine) li.setAttribute('data-mine', ''); else li.querySelector('[data-el="state"]').remove();
  list.querySelector('[data-el="list"]').append(li);
  return li;
}

async function answer() {
  const li = add('Mill Bakery', '', false), words = li.querySelector('[data-el="words"]');
  li.dataset.is = 'grows';
  for (const word of 'Good. The driver is at your door at nine.'.split(' ')) { await later(60); words.textContent += `${word} `; }
  li.removeAttribute('data-is');
}

form.addEventListener('partchange', async e => {
  const li = add('You', e.detail.text, true);
  li.dataset.is = 'waits';
  if (await write(e.detail.text)) { li.removeAttribute('data-is'); answer(); } else li.dataset.is = 'failed';
});
list.addEventListener('partchange', e => { if (e.detail.does === 'again') e.detail.until = write(e.detail.text); });
</script>
```

## Build with AI

Give your AI this address and tell it what you want.

```
Read https://armory-kit.com/llms.txt and use Message list from armory to build: [what you want]
```

## Install

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Message field comes too: the examples have it. Name all components of your app in one call. With `--look minimal`, or another theme to take, its drawing comes too, into `lib/look/`.

Install:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py message-list message-field --into lib
```

Or copy these files by hand into `lib/`, those of instruments/ into `lib/instruments/`. Then you have no lock.

- [`core.js`](../try/lib/core.js)
- [`art.js`](../try/lib/art.js)
- [`message-field.js`](../try/lib/message-field.js)
- [`message-list.js`](../try/lib/message-list.js)
- [`lib.css`](../try/lib/lib.css)
- [`message-field.css`](../try/lib/message-field.css)
- [`message-list.css`](../try/lib/message-list.css)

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

- Two people, or a person and a program, write to each other in turns (Seen in [README.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/ar-33/README.md), The cases: a shop and its customer write about an order)
- An answer comes word by word, and the person reads it while it grows (Seen in [README.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/ar-33/README.md), The cases: a program answers a question)

### Not when

- People leave notes on a thing, and answer one of them
  
  **Then: [Comments](../parts/comments.md)**. A comment has a heading, answers under it, and can be changed or taken away.
- What happened to a thing, and nobody writes back
  
  **Then: [History](../parts/history.md)**. Nobody is mine or theirs, and nothing is sent.
- Short words that say that an act worked
  
  **Then: [Toast](../parts/toast.md)**. They come and go, and are no talk.
- What the program told, to read again
  
  **Then: [Old notes](../parts/old-notes.md)**. It is one voice, and it has a number of the new ones.

## How to use it

### Your app gives

- Each message in the markup, the oldest first, with its words written by textContent
- `data-value` on each, your id for it: by it the component knows a list that you draw again
- `data-is="grows"` on a message that you fill later, or add it whole: an empty one is heard by its name alone
- `data-mine` on those of the reader, and "You" or their name as the writer
- A time in each, in the words of your language
- `data-is` on a message as it changes: waits, failed, grows
- A listener for `partchange` that sends a failed one again
- The sending, and the keeping: the component has neither
- To get the most out of it: put older messages in before the first one; the component keeps the place of the person

**The markup alone, with no script**

message-list.html:

```html
<div data-part="message-list" data-el="message-list">
<div data-el="log" role="log" aria-live="off" aria-label="Messages with Mill Bakery">
<ol data-el="list" role="list">
<li data-el="day"><time datetime="2026-12-23">Yesterday</time></li>
<li data-el="message" data-value="m1">
<p data-el="head"><span data-el="by" dir="auto">Mill Bakery</span><time datetime="2026-12-23T16:05">16:05</time></p>
<p data-el="words" dir="auto">Can you take twelve rye loaves tomorrow?</p></li>
<li data-el="message" data-mine data-value="m2">
<p data-el="head"><span data-el="by" dir="auto">You</span><time datetime="2026-12-23T16:20">16:20</time></p>
<p data-el="words" dir="auto">Yes, twelve. Thank you.</p>
<p data-el="state"><span data-el="sent">Sent</span><span data-el="waits" hidden>Waits to go out</span><span data-el="failed" hidden>Not sent</span><button type="button" data-part="button" data-el="again" hidden>Send again</button></p></li>
<li data-el="day"><time datetime="2026-12-24">Today</time></li>
<li data-el="message" data-mine data-value="m4" data-is="failed">
<p data-el="head"><span data-el="by" dir="auto">You</span><time datetime="2026-12-24T08:15">08:15</time></p>
<p data-el="words" dir="auto">The back door is locked until ten. Come to the front.</p>
<p data-el="state"><span data-el="sent" hidden>Sent</span><span data-el="waits" hidden>Waits to go out</span><span data-el="failed">Not sent</span><button type="button" data-part="button" data-el="again">Send again</button></p></li>
<li data-el="message" data-value="m5" data-is="grows">
<p data-el="head"><span data-el="by" dir="auto">Mill Bakery</span><time datetime="2026-12-24T08:16">08:16</time></p>
<p data-el="words" dir="auto">I will tell the driver to</p></li>
</ol></div>
<button type="button" data-part="button" data-el="more" hidden>New messages</button>
<p data-el="said" role="status"></p>
</div>
```

## React

[How to take it](../frameworks.md#react): `take.py message-list --react`.

message-list.jsx:

```jsx
import { MessageList, MessageListAgain, MessageListBy, MessageListDay, MessageListFailed, MessageListHead, MessageListList, MessageListLog, MessageListMessage, MessageListMore, MessageListSaid, MessageListSent, MessageListState, MessageListWaits, MessageListWords } from './lib/react/message-list.js';

export function Example() {
  return (
    <MessageList>
      <MessageListLog role="log" aria-live="off" aria-label="Messages with Mill Bakery">
        <MessageListList role="list">
          <MessageListDay>
            <time dateTime="2026-12-23">Yesterday</time>
          </MessageListDay>
          <MessageListMessage data-value="m1">
            <MessageListHead>
              <MessageListBy dir="auto">Mill Bakery</MessageListBy>
              <time dateTime="2026-12-23T16:05">16:05</time>
            </MessageListHead>
            <MessageListWords dir="auto">Can you take twelve rye loaves tomorrow?</MessageListWords>
          </MessageListMessage>
          <MessageListMessage data-mine data-value="m2">
            <MessageListHead>
              <MessageListBy dir="auto">You</MessageListBy>
              <time dateTime="2026-12-23T16:20">16:20</time>
            </MessageListHead>
            <MessageListWords dir="auto">Yes, twelve. Thank you.</MessageListWords>
            <MessageListState>
              <MessageListSent>Sent</MessageListSent>
              <MessageListWaits hidden>Waits to go out</MessageListWaits>
              <MessageListFailed hidden>Not sent</MessageListFailed>
              <MessageListAgain data-part="button" hidden>Send again</MessageListAgain>
            </MessageListState>
          </MessageListMessage>
          <MessageListDay>
            <time dateTime="2026-12-24">Today</time>
          </MessageListDay>
          <MessageListMessage data-mine data-value="m4" data-is="failed">
            <MessageListHead>
              <MessageListBy dir="auto">You</MessageListBy>
              <time dateTime="2026-12-24T08:15">08:15</time>
            </MessageListHead>
            <MessageListWords dir="auto">The back door is locked until ten. Come to the front.</MessageListWords>
            <MessageListState>
              <MessageListSent hidden>Sent</MessageListSent>
              <MessageListWaits hidden>Waits to go out</MessageListWaits>
              <MessageListFailed>Not sent</MessageListFailed>
              <MessageListAgain data-part="button">Send again</MessageListAgain>
            </MessageListState>
          </MessageListMessage>
          <MessageListMessage data-value="m5" data-is="grows">
            <MessageListHead>
              <MessageListBy dir="auto">Mill Bakery</MessageListBy>
              <time dateTime="2026-12-24T08:16">08:16</time>
            </MessageListHead>
            <MessageListWords dir="auto">I will tell the driver to</MessageListWords>
          </MessageListMessage>
        </MessageListList>
      </MessageListLog>
      <MessageListMore data-part="button" hidden>New messages</MessageListMore>
      <MessageListSaid role="status" />
    </MessageList>
  );
}
```

## Get the most out of it

### Words

- The name of the log says with whom: "Messages with Mill Bakery"
- "Not sent" and "Send again", and not "Error"
- A day in words: "Today", "Yesterday", a date

### Limits

- No app has it yet, and four themes draw it: rcl, esc, portfolio and grv
- Words alone: no picture, no file, no bold letters and no links in a message
- Each message is in the page: a talk of thousands of messages needs the app to hold back the old ones
- Two or more messages that come at once into a list with no known one count as a history: nobody hears them
- Only tried in Chromium
- No person has tested it with a screen reader

### Notes on an order, as a talk

**Not so.** Nobody writes back and nobody is mine or theirs: it is a history, take history.

message-list.bad-notes.html:

```html
<link rel="stylesheet" href="./lib/lib.css">
<link rel="stylesheet" href="./lib/message-list.css">

<div data-part="message-list" data-el="message-list">
<div data-el="log" role="log" aria-live="off" aria-label="Order 1042">
<ol data-el="list" role="list">
<li data-el="message"><p data-el="head"><span data-el="by">System</span> <time datetime="2026-12-23T09:00">23 December</time></p><p data-el="words">The order was made.</p></li>
<li data-el="message"><p data-el="head"><span data-el="by">System</span> <time datetime="2026-12-24T06:00">24 December</time></p><p data-el="words">The order left the shop.</p></li>
</ol></div>
<button type="button" data-el="more" hidden>New messages</button>
<p data-el="said" role="status"></p>
</div>

<script type="module">
import './lib/message-list.js';
import { mount } from './lib/core.js';

mount(document);
</script>
```

### Beside it

[Message field](../parts/message-field.md), [Comments](../parts/comments.md), [History](../parts/history.md), [Old notes](../parts/old-notes.md), [Toast](../parts/toast.md), [Copy](../parts/copy.md)

## Keys and access

| Key | What it does |
|---|---|
| `Tab` | to the list, then to each button in it, then to "new messages" |
| `ArrowUp, ArrowDown, PageUp, PageDown, Home, End` | scroll the list that has the focus (native) |
| `Enter, Space` | press a button (native) |

- The list is a log with a name, and a key scrolls it
- A new message of another one is heard with the name of its writer
- A growing message is heard one time, when it is whole
- That a message did not go out is heard
- Mine and theirs differ by their side and their name, and not by colour alone
- With forced colours mine have an edge

## What it is made of

### Elements

- **message-list**: any element; it is the component
- **log**: in it: the box that scrolls, with `role="log"`, `aria-live="off"` and a name (`aria-label`)
- **list**: in the log: an ol with `role="list"`
- **day**: optional: in the list, where a day begins: an li with a time
- **message**: in the list: an li for each message, the oldest first. `data-mine`: it is from the person who reads. `data-value`: your id for it. `data-is`: how it stands
- **head**: in a message: who and when
- **by**: in the head: the name of the writer, also for a message of the reader ("You")
- **words**: in a message: the text. Write it with textContent
- **state**: optional: in a message of the reader: the line with the three words and the button
- **sent**: optional: in the state: the words for a message that went out
- **waits**: optional: in the state: the words for one that is on its way
- **failed**: optional: in the state: the words for one that did not go out. A screen reader hears them
- **again**: optional: in the state: a button that sends it again
- **more**: a button after the log, hidden: new messages are under what the person reads
- **said**: a p with `role="status"`: what a screen reader hears. It is not seen

#### Takes

- **`data-is`**: on a message: "waits", "failed" or "grows". With none it went out
- **`data-mine`**: on a message: it is from the person who reads

#### Layout

`message-list.css`: the messages one under the other, theirs at the start and mine at the end, in a box that scrolls (`--message-list-high`)

#### The rule

the messages are in your markup, the oldest first, and you add and change them. The list stays at its end for a person who is at its end, also while a message grows and when a message of their own comes. A person who went up stays where they are, and a key says that there are new messages. A screen reader hears a message of another one when it is there, a growing one one time when it is whole, and that one of theirs did not go out. What you put in before the newest one that was there is older, and is not told; a person who is not at the end keeps what they see. Two or more that come when no known one is left are a history, or a list drawn again, and are not told. A message is known by its node or its `data-value`. While a person has words marked in the list, it does not move for what grows

### States

- **rest**: as it is
- **hover**: a `button:hover`
- **focus**: `log:focus-visible`, a `button:focus-visible`
- **waits**: `message[data-is="waits"]`
- **failed**: `message[data-is="failed"]`
- **grows**: `message[data-is="grows"]`
- **new messages**: `more:not([hidden])`
- **dense**: optional: inside `[data-size="dense"]`, for a mouse: smaller, and a target of 24 by 24 px or more

### Events

- **`partchange`**: {does: "again", text, value}: send this message again. The component sets `data-is="waits"`. Set `e.detail.until` to the promise of your write: it ends in no words, or in "failed" when the promise breaks or gives false. With no promise you write `data-is` yourself

### Rules

#### The library never

- sends or saves a message
- reads the words of a message as HTML
- writes a time
- takes a message away

#### The library writes

- tabindex on the log, when it is missing
- the scroll of the log
- hidden on sent, waits, failed, again and more
- `dir="auto"` on by and words, when it is missing
- `aria-busy` on a message that grows
- the words of said
- `data-is` on a message that is sent again, and tabindex on it for the focus

#### When your app draws the state (data-controlled)

the app writes hidden on sent, waits, failed and again, `aria-busy` and `data-is`. The component still writes the scroll, hidden on more, and the words of said

#### A theme draws

- no box round the list or round a message of another one
- mine told from theirs by its side, its name and a ground
- who and when small over the words
- a day as a quiet line
- failed in more than its colour
- what grows ends in a caret that stands still
- 44 px or more for each button, 24 or more when dense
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
