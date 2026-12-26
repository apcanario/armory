# Which part do I need?

[Actions (4)](#actions) [Inputs and selection (15)](#inputs-and-selection) [Navigation (7)](#navigation) [Layout and overlays (8)](#layout-and-overlays) [Lists and data (11)](#lists-and-data) [Feedback and status (6)](#feedback-and-status) [Reading and media (8)](#reading-and-media) [Music (7)](#music)

## Actions

### [Button](parts/button.md)

Something to do here and now, or a tool that stays on while a person works with it.

- A tap starts something on this page
- A tool stays on while a person works, and its word does not change
- An action that each person knows by its picture, in a row that has no room for its word
- It is the usual end of a task (Rather than [Danger](parts/danger.md): a form that means danger each day means nothing after a week)
- It is the only way to something that a person needs (Rather than [Long press](parts/long-press.md): nobody sees that a thing can be held)
- It waits for a server (Rather than [Queued switch](parts/queued-switch.md): a button has `aria-busy` for work that takes a time that nobody knows)
- It is a tool in a row of tools, and a person puts it away after the work (Rather than [Switch](parts/switch.md): a button with `aria-pressed` is a tool in the hand; a switch is a setting that is still there tomorrow)
- It does something and the address stays (Rather than [Link](parts/link.md): a person opens a link in a new window, copies it and sends it: nothing of that works with "Save")

### [Copy](parts/copy.md)

A text with a button that puts all of it on the clipboard.

- A person takes a prompt or a command to another program
- A code is typed somewhere else, and a mistake costs time
- It copies a text that stands beside it (Rather than [Button](parts/button.md): that part says that it is done, and selects the text when the browser refuses)

### [Danger](parts/danger.md)

The button for what cannot be taken back, with what goes away and the way back beside it.

- A tap deletes a thing for good, and all that is in it
- What it does cannot be taken back (Rather than [Button](parts/button.md): it has another form and another place than the button that one taps each day)

### [Long press](parts/long-press.md)

Hold a thing for half a second to get what else can be done with it; a key does the same.

- A tap has its meaning already, and a second, rarer one is needed on the same thing
- Small screens with no room for a button in each row
- One thing has a second, rarer action, and there is no room for another button (Rather than [Button](parts/button.md): a button does one thing at a tap; that part adds what a hold does)

## Inputs and selection

### [Checkbox](parts/checkbox.md)

A thing in a form that is on or off, or some of a few things. It counts when the form is sent.

- A person picks some of a few things, and a form sends them
- A person ticks what is done in a list
- A form sends some of them, or each needs a line of words (Rather than [Choice](parts/choice.md): a pressed button sends nothing)
- It waits for a person who taps Save (Rather than [Queued switch](parts/queued-switch.md): nobody knows when that is: a bar comes by itself, and soon)
- More than one can be on (Rather than [Radio](parts/radio.md): a radio that is on goes off only when another one goes on)
- It is one thing that is on or off (Rather than [Radio](parts/radio.md): two radios with yes and no are one box)
- A person picks some of them, not one (Rather than [Select](parts/select.md): a list where one picks many needs a key that is held, and nobody finds it)
- It counts only after a tap on Save, or a form sends it (Rather than [Switch](parts/switch.md): a switch acts at once and sends nothing with a form)
- One wrong step does harm, as in a plan of medicines (Rather than [Step grid](parts/step-grid.md): one stroke turns many steps, and nothing asks)

### [Choice](parts/choice.md)

A few named values, all in sight: a person picks one of them, or some of them, and it counts at once.

- One of two to seven short values is on, and the others stay in sight
- Some of them can be on at the same time
- A list is made shorter by group, level or form
- A setting has two values, and each has a name of its own
- One of some buttons stays chosen (Rather than [Button](parts/button.md): a person must hear how many there are and which one it is)
- A few short values stand beside each other, and each acts at once (Rather than [Checkbox](parts/checkbox.md): a box and its words need a line of their own)
- There are two to five steps, and each has a name (Rather than [Dial](parts/dial.md): a knob hides the names of the places that it is not on)
- There is one group with two to five choices (Rather than [Facets](parts/facets.md): a sheet, chips and a line with a number are too much for one tap)
- All good answers are known, and there are up to about seven (Rather than [Field](parts/field.md): to pick is faster than to type, and nobody can write it wrong)
- There are three or four groups and nothing else to filter (Rather than [Filter rail](parts/filter-rail.md): all of them have room as buttons, and one tap less)
- It is about units, a currency or a country (Rather than [Language](parts/language.md): the words stay in the same language, and nothing has to hold the place)
- It is one of some named values, and it can count at once (Rather than [Queued switch](parts/queued-switch.md): this part knows on and off only)
- The values are short, stand beside each other and act at once (Rather than [Radio](parts/radio.md): it is the same group with less place, and it acts now; radios are sent with a form)
- There are two to about seven answers, and they fit on the page (Rather than [Select](parts/select.md): all of them are in sight, and one tap is enough)
- There are two to five steps, and each has a name (Rather than [Slider](parts/slider.md): then all names are in sight, and one tap is enough)
- The two values have names of their own (Rather than [Switch](parts/switch.md): "Light" and "Dark": nobody can say which of them is "on")
- A person can also choose "as the system" (Rather than [Theme](parts/theme.md): three answers do not fit in a button that turns)
- It sets a value and shows no panel (Rather than [Tabs](parts/tabs.md): one of many with no panel is a radio group)
- One of them stays chosen (Rather than [Card](parts/card.md): a card has no state that says which of them it is. The items of a choice can hold a picture)
- It sets a value (Rather than [Tiles](parts/tiles.md): an open panel is no value, and a value that a second tap takes away surprises)
- One of the lines is chosen, as a setting (Rather than [Row](parts/row.md): `aria-current` says where a person is, and not what they picked)
- It picks some things for a next step (Rather than [Tick row](parts/tick-row.md): many of a set that a button then uses are choices)
- The choice sets a colour or a size of the thing (Rather than [Gallery](parts/gallery.md): that is a value; let the listener change the picture)
- One picks one of the pictures, and it stays chosen (Rather than [Picture dictionary](parts/picture-dictionary.md): here a tap shows a sign and chooses nothing)
- The page says right or wrong (Rather than [Questions](parts/questions.md): a person must choose an answer then, and the app must know the right one)
- The fields are choices that stay (Rather than [Bands](parts/bands.md): a hit is not a choice: nothing stays chosen)
- The fields are choices of a form (Rather than [Handpan](parts/handpan.md): a hit is not a choice: nothing stays chosen)
- The places are answers of a form (Rather than [Radar](parts/radar.md): a ring round a list of answers says that they repeat, and they do not)
- It is one group of things with no order in time (Rather than [Step grid](parts/step-grid.md): a grid of one row says that the third one comes after the second)
- The lanes are commands or answers (Rather than [Touch pad](parts/touch-pad.md): a lane hears a finger that slides through; a command wants one clear tap)

### [Dial](parts/dial.md)

One amount that a finger drags up and down while something sounds or moves: a knob, a number that one can type too, or a fader.

- Some amounts of one sound stand side by side, and a person turns them while it plays
- A number is found by ear and not known before, and it is always in sight (number)
- The levels of some voices stand side by side, each with what sounds now (fader)
- A number is found by ear or by eye, and not known before (Rather than [Field](parts/field.md): a drag tries many values in one move)
- Some of them stand side by side and are turned while it sounds (Rather than [Slider](parts/slider.md): a dial takes a drag from any place on it, and a touch alone changes nothing; a tap on a slider jumps)
- It stands up, with the level of a sound beside it (Rather than [Slider](parts/slider.md): the fader has a place for the meter, and its track is as long as the drag)
- It sets a number: how many, how fast (Rather than [Pager](parts/pager.md): a drag goes far, and after a tap one can type the number; a pager says at which one a person is)
- A person sets a value by turning (Rather than [Breath ring](parts/breath-ring.md): nothing here is set: the ring is read)
- A person sets it and sees it sound (Rather than [Meter](parts/meter.md): the fader has a place for this meter beside its track)
- One value is set by a drag up and down (Rather than [Bands](parts/bands.md): a fader keeps its value; a band sounds and is gone)
- A person sets a value (Rather than [Handpan](parts/handpan.md): a hit has no value that stays)
- A person sets one value on a round scale (Rather than [Radar](parts/radar.md): a radar holds a set of marks and no value)
- A person sets the values (Rather than [Strip](parts/strip.md): nobody can touch a strip)
- It is one amount, or two that are set one after the other (Rather than [Touch pad](parts/touch-pad.md): on a pad nobody can hold one amount still while the other one moves)

### [Facets](parts/facets.md)

A filter over a list: several groups at once, with how many things are left at each choice before one taps it.

- A list is too long to read, and its things differ in several ways at once
- A person must see before the tap if a choice leads to something
- What is on must be seen, and taken away one by one, when the groups are out of view
- A long list gets short with some groups of choices at the same time (Rather than [Choice](parts/choice.md): it says at each choice how many are left, before the tap)
- The things are of one kind, and differ in several ways (Rather than [Find all](parts/find-all.md): a person who has no word can still choose; and each choice says how many are left)

### [Field](parts/field.md)

Words or a number that a person types, with its name, a hint, and an error that says how to repair it.

- A person gives a thing its name, or changes it
- The words of the person are the content
- A few words are repaired in a small sheet
- A list gets shorter while a person types
- A person changes the text first (Rather than [Copy](parts/copy.md): then it is a field; the copy part can stand round it)
- A person knows the number and writes it, in a form (Rather than [Dial](parts/dial.md): a field has a hint and an error, and nobody has to find out that one can drag)
- A person knows the name of the thing (Rather than [Facets](parts/facets.md): one word is quicker than groups; a field can also be one of the groups here)
- A person looks for one thing by its name (Rather than [Filter rail](parts/filter-rail.md): a search is faster than a filter)
- It is one short list, under about 30 lines (Rather than [Find all](parts/find-all.md): all of it is in view: a field over the list makes it shorter)
- A person writes a value, and nothing is looked for (Rather than [Find all](parts/find-all.md): nothing has to stand under it)
- The words are the answer, and they are kept (Rather than [Search](parts/search.md): a sign that empties it stands too near to what a person wrote)
- A person knows the value and writes it faster than they find it (Rather than [Select](parts/select.md): a year of birth is four keys, and a list of a hundred lines)
- A person knows the number (Rather than [Slider](parts/slider.md): to hit 1987 on a line of 300 px takes luck)
- A person looks for one thing by its name (Rather than [Sphere](parts/sphere.md): a search is faster; the ball shows ten names at a time)
- A person looks for one thing by its name (Rather than [Thread](parts/thread.md): a closed year does not show what is in it)
- One value is wrong (Rather than [Alert](parts/alert.md): the words belong to the input: there they are read with it)
- A value is not right (Rather than [Toast](parts/toast.md): the error must stay, beside the value, until it is repaired)
- The answer is written (Rather than [Questions](parts/questions.md): a text needs a field)
- A person types a number (Rather than [Handpan](parts/handpan.md): a form wants a value that one can read and correct)
- The two amounts are exact numbers, such as a width and a height (Rather than [Touch pad](parts/touch-pad.md): a finger is about 40 px wide)

### [Filter rail](parts/filter-rail.md)

Which groups are seen, in one short row of marks; a tap opens the list in which one turns them on and off.

- Five to twelve groups are seen at the same time, and which are on must be seen all the time
- A person looks at one group alone, and then wants all back
- Five or more groups are on or off over one picture, and the row must stay one line of a phone (Rather than [Choice](parts/choice.md): it shows a small mark for each, and the names and counts in a list that opens)

### [Find all](parts/find-all.md)

One field that looks through different kinds of things, and shows what fits in groups by kind while a person types.

- A person does not know in which place a thing is
- How many of each kind there are must be seen before one opens something
- A person opens some of them one after the other, and comes back to the list
- A person has a word and does not know of which kind the thing is (Rather than [Facets](parts/facets.md): it looks through all kinds at the same time, and shows each in a group)
- The words look through things of more than one kind (Rather than [Field](parts/field.md): what fits stands under it in groups, each with its count)

### [Language](parts/language.md)

Two to five languages of one page: a tap changes all words at once, and the line that a person reads stays where it is.

- A page has all its text in two languages, and a person goes from one to the other to compare or to learn
- A person is in the middle of a long text when they see that the other language is better
- A page is read aloud, and the voice must change with the words

### [Queued switch](parts/queued-switch.md)

On or off, but not yet: a tap chooses, one sees that it waits, and it turns at the next bar (measure) of the music.

- A voice comes in or goes out on the beat, and the tap can come early
- Some voices wait for the same bar, and each says so
- It turns a thing on or off, and that waits for the next bar of the music (Rather than [Button](parts/button.md): a button has no picture for "it waits")
- It is on or off, and it waits for the next bar of the music (Rather than [Choice](parts/choice.md): a choice counts at once)
- It changes at the next bar of the music and not now (Rather than [Switch](parts/switch.md): a switch that is on and does not sound yet is a lie; that part shows "it waits")
- An instrument is on or off as a whole, from the next bar on (Rather than [Step grid](parts/step-grid.md): one switch for it, and not eight steps)

### [Radio](parts/radio.md)

One of a few answers, with all of them in sight and words beside each.

- A person picks one of a few answers in a form, and each needs some words
- Only one of them can be on (Rather than [Checkbox](parts/checkbox.md): two boxes that turn each other off do what nobody expects of a box)
- A form sends the value to a server (Rather than [Choice](parts/choice.md): the items are buttons, and a form does not send them)
- Each answer needs some words before one can pick it (Rather than [Select](parts/select.md): an option has one short line, and it is out of sight until one opens the list)

### [Search](parts/search.md)

Words that a person looks for in a list or a site, with a button that takes them away again.

- A list gets shorter while a person types
- The words look for something and are not kept (Rather than [Field](parts/field.md): it has a button that empties it, and says how much was found)

### [Select](parts/select.md)

One of many known answers, from a list that the browser opens.

- A person picks one of many things that have names, in a form
- There are more than about seven, or the list grows (Rather than [Choice](parts/choice.md): the part shows all of them and has no way to fold or scroll)
- All good answers are known, there are many, and one list with all of them is enough (Rather than [Field](parts/field.md): the browser shows the list, and goes to the letters that one types)
- There are more than about seven, or the list grows (Rather than [Radio](parts/radio.md): a long column of circles pushes the rest of the form away)
- A person picks one of many known answers (Rather than [Search](parts/search.md): a search can find nothing, and a list cannot)
- The names do not fit in one row at 320 px (Rather than [Tabs](parts/tabs.md): the part has no way to scroll or fold a row, so words are cut)

### [Slider](parts/slider.md)

One amount between a least and a most, which a person sets on a line, in a list of settings.

- More or less of one thing, and the exact number does not matter
- A long list of amounts, one to a line, each with its name and its value
- One sees or hears the change while the finger moves
- A person drags over a long range and should feel how far the value went, without a look at it (ticks)
- The look shows that a finger is on the slider (ticks)
- The values are steps of one amount, from less to more, and there are more than five (Rather than [Choice](parts/choice.md): a person drags to a place and does not read ten words)
- It stands in a list of settings, one to a line (Rather than [Dial](parts/dial.md): a line shows both its ends, a tap goes there, and each person knows it)
- More or less of something, with no exact number (Rather than [Field](parts/field.md): nobody knows that a sound is at 43)
- There are more than about thirty, or a person goes to the middle at once (Rather than [Pager](parts/pager.md): one tap is one step here)
- A person sets how hard it is (Rather than [Role rows](parts/role-rows.md): the rows are read: no step can be chosen)
- A person sets the value (Rather than [Meter](parts/meter.md): a meter takes no finger and no key)

### [Switch](parts/switch.md)

One setting with a name that is on or off, and that acts at once.

- A setting of the page is on or off, and one sees at once what it does
- A thing in a list stays there and counts or does not count
- An effect is in the sound or not, and it stands beside the dials of the other effects
- It is a setting that has a name and is on or off (Rather than [Button](parts/button.md): a switch shows both states and says "on" or "off"; a pressed button looks like a tool in the hand)
- It acts at once, with no form to send (Rather than [Checkbox](parts/checkbox.md): a person who ticks a box looks for the button that saves it)
- It is only on or off (Rather than [Choice](parts/choice.md): "On" and "Off" as two buttons take two places to say one thing)
- It is one setting that is on or off (Rather than [Filter rail](parts/filter-rail.md): a rail of one mark says nothing)
- It can turn at once (Rather than [Queued switch](parts/queued-switch.md): a wait with no reason looks like a fault)
- It stands in a list of settings (Rather than [Theme](parts/theme.md): a switch says on and off beside its name)
- It turns a thing on (Rather than [Disclosure](parts/disclosure.md): to open a place is not to turn a thing on)
- It turns something on that works from then on (Rather than [Tick row](parts/tick-row.md): a switch says on and off; a line through the words says that it is over)

### [Theme](parts/theme.md)

A button that turns a page from dark to light and back, and begins at what the system asks for.

- A person reads for a long time, and the light of the room is not the one of the system
- Each page of a site has the same button in its top bar
- It is one button in a top bar that turns the page from dark to light (Rather than [Switch](parts/switch.md): there is no room for a name and a state there, and it begins at what the system asks for)

## Navigation

### [Contents](parts/contents.md)

A list of links to the places of one page, that marks the place where a person reads.

- A long page has headings, and a person jumps between them
- The list stands beside the text and goes with it
- The names are headings of one long page (Rather than [Tabs](parts/tabs.md): all of the text stays there, and the list goes along with the scroll)
- The page is read in one go (Rather than [Reader](parts/reader.md): a list of the places is enough; steps would cut it for nothing)

### [Continue](parts/continue.md)

A link back to the last page that a person read, or a way to begin when there is none.

- A course has many pages, and a person comes back after days
- The same button says how to begin the first time
- It goes back to the page that a person left days ago (Rather than [Link](parts/link.md): the address changes with each page that is read, and before the first one there is another way)

### [Drawer](parts/drawer.md)

The menu of a site with many pages: a panel at the side on a phone, a list that is always there on a wide screen.

- A site has more pages than a top bar can hold, in groups
- The same list stands beside the text on a wide screen
- The links go to other pages (Rather than [Contents](parts/contents.md): this part measures places of the page that is shown)
- It is the way through a site with many pages (Rather than [Sheet](parts/sheet.md): a person goes on from it and answers nothing; on a wide screen it is a list in the page)

### [Link](parts/link.md)

Words that take a person to another place: a page, a part of a page, another site.

- A tap goes to a page with an address of its own
- A thing in a list has a page of its own
- A tap goes to another page or another address (Rather than [Button](parts/button.md): a link can be opened in a new window, copied and sent; a button cannot)
- Each page has its own address (Rather than [Pager](parts/pager.md): two links do it with no script, and can be opened in a new window)
- Each view is a page with its own address (Rather than [Tabs](parts/tabs.md): the library never changes the address; a row of links in a nav does)
- A tap goes to a page with the details (Rather than [Disclosure](parts/disclosure.md): a page has an address and room for a long text)
- It is long, or somebody sends its address to another person (Rather than [Sheet](parts/sheet.md): a page has an address, and the way back of the browser goes to the place before)

### [Pager](parts/pager.md)

One on, one back: a person goes through things in their order and sees at which one they are.

- Pages of the same kind, and how many there are changes with the data
- Days or weeks, with a first one and no last one
- Chapters that one reads in their order
- A person goes one on or one back, and looks at each (Rather than [Slider](parts/slider.md): a drag passes over ten of them before one sees the first)
- It goes to the next page of a row (Rather than [Continue](parts/continue.md): next is not where one was)
- The views are steps that come in an order (Rather than [Tabs](parts/tabs.md): tabs say that any order is right)
- The pages come in an order (Rather than [Trail reader](parts/trail-reader.md): a link leads anywhere; nobody sees that there are five pages and that this is the second)
- It holds many equal things that one turns through (Rather than [Wide](parts/wide.md): a frame does not say how many there are)
- The rows come from a server, page after page (Rather than [Grouped list](parts/grouped-list.md): the button shows all that is left, one time)
- A person goes on page by page (Rather than [Line in place](parts/line-in-place.md): here there is one line that counts, and no place in an order)
- A person goes through pages one by one, now (Rather than [Ladder](parts/ladder.md): the ladder shows a way of months; a pager turns a page)
- The pictures come in an order, as the pages of a story (Rather than [Gallery](parts/gallery.md): small pictures say that any order is right)
- It is one set of three to seven pictures in their order (Rather than [Picture dictionary](parts/picture-dictionary.md): a search and groups are too much for what one sees with some taps)
- It turns through pictures or records (Rather than [Reader](parts/reader.md): a pager counts and draws nothing)

### [Tabs](parts/tabs.md)

Two or more views of the same thing, one at a time, in one place of the page.

- Groups of settings change one thing, and that thing stays in sight while a person goes from group to group
- One panel shows the settings of one voice at a time
- A small app has two or three main views of equal weight, with no address of their own
- A tap changes the panel under it (Rather than [Button](parts/button.md): the panel then has the name of its tab, and the keyboard stops one time at the row)
- A panel under it changes with it (Rather than [Choice](parts/choice.md): with tabs a screen reader hears that there is a panel, and its name)
- Each choice shows another view of the same thing (Rather than [Facets](parts/facets.md): a filter takes things away; it does not change what one sees of them)
- One of the groups is seen at a time (Rather than [Filter rail](parts/filter-rail.md): here several are on together)
- One place is shown at a time (Rather than [Contents](parts/contents.md): a scroll has nothing to follow then; for a text with an order take a reader)
- It goes between views of one thing in one place (Rather than [Link](parts/link.md): the views have no address)
- There are two to five views, each has a name, and any order is right (Rather than [Pager](parts/pager.md): then all names are in sight, and a person goes to the one that they want with one tap)
- One of some panels always shows (Rather than [Disclosure](parts/disclosure.md): here all can be closed, and an open one pushes the next heading down)
- It has some groups, and a person goes back and forth between them and the page (Rather than [Sheet](parts/sheet.md): a panel that stays in the page needs no opening and closing)
- One panel must always show (Rather than [Tiles](parts/tiles.md): here a second tap closes it, and then nothing is open)
- There are three worlds or more (Rather than [Sphere swap](parts/sphere-swap.md): one corner holds one ball. Tabs name all of them)
- One of the two has no links and no groups (Rather than [Sphere swap](parts/sphere-swap.md): only a ball can wait as a small ball)
- The parts have no order (Rather than [Reader](parts/reader.md): a reader says next and previous)

### [Trail reader](parts/trail-reader.md)

One place to read a page, go on by its links and come back, beside a list or a map that stays.

- Things point to each other, and a person walks from one to the next beside a list or a map
- A person comes back to a page and must find the place where they were
- The pages point to each other, in no order (Rather than [Pager](parts/pager.md): it goes on by the links in a page, and back through what was read)
- A person reads page after page, and the list behind it must stay in use (Rather than [Sheet](parts/sheet.md): the reader holds nobody, and knows the way back)
- A person goes on from the source to others, page after page (Rather than [Cited answer](parts/cited-answer.md): here each source opens and closes, and there is no way through them)

## Layout and overlays

### [Card](parts/card.md)

One thing on a ground of its own: a title, some words, one small fact. It is looked at by itself.

- A person picks from a few things, and each needs a sentence before one knows it
- A tap on it starts the thing
- The first page of an app shows its places, each with a picture and some words
- A tap opens the thing or starts it (Rather than [Choice](parts/choice.md): nothing stays chosen then: it is a link or a button on a card)
- Nobody chose it: it is one of many cards in a grid (Rather than [Picked card](parts/picked-card.md): this one takes the focus and has a way back)
- A tap leads to a page of its own, or starts something (Rather than [Tiles](parts/tiles.md): nothing opens here then, and a card can be a link)
- There are a few things, and each needs a sentence (Rather than [Row](parts/row.md): a row has place for a name and one fact)
- Each thing needs a sentence or a picture (Rather than [Table](parts/table.md): a sentence makes a column that nobody can read)
- A tap goes to a page of its own (Rather than [Task cards](parts/task-cards.md): a task card opens in the list and stays there)
- It is a thing in a list with a title and some words (Rather than [Alert](parts/alert.md): a sign says "look here", and after three of them nobody does)
- Some films stand side by side to be chosen (Rather than [Film](parts/film.md): a wall of stills with a button on each asks for a choice, and a card opens the page of one)

### [Disclosure](parts/disclosure.md)

A heading that opens more under it, in the place where it is, while the rest of the page stays in use.

- A list of things, each with its details, and a person opens the one that they want
- The first line says enough for most people, and the rest is for a few
- A line of a list opens in its place, and the one before it closes
- There is room for a button in the row (Rather than [Long press](parts/long-press.md): a row that opens shows what can be done)
- It only opens more settings under it (Rather than [Switch](parts/switch.md): to open a place is not to turn a thing on. When it does both, take a switch and a disclosure)
- One block of a page opens and closes (Rather than [Drawer](parts/drawer.md): a drawer is for the way through a site)
- It opens more in the place where it is (Rather than [Link](parts/link.md): a link goes away from here)
- One block opens and closes (Rather than [Tabs](parts/tabs.md): tabs always show one panel)
- More of it opens in the same place (Rather than [Card](parts/card.md): a card has no part that is folded)
- One block opens and closes at its own button (Rather than [Hidden controls](parts/hidden-controls.md): there the button stays and says what it does; here a touch anywhere acts)
- A person needs to see or use the page meanwhile (Rather than [Sheet](parts/sheet.md): the sheet covers the page and holds the focus; a disclosure opens beside the rest)
- The panel comes right under its own button (Rather than [Tiles](parts/tiles.md): the browser has that part, and it works with no script)
- Each group must open and close (Rather than [Grouped list](parts/grouped-list.md): here a heading is no button, and the first rows are always in view)
- The line is one thing of a list, and opens to show more of itself (Rather than [Line in place](parts/line-in-place.md): what comes here is what stands round it)
- A line opens and shows more under it (Rather than [Row](parts/row.md): a row has no body and does not say that it is open)
- It is one text that folds, with no steps, no length and no level (Rather than [Task cards](parts/task-cards.md): the card has places that would stay empty)
- It is a text that a person opens, and nothing works (Rather than [Work steps](parts/work-steps.md): the line of now and the count would never be used)
- It is a note of the writer, and no source (Rather than [Cited answer](parts/cited-answer.md): a note opens in its place and is read with the text)
- One word in a text needs a line of help, there and now (Rather than [Glossary](parts/glossary.md): a person who has to leave the sentence does not come back to it)
- They are questions of visitors with the answers of the site (Rather than [Questions](parts/questions.md): the question itself opens then; here it stays in view and the answer is what one waits for)

### [Fit](parts/fit.md)

A name of one line that gets smaller until it is in its box, and is cut only at the smallest size that can be read.

- A person types the names, and the tile or button has a fixed place
- Large type in a narrow column
- The words of the button come from a person, and its place is fixed (Rather than [Button](parts/button.md): a long name is cut in a button; that part makes the words smaller until they are in it)

### [Hidden controls](parts/hidden-controls.md)

A surface whose controls go away so that a person sees what is under them, and come back at a touch.

- The thing to look at fills the screen and the controls lie over it: a scene, a video, a photo, a page to read
- The controls go by themselves after some seconds with no touch, and the app can say not now
- All controls go away so that a person sees what is under them (Rather than [Disclosure](parts/disclosure.md): here the button stays, and one block opens at it)
- The controls lie over a picture, and go away while nobody touches them (Rather than [Sheet](parts/sheet.md): a sheet lies over the page for one task, and waits until it is closed)

### [Picked card](parts/picked-card.md)

What one of many things is, in a card beside them: its kind, name and line, what is near it, and what one can do.

- A person chose one of many things, and the rest must stay in view
- A person goes from a thing to a near one, and on from there
- It says what a person chose in a list, on a map or on a ball, and changes with the choice (Rather than [Card](parts/card.md): that one takes the focus, goes on to near things, and has a way back)

### [Sheet](parts/sheet.md)

One task or one question over the page, which waits under it until a person is done.

- All settings of a one-page app, which a person opens, changes and leaves
- Some choices that belong together come before one action
- A person must answer before something large goes away
- What one can do with one thing: rename it, copy it, throw it away
- The person stands in the middle of other work, and must answer now (Rather than [Danger](parts/danger.md): the page waits then; put this part into the sheet)
- A person must answer before they go on (Rather than [Drawer](parts/drawer.md): a sheet holds the focus and the page behind it is dead; a drawer is a way round)
- Settings of the page open for a moment, on each screen (Rather than [Drawer](parts/drawer.md): there is nothing to stand at the side, and a sheet is what the other settings use)
- A person must be done with it before the page goes on (Rather than [Trail reader](parts/trail-reader.md): the reader holds nobody: what is behind it goes on working)
- The page must wait until a person is done with it (Rather than [Disclosure](parts/disclosure.md): a disclosure has no end: nobody has to finish or to close it)
- The controls lie over the page for one task and then leave (Rather than [Hidden controls](parts/hidden-controls.md): a sheet holds the focus and has a way out that a person can see)
- The thing has more than a line: a text, a picture, a form (Rather than [Picked card](parts/picked-card.md): the card is as high as its few words; a sheet has room, and a page behind it)
- A person must finish something before the page goes on (Rather than [Tiles](parts/tiles.md): the page stays in reach here, and the focus is not held)
- The write needs a yes first (Rather than [Tick row](parts/tick-row.md): this row changes before the write)
- The person must answer before anything goes on (Rather than [Alert](parts/alert.md): an alert can be passed by)
- A person must answer before anything goes on (Rather than [Toast](parts/toast.md): a toast goes away by itself, and no answer is an answer then)

### [Tiles](parts/tiles.md)

A few things side by side; one tap opens the whole of one in the same page, under all of them.

- A small shop shows all its products in one look, and a person reads one at a time and does not leave the page
- A button shows and hides a section that does not stand next to it
- All panels can be closed, and a person sees the things first and then opens one (Rather than [Tabs](parts/tabs.md): one tab is always chosen, and its panel always shows)
- A few of them stand in a row, and the whole of one opens under the row (Rather than [Card](parts/card.md): the row stays as it is, and one place serves all of them)
- Some things stand side by side, and what opens needs the whole width under all of them (Rather than [Disclosure](parts/disclosure.md): a disclosure opens under its own heading, and pushes its neighbours out of their row)

### [Wide](parts/wide.md)

A frame for a drawing that is wider than the screen: it scrolls sideways and says that there is more.

- A figure loses its words when it is made as small as a phone
- The start of a drawing is an empty margin, and a person must see the first box at once
- It is a drawing and has no rows and columns (Rather than [Table](parts/table.md): a drawing has no head that must stay in view)

## Lists and data

### [Edit list](parts/edit-list.md)

A short list that a person keeps: each row is renamed in its place, moved, removed, and a new one is added at the end.

- A person sets up names that the app shows somewhere else, some to about twenty
- The order of the rows matters
- There are some names in a list, and each can be written, moved and taken out (Rather than [Field](parts/field.md): one field knows no row, no order and no way back for a row that went)
- A person drags the lines into another order (Rather than [Row](parts/row.md): no part moves a line with a drag. That one has two buttons in the line, up and down, for a finger and for a keyboard)
- A person changes the names, the order or the number of the lines (Rather than [Row](parts/row.md): a row is read, and nothing in it can be written)
- A person changes the words or the order of the rows (Rather than [Tick row](parts/tick-row.md): a tick is the only thing that a tap can do here)

### [Grouped list](parts/grouped-list.md)

Rows under their headings, the first few of each group in view, and one button for each group that brings the older ones.

- Things wait in some groups, and the newest are what a person looks for
- One list in a sheet must stay short
- A list is long, and the first lines are always in sight (Rather than [Disclosure](parts/disclosure.md): a closed disclosure shows nothing of the list)
- The list is long and only the newest rows matter (Rather than [Edit list](parts/edit-list.md): this part shows all rows, each with its buttons)
- The list is long, and only the newest lines of each group matter (Rather than [Row](parts/row.md): rows alone are all in sight; that part shows the first of them and a button for the rest)

### [Line in place](parts/line-in-place.md)

One found line of a long record with its lines round it, and a button that brings more while it stays in view.

- A search finds one line of a log, minutes or a talk, and the line alone says too little
- More must come over the line and under it, and the eye must not lose it
- One line of a long text was found, and a person wants what stands round it (Rather than [Pager](parts/pager.md): the line stays in view and more comes on both sides; there are no pages)

### [Role rows](parts/role-rows.md)

Who does what in a thing that people do together, and how hard each one works, on one scale for all.

- Two or more people do one thing, and one of them works harder than the other
- The steps of the scale need a word of their own that a person must learn

### [Row](parts/row.md)

One line of a list: a name, and one small fact at the other side. The eye goes down the names to find one.

- A list of things of one kind, each with a time, an age or a count
- The parts of a long thing, with a mark at the one where a person is
- A word and what it means, in a long list
- There are many, and a person looks for one by its name or its number (Rather than [Card](parts/card.md): in lines the names stand under each other, and the eye goes down; cards make it jump)
- The rows are there to be read (Rather than [Edit list](parts/edit-list.md): a field says that the words can change)
- All rows have the same weight (Rather than [Grouped list](parts/grouped-list.md): steps or an index must not hide their end)
- Each row has one value and no scale (Rather than [Role rows](parts/role-rows.md): with no scale the marks and the key say nothing)
- There are less than 30 things (Rather than [Sphere](parts/sphere.md): all of them can be read in a list)
- There is one fact for each thing (Rather than [Table](parts/table.md): a list is read faster, and it fits on a phone)
- All is in one month or one day (Rather than [Thread](parts/thread.md): one year is one disc: there is nothing to compare)
- Each thing has more than a line, and opens (Rather than [Glossary](parts/glossary.md): here nothing opens: all that one reads is in the list)

### [Sphere](parts/sphere.md)

A ball of linked things in a few groups, that a person turns by hand to walk from one thing to the next.

- A person looks round with no question in mind, and goes from a thing to what is linked to it
- The groups, and how full each is, must be seen at one look
- What a link says matters, and not only that there is one: each has a word on its arc
- Some things are there and some are only planned, and one must see it with no colour
- A person looks at the links more than at the pages (Rather than [Trail reader](parts/trail-reader.md): the reader shows one page and not what is round it)
- What is linked to what is the point (Rather than [Thread](parts/thread.md): the thread knows an order and no links)

### [Sphere swap](parts/sphere-swap.md)

Two balls of linked things in one place: one is large, the other waits small in a corner, and a tap changes them.

- There are two worlds of one kind, and a person goes to and fro between them

### [Table](parts/table.md)

Facts about some things in columns, so that a person can compare them.

- The same facts about some things stand under each other, and a person compares them
- The numbers of some things are compared (Rather than [Card](parts/card.md): in cards no two numbers stand in one column)
- It is a table (Rather than [Wide](parts/wide.md): there the head and the names stay in view while the rows go under them; a frame moves all of it away)
- There are two facts or more for each, and a person compares them (Rather than [Row](parts/row.md): a table says which number is what, and a screen reader reads the head of the column)
- A cell holds words or a number (Rather than [Step grid](parts/step-grid.md): a step has place for one short sign)

### [Task cards](parts/task-cards.md)

A list of things to do: closed, a card says what it is and how long it takes; open, it says how to do it.

- A person looks through many things to do, and does one of them step by step
- Two or more people do it together, and each looks for their own part
- A person compares two of them, so both must be open
- What opens has steps, a length and a level, and there are many of them (Rather than [Disclosure](parts/disclosure.md): a card says how long and how hard while it is closed)
- The thing has steps in time and not people (Rather than [Role rows](parts/role-rows.md): a role is there from the start to the end; a step comes after another one)
- Any order is right (Rather than [Ladder](parts/ladder.md): the ladder says that one comes after the other)

### [Thread](parts/thread.md)

A line of years down the page: it shows which were full and which were empty, and each year opens in its place.

- Things have dates over many years, and a person goes down them in order
- A year must open in its place, with the others still there
- Dates are the point (Rather than [Sphere](parts/sphere.md): a place on the ball says a group, and never a time)
- The things have dates and no order that one climbs (Rather than [Ladder](parts/ladder.md): a stage has no date, and nobody climbs a year)

### [Tick row](parts/tick-row.md)

One thing to do: a tap crosses it out at once, and it goes back by itself when the app cannot write it.

- A person ticks things off through the day and must never wait
- The list is the work and not a setting
- It is a thing to do, and then it is over (Rather than [Switch](parts/switch.md): "on" says that something works from now; a tick says that it is done)
- A person does the rows and does not change them (Rather than [Edit list](parts/edit-list.md): a tick is one tap; a row of fields and buttons is in its way)
- A tap on the line says that it is done (Rather than [Row](parts/row.md): a row is read; that part is a button that changes at once, and goes back when the app cannot write it)

## Feedback and status

### [Alert](parts/alert.md)

A short message that stays in the page: good to know, done, be careful, or it failed.

- A note stands beside a text, and a person can miss it with no harm
- A form was not sent, and the reason stays until it is repaired
- It is about more than one value, or about the whole form (Rather than [Field](parts/field.md): an error at one input says that this one is wrong)
- It is always true, such as "no network" (Rather than [Toast](parts/toast.md): it stays in the page as long as it is so)

### [Breath ring](parts/breath-ring.md)

A ring that grows and shrinks with a breath, with the word of the phase in its middle.

- A person follows a pace with the eyes: in, hold, out
- The pace has an end, and the time left is said under the ring
- The breath is a quiet sign beside the main thing, and nobody must follow it
- A person follows a pace: in, hold, out (Rather than [Meter](parts/meter.md): a meter shows how loud it is and is never said aloud; a ring shows where a breath is, with its word)
- One number of a breath is all that is shown (Rather than [Scenes](parts/scenes.md): a ring is one element and one custom property)

### [Ladder](parts/ladder.md)

Stages in a fixed order: one sees all of them, where one stands, and what the next one asks.

- A person goes up through grades or levels over months, and each one asks for something
- A person reads what one stage asks, and goes to the one before or after
- The pages are stages of a long way, and a person stands on one of them (Rather than [Pager](parts/pager.md): a ladder shows all stages, and what the next one asks)
- The things come one after the other, and one stands at one of them (Rather than [Task cards](parts/task-cards.md): the cards have no order that counts, and do not know where a person is)

### [Meter](parts/meter.md)

How loud it is now, and how loud it was a moment ago: a column that only the app moves.

- A person sets a level and must see what comes through
- All voices together must stay under the most
- It shows how loud something is, and nobody sets it (Rather than [Dial](parts/dial.md): a dial asks for a finger)
- It shows how loud something is, and nobody sets it (Rather than [Slider](parts/slider.md): a line with a thumb asks for a finger)
- It shows a level of sound (Rather than [Breath ring](parts/breath-ring.md): a meter holds a peak and is never said aloud)
- It is a level that moves with the sound (Rather than [Scenes](parts/scenes.md): a meter costs no canvas and has a value that a screen reader finds)
- It is one level (Rather than [Strip](parts/strip.md): a meter has a peak and a word for the level)

### [Toast](parts/toast.md)

A short note that something is done, over the page for some seconds, with one button that can take it back.

- Something went away at one tap, and a person can take it back
- Work that goes on by itself is done, and a person is somewhere else in the app by then
- A person can take it back (Rather than [Danger](parts/danger.md): let it go away at one tap and offer "Undo": that is faster, and nobody taps yes without reading)
- A note shows and goes after a time (Rather than [Hidden controls](parts/hidden-controls.md): a toast is read, not touched)
- It says that something happened (Rather than [Picked card](parts/picked-card.md): the card stays until a person closes it)
- It only says that something is done (Rather than [Sheet](parts/sheet.md): a person who has to close each message stops to read them)
- A small thing goes away, and it can come back (Rather than [Sheet](parts/sheet.md): do it, and give a button that takes it back: no question before each tap)
- It can go away by itself after some seconds (Rather than [Alert](parts/alert.md): an alert keeps its place, and the page is longer for it)
- Something is done, and there is no answer (Rather than [Work steps](parts/work-steps.md): it says so one time and goes away)

### [Work steps](parts/work-steps.md)

One line that says what a machine does now for an answer, and after it a fold with the steps that it took.

- An answer takes more than two seconds, and is made of steps that a person understands
- A person may want to see how an answer was made, and what did not work
- A screen reader must not hear each step
- It is what a machine did for an answer, and it says what it does now (Rather than [Disclosure](parts/disclosure.md): the line of now stands where the fold comes after it, and nothing moves)

## Reading and media

### [Cited answer](parts/cited-answer.md)

A text with small numbers after its facts: a tap on one opens the source that the fact comes from, over the text.

- A text sums up other texts, and the reader must be able to check it
- A mark must say which source it is, also to a person who does not see it

### [Film](parts/film.md)

A film beside its text: a still picture until a tap, then the film in the same place, and words that say where it comes from.

- A text explains a movement, and a film of another host shows it
- A person reads with no network, or with little of it, and the text must stay where it is
- Nobody should be counted by another firm for reading a page
- The sign is a movement that three pictures do not show (Rather than [Picture dictionary](parts/picture-dictionary.md): a person cannot see from still pictures how quick it is, and where it stops)

### [Gallery](parts/gallery.md)

Several pictures of one thing: one is large, and a tap on a small one brings that one into the large place.

- A product has three to six pictures, and a person looks at them in any order beside its text
- There are more pictures than fit beside the text, and a person wants to see all of them side by side
- The items are small pictures, and the chosen one shows large (Rather than [Choice](parts/choice.md): it is this choice with the large place, its words and its link)
- The pages are pictures of one thing, and any order is right (Rather than [Pager](parts/pager.md): small pictures show all of them, and one tap goes to any)

### [Glossary](parts/glossary.md)

Words with their reading and their meaning, in groups or from A to Z, with a search that marks what it finds.

- A text uses words of another language or of a trade, and a person meets them again and again
- A person knows the group of a word and not the word: a kick, a stance
- A person heard a word and does not know how it is written
- A person has the word and wants its meaning (Rather than [Picture dictionary](parts/picture-dictionary.md): a word is found by letters, and a list of words is quicker to read than pictures)

### [Picture dictionary](parts/picture-dictionary.md)

Finds a sign by how it looks: small pictures in groups, a search, and a large view with back and next.

- A person saw a sign and wants to know its name and what it means
- A person learns a set of signs one after the other
- A sign is a movement, and two or three pictures show it
- One knows the thing by how it looks (Rather than [Glossary](parts/glossary.md): a list of words asks for the word that the person does not have)

### [Questions](parts/questions.md)

Questions that a person answers in their head, and then opens the answer.

- A unit ends, and a person wants to know what stayed
- A person tries to answer before they look (Rather than [Disclosure](parts/disclosure.md): the question stays in view and is not the thing that one taps)

### [Reader](parts/reader.md)

A long text that a person reads one step at a time, or whole, with a bar that says where they are.

- A text takes fifteen minutes or more, and a person comes back to it
- A person wants to search or print all of it too
- It remembers the place inside one page (Rather than [Continue](parts/continue.md): the reader has the step; this has the page)
- Each step is a part of one long text (Rather than [Pager](parts/pager.md): a pager counts; a reader has the list of the steps, the whole text and the place of a link)

### [Scenes](parts/scenes.md)

One canvas that shows one of many slow pictures of the app, fades from one set of colours to the next, and goes on when one picture fails.

- A picture fills the screen behind or in place of the controls, and the app has more than one
- The colours change with a setting, and the change must not jump
- A fault in one picture must never stop what the app is for
- The drawing of the breath is a picture on a canvas (Rather than [Breath ring](parts/breath-ring.md): a scene takes the same number from the app, and draws what it likes)

## Music

### [Bands](parts/bands.md)

The notes of one scale as a strip of wide fields, low at the foot, that a person plays with a finger that slides.

- A person plays runs of notes with one finger, and need not aim
- The app plays too, and shows its notes on the same fields
- A person plays runs of notes with one finger that slides, and need not aim (Rather than [Handpan](parts/handpan.md): the places of the round pan are for single hits; the strip has wide fields in the order of the notes)

### [Bloom](parts/bloom.md)

Lines that move through stages of time, past a playhead in the middle; a tap picks a stage, and a line when one is near.

- More values go together from one state to the next, and a person wants to see where each one goes
- A person picks one state, or one line in it, to change it with controls beside the drawing
- One must see where the values go next (Rather than [Strip](parts/strip.md): a strip has no time)

### [Handpan](parts/handpan.md)

A round instrument, one field in the middle and a ring of fields round it, that a person hits to play the notes of one scale.

- A person plays the notes of one scale by hand
- The app plays too, and shows its notes on the same fields
- A hit makes a note, and nothing stays (Rather than [Dial](parts/dial.md): a dial keeps its value)
- It is the drawing of an instrument under its fields (Rather than [Scenes](parts/scenes.md): an instrument has its own loop of frames, which sleeps with its part)
- Each note is hit on its own, as on the instrument (Rather than [Bands](parts/bands.md): the round pan has the places of the real one; the strip is for a slide)
- A person hits a thing and it sounds (Rather than [Radar](parts/radar.md): a mark is on or off and makes no sound itself)
- It must sound when the hand comes, and nothing stays (Rather than [Step grid](parts/step-grid.md): a step stays on, and it sounds when the clock comes there)
- Each place is one note with a name, and a hit is short (Rather than [Touch pad](parts/touch-pad.md): there each note is a button that a screen reader finds by its name)

### [Radar](parts/radar.md)

A round loop with dots that turn on rings, and marks on the rim that a person turns on and off to say where a dot sounds.

- A loop repeats, and a person decides at which places of it something happens
- More things turn at the same time, each at its own speed, and one wants to see how they meet
- Things turn at their own speeds, and one set of places counts for all of them (Rather than [Step grid](parts/step-grid.md): in a grid all rows go at one speed)

### [Step grid](parts/step-grid.md)

Rows of the same steps in the order of time: a person taps or draws what comes when. A clock of the app can play them.

- A person makes a beat: on which steps of the bar a voice sounds
- Some voices over the parts of a song: who plays when
- The things come in the order of time, in rows of the same steps (Rather than [Choice](parts/choice.md): there one stroke draws over many, and a mark shows what plays now)
- An instrument sounds on some steps of the bar only (Rather than [Queued switch](parts/queued-switch.md): a switch is for the whole instrument)
- Things are on or off at a time, with nothing between (Rather than [Bloom](parts/bloom.md): a line says that there is a way from one value to the next)
- Each row has its own steps (Rather than [Radar](parts/radar.md): a mark is for all rings; a grid has a step for each row)

### [Strip](parts/strip.md)

A low ruler that shows which notes, or other values on one scale, are held now.

- More values on one scale move slowly, and one wants to see them side by side
- Some steps of the scale are the right ones at this moment
- It is some notes on one scale (Rather than [Meter](parts/meter.md): a meter has one level, and a strip has a place for each note)
- Only the values of this moment count (Rather than [Bloom](parts/bloom.md): a strip has no time)

### [Touch pad](parts/touch-pad.md)

A surface on which a finger sets two amounts at the same time, or slides over lanes, one for each note.

- Two amounts of one sound belong together, and the ear looks for the place where both are right (pad)
- Some fingers play at the same time: the height is the note, the side is how bright it is (pad)
- A finger slides over notes that fit the song, and the main ones of the chord are easier to hit (harmony-pad)
- One finger sets two amounts at the same time (Rather than [Dial](parts/dial.md): two dials need two fingers)
- One finger sets two amounts at the same time (Rather than [Slider](parts/slider.md): two lines need two drags)
- The height of the finger sets a value with no steps (Rather than [Bands](parts/bands.md): a pad gives each place; the bands give nine notes)
- A person draws or drags the lines (Rather than [Bloom](parts/bloom.md): a tap here only picks; it moves nothing)
- A person drags for two values at once (Rather than [Handpan](parts/handpan.md): a field says where a hit landed; it holds no value that stays)

## No part of the library

### The native `<a>`

- Each language is a page of its own with its own address (Rather than [Language](parts/language.md): then it is a way to another page: a link with hreflang can be sent and opened alone)
- Each page has an address of its own, that one can send (Rather than [Trail reader](parts/trail-reader.md): the way back of the browser does all of this, and the reader writes no address)
- There are many things, or people send a link to one of them (Rather than [Tiles](parts/tiles.md): a page for each has an address, a title and a way back; here the app must build that)
- The mark leads to another site (Rather than [Cited answer](parts/cited-answer.md): a link says that one leaves, and opens in a new window)

### The native `<audio>`

- It is only heard (Rather than [Film](parts/film.md): a place of 16 by 9 for a sound is an empty box)

### The native `<input>`

- A person looks for one row by its words (Rather than [Grouped list](parts/grouped-list.md): a search finds it; a button that shows more does not)

### The native `<input type=date>`

- It is a date (Rather than [Field](parts/field.md): the browser has the calendar and the order of day and month of the person)

### The native `<meter>`

- The number changes while one looks (Rather than [Role rows](parts/role-rows.md): a step stands for the whole task and has a word)
- It is a fact that seldom changes: how full a disk is (Rather than [Meter](parts/meter.md): the element of the browser needs no script, and it is said when a person comes there)

### The native `<nav>`

- It is a way back up through the pages (Rather than [Contents](parts/contents.md): breadcrumbs are links and need no code)
- There are four pages or less (Rather than [Drawer](parts/drawer.md): a row of links in the top bar is seen; a menu is not)

### The native `<progress>`

- It shows how far the work is (Rather than [Meter](parts/meter.md): work goes one way, to its end; a meter goes up and falls many times in a second)
- It shows how far the work is (Rather than [Toast](parts/toast.md): a note cannot be changed step by step: each new word is said again)
- It is known how long it takes, or how many there are (Rather than [Work steps](parts/work-steps.md): a bar says how far it is; a line of words does not)

### The native `<select>`

- There are more than five languages (Rather than [Language](parts/language.md): a row of buttons becomes a wall. A list of the browser holds as many as one likes)

### The native `<table>`

- Each row has more than one value (Rather than [Edit list](parts/edit-list.md): a row has one name; more columns want a head that names them)

### The native `<ul>`

- There are ten words or less (Rather than [Glossary](parts/glossary.md): a search and a strip are more than the list itself. A plain list of terms is enough)

### The native `<video>`

- A film of the page itself is the page, and there is no text to it (Rather than [Film](parts/film.md): the browser has the picture, the buttons and the words already)

### The library has nothing for it

- A person shares the page (Rather than [Copy](parts/copy.md): the share sheet of the phone does that, and the library has no part for it)
- The text is one word in a sentence (Rather than [Copy](parts/copy.md): a button for each word is more to read than the word)
- A sound or a move goes on while the finger is down (Rather than [Long press](parts/long-press.md): a hold here is one moment, at its end nothing is sent)
- There are more than about ten (Rather than [Checkbox](parts/checkbox.md): no part has a list where one looks for many and picks them. Put them in groups first)
- A person picks a place on a plan or in a picture: a seat, a point of a map (Rather than [Choice](parts/choice.md): the items stand in a row and have no place of their own)
- One of some named values waits for the next bar of the music (Rather than [Choice](parts/choice.md): the queued switch knows on and off only. The app shows what waits, and refuses the change of the choice until the bar is there)
- A person sets a range, as a price from and to (Rather than [Facets](parts/facets.md): a choice is on or off. A range with two ends is another part, and the library does not have it)
- A person picks one of many from a list that gets shorter under the input (Rather than [Field](parts/field.md): the library has the input and not the list to pick from: no combobox. A field alone can make a list on the page shorter)
- A person looks for a command, as in a menu (Rather than [Find all](parts/find-all.md): a row says where a thing is. The library has no list of commands)
- One of the found things becomes the value of a form (Rather than [Find all](parts/find-all.md): a tap opens a row and does not choose it: no combobox)
- It is one of some named values, and it waits for the bar (Rather than [Queued switch](parts/queued-switch.md): no part has it. The app shows what waits beside a choice, refuses its change, and makes it at the bar)
- There are fewer than about ten things (Rather than [Search](parts/search.md): a person sees all of them at one look: show the list)
- A person looks for one of hundreds by its letters (Rather than [Select](parts/select.md): no combobox: this list goes to the first letters and does not get shorter)
- A person picks a least and a most on one line (Rather than [Slider](parts/slider.md): there is one thumb. Take two sliders with a name each, "From" and "To")
- There is one mode only (Rather than [Theme](parts/theme.md): the page then says color-scheme and needs no button)
- The browser's own way back is meant (Rather than [Continue](parts/continue.md): a second button for it goes wrong when a person came from elsewhere)
- After the last one the first one comes again (Rather than [Pager](parts/pager.md): the pager stops at both ends. Two buttons and a line of words do it)
- It only holds a part of the page together, such as a form (Rather than [Card](parts/card.md): a heading and some space do that: a frame round each group makes all of them equally loud)
- Each person needs what is in it: a price, an error, the next step (Rather than [Disclosure](parts/disclosure.md): what is folded is not read. Write it on the page)
- It opens a menu of commands that closes after a tap (Rather than [Disclosure](parts/disclosure.md): a details stays open after a tap in it, and has no role of a menu. A sheet with buttons does it on a phone)
- It is a sentence (Rather than [Fit](parts/fit.md): text breaks into lines; small text in one line is worse to read)
- The box has a known width and the words are the app's own (Rather than [Fit](parts/fit.md): a size in cqi or `clamp()` needs no script)
- The names of a group must have one size (Rather than [Fit](parts/fit.md): each element is fitted alone)
- The page has a form or a thing that must be found at once (Rather than [Hidden controls](parts/hidden-controls.md): what is away must be found by a touch that says nothing: only for a person who chose that mode)
- The picture can be made smaller and is still read (Rather than [Wide](parts/wide.md): max-width: 100% does that, with no part)
- The text itself is wider than the screen (Rather than [Wide](parts/wide.md): text must break into lines; a frame would hide the fault)
- The whole text is short (Rather than [Line in place](parts/line-in-place.md): show all of it, and scroll to the line)
- Amounts must be compared (Rather than [Sphere](parts/sphere.md): what is far is drawn small: a size on a ball is no measure. A chart does it, and the library has none yet)
- The two are to be compared point for point (Rather than [Sphere swap](parts/sphere-swap.md): one of them is always small. Two balls beside each other do it, on a wide page)
- A person changes the values in it (Rather than [Table](parts/table.md): no part is a sheet of cells to write in. A field in a row does it for one value)
- It is only there to put things beside each other (Rather than [Table](parts/table.md): that is a layout: a screen reader counts its rows and columns)
- A person ticks what is done (Rather than [Task cards](parts/task-cards.md): the steps are read and not ticked. A list with ticks is another part, and the library does not have it)
- How long a thing went on is the point (Rather than [Thread](parts/thread.md): a thing has one date and no end. A chart with bars does it, and the library has none yet)
- It shows how much of a task is done (Rather than [Breath ring](parts/breath-ring.md): a ring that goes back and forth says a rhythm, not an amount; the native progress element says an amount)
- It is a form with some parts, done in five minutes (Rather than [Ladder](parts/ladder.md): a form with steps holds what one types and says what is wrong; the library has no part for it)
- A person reads the exact number (Rather than [Meter](parts/meter.md): write the number in words: nobody reads a number from a column that moves)
- One sees the result where the finger is, and nothing is lost (Rather than [Toast](parts/toast.md): a tick that turns on says it already: a note says it a second time)
- It is a list of errors for the people who repair the machine (Rather than [Work steps](parts/work-steps.md): a step is one short line for the person who asked)
- All of the text has one source (Rather than [Cited answer](parts/cited-answer.md): write it one time under the text)
- A movement of some seconds with no sound says it all (Rather than [Film](parts/film.md): such a picture should move by itself and stop for a person who wants less motion. The library does not have it)
- All pictures are of the same weight and there is room for them (Rather than [Gallery](parts/gallery.md): a grid of pictures needs no script; the person needs only a link on each)
- A person must see a small detail (Rather than [Gallery](parts/gallery.md): the part does not zoom; give the link to the whole file)
- The pictures are photos that one looks at for pleasure (Rather than [Picture dictionary](parts/picture-dictionary.md): a gallery has no names, no groups and no search. The library does not have one)
- A person fills in a form in steps (Rather than [Reader](parts/reader.md): a form must hold a person back at a mistake, and the library has no part for that)
- The picture shows data that a person must read (Rather than [Scenes](parts/scenes.md): a scene says nothing to a screen reader; a chart is a part with words and numbers in the page)
- The lines are numbers of the past that a person reads (Rather than [Bloom](parts/bloom.md): a chart has axes with words, and the library does not have it yet)
- There are more than twelve notes, at any size of the pan (Rather than [Handpan](parts/handpan.md): one is in the middle, and with twelve round it the fields lie on each other. A keyboard is another part, and the library does not have it)
- A step has more than on and off: soft, loud, long (Rather than [Step grid](parts/step-grid.md): a step knows two states)
- A person draws a line, or moves a picture (Rather than [Touch pad](parts/touch-pad.md): the pad knows where a finger is, and keeps no line)

Version 0.3.0. Commit [29442da](https://github.com/apcanario/toolkit/commit/29442dacda7034709a53872c3c536905cb96f76d).
