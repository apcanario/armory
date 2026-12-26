# Changes

What came into the library, the newest first.

## 2026-12-26

**Version 0.3.0**

- **[Make your kit](https://github.com/apcanario/armory/blob/main/docs/make-your-kit.html),** a page of the documentation: take one of the 15 looks, change its colours, corners, lines, spaces and typeface, put effects on it, and download it with the parts that you choose. All of it happens in your browser. With no effect a kit has the rules of the look, one for one.
- Changed: **The parts are in eight groups by what a person does with them,** in the documentation and in each contract: Actions, Inputs and selection, Navigation, Layout and overlays, Lists and data, Feedback and status, Reading and media, Music. No file moved, and no name of a part changed. The field `group` of a contract has a new value; if a program of yours reads `"group": "form"`, read `"tile": "form"` now.
- Changed: The board of all parts in all looks (`ui/gallery/`) has the same eight groups.
- Changed: `sphere-swap` gives its balls their places one frame after a new size. In the same call, Safari could report an error of the page.
- Changed: The page Install says to get `take.py` of the new version first when you update. The one of 0.1.0 does not bring `front.js` of the look `rstr`.

## 2026-12-25

**Version 0.2.0**

- **Ten more looks to take,** each in light and dark: `academy`, `esc`, `grv`, `portfolio`, `ram`, `rcl`, `rdr`, `rlx`, `rstr`, `wado`. Each one is the look of a real app of the maintainer. There are 15 looks now, and `starter`.
- **A script for the posters of `rstr`:** `lib/look/front.js`. The markup has one drawing already. With the script each value and each state is printed anew: [Change the look](https://github.com/apcanario/armory/blob/main/README.md#change-the-look).
- **The `DESIGN.md`** of each of the ten looks.
- Changed: `wado` is not the same here as in its app: the emblem and the written name of a style of karate are not in it. A ring with a sun over water is in their place, and the signs for high, middle and low.

**Version 0.1.0**

- **36 standard parts.** To do and to choose: `button`, `link`, `choice`, `switch`, `slider`, `tabs`, `pager`, `disclosure`, `long-press`. For a form: `field`, `checkbox`, `radio`, `select`, `search`, `danger`. To say something: `alert`, `toast`, `sheet`. For lists and facts: `row`, `card`, `table`, `grouped-list`, `edit-list`, `tick-row`, `tiles`, `gallery`. For reading: `drawer`, `contents`, `reader`, `continue`, `wide`, `copy`, `theme`, `questions`. And `fit` and `hidden-controls`.
- **30 parts that few kits have.** To play: `handpan`, `touch-pad`, `bands`, `dial`, `meter`, `step-grid`, `queued-switch`, `radar`, `bloom`, `strip`. To look at and to walk through: `sphere`, `sphere-swap`, `picked-card`, `thread`, `scenes`, `breath-ring`. To find and to read: `filter-rail`, `facets`, `find-all`, `glossary`, `picture-dictionary`, `trail-reader`, `cited-answer`, `line-in-place`, `language`, `film`. To do things in order: `task-cards`, `role-rows`, `ladder`, `work-steps`.
- **5 looks to take,** each in light and dark: `minimal`, `eightbit`, `fantasy`, `scifi`, `tube`. `starter` is a plain one, to begin a look of your own.
- **A contract and a guide for each part.** The contract is `<part>.json`: elements, states, events, keys, and what the part never does. The guide is `<part>.guide.json`: when to take it, when to take another one, what your page must bring, and its limits.
- **`take.py`** copies the parts that you name, with a look for them, from this folder, from a clone or from a tag. It writes a lock with a sha256 for each file, and `--check` says which file was changed.
- **9 engines,** modules with no drawing: `clock`, `file-out`, `haptics`, `pitch`, `random`, `sound-start`, `stage`, `storage`, `wake-lock`.
- **The documentation:** a page for each part, live in each look, with a way from a need to a part, and the same as Markdown, JSON and `SKILL.md` for a coding agent.
- **Each look as one `DESIGN.md`,** the open format for agents: its colours, sizes and times, and how to use them.
- **A check for a look of your own,** with a recipe: `ui/front-check.mjs` finds words with too little contrast, a state that looks like another one, a target that is too small, and more, and it makes a page with a picture of each fault.
- Known limits: No person has tested a part with a screen reader. For most parts a machine tests the names, roles and states: [ACCESS.md](https://github.com/apcanario/armory/blob/main/ACCESS.md) says for which.
- Known limits: Not tested: Firefox, a real phone, Safari itself. The tests run in Chromium, and for the parts and looks also in WebKit, on which Safari is built.
- Known limits: `choice` and `switch` send nothing with a form. In a form take `radio` or `checkbox`.
- Known limits: A look is drawn for the number of things in its demo. A fourth tab breaks the row of three.
- Known limits: There are no types for TypeScript.
- Breaks: Only if you copied parts from [apcanario/toolkit](https://github.com/apcanario/toolkit) before there was a version: `noThrow` is in `strokes.js` and not in `core.js`. Write `import { noThrow } from './strokes.js'`, and take `strokes`. `entry` is in `entry.js`, which comes with `field` and `select`. Take all your parts again in one call, so that they are of one version.

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
