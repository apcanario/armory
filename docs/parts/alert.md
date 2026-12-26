[Feedback and status](../index.md#feedback-and-status)

# Alert

Trial

A short message that stays in the page: good to know, done, be careful, or it failed.

## Use it when

- A note stands beside a text, and a person can miss it with no harm (Seen in [2026-12-23-components.md](https://github.com/apcanario/toolkit/blob/main/docs/plans/2026-12-23-components.md), callout: learning and wado set a note beside the text)
- A form was not sent, and the reason stays until it is repaired (A pattern of [WAI-ARIA: alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/))

## Not when

- It can go away by itself after some seconds
  
  **Then: [Toast](../parts/toast.md)**. An alert keeps its place, and the page is longer for it.
- One value is wrong
  
  **Then: [Field](../parts/field.md)**. The words belong to the input: there they are read with it.
- The person must answer before anything goes on
  
  **Then: [Sheet](../parts/sheet.md)**. An alert can be passed by.
- It is a thing in a list with a title and some words
  
  **Then: [Card](../parts/card.md)**. A sign says "look here", and after three of them nobody does.

**Other parts send you here when**

- It is about more than one value, or about the whole form (Rather than [Field](field.md): an error at one input says that this one is wrong)
- It is always true, such as "no network" (Rather than [Toast](toast.md): it stays in the page as long as it is so)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### Not saved

**Good.** The title says what happened, the text what to do, and it is heard when it comes.

alert.not-saved.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<button type="button" id="save">Save</button>
<div role="alert" id="place"></div>
<template id="failed"><div data-part="alert" data-el="alert" data-kind="fault"><p data-el="title">Not saved</p><p data-el="text">No network. Try again.</p></div></template>

<div data-el="group">
<div data-part="alert" data-el="alert" data-kind="info">
<p data-el="title">Good to know</p>
<p data-el="text">Rain plays offline.</p>
</div>
</div>

<script type="module">
document.getElementById('save').addEventListener('click', () => {
  document.getElementById('place').replaceChildren(document.getElementById('failed').content.cloneNode(true));
});
</script>
```

### Only a colour

**Not so.** "Attention" says nothing, and without its colour nobody knows how bad it is.

alert.bad-colour.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<div data-part="alert" data-el="alert" data-kind="fault" style="background: #fdd">
<p data-el="title">Attention</p>
</div>
```

**The markup alone, with no script**

alert.html:

```html
<div data-el="group">
<div data-part="alert" data-el="alert" data-kind="info"><p data-el="title">Good to know</p><p data-el="text">Rain plays offline.</p></div>
<div data-part="alert" data-el="alert" data-kind="success"><p data-el="title">Saved</p><p data-el="text">It is in your list.</p></div>
<div data-part="alert" data-el="alert" data-kind="warning"><p data-el="title">Be careful</p><p data-el="text">5 minutes are left.</p></div>
<div data-part="alert" data-el="alert" data-kind="fault"><p data-el="title">Not saved</p><p data-el="text">No network. Try again.</p></div>
</div>
```

## Take it

This part has no script: it is markup, and a look draws it. It needs one file, [lib.css](../try/lib/lib.css).

## Your app gives

- `data-kind`: info, success, warning or fault
- A title that says it with no colour and no sign
- For one that comes later: an element that is in the page before, with `role="status"`, or `role="alert"` when a fault stops the person
- What takes it away again

## Words

- The title in two to four words: "Not saved"
- The text says what to do now: "No network. Try again."
- Not "Error" or "Attention": say what it is

## Keys and access

- The title carries the kind: the sign is drawn and is not heard
- One that is in the page from the start is read in its place
- One that comes later is heard only when the element that takes it was there before

## What it is made of

### Elements

- **alert**: any element; it is the part, with `data-kind`
- **title**: what happened, in two to four words: it says the kind with no colour and no sign
- **text**: optional: what a person can do now
- **group**: optional: what holds them

#### Roles

one that is in the page from the start has none. For one that comes later the app has an element with `role="status"` (or `role="alert"` for a fault that stops the person) in the page first, and puts the alert into it: then it is heard

### States

- **information**: `[data-kind="info"]`
- **success**: `[data-kind="success"]`
- **warning**: `[data-kind="warning"]`
- **fault**: `[data-kind="fault"]`

### Events

None.

### Rules

#### The library never

- has code for it: the contract is this file
- takes it away after a time: toast does that

#### A look draws

- a sign for each kind with a form of its own, so that one knows it with no colour
- text at 4.5:1, the sign at 3:1

## Limits

- No public app runs on this part yet: so it is a trial
- No button that closes it
- Four kinds and no more
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: trial
- **Since**: [`ffec0da`](https://github.com/apcanario/toolkit/commit/ffec0da), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Toast](../parts/toast.md), [Field](../parts/field.md), [Card](../parts/card.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
