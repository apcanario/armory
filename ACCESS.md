# What was tested

"yes": a test holds it, in all looks. "no": no test holds it, or nobody looked. "partly": a test holds some of it, or in some looks. "not needed": the part has nothing of this kind. The tests are in `ui/tests/` and `ui/` of [the source](https://github.com/apcanario/toolkit/tree/main/ui), and the name of each one is in `ui/docs/data/access.json`.

- **contrast**: Words 4.5:1, or 3:1 when they are large; a mark, the edge of a field 3:1
- **focus**: A mark of the focus that is seen: 3:1
- **size**: A place for a finger of 44 by 44 px or more
- **motion**: With less motion nothing goes from place to place
- **keys**: Each key of the contract does what the contract says
- **wcag**: WCAG 2.2 A and AA, the rules that a machine can read (axe)
- **person**: A person with a screen reader has tried it

Not tested in any part: a real phone, right to left, Firefox, large text of the system, forced colours.

| Part | contrast | focus | size | motion | keys | wcag | person |
|---|---|---|---|---|---|---|---|
| alert | yes | not needed | not needed | yes | not needed | yes | **no** |
| button | yes | yes | yes | yes | yes | yes | **no** |
| card | yes | not needed | not needed | yes | not needed | yes | **no** |
| checkbox | yes | yes | yes | yes | **no** | yes | **no** |
| choice | yes | yes | yes | yes | partly | yes | **no** |
| contents | yes | yes | yes | yes | **no** | yes | **no** |
| continue | yes | yes | yes | yes | **no** | yes | **no** |
| copy | yes | yes | yes | yes | yes | yes | **no** |
| danger | yes | yes | yes | yes | not needed | yes | **no** |
| disclosure | yes | yes | yes | yes | yes | yes | **no** |
| drawer | yes | yes | yes | yes | yes | yes | **no** |
| edit-list | yes | yes | yes | yes | partly | **no** | **no** |
| field | yes | yes | yes | yes | not needed | yes | **no** |
| fit | yes | yes | yes | yes | not needed | **no** | **no** |
| gallery | yes | yes | yes | yes | yes | yes | **no** |
| grouped-list | yes | yes | yes | yes | partly | **no** | **no** |
| hidden-controls | yes | yes | yes | yes | partly | **no** | **no** |
| link | yes | yes | yes | yes | **no** | yes | **no** |
| long-press | yes | yes | yes | yes | yes | **no** | **no** |
| pager | yes | yes | yes | yes | partly | yes | **no** |
| questions | yes | yes | yes | yes | yes | yes | **no** |
| radio | yes | yes | yes | yes | yes | yes | **no** |
| reader | yes | yes | yes | yes | not needed | yes | **no** |
| row | yes | not needed | not needed | yes | not needed | yes | **no** |
| search | yes | yes | yes | yes | partly | yes | **no** |
| select | yes | yes | yes | yes | not needed | yes | **no** |
| sheet | yes | yes | yes | yes | yes | yes | **no** |
| slider | yes | yes | yes | yes | not needed | yes | **no** |
| switch | yes | yes | yes | yes | yes | yes | **no** |
| table | yes | yes | yes | yes | **no** | yes | **no** |
| tabs | yes | yes | yes | yes | yes | yes | **no** |
| theme | yes | yes | yes | yes | yes | yes | **no** |
| tick-row | yes | yes | yes | yes | not needed | **no** | **no** |
| tiles | yes | yes | yes | yes | partly | yes | **no** |
| toast | yes | yes | yes | yes | yes | yes | **no** |
| wide | yes | yes | not needed | yes | **no** | yes | **no** |
| bands | yes | yes | yes | yes | partly | **no** | **no** |
| bloom | partly | partly | yes | **no** | partly | yes | **no** |
| breath-ring | yes | yes | yes | yes | not needed | **no** | **no** |
| cited-answer | partly | partly | yes | **no** | yes | yes | **no** |
| dial | partly | partly | yes | yes | partly | yes | **no** |
| facets | partly | partly | yes | **no** | partly | yes | **no** |
| film | partly | partly | yes | **no** | **no** | yes | **no** |
| filter-rail | partly | **no** | yes | **no** | partly | yes | **no** |
| find-all | partly | partly | yes | **no** | partly | yes | **no** |
| glossary | partly | partly | yes | **no** | partly | yes | **no** |
| handpan | partly | partly | yes | yes | yes | yes | **no** |
| ladder | partly | **no** | yes | **no** | partly | yes | **no** |
| language | partly | partly | yes | **no** | partly | yes | **no** |
| line-in-place | partly | partly | yes | **no** | partly | yes | **no** |
| meter | partly | not needed | not needed | yes | not needed | yes | **no** |
| picked-card | partly | **no** | yes | **no** | partly | yes | **no** |
| picture-dictionary | partly | partly | yes | **no** | partly | yes | **no** |
| queued-switch | partly | **no** | yes | yes | partly | yes | **no** |
| radar | partly | partly | yes | yes | yes | yes | **no** |
| role-rows | partly | **no** | yes | **no** | **no** | yes | **no** |
| scenes | **no** | not needed | not needed | **no** | not needed | **no** | **no** |
| sphere-swap | partly | **no** | yes | yes | partly | yes | **no** |
| sphere | partly | partly | yes | yes | partly | yes | **no** |
| step-grid | partly | partly | yes | yes | yes | yes | **no** |
| strip | partly | not needed | not needed | **no** | not needed | yes | **no** |
| task-cards | partly | **no** | yes | **no** | yes | yes | **no** |
| thread | partly | partly | yes | yes | partly | yes | **no** |
| touch-pad | partly | partly | partly | yes | partly | yes | **no** |
| trail-reader | partly | partly | yes | **no** | partly | yes | **no** |
| work-steps | partly | partly | yes | **no** | partly | yes | **no** |
