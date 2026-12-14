# Figma Frame Links

## Base frame width

1920

<!-- The Figma frame's width in px. Every px -> vw conversion divides by this.
     Get it wrong and the whole page mis-scales. Usually 1440 or 1920. -->

## Frame Index

## [index].html

| Frame | Node ID | Figma Link |
| ----- | ------- | ---------- |
| Frame 46 — intro (first screen) | node-id=26-244 | https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=26-244&m=dev |
| Frame 1 — home | node-id=1-16 | https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=1-16&m=dev |
| Part 1 topics | node-id=26-308 | https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=26-308&m=dev |
| Part 2 | node-id=28-200 | https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=28-200&m=dev |

## [define].html

One slider layout, seven topic pages (`define-1.html` … `define-7.html`, generated). Each topic is a row
of frames in Figma; frame 1 of the row carries all the info-bar lines, later frames are the slider at
the next slide. Slide images live in `assets/images/part1/<topic>/<n>.png`.

| Topic | Slides | Frames (first = full text) |
| ----- | ------ | -------------------------- |
| 1 What is Pratikraman ? | 6 | 35-1019, 50-4383, 50-4689, 50-4791, 50-4893, 50-4995 |
| 2 What practices are involved | 3 | 48-3734, 50-5628, 50-5727 |
| 3 Why should we do | 4 | 48-3830, 50-5841, 50-5941, 50-6041 |
| 4 When should we do | 5 | 48-3926, 50-6157, 50-6258, 50-6359, 50-6460 |
| 5 Where should we do | 2 | 48-4022, 50-6574 |
| 6 Who should do | 1 (no arrows) | 48-4118 |
| 7 How to do | 8 | 48-4214, 50-6691, 50-6795, 50-6899, 50-7003, 50-7107, 50-7211, 50-7315 |



Link pattern: `https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=<id>&m=dev`

## [index].html — Part 2 additions

| Frame | Node ID | Figma Link |
| ----- | ------- | ---------- |
| 6 Avashyak — six pointer buttons (`state-six`) | node-id=28-313 | https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=28-313&m=dev |
| Few Exceptions — slider, slide 1 | node-id=42-719 | https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=42-719&m=dev |

## [essential-N].html and [exceptions].html

Part 2 slider pages, generated from one template (see `part2.md`). Frame 1 of each row carries the
info-bar lines; later frames are the slider at the next slide. Slides live in
`assets/images/part2/sub1/<N>/<n>.png` (6 Avashyak) and `assets/images/part2/sub2/<n>.png` (Few Exceptions).

| Page | Slides | Frames (first = full text) |
| ---- | ------ | -------------------------- |
| essential-1 Samayik | 3 | 28-559 + 2 more in the row |
| essential-2 Chaturvinshati - Stav | 2 | 45-642 + 1 |
| essential-3 Vandan | 3 | 45-756 + 2 |
| essential-4 Pratikraman | 3 | 45-870 + 2 |
| essential-5 Kaussagg | 2 | 45-984 + 1 |
| essential-6 Pachchhakkhan | 3 | 45-1098 + 2 |
| exceptions | 5 | 42-719, 48-3206 + 3 more (no side menu) |

---

## How to Read Each Frame

For every frame listed above, read ALL of the following from the Figma MCP
local server using get_design_context / get_metadata:

- Layout & spacing — exact positions, padding, margin, gap, alignment
- Layer names — use as class names and image filenames
- Layer hierarchy — parent > child order must match in the HTML DOM
- Colors & gradients — exact hex/rgba values
- Typography — font family, size, weight, letter spacing, line height
- Images — read layer name, map to /assets/images/[layer-name].png
- Prototypes & interactions — every click, tap, hover action
- Navigation targets — which frame or page each interaction leads to
- Animations & transitions — type, duration, easing
- Overlays — position, backdrop, close behavior
- Scroll behavior — fixed, sticky, overflow settings
- Component states — default, hover, pressed, disabled
- Variants — all variant properties for each component
- Auto layout — direction, spacing, padding, fill/hug/fixed sizing
- Constraints — how layers scale or pin relative to parent

Note: layers at `opacity: 0` in a frame are usually that state's start/end
position for an animation, not separate elements. Check whether two frames are
two pages or one page in two states before building.

Note: a layer positioned beyond the frame edge (e.g. `left: 2063px` in a
1920-wide frame) is parked off-canvas. Ask before building it.

---

## Interaction Map

> Fill after reading Figma. Drives click events and navigation.

| Page   | Layer Name        | Interaction         | Target                                        | Animation                                                                                                          |
| ------ | ----------------- | ------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| index  | (page load)       | automatic, ~1.6s    | `state-home`                                  | intro frame 26:244 -> 1:16: rays grow, character shrinks and drops, Part 1 / Part 2 slide in from the edges, header pill drops in from above, home button + language pill drift in |
| index  | Part 1 button     | click               | `state-part1`                                 | buttons fade + drift 50px, character shrinks, topic buttons rise from y 1511, header ticks to "Pratikraman part-1" |
| index  | Part 2 button     | click               | `state-part2`                                 | buttons fade, 6 Avashyak / Few Exceptions fly out from centre, header ticks to "Pratikraman part-2"                |
| index  | topic button 1–7  | click               | `define.html?topic=N`                         | none (page change)                                                                                                 |
| index  | back-btn          | click               | `state-home` when in a part state, else stays | reverse of the above                                                                                               |
| define | back-btn          | click               | `index.html`                                  | none                                                                                                               |
| define | menu item 1–7     | hover / click       | expand label / `define.html?topic=N`          | pill slides left 277px                                                                                             |
| define | prev / next arrow | click               | previous / next slide                         | Swiper slide, 600ms                                                                                                |
| define | slider            | swipe / drag / keys | slide change                                  | info-bar message follows the slide                                                                                 |

---

## Sliders

> Fill when a page has a slider. Swiper.js only.

| Page   | Slider Layer        | Slides (node ids)                | Effect         | Synced with                 |
| ------ | ------------------- | -------------------------------- | -------------- | --------------------------- |
| define | Mask group 128:4140 | 128:4105 … 128:4110 (1-1 … 1=-6) | slide, centred | info bar messages (50:4369) |

---

## Translations

> Figma usually carries English only. Every visible text node needs all three.

| Page | English                                        | Hindi     | Gujarati  |
| ---- | ---------------------------------------------- | --------- | --------- |
| both | Part 1                                         | _pending_ | _pending_ |
| both | Part 2                                         | _pending_ | _pending_ |
| both | 6 Avashyak (essential rituals)                 | _pending_ | _pending_ |
| both | Few Exceptions                                 | _pending_ | _pending_ |
| both | 1. What is Pratikraman ?                       | _pending_ | _pending_ |
| both | 2. What practices are involved in Pratikaman ? | _pending_ | _pending_ |
| both | 3. Why should we do Pratikaman ?               | _pending_ | _pending_ |
| both | 4. When should we do Pratikraman ?             | _pending_ | _pending_ |
| both | 5. Where should we do Pratikraman ?            | _pending_ | _pending_ |
| both | 6. Who should do Pratikraman ?                 | _pending_ | _pending_ |
| both | 7. How to do Pratikraman ?                     | _pending_ | _pending_ |
| both | Pratikraman                                    | _pending_ | _pending_ |
| both | Pratikraman part-1                             | _pending_ | _pending_ |
| both | Pratikraman part-2                             | _pending_ | _pending_ |
| both | Info bar messages 1–6 (see define.md 3.8.2)    | _pending_ | _pending_ |
