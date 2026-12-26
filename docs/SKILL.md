---
name: component-library
description: "Choose, take, draw and check a part of the component library. It has buttons, inputs, navigation, sheets, lists, status, parts to read with, and parts to make music with. Use it when a page needs a control, or when a look for the parts is drawn."
---

# How to use the library

The library is behaviour on native HTML, with no look. A look draws it. Your app gives the words, the values and the sound. A link in this file is relative to the place on the site that you have it from: keep that address when you copy the file.

## 1. Choose

Start from what the person does, not from the name of a control. Read the line of the part, then the cases where it is wrong. `none` means that the library has nothing for it: do not bend a part.

### Actions

- **[Button](parts/button.md)**: Something to do here and now, or a tool that stays on while a person works with it.
  
  Not when:
  
  - A tap goes to another page or another address: **[Link](parts/link.md)**
  - What it does cannot be taken back: **[Danger](parts/danger.md)**
  - It is a setting that has a name and is on or off: **[Switch](parts/switch.md)**
  - One of some buttons stays chosen: **[Choice](parts/choice.md)**
  - A tap changes the panel under it: **[Tabs](parts/tabs.md)**
  - It turns a thing on or off, and that waits for the next bar of the music: **[Queued switch](parts/queued-switch.md)**
  - One thing has a second, rarer action, and there is no room for another button: **[Long press](parts/long-press.md)**
  - The words of the button come from a person, and its place is fixed: **[Fit](parts/fit.md)**
  - It copies a text that stands beside it: **[Copy](parts/copy.md)**
- **[Copy](parts/copy.md)**: A text with a button that puts all of it on the clipboard.
  
  Not when:
  
  - A person shares the page: **Nothing here**
  - The text is one word in a sentence: **Nothing here**
  - A person changes the text first: **[Field](parts/field.md)**
- **[Danger](parts/danger.md)**: The button for what cannot be taken back, with what goes away and the way back beside it.
  
  Not when:
  
  - A person can take it back: **[Toast](parts/toast.md)**
  - It is the usual end of a task: **[Button](parts/button.md)**
  - The person stands in the middle of other work, and must answer now: **[Sheet](parts/sheet.md)**
- **[Long press](parts/long-press.md)**: Hold a thing for half a second to get what else can be done with it; a key does the same.
  
  Not when:
  
  - It is the only way to something that a person needs: **[Button](parts/button.md)**
  - There is room for a button in the row: **[Disclosure](parts/disclosure.md)**
  - A sound or a move goes on while the finger is down: **Nothing here**

### Inputs and selection

- **[Checkbox](parts/checkbox.md)**: A thing in a form that is on or off, or some of a few things. It counts when the form is sent.
  
  Not when:
  
  - It acts at once, with no form to send: **[Switch](parts/switch.md)**
  - Only one of them can be on: **[Radio](parts/radio.md)**
  - A few short values stand beside each other, and each acts at once: **[Choice](parts/choice.md)**
  - There are more than about ten: **Nothing here**
- **[Choice](parts/choice.md)**: A few named values, all in sight: a person picks one of them, or some of them, and it counts at once.
  
  Not when:
  
  - It is only on or off: **[Switch](parts/switch.md)**
  - A panel under it changes with it: **[Tabs](parts/tabs.md)**
  - The values are steps of one amount, from less to more, and there are more than five: **[Slider](parts/slider.md)**
  - The things come in the order of time, in rows of the same steps: **[Step grid](parts/step-grid.md)**
  - It is on or off, and it waits for the next bar of the music: **[Queued switch](parts/queued-switch.md)**
  - The items are small pictures, and the chosen one shows large: **[Gallery](parts/gallery.md)**
  - A tap opens the thing or starts it: **[Card](parts/card.md)**
  - A person picks a place on a plan or in a picture: a seat, a point of a map: **Nothing here**
  - One of some named values waits for the next bar of the music: **Nothing here**
  - There are more than about seven, or the list grows: **[Select](parts/select.md)**
  - A form sends some of them, or each needs a line of words: **[Checkbox](parts/checkbox.md)**
  - A form sends the value to a server: **[Radio](parts/radio.md)**
  - A long list gets short with some groups of choices at the same time: **[Facets](parts/facets.md)**
  - Five or more groups are on or off over one picture, and the row must stay one line of a phone: **[Filter rail](parts/filter-rail.md)**
- **[Dial](parts/dial.md)**: One amount that a finger drags up and down while something sounds or moves: a knob, a number that one can type too, or a fader.
  
  Not when:
  
  - It stands in a list of settings, one to a line: **[Slider](parts/slider.md)**
  - A person knows the number and writes it, in a form: **[Field](parts/field.md)**
  - There are two to five steps, and each has a name: **[Choice](parts/choice.md)**
  - One finger sets two amounts at the same time: **[Touch pad](parts/touch-pad.md)**
  - It shows how loud something is, and nobody sets it: **[Meter](parts/meter.md)**
  - A hit makes a note, and nothing stays: **[Handpan](parts/handpan.md)**
- **[Facets](parts/facets.md)**: A filter over a list: several groups at once, with how many things are left at each choice before one taps it.
  
  Not when:
  
  - There is one group with two to five choices: **[Choice](parts/choice.md)**
  - Each choice shows another view of the same thing: **[Tabs](parts/tabs.md)**
  - A person knows the name of the thing: **[Field](parts/field.md)**
  - A person has a word and does not know of which kind the thing is: **[Find all](parts/find-all.md)**
  - A person sets a range, as a price from and to: **Nothing here**
- **[Field](parts/field.md)**: Words or a number that a person types, with its name, a hint, and an error that says how to repair it.
  
  Not when:
  
  - All good answers are known, and there are up to about seven: **[Choice](parts/choice.md)**
  - All good answers are known, there are many, and one list with all of them is enough: **[Select](parts/select.md)**
  - A person picks one of many from a list that gets shorter under the input: **Nothing here**
  - It is about more than one value, or about the whole form: **[Alert](parts/alert.md)**
  - The words look for something and are not kept: **[Search](parts/search.md)**
  - It is a date: **The native `<input type=date>`**
  - A number is found by ear or by eye, and not known before: **[Dial: number](parts/dial.md#forms)**
  - More or less of something, with no exact number: **[Slider](parts/slider.md)**
  - There are some names in a list, and each can be written, moved and taken out: **[Edit list](parts/edit-list.md)**
  - The words look through things of more than one kind: **[Find all](parts/find-all.md)**
- **[Filter rail](parts/filter-rail.md)**: Which groups are seen, in one short row of marks; a tap opens the list in which one turns them on and off.
  
  Not when:
  
  - There are three or four groups and nothing else to filter: **[Choice](parts/choice.md)**
  - One of the groups is seen at a time: **[Tabs](parts/tabs.md)**
  - A person looks for one thing by its name: **[Field](parts/field.md)**
  - It is one setting that is on or off: **[Switch](parts/switch.md)**
- **[Find all](parts/find-all.md)**: One field that looks through different kinds of things, and shows what fits in groups by kind while a person types.
  
  Not when:
  
  - The things are of one kind, and differ in several ways: **[Facets](parts/facets.md)**
  - It is one short list, under about 30 lines: **[Field](parts/field.md)**
  - A person writes a value, and nothing is looked for: **[Field](parts/field.md)**
  - A person looks for a command, as in a menu: **Nothing here**
  - One of the found things becomes the value of a form: **Nothing here**
- **[Language](parts/language.md)**: Two to five languages of one page: a tap changes all words at once, and the line that a person reads stays where it is.
  
  Not when:
  
  - There are more than five languages: **The native `<select>`**
  - Each language is a page of its own with its own address: **The native `<a>`**
  - It is about units, a currency or a country: **[Choice](parts/choice.md)**
- **[Queued switch](parts/queued-switch.md)**: On or off, but not yet: a tap chooses, one sees that it waits, and it turns at the next bar (measure) of the music.
  
  Not when:
  
  - It can turn at once: **[Switch](parts/switch.md)**
  - It is one of some named values, and it can count at once: **[Choice](parts/choice.md)**
  - It is one of some named values, and it waits for the bar: **Nothing here**
  - It waits for a person who taps Save: **[Checkbox](parts/checkbox.md)**
  - It waits for a server: **[Button](parts/button.md)**
  - An instrument sounds on some steps of the bar only: **[Step grid](parts/step-grid.md)**
- **[Radio](parts/radio.md)**: One of a few answers, with all of them in sight and words beside each.
  
  Not when:
  
  - The values are short, stand beside each other and act at once: **[Choice](parts/choice.md)**
  - There are more than about seven, or the list grows: **[Select](parts/select.md)**
  - More than one can be on: **[Checkbox](parts/checkbox.md)**
  - It is one thing that is on or off: **[Checkbox](parts/checkbox.md)**
- **[Search](parts/search.md)**: Words that a person looks for in a list or a site, with a button that takes them away again.
  
  Not when:
  
  - The words are the answer, and they are kept: **[Field](parts/field.md)**
  - There are fewer than about ten things: **Nothing here**
  - A person picks one of many known answers: **[Select](parts/select.md)**
- **[Select](parts/select.md)**: One of many known answers, from a list that the browser opens.
  
  Not when:
  
  - There are two to about seven answers, and they fit on the page: **[Choice](parts/choice.md)**
  - Each answer needs some words before one can pick it: **[Radio](parts/radio.md)**
  - A person knows the value and writes it faster than they find it: **[Field](parts/field.md)**
  - A person picks some of them, not one: **[Checkbox](parts/checkbox.md)**
  - A person looks for one of hundreds by its letters: **Nothing here**
- **[Slider](parts/slider.md)**: One amount between a least and a most, which a person sets on a line, in a list of settings.
  
  Not when:
  
  - Some of them stand side by side and are turned while it sounds: **[Dial](parts/dial.md)**
  - It stands up, with the level of a sound beside it: **[Dial: fader](parts/dial.md#forms)**
  - A person knows the number: **[Field](parts/field.md)**
  - There are two to five steps, and each has a name: **[Choice](parts/choice.md)**
  - One finger sets two amounts at the same time: **[Touch pad](parts/touch-pad.md)**
  - It shows how loud something is, and nobody sets it: **[Meter](parts/meter.md)**
  - A person goes one on or one back, and looks at each: **[Pager](parts/pager.md)**
  - A person picks a least and a most on one line: **Nothing here**
- **[Switch](parts/switch.md)**: One setting with a name that is on or off, and that acts at once.
  
  Not when:
  
  - The two values have names of their own: **[Choice](parts/choice.md)**
  - It changes at the next bar of the music and not now: **[Queued switch](parts/queued-switch.md)**
  - It is a tool in a row of tools, and a person puts it away after the work: **[Button](parts/button.md)**
  - It counts only after a tap on Save, or a form sends it: **[Checkbox](parts/checkbox.md)**
  - It only opens more settings under it: **[Disclosure](parts/disclosure.md)**
  - It is a thing to do, and then it is over: **[Tick row](parts/tick-row.md)**
  - It is one button in a top bar that turns the page from dark to light: **[Theme](parts/theme.md)**
- **[Theme](parts/theme.md)**: A button that turns a page from dark to light and back, and begins at what the system asks for.
  
  Not when:
  
  - A person can also choose "as the system": **[Choice](parts/choice.md)**
  - It stands in a list of settings: **[Switch](parts/switch.md)**
  - There is one mode only: **Nothing here**

### Navigation

- **[Contents](parts/contents.md)**: A list of links to the places of one page, that marks the place where a person reads.
  
  Not when:
  
  - The links go to other pages: **[Drawer](parts/drawer.md)**
  - One place is shown at a time: **[Tabs](parts/tabs.md)**
  - It is a way back up through the pages: **The native `<nav>`**
- **[Continue](parts/continue.md)**: A link back to the last page that a person read, or a way to begin when there is none.
  
  Not when:
  
  - It goes to the next page of a row: **[Pager](parts/pager.md)**
  - It remembers the place inside one page: **[Reader](parts/reader.md)**
  - The browser's own way back is meant: **Nothing here**
- **[Drawer](parts/drawer.md)**: The menu of a site with many pages: a panel at the side on a phone, a list that is always there on a wide screen.
  
  Not when:
  
  - A person must answer before they go on: **[Sheet](parts/sheet.md)**
  - Settings of the page open for a moment, on each screen: **[Sheet](parts/sheet.md)**
  - There are four pages or less: **The native `<nav>`**
  - One block of a page opens and closes: **[Disclosure](parts/disclosure.md)**
- **[Link](parts/link.md)**: Words that take a person to another place: a page, a part of a page, another site.
  
  Not when:
  
  - It does something and the address stays: **[Button](parts/button.md)**
  - It opens more in the place where it is: **[Disclosure](parts/disclosure.md)**
  - It goes between views of one thing in one place: **[Tabs](parts/tabs.md)**
  - It goes back to the page that a person left days ago: **[Continue](parts/continue.md)**
- **[Pager](parts/pager.md)**: One on, one back: a person goes through things in their order and sees at which one they are.
  
  Not when:
  
  - There are two to five views, each has a name, and any order is right: **[Tabs](parts/tabs.md)**
  - The pages are pictures of one thing, and any order is right: **[Gallery](parts/gallery.md)**
  - Each page has its own address: **[Link](parts/link.md)**
  - There are more than about thirty, or a person goes to the middle at once: **[Slider](parts/slider.md)**
  - It sets a number: how many, how fast: **[Dial: number](parts/dial.md#forms)**
  - After the last one the first one comes again: **Nothing here**
  - The pages are stages of a long way, and a person stands on one of them: **[Ladder](parts/ladder.md)**
  - The pages point to each other, in no order: **[Trail reader](parts/trail-reader.md)**
  - One line of a long text was found, and a person wants what stands round it: **[Line in place](parts/line-in-place.md)**
  - Each step is a part of one long text: **[Reader](parts/reader.md)**
- **[Tabs](parts/tabs.md)**: Two or more views of the same thing, one at a time, in one place of the page.
  
  Not when:
  
  - All panels can be closed, and a person sees the things first and then opens one: **[Tiles](parts/tiles.md)**
  - Each view is a page with its own address: **[Link](parts/link.md)**
  - It sets a value and shows no panel: **[Choice](parts/choice.md)**
  - The views are steps that come in an order: **[Pager](parts/pager.md)**
  - One block opens and closes: **[Disclosure](parts/disclosure.md)**
  - The names do not fit in one row at 320 px: **[Select](parts/select.md)**
  - The names are headings of one long page: **[Contents](parts/contents.md)**
- **[Trail reader](parts/trail-reader.md)**: One place to read a page, go on by its links and come back, beside a list or a map that stays.
  
  Not when:
  
  - The pages come in an order: **[Pager](parts/pager.md)**
  - A person must be done with it before the page goes on: **[Sheet](parts/sheet.md)**
  - Each page has an address of its own, that one can send: **The native `<a>`**
  - A person looks at the links more than at the pages: **[Sphere](parts/sphere.md)**

### Layout and overlays

- **[Card](parts/card.md)**: One thing on a ground of its own: a title, some words, one small fact. It is looked at by itself.
  
  Not when:
  
  - There are many, and a person looks for one by its name or its number: **[Row](parts/row.md)**
  - One of them stays chosen: **[Choice](parts/choice.md)**
  - More of it opens in the same place: **[Disclosure](parts/disclosure.md)**
  - A few of them stand in a row, and the whole of one opens under the row: **[Tiles](parts/tiles.md)**
  - The numbers of some things are compared: **[Table](parts/table.md)**
  - It only holds a part of the page together, such as a form: **Nothing here**
  - It says what a person chose in a list, on a map or on a ball, and changes with the choice: **[Picked card](parts/picked-card.md)**
- **[Disclosure](parts/disclosure.md)**: A heading that opens more under it, in the place where it is, while the rest of the page stays in use.
  
  Not when:
  
  - The page must wait until a person is done with it: **[Sheet](parts/sheet.md)**
  - One of some panels always shows: **[Tabs](parts/tabs.md)**
  - Each person needs what is in it: a price, an error, the next step: **Nothing here**
  - It turns a thing on: **[Switch](parts/switch.md)**
  - A tap goes to a page with the details: **[Link](parts/link.md)**
  - It opens a menu of commands that closes after a tap: **Nothing here**
  - What opens has steps, a length and a level, and there are many of them: **[Task cards](parts/task-cards.md)**
  - A list is long, and the first lines are always in sight: **[Grouped list](parts/grouped-list.md)**
  - Some things stand side by side, and what opens needs the whole width under all of them: **[Tiles](parts/tiles.md)**
  - All controls go away so that a person sees what is under them: **[Hidden controls](parts/hidden-controls.md)**
  - It is what a machine did for an answer, and it says what it does now: **[Work steps](parts/work-steps.md)**
  - A person tries to answer before they look: **[Questions](parts/questions.md)**
- **[Fit](parts/fit.md)**: A name of one line that gets smaller until it is in its box, and is cut only at the smallest size that can be read.
  
  Not when:
  
  - It is a sentence: **Nothing here**
  - The box has a known width and the words are the app's own: **Nothing here**
  - The names of a group must have one size: **Nothing here**
- **[Hidden controls](parts/hidden-controls.md)**: A surface whose controls go away so that a person sees what is under them, and come back at a touch.
  
  Not when:
  
  - One block opens and closes at its own button: **[Disclosure](parts/disclosure.md)**
  - The controls lie over the page for one task and then leave: **[Sheet](parts/sheet.md)**
  - A note shows and goes after a time: **[Toast](parts/toast.md)**
  - The page has a form or a thing that must be found at once: **Nothing here**
- **[Picked card](parts/picked-card.md)**: What one of many things is, in a card beside them: its kind, name and line, what is near it, and what one can do.
  
  Not when:
  
  - The thing has more than a line: a text, a picture, a form: **[Sheet](parts/sheet.md)**
  - Nobody chose it: it is one of many cards in a grid: **[Card](parts/card.md)**
  - It says that something happened: **[Toast](parts/toast.md)**
- **[Sheet](parts/sheet.md)**: One task or one question over the page, which waits under it until a person is done.
  
  Not when:
  
  - It only says that something is done: **[Toast](parts/toast.md)**
  - A person needs to see or use the page meanwhile: **[Disclosure](parts/disclosure.md)**
  - It has some groups, and a person goes back and forth between them and the page: **[Tabs](parts/tabs.md)**
  - It is long, or somebody sends its address to another person: **[Link](parts/link.md)**
  - A small thing goes away, and it can come back: **[Toast](parts/toast.md)**
  - The controls lie over a picture, and go away while nobody touches them: **[Hidden controls](parts/hidden-controls.md)**
  - A person reads page after page, and the list behind it must stay in use: **[Trail reader](parts/trail-reader.md)**
  - It is the way through a site with many pages: **[Drawer](parts/drawer.md)**
- **[Tiles](parts/tiles.md)**: A few things side by side; one tap opens the whole of one in the same page, under all of them.
  
  Not when:
  
  - The panel comes right under its own button: **[Disclosure](parts/disclosure.md)**
  - One panel must always show: **[Tabs](parts/tabs.md)**
  - It sets a value: **[Choice](parts/choice.md)**
  - A person must finish something before the page goes on: **[Sheet](parts/sheet.md)**
  - A tap leads to a page of its own, or starts something: **[Card](parts/card.md)**
  - There are many things, or people send a link to one of them: **The native `<a>`**
- **[Wide](parts/wide.md)**: A frame for a drawing that is wider than the screen: it scrolls sideways and says that there is more.
  
  Not when:
  
  - It is a table: **[Table](parts/table.md)**
  - The picture can be made smaller and is still read: **Nothing here**
  - It holds many equal things that one turns through: **[Pager](parts/pager.md)**
  - The text itself is wider than the screen: **Nothing here**

### Lists and data

- **[Edit list](parts/edit-list.md)**: A short list that a person keeps: each row is renamed in its place, moved, removed, and a new one is added at the end.
  
  Not when:
  
  - A person does the rows and does not change them: **[Tick row](parts/tick-row.md)**
  - The list is long and only the newest rows matter: **[Grouped list](parts/grouped-list.md)**
  - Each row has more than one value: **The native `<table>`**
  - The rows are there to be read: **[Row](parts/row.md)**
- **[Grouped list](parts/grouped-list.md)**: Rows under their headings, the first few of each group in view, and one button for each group that brings the older ones.
  
  Not when:
  
  - Each group must open and close: **[Disclosure](parts/disclosure.md)**
  - A person looks for one row by its words: **The native `<input>`**
  - All rows have the same weight: **[Row](parts/row.md)**
  - The rows come from a server, page after page: **[Pager](parts/pager.md)**
- **[Line in place](parts/line-in-place.md)**: One found line of a long record with its lines round it, and a button that brings more while it stays in view.
  
  Not when:
  
  - The whole text is short: **Nothing here**
  - A person goes on page by page: **[Pager](parts/pager.md)**
  - The line is one thing of a list, and opens to show more of itself: **[Disclosure](parts/disclosure.md)**
- **[Role rows](parts/role-rows.md)**: Who does what in a thing that people do together, and how hard each one works, on one scale for all.
  
  Not when:
  
  - A person sets how hard it is: **[Slider](parts/slider.md)**
  - The number changes while one looks: **The native `<meter>`**
  - The thing has steps in time and not people: **[Task cards](parts/task-cards.md)**
  - Each row has one value and no scale: **[Row](parts/row.md)**
- **[Row](parts/row.md)**: One line of a list: a name, and one small fact at the other side. The eye goes down the names to find one.
  
  Not when:
  
  - There are a few things, and each needs a sentence: **[Card](parts/card.md)**
  - There are two facts or more for each, and a person compares them: **[Table](parts/table.md)**
  - A line opens and shows more under it: **[Disclosure](parts/disclosure.md)**
  - A person drags the lines into another order: **[Edit list](parts/edit-list.md)**
  - One of the lines is chosen, as a setting: **[Choice](parts/choice.md)**
  - A tap on the line says that it is done: **[Tick row](parts/tick-row.md)**
  - The list is long, and only the newest lines of each group matter: **[Grouped list](parts/grouped-list.md)**
  - A person changes the names, the order or the number of the lines: **[Edit list](parts/edit-list.md)**
- **[Sphere](parts/sphere.md)**: A ball of linked things in a few groups, that a person turns by hand to walk from one thing to the next.
  
  Not when:
  
  - A person looks for one thing by its name: **[Field](parts/field.md)**
  - Dates are the point: **[Thread](parts/thread.md)**
  - There are less than 30 things: **[Row](parts/row.md)**
  - Amounts must be compared: **Nothing here**
- **[Sphere swap](parts/sphere-swap.md)**: Two balls of linked things in one place: one is large, the other waits small in a corner, and a tap changes them.
  
  Not when:
  
  - There are three worlds or more: **[Tabs](parts/tabs.md)**
  - The two are to be compared point for point: **Nothing here**
  - One of the two has no links and no groups: **[Tabs](parts/tabs.md)**
- **[Table](parts/table.md)**: Facts about some things in columns, so that a person can compare them.
  
  Not when:
  
  - There is one fact for each thing: **[Row](parts/row.md)**
  - Each thing needs a sentence or a picture: **[Card](parts/card.md)**
  - A person changes the values in it: **Nothing here**
  - It is only there to put things beside each other: **Nothing here**
  - It is a drawing and has no rows and columns: **[Wide](parts/wide.md)**
- **[Task cards](parts/task-cards.md)**: A list of things to do: closed, a card says what it is and how long it takes; open, it says how to do it.
  
  Not when:
  
  - It is one text that folds, with no steps, no length and no level: **[Disclosure](parts/disclosure.md)**
  - The things come one after the other, and one stands at one of them: **[Ladder](parts/ladder.md)**
  - A tap goes to a page of its own: **[Card](parts/card.md)**
  - A person ticks what is done: **Nothing here**
- **[Thread](parts/thread.md)**: A line of years down the page: it shows which were full and which were empty, and each year opens in its place.
  
  Not when:
  
  - All is in one month or one day: **[Row](parts/row.md)**
  - What is linked to what is the point: **[Sphere](parts/sphere.md)**
  - A person looks for one thing by its name: **[Field](parts/field.md)**
  - How long a thing went on is the point: **Nothing here**
- **[Tick row](parts/tick-row.md)**: One thing to do: a tap crosses it out at once, and it goes back by itself when the app cannot write it.
  
  Not when:
  
  - It turns something on that works from then on: **[Switch](parts/switch.md)**
  - It picks some things for a next step: **[Choice](parts/choice.md)**
  - The write needs a yes first: **[Sheet](parts/sheet.md)**
  - A person changes the words or the order of the rows: **[Edit list](parts/edit-list.md)**

### Feedback and status

- **[Alert](parts/alert.md)**: A short message that stays in the page: good to know, done, be careful, or it failed.
  
  Not when:
  
  - It can go away by itself after some seconds: **[Toast](parts/toast.md)**
  - One value is wrong: **[Field](parts/field.md)**
  - The person must answer before anything goes on: **[Sheet](parts/sheet.md)**
  - It is a thing in a list with a title and some words: **[Card](parts/card.md)**
- **[Breath ring](parts/breath-ring.md)**: A ring that grows and shrinks with a breath, with the word of the phase in its middle.
  
  Not when:
  
  - It shows how much of a task is done: **Nothing here**
  - It shows a level of sound: **[Meter](parts/meter.md)**
  - A person sets a value by turning: **[Dial](parts/dial.md)**
  - The drawing of the breath is a picture on a canvas: **[Scenes](parts/scenes.md)**
- **[Ladder](parts/ladder.md)**: Stages in a fixed order: one sees all of them, where one stands, and what the next one asks.
  
  Not when:
  
  - A person goes through pages one by one, now: **[Pager](parts/pager.md)**
  - The things have dates and no order that one climbs: **[Thread](parts/thread.md)**
  - Any order is right: **[Task cards](parts/task-cards.md)**
  - It is a form with some parts, done in five minutes: **Nothing here**
- **[Meter](parts/meter.md)**: How loud it is now, and how loud it was a moment ago: a column that only the app moves.
  
  Not when:
  
  - A person sets it and sees it sound: **[Dial: fader](parts/dial.md#forms)**
  - A person sets the value: **[Slider](parts/slider.md)**
  - It shows how far the work is: **The native `<progress>`**
  - It is a fact that seldom changes: how full a disk is: **The native `<meter>`**
  - A person reads the exact number: **Nothing here**
  - It is some notes on one scale: **[Strip](parts/strip.md)**
  - A person follows a pace: in, hold, out: **[Breath ring](parts/breath-ring.md)**
- **[Toast](parts/toast.md)**: A short note that something is done, over the page for some seconds, with one button that can take it back.
  
  Not when:
  
  - A person must answer before anything goes on: **[Sheet](parts/sheet.md)**
  - A value is not right: **[Field](parts/field.md)**
  - It is always true, such as "no network": **[Alert](parts/alert.md)**
  - One sees the result where the finger is, and nothing is lost: **Nothing here**
  - It shows how far the work is: **The native `<progress>`**
- **[Work steps](parts/work-steps.md)**: One line that says what a machine does now for an answer, and after it a fold with the steps that it took.
  
  Not when:
  
  - It is known how long it takes, or how many there are: **The native `<progress>`**
  - It is a text that a person opens, and nothing works: **[Disclosure](parts/disclosure.md)**
  - Something is done, and there is no answer: **[Toast](parts/toast.md)**
  - It is a list of errors for the people who repair the machine: **Nothing here**

### Reading and media

- **[Cited answer](parts/cited-answer.md)**: A text with small numbers after its facts: a tap on one opens the source that the fact comes from, over the text.
  
  Not when:
  
  - All of the text has one source: **Nothing here**
  - The mark leads to another site: **The native `<a>`**
  - A person goes on from the source to others, page after page: **[Trail reader](parts/trail-reader.md)**
  - It is a note of the writer, and no source: **[Disclosure](parts/disclosure.md)**
- **[Film](parts/film.md)**: A film beside its text: a still picture until a tap, then the film in the same place, and words that say where it comes from.
  
  Not when:
  
  - A film of the page itself is the page, and there is no text to it: **The native `<video>`**
  - It is only heard: **The native `<audio>`**
  - A movement of some seconds with no sound says it all: **Nothing here**
  - Some films stand side by side to be chosen: **[Card](parts/card.md)**
- **[Gallery](parts/gallery.md)**: Several pictures of one thing: one is large, and a tap on a small one brings that one into the large place.
  
  Not when:
  
  - The pictures come in an order, as the pages of a story: **[Pager](parts/pager.md)**
  - All pictures are of the same weight and there is room for them: **Nothing here**
  - The choice sets a colour or a size of the thing: **[Choice](parts/choice.md)**
  - A person must see a small detail: **Nothing here**
- **[Glossary](parts/glossary.md)**: Words with their reading and their meaning, in groups or from A to Z, with a search that marks what it finds.
  
  Not when:
  
  - One knows the thing by how it looks: **[Picture dictionary](parts/picture-dictionary.md)**
  - There are ten words or less: **The native `<ul>`**
  - One word in a text needs a line of help, there and now: **[Disclosure](parts/disclosure.md)**
  - Each thing has more than a line, and opens: **[Row](parts/row.md)**
- **[Picture dictionary](parts/picture-dictionary.md)**: Finds a sign by how it looks: small pictures in groups, a search, and a large view with back and next.
  
  Not when:
  
  - A person has the word and wants its meaning: **[Glossary](parts/glossary.md)**
  - The pictures are photos that one looks at for pleasure: **Nothing here**
  - One picks one of the pictures, and it stays chosen: **[Choice](parts/choice.md)**
  - It is one set of three to seven pictures in their order: **[Pager](parts/pager.md)**
  - The sign is a movement that three pictures do not show: **[Film](parts/film.md)**
- **[Questions](parts/questions.md)**: Questions that a person answers in their head, and then opens the answer.
  
  Not when:
  
  - The page says right or wrong: **[Choice](parts/choice.md)**
  - They are questions of visitors with the answers of the site: **[Disclosure](parts/disclosure.md)**
  - The answer is written: **[Field](parts/field.md)**
- **[Reader](parts/reader.md)**: A long text that a person reads one step at a time, or whole, with a bar that says where they are.
  
  Not when:
  
  - The page is read in one go: **[Contents](parts/contents.md)**
  - The parts have no order: **[Tabs](parts/tabs.md)**
  - A person fills in a form in steps: **Nothing here**
  - It turns through pictures or records: **[Pager](parts/pager.md)**
- **[Scenes](parts/scenes.md)**: One canvas that shows one of many slow pictures of the app, fades from one set of colours to the next, and goes on when one picture fails.
  
  Not when:
  
  - The picture shows data that a person must read: **Nothing here**
  - It is the drawing of an instrument under its fields: **[Handpan](parts/handpan.md)**
  - It is a level that moves with the sound: **[Meter](parts/meter.md)**
  - One number of a breath is all that is shown: **[Breath ring](parts/breath-ring.md)**

### Music

- **[Bands](parts/bands.md)**: The notes of one scale as a strip of wide fields, low at the foot, that a person plays with a finger that slides.
  
  Not when:
  
  - Each note is hit on its own, as on the instrument: **[Handpan](parts/handpan.md)**
  - The height of the finger sets a value with no steps: **[Touch pad](parts/touch-pad.md)**
  - The fields are choices that stay: **[Choice](parts/choice.md)**
  - One value is set by a drag up and down: **[Dial](parts/dial.md)**
- **[Bloom](parts/bloom.md)**: Lines that move through stages of time, past a playhead in the middle; a tap picks a stage, and a line when one is near.
  
  Not when:
  
  - A person draws or drags the lines: **[Touch pad](parts/touch-pad.md)**
  - Things are on or off at a time, with nothing between: **[Step grid](parts/step-grid.md)**
  - Only the values of this moment count: **[Strip](parts/strip.md)**
  - The lines are numbers of the past that a person reads: **Nothing here**
- **[Handpan](parts/handpan.md)**: A round instrument, one field in the middle and a ring of fields round it, that a person hits to play the notes of one scale.
  
  Not when:
  
  - A person sets a value: **[Dial](parts/dial.md)**
  - A person drags for two values at once: **[Touch pad](parts/touch-pad.md)**
  - The fields are choices of a form: **[Choice](parts/choice.md)**
  - A person types a number: **[Field](parts/field.md)**
  - There are more than twelve notes, at any size of the pan: **Nothing here**
  - A person plays runs of notes with one finger that slides, and need not aim: **[Bands](parts/bands.md)**
- **[Radar](parts/radar.md)**: A round loop with dots that turn on rings, and marks on the rim that a person turns on and off to say where a dot sounds.
  
  Not when:
  
  - Each row has its own steps: **[Step grid](parts/step-grid.md)**
  - A person hits a thing and it sounds: **[Handpan](parts/handpan.md)**
  - A person sets one value on a round scale: **[Dial](parts/dial.md)**
  - The places are answers of a form: **[Choice](parts/choice.md)**
- **[Step grid](parts/step-grid.md)**: Rows of the same steps in the order of time: a person taps or draws what comes when. A clock of the app can play them.
  
  Not when:
  
  - It is one group of things with no order in time: **[Choice](parts/choice.md)**
  - It must sound when the hand comes, and nothing stays: **[Handpan](parts/handpan.md)**
  - One wrong step does harm, as in a plan of medicines: **[Checkbox](parts/checkbox.md)**
  - A step has more than on and off: soft, loud, long: **Nothing here**
  - An instrument is on or off as a whole, from the next bar on: **[Queued switch](parts/queued-switch.md)**
  - A cell holds words or a number: **[Table](parts/table.md)**
  - Things turn at their own speeds, and one set of places counts for all of them: **[Radar](parts/radar.md)**
- **[Strip](parts/strip.md)**: A low ruler that shows which notes, or other values on one scale, are held now.
  
  Not when:
  
  - It is one level: **[Meter](parts/meter.md)**
  - A person sets the values: **[Dial](parts/dial.md)**
  - One must see where the values go next: **[Bloom](parts/bloom.md)**
- **[Touch pad](parts/touch-pad.md)**: A surface on which a finger sets two amounts at the same time, or slides over lanes, one for each note.
  
  Not when:
  
  - It is one amount, or two that are set one after the other: **[Dial](parts/dial.md)**
  - Each place is one note with a name, and a hit is short: **[Handpan](parts/handpan.md)**
  - The two amounts are exact numbers, such as a width and a height: **[Field](parts/field.md)**
  - The lanes are commands or answers: **[Choice](parts/choice.md)**
  - A person draws a line, or moves a picture: **Nothing here**

All needs in one list: [Which part do I need?](which.md). One page for each part is `parts/<part>.md`. One part as data is `parts/<part>.json`; all of them are in [parts.json](parts.json), which is large.

## 2. Take

In the folder of your app, with Git and Python 3.9 or newer. The files come into `lib/` with a lock that names their commit. Name all parts of your app in one call. With `--look minimal`, or another look to take, its drawing comes too, into `lib/look/`.

Take it:

```sh
git clone https://github.com/apcanario/armory ../armory
python3 ../armory/ui/take.py <part> <part> --into lib
```

Or copy the files by hand from `try/lib/` beside this file. The page of the part names them, under “Take it”.

1. Copy the first good example of the page. It has its styles, its markup and its script, and it works in an empty page.
2. Keep each `data-part` and `data-el`. Change the words, the values and the ids.
3. Give what stands under "Your app gives".
4. Listen for what stands on the page of the part under "Events". For most parts that is `partchange`, with its `e.detail`, and not the click. A slider has the native `input`, a sheet the native `close`.
5. Serve the page. A browser loads no module from a file that is opened by itself.
6. Never edit a file of the library in the app.

## 3. Draw

- Style the state that is there: `[aria-checked="true"]`, `:focus-visible`, `:disabled`. The page of the part lists them under "States".
- Draw all of "A look draws". Chosen differs in more than its colour.
- Never move or size what a finger hits in an instrument: its places belong to the part.
- With less motion nothing goes from place to place.
- A whole look: [Make a look](make-a-look.md).

## 4. Check

- Use the part with keys only. The page has the keys.
- Look at it at 320 px, light and dark, and with less motion.
- `python3 <armory>/ui/take.py --check lib` names each file that was edited by hand.
- For a whole look: `node <armory>/ui/front-check.mjs <folder of the look>`.
- Say what you did not test. No person has tested a part with a screen reader, unless its page has a date.
