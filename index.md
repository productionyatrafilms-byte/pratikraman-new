# index.html — Build Instructions

Source: Pratikraman — file key `huMfsy6CtX8RN6cfsRQQzo`
Base frame size: **1920 x 1080** (px -> vw divides by 1920, 1px = 0.052083vw)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built (see section 5 for what is deliberately not built)**

---

## Navigation

← from: none (entry page)
→ to: `define-N.html` when a topic button (1–7) is clicked in the Part 1 state

Four frames = ONE page in four states (the first one plays on load, then hands over to home). A class on `.stage` switches them:

| State class | Frame | Meaning |
|---|---|---|
| `state-intro` | `26:244` | FIRST screen on load: big character, small rays, Part buttons / header / language pill parked off-frame |
| `state-home` | `1:16` | landing: Part 1 / Part 2 buttons either side of the character |
| `state-part1` | `26:308` | Part 1 chosen: 7 topic buttons fly in, character shrinks |
| `state-part2` | `28:200` | Part 2 chosen: "6 Avashyak" + "Few Exceptions" buttons |
| `state-six` | `28:313` | 6 Avashyak chosen: six pointer buttons around the character (see `part2.md`) |

Layers at `opacity: 0` in a frame are the *start/end* of an animation, not separate
elements: the Part 1 / Part 2 buttons sit at `left 10.61 / 1543.25` with opacity 0 in
`26:308` (they drift 50px outward while fading); `6 Avashyak` / `Few Exceptions` sit at
`left 775.78` with opacity 0 in `1:16` (they fly out to `170.25 / 1381.31`).

---

## 0. Assets

### 0.1 — Images (`assets/images/`)

| File | Layer / use | Natural px |
|---|---|---|
| `background.png` | `.page-bg`, flat colour under the stage | 1920x1080 |
| `mandala-bg.png` | Group 1321314351, white lotus mandala, opacity .42 | 850x849 |
| `character.png` | make_this_same_character_recrete_202606291825 1 | 1024x1024 |
| `topibox.png` | button blob (Property 1=Variant2) | 397x397 |
| `topicboxhover.png` | button blob hover | 381x374 |
| `deco1.png` | Objects ornament above/below button text | 128x38 |
| `home.png` | HomeButton filled house | 72x67 |

Not used on this page: `slide-*.png`, `slider-frame.png`, `slide-mask.png`, `prev.png`, `next.png`.

Missing: none. `mandala.png` (591x591, supplied earlier) is NOT the Figma mandala — the
Figma group is the detailed lotus in `mandala-bg.png`.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Vidaloka | Part 1 / Part 2 / 6 Avashyak / Few Exceptions button text | `Vidaloka-Regular.ttf` |
| Berkshire Swash | topic button text, header sub-lines | `BerkshireSwash-Regular.ttf` |
| Libre Caslon Display | header pill text | `LibreCaslonDisplay-Regular.ttf` |
| Baloo 2 (Figma "Baloo") | E / H / G language letters | `Baloo2-Regular.ttf` |

`line-height: normal` in Figma is converted to explicit vw using hhea metrics:
Vidaloka 1.2144, Berkshire Swash 1.2422, Libre Caslon Display 1.236, Baloo 2 1.602.

---

## 1. Palette

```
--sand:          #ffd89f    gradient base (bottom)
--sand-mid:      #ffe8cd    gradient 62%
--sand-light:    #fff1e5    gradient top
--rim-top:       #ffba56    frame border start
--rim-bottom:    #ff8533    frame border end, language letters, home outline
--btn-top:       #ffa963    topic pill gradient top
--btn-bottom:    #ffc693    topic pill gradient bottom
--btn-border:    #fffaf4    topic pill border
--header-border: #fff2e2    header pill border
--header-text:   #b784ff    header pill text
--white:         #ffffff
--shadow:        rgba(0,0,0,0.25)
--header-shadow: rgba(143,73,15,0.25)
```

---

## 2. Structure

```
.main-container
└── .stage.state-home | .state-part1 | .state-part2
    ├── img.stage-spacer          1920x1080 (art is full-bleed, so extent = frame)
    ├── .stage-backdrop           gradient + 19px rim
    ├── div.ray-1/2/3             concentric CSS circles (gradient, no image), multiply
    ├── img.mandala               opacity .42
    ├── .menu-button.menu-six     "6 Avashyak"      (part2)
    ├── .menu-button.menu-exceptions "Few Exceptions" (part2)
    ├── img.character
    ├── .back-btn                 home.png
    ├── .menu-button.menu-part1   "Part 1"
    ├── .menu-button.menu-part2   "Part 2"
    ├── .topic-button.topic-1..7  (part1)
    └── .header-pill > .header-window > .header-item x10
```

Content extent: y 0 .. 1080 — the gradient, rays and mandala are full-bleed art, so the
spacer stays the full 1920x1080 frame. A viewport shorter than 16:9 scrolls vertically;
that is the correct behaviour, not a bug.

---

## 2b. Frame 26:244 Guidelines — state-intro (very first screen)

     https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=26-244&m=dev

    Same layers as `1:16`; only positions differ. The page starts here, holds ~1.6s, then eases to `state-home`
    (automatic, or immediately when the home button is clicked). Deep links `#part1` / `#part2` skip it.

    2b.1- Rays — same CSS circles, smaller: diameters 1302.0 / 1115.1 / 915.9px = 67.81 / 58.08 / 47.70vw, centre (960,540)
          (Figma insets -35.25%/2.05%, -23.01%/8.93%, -9.96%/16.27%, x 0.7071)
    2b.2- Mandala — unchanged (left 27.88vw, top 6.04vw)
    2b.3- Character — width 1015.68px (52.9vw), centre x 945.67px, top 92px (4.79vw); runs 27px past the bottom edge (clipped by the stage)
    2b.4- Part 1 button — left -371.61px (-19.35vw), top 398px: parked fully off the left edge
    2b.5- Part 2 button — left 1911.18px (99.54vw), top 398px: parked fully off the right edge
    2b.6- Home button — 39.31px (2.047vw) further left than home
    2b.7- Language pill — opacity 0, 39.05px (2.034vw) further right than home
    2b.8- Header pill + window — shifted 259.94px (13.538vw) up: pill spans y -206.96 .. -13.07, fully above the frame;
          the window already shows "Pratikraman" (180px) so it lands on the same text when it drops in
    2b.9- Topic buttons — parked below the frame as in home

---

## 3. Frame 1:16 Guidelines — state-home

  3- read frame `1:16` from figma mcp local server
     https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=1-16&m=dev

    3.1- Backdrop — gradient bottom→top `#ffd89f → #ffe8cd 62% → #fff1e5`, no rim (the 19px orange rim from Figma was removed on request)

    3.2- Rays — pure CSS circles, no image: `border-radius:50%`, `linear-gradient(135deg, #ffd89f 14.64%, #ffe8cd 58.49%, #fff1e5 85.36%)`,
         height from a `::before` padding-top 100%; centre (960,540); diameters 1556.28 / 1338.61 / 1061.91 px
         = 81.06 / 69.72 / 55.31vw; `mix-blend-mode: multiply`
    3.3- Mandala — left 27.88vw (535.3px), top 6.04vw (116px), width 44.24vw, opacity .42
    3.4- Character — width 42.76vw (820.855px), centre x = 945.67px, top 14.94vw (286.82px)
    3.5- Part 1 button — box 364px (18.96vw) at left 3.157vw (60.61px), top 20.73vw (398px)
      3.5.1- blob `topibox.png` 396.2px (20.64vw) offset left -0.838vw top -0.474vw
      3.5.2- text "Part 1" Vidaloka 90px = 4.6875vw, white, shadow 0 0.104vw 0.104vw, centred
      3.5.3- `deco1.png` 128px (6.667vw) at left 118.2px (6.156vw), top 92.8px (4.833vw);
             second copy flipped vertically at top 233.2px (12.146vw)
    3.6- Part 2 button — same, left 1495.42px (77.89vw), text "Part 2"
    3.7- Home — `home.png` 72x67 at (56.61,54); the outlined house plate (HomeButtonDefault) is intentionally not used
    3.8- Language pill — 153x57 at (1708.31,54), white, border 2px white, three 40px circles
         (3px `#ff8533` ring) with Baloo 36px letters
    3.9- Header pill (REDUCED 30% at user request: now 362.7px-equivalent 680px wide) — Figma was left 474.52px (24.71vw), top 53.04px, 970x194px, white, border 8px
         `#fff2e2`, radius 160.557px, shadow 0 11 12 -1 `rgba(143,73,15,.25)`
      3.9.1- window 951x178 at (484.37, 61), radius 107px, overflow clip, text `#b784ff`
      3.9.2- visible: "Pratikraman" Libre Caslon 180px; "part-1" parked below, "part-2" above
    3.10- Topic buttons — parked below the frame at y≈1511 (state-home), not visible
    3.11- on click of `Part 1` → `state-part1`; on click of `Part 2` → `state-part2`
    3.12- on hover of a Part button → swap blob to `topicboxhover.png`; the hover blob sits in the SAME box
          (visible shape aligned to the rest blob: left -0.13px, top -8.1px, width 380.23px — the hover PNG has less transparent padding) so nothing shifts, and topic pills do not scale on hover

---

## 4. Frame 26:308 Guidelines — state-part1

     https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=26-308&m=dev

    4.1- Character — width 664.482px (34.61vw), top 286.82px, same centring
    4.2- Part 1 / Part 2 buttons → opacity 0, pointer-events none, moved to left 10.61px / 1543.25px
    4.3- Topic buttons — box 570x181px (29.69 x 9.43vw), pill inset 47.8/9.2px, 474.4x150.6px,
         gradient `#ffa963→#ffc693`, border 6px `#fffaf4`, radius 100.84px, shadow 0 11 15.4 -1,
         text Berkshire Swash 40px, line-height 50px (2.604vw), white, two lines

    | # | text | left px | top px |
    |---|---|---|---|
    | 1 | What is Pratikraman ? | 13.46 | 346.25 |
    | 2 | What practices are involved in Pratikaman ? | 68.54 | 559.34 |
    | 3 | Why should we do Pratikaman ? | 124.61 | 771.64 |
    | 4 | When should we do Pratikraman ? | 660.67 | 873.54 |
    | 5 | Where should we do Pratikraman ? | 1192.31 | 772.43 |
    | 6 | Who should do Pratikraman ? | 1301.81 | 559.34 |
    | 7 | How to do Pratikraman ? | 1337.25 | 346.25 |

    4.4- parked start positions (state-home): y 1511.67 (left column) / 1512.43 (right) / 1573.54 (4)
    4.5- Header — "Pratikraman part-1" Libre Caslon 128px centred in the window
    4.6- on click of topic N → play exit animation, then navigate to `define-N.html`
    4.7- on click of back-btn → `state-home`
    4.8- Hidden slider content (opacity 0, ~35 slide layers + info bar) is the *destination*
         of the topic click — it is built on `define.html`, not here.

---

## 5. Frame 28:200 Guidelines — state-part2

     https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=28-200&m=dev

    5.1- Character — width 819.12px (42.66vw)
    5.2- "6 Avashyak (essential rituals)" — box 364px at (170.25, 398); Vidaloka 58px + 32px sub-line
    5.3- "Few Exceptions" — box 364px at (1381.31, 398); Vidaloka 55px, two lines, line-height .75
    5.4- Header — "Pratikraman part-2" Libre Caslon 128px
    5.5- `6 Avashyak` → `state-six` (28:313, pointer buttons) → `essential-N.html`; `Few Exceptions` →
         `exceptions.html`. Both are specified in `part2.md`.

---

## 6. Open questions

1. Hindi / Gujarati text for every label — see the Translations table in `figma-links.md`.
   Until supplied, the Hindi and Gujarati spans carry the English text.
2. Language pill: Figma shows only the default look. The selected letter is drawn orange-filled
   with white text (not in Figma).

---

**Font override (user):** header title + topic buttons = Berkshire Swash; all other text (Part buttons, 6 Avashyak, Few Exceptions, info bar, language letters, define side navbar) = Baloo 2 bold. See `.claude/rules/build-notes.md`.
