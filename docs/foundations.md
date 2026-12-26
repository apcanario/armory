# Foundations

## Three things, and each knows its own

|  | It knows | It never has |
|---|---|---|
| **The library** | what a part does: its states, its keys, the focus, the words for a screen reader | a colour, a font, a sound, your data |
| **A look** | how each part is drawn in each state, light and dark | a state, a word, a place or a size of what a finger hits |
| **Your app** | what the part is for: the words, the values, the sound | a copy of the library that was edited by hand |

A part is native HTML. `data-part` names the part and `data-el` names each element in it. One call, `mount(document)`, makes all parts of the page live, also those that come later.

Most parts send `partchange` before they change. Your listener reads `e.detail`. `e.preventDefault()` keeps the part as it is. A part that is one native control sends its native event: a slider has `input`, a sheet has `close`. The page of the part says which. The state is in ARIA and in native attributes, so your CSS and your code read it there.

## The use is the same always, the drawing adapts

A hand that knows a part in one look knows it in all. The places, the sizes and the gestures of an instrument belong to the part. A look decides the material, the colour, the line, the type and the light. It never moves a target.

## Tokens and the four roles

A look is a folder: its tokens, its CSS, its markup for each part, its fonts with their licences. Each look has token names of its own. Four roles have the same name in all looks, in the file `roles.json`:

- **ground**: what a tile stands on
- **text**: what a person reads
- **accent**: the one colour that says "here"
- **line**: edges and rules

## Motion

A change of state is a short transition. Nothing moves at rest. When a person asks for less motion, nothing goes from place to place: a change is light only.

## Focus

The keyboard stops one time at a group, and moves in it from there. The mark of the focus has a contrast of 3:1 against its ground, in each look. A sheet holds the focus and gives it back.

## Access

- Each part has live native elements under the drawing. A finger, a key and a screen reader use the same box.
- A place to tap is 44 by 44 px or more. Text has a contrast of 4.5:1. Chosen differs in more than its colour. A program checks this for the standard parts in each look.
- **Not tested: a person with a screen reader.** Each page says when one tested the part.

## What the library does not have

It has no menu with levels, no tree, no date picker of its own, no table for thousands of rows, and no words in any language. When you need these, take Carbon, Primer or React Aria. The parts that each kit has are here so that the others have a page to live in.

## Engines

Small modules with no look, for the work behind a part. An app takes them by copy, as it takes the parts.

- [clock](https://github.com/apcanario/armory/tree/main/engines/clock): Windows of audio time, ahead of the ear, for an app that puts notes into them.
- [file-out](https://github.com/apcanario/armory/tree/main/engines/file-out): A file that the app made leaves the app: to the share sheet of the phone, or as a download.
- [haptics](https://github.com/apcanario/armory/tree/main/engines/haptics): One short vibration, where the phone can.
- [pitch](https://github.com/apcanario/armory/tree/main/engines/pitch): The frequency of a note.
- [random](https://github.com/apcanario/armory/tree/main/engines/random): Random numbers from a seed: the same seed gives the same numbers, on each machine.
- [sound-start](https://github.com/apcanario/armory/tree/main/engines/sound-start): Opens the audio of the page, wakes it and lets it sleep.
- [stage](https://github.com/apcanario/armory/tree/main/engines/stage): A canvas with the size of its box, and the frames to draw on it; or a small picture on it in whole pixels.
- [storage](https://github.com/apcanario/armory/tree/main/engines/storage): One database of the app in IndexedDB, with its versions, and work in whole transactions.
- [wake-lock](https://github.com/apcanario/armory/tree/main/engines/wake-lock): Keeps the screen on.

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
