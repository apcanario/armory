[Inputs and selection](../index.md#inputs-and-selection)

# Radio

Trial

One of a few answers, with all of them in sight and words beside each.

## Use it when

- A person picks one of a few answers in a form, and each needs some words (A pattern of [WAI-ARIA: radio](https://www.w3.org/WAI/ARIA/apg/patterns/radio/))

## Not when

- The values are short, stand beside each other and act at once
  
  **Then: [Choice](../parts/choice.md)**. It is the same group with less place, and it acts now; radios are sent with a form.
- There are more than about seven, or the list grows
  
  **Then: [Select](../parts/select.md)**. A long column of circles pushes the rest of the form away.
- More than one can be on
  
  **Then: [Checkbox](../parts/checkbox.md)**. A radio that is on goes off only when another one goes on.
- It is one thing that is on or off
  
  **Then: [Checkbox](../parts/checkbox.md)**. Two radios with yes and no are one box.

**Other parts send you here when**

- Only one of them can be on (Rather than [Checkbox](checkbox.md): two boxes that turn each other off do what nobody expects of a box)
- A form sends the value to a server (Rather than [Choice](choice.md): the items are buttons, and a form does not send them)
- Each answer needs some words before one can pick it (Rather than [Select](select.md): an option has one short line, and it is out of sight until one opens the list)

## Examples

Each one runs as you copy it: alone in an empty page, with `lib/` beside it and no look.

### When to say it

**Good.** Three answers in sight, one of them is on, and the words can be tapped.

radio.remind.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<fieldset data-part="radio" data-el="set">
<legend data-el="label">Remind me</legend>
<label data-el="item"><input data-el="box" type="radio" name="when" value="0"><span data-el="words">When it starts</span></label>
<label data-el="item"><input data-el="box" type="radio" name="when" value="10" checked><span data-el="words">10 minutes before</span></label>
<label data-el="item"><input data-el="box" type="radio" name="when" value="60"><span data-el="words">1 hour before</span></label>
</fieldset>
```

### No name for the set

**Not so.** Each input has a name of its own: all three can be on, and nobody can turn one off.

radio.bad-name.html:

```html
<link rel="stylesheet" href="./lib/lib.css">

<fieldset data-part="radio" data-el="set">
<legend data-el="label">Remind me</legend>
<label data-el="item"><input data-el="box" type="radio" name="when-0" value="0"><span data-el="words">When it starts</span></label>
<label data-el="item"><input data-el="box" type="radio" name="when-10" value="10"><span data-el="words">10 minutes before</span></label>
<label data-el="item"><input data-el="box" type="radio" name="when-60" value="60"><span data-el="words">1 hour before</span></label>
</fieldset>
```

**The markup alone, with no script**

radio.html:

```html
<fieldset data-part="radio" data-el="set">
<legend data-el="label">Remind me</legend>
<label data-el="item"><input data-el="box" type="radio" name="when" value="0"><span data-el="words">When it starts</span></label>
<label data-el="item"><input data-el="box" type="radio" name="when" value="10" checked><span data-el="words">10 minutes before</span></label>
<label data-el="item"><input data-el="box" type="radio" name="when" value="60"><span data-el="words">1 hour before</span></label>
</fieldset>
```

## Take it

This part has no script: it is markup, and a look draws it. It needs one file, [lib.css](../try/lib/lib.css).

## Your app gives

- A native input in a label, with its words: a tap on the words counts too
- A fieldset with a legend that asks the question
- One name for all inputs of the set, and a value on each
- One that is on at the start, when there is a good answer; if not, required and none

## Words

- The legend is the question: "Remind me"
- The answers have one form, and the usual one comes first
- No answer needs another one to be understood

## Keys and access

| Key | What it does |
|---|---|
| `all of them` | native: one tab stop, the arrows go and choose |

- It is heard as a radio button with its words, on or off, and how many there are
- The legend is read with it
- The set is one stop of the keyboard

## What it is made of

### Elements

- **set**: a fieldset; it is the part
- **label**: the legend: the question
- **item**: a label: it holds the box and its words, and all of it can be tapped
- **box**: an input of the type radio; all of one set have one name
- **words**: the name of the answer

### States

- **rest**: as it is
- **chosen**: `input:checked`
- **hover**: `item:hover`
- **focus**: `input:focus-visible`
- **pressed**: `item:active`
- **disabled**: `input:disabled`

### Events

- **change**: native

### Rules

#### The library never

- has code for it: the contract is this file

#### A look draws

- chosen and not chosen, so that one sees which is which without colour
- a mark that is not the one of the checkbox: it is round where the look has round things, or it is full where the checkbox has a check
- a mark of 24 to 28 px, and an edge with 3:1
- a focus mark with 3:1 against the ground
- a height of 44 px or more for each item
- text at 4.5:1
- no motion with prefers-reduced-motion other than opacity

## Limits

- No public app runs on this part yet: so it is a trial
- Nobody can go back to none of them
- No error of its own: with required the browser shows one, in its own words
- The looks are not tested from right to left
- No person has tested it with a screen reader

## Status

- **State**: trial
- **Since**: [`ffec0da`](https://github.com/apcanario/toolkit/commit/ffec0da), 2026-12-25
- **Tested by a person with a screen reader**: Not yet
- **Beside it**: [Choice](../parts/choice.md), [Checkbox](../parts/checkbox.md), [Select](../parts/select.md)

**In the changelog**

- Version 0.1.0 (2026-12-25)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
