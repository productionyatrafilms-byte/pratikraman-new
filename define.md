# define.html — Build Instructions

Source: Pratikraman — file key `huMfsy6CtX8RN6cfsRQQzo`
Base frame size: **1920 x 1080** (px -> vw divides by 1920, 1px = 0.052083vw)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: seven topic pages built from one layout — see section 7**

---

## Navigation

← from: `index.html` (topic button N → `define-N.html`; `define.html?topic=N` redirects)
→ to: `index.html` (back-btn)

Three frames = ONE page, the topic-1 slider at three positions:

| Frame | Slide on screen | Info-bar line |
|---|---|---|
| `35:1019` | 1 | 1 |
| `50:4383` | 2 | 2 |
| `50:4689` | 3 | 3 |

`4383` and `4689` are the same layout with the slider moved on, so this is one Swiper with
six slides, not three pages. Slide `k` and info-bar line `k` always go together.

---

## 0. Assets

### 0.1 — Images (`assets/images/`)

| File | Layer / use | Natural px |
|---|---|---|
| `background.png` | `.page-bg` | 1920x1080 |
| `mandala-bg.png` | mandala, opacity .42 | 850x849 |
| `slide-1-1.png` … `slide-1-6.png` | slider slides (1-1 … 1=-6) | 1376x768 |
| `slide-mask.png` | alpha mask the slides are clipped to (Figma `visualcontainer 111`) | 1700x1079 |
| `slider-frame.png` | slider outline + shadow (Vector 35:1116) | 1740x1119 |
| `prev.png` / `next.png` | Polygon arrows | 90x138 |
| `home.png` | back button | 72x67 |

Missing: none.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Libre Caslon Display | header pill | `LibreCaslonDisplay-Regular.ttf` |
| Berkshire Swash | info bar |  `BerkshireSwash-Regular.ttf` |
| Baloo 2 | language letters, side-menu numbers + labels (user override of Figma) | `Baloo2-Regular.ttf` |

---

## 1. Palette

```
--sand / --sand-mid / --sand-light   backdrop gradient (same as index)
--rim-top / --rim-bottom             #ffba56 / #ff8533
--violet:        #b784ff    header text, info bar start, menu number fill
--violet-light:  #d3b4ff    info bar end
--violet-rim:    #eee1ff    info bar border
--menu-border:   #ffb966    menu pill border
--menu-text:     #ff8533    menu label
```

---

## 2. Structure

```
.main-container
└── .stage
    ├── img.stage-spacer           1920x1080
    ├── .stage-backdrop            gradient + rim (same as index)
    ├── div.ray-1/2/3              CSS circles, centre (960, 892), multiply
    ├── img.mandala                top 445.9px, opacity .42
    ├── .back-btn
    ├── img.slider-frame           left 525.03px top 277.9px width 869.97px
    ├── .slider-arrow.prev / .next
    ├── .header-pill
    ├── .info-bar > .info-window > .info-message x6
    ├── .topic-menu > .menu-item x7
    └── .slider-window > .swiper > .swiper-slide x6   (masked, topmost)
```

Content extent: y 0 .. 1080, full-bleed art, spacer = full frame.

---

## 3. Frame 35:1019 Guidelines — slide 1

     https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=35-1019&m=dev

    3.1- Rays — pure CSS circles (same gradient as index, no image); centre (960, 892); diameters 1753.12 / 1507.91 / 1196.23px
         = 91.31 / 78.54 / 62.30vw
    3.2- Mandala — left 27.88vw, top 445.9px (23.22vw), width 44.24vw, opacity .42
    3.3- Character, Part buttons, topic buttons — parked / opacity 0 in this frame; not built
    3.4- Slider frame art `slider-frame.png` — left 525.03px (27.35vw), top 277.9px (14.47vw),
         width 869.97px (45.31vw)
    3.5- Slider window — mask box 849.97x539.41px at (535.02, 287.9); visible shape 841.97x531.4
         centred on x=960. Built as `.slider-window` left 525.02px top 277.9px width 869.97px
         with `mask-image: slide-mask.png` (the PNG has the same 10px/4px padding as the frame art)
      3.4.1- slides 975.5px (50.81vw) wide, no gap, image 1376x768 → `width:100%; height:auto`
      3.4.2- Swiper: `slidesPerView:'auto'`, `centeredSlides:true`, `speed:600`, keyboard on,
             grabCursor, custom prev/next, no default pagination
    3.6- Arrows — prev at (322.94, 505.4), next at (1497.5, 505.4), 89x138px (4.64 x 7.19vw)
    3.7- Header pill — as index; shows the topic title: Libre Caslon 64px `#b784ff`, 1 line, centred
    3.8- Info bar — pill left 66.6px (3.47vw), top 867.6px, 1786.7x150.6px, gradient
         `#b784ff→#d3b4ff`, border 3px `#eee1ff`, radius 100.84px, shadow 0 5 10 -1 .25
      3.8.1- window 1778.95x145px at (70.17, 870.48), Berkshire Swash 40px white, centred,
             text-shadow 0 2 2 .25; messages vertically centred; neighbours parked ±250px
      3.8.2- messages 1–6:
             1. Pratikraman is a process in which a person repents for all his sins and asks for forgiveness from all living beings for any harm caused to them, knowingly or unknowingly through Mann- Vachan - Kaaya
             2. Pratikraman is a washing Machine that washes faults (Dosh)
             3. Pratikraman is the Court where sins are admitted
             4. Pratikraman is the Friend who wipes the tears of repentance
             5. Pratikraman is the Servant who wipes every nook & corner of the house of soul clean
             6. Pratikraman is the Process to end infinite rebirths
    3.9- Topic menu — 7 items, each 342x109px at left 1558.49px (81.17vw); tops 291.9 + 76 × i
      3.9.1- collapsed: only the left 77px of the pill shows (flat cut at 1900.5px): white pill
             354.2x69.9px, 2px `#ffb966`, radius 100.84, shadow 0 5 5 -1 .25; number circle 56.35px
             `#b784ff`, gradient ring `#dcc3ff→#8A38F5`, digit Baloo 2 48px white
      3.9.2- label Baloo 2 18px (was 22px; long labels wrap to 2 lines inside the pill) `#ff8533`, centred at x=450px inside the item
      3.9.3- on hover / keyboard focus → pill slides left 277px so the label shows (inferred;
             Figma only has the collapsed frame)
      3.9.4- on click → `define.html?topic=N`
    3.10- Back button — `index.html`

---

## 4. Frame 50:4383 Guidelines — slide 2

     https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=50-4383&m=dev

    4.1- Slider on slide 2, info bar on message 2; everything else identical to 3.
    4.2- Slide positions in Figma are hand-placed (slide 2 centre 915.5px). The build centres
         every slide on x=960 — the ±12px differences are not preserved.

---

## 5. Frame 50:4689 Guidelines — slide 3

     https://www.figma.com/design/huMfsy6CtX8RN6cfsRQQzo/Pratikraman?node-id=50-4689&m=dev

    5.1- Slider on slide 3, info bar on message 3; arrow art is two separate exports
         (`prev.png` / `next.png`) instead of one mirrored polygon.

---

## 6. Open questions

1. Slides exist in Figma for topics 2–7 (layers `2-1`, `3-1`…`7-7`) but only topic 1 is laid
   out on this page. Topics 2–7 currently show the topic-1 slides under their own header title.
2. Expanded look of the menu items is inferred (see 3.9.3).
3. Titles of topics 4 is two lines in Figma (`When should / we do Pratikraman ?`); the
   one-line header slot for it is shrunk to fit — no frame shows it on screen.
4. Hindi / Gujarati text for all labels — see `figma-links.md`.

---

**Font override (user):** header title + topic buttons = Berkshire Swash; all other text (Part buttons, 6 Avashyak, Few Exceptions, info bar, language letters, define side navbar) = Baloo 2 bold. See `.claude/rules/build-notes.md`.


---

## 7. Topic pages (user moved the slide assets into `assets/images/part1/<topic>/`)

Same slider page for every topic: only slides, info-bar lines and the highlighted menu item / header
title change. Generated as `define-1.html` … `define-7.html`; `define.html` is a redirect kept for old links.

| Topic | Folder | Slides | Info-bar lines | Slide image |
|---|---|---|---|---|
| 1 | `part1/1/1..6.png` | 6 | 6 (existing) | 1376x768 photo — placed as in topic 1 (slide 112.13% wide, centred) |
| 2 | `part1/2/1..3.png` | 3 | 3 | 850x540, drawn at left 13.98px, top 10px of the 869.97x559.4 container |
| 3 | `part1/3/1..4.png` | 4 | 4 | same |
| 4 | `part1/4/1..5.png` | 5 | 5 | same |
| 5 | `part1/5/1..2.png` | 2 | 2 | same |
| 6 | `part1/6/1.png` | 1 | 1 | 1376x768 photo (user-supplied) — same layout as topic 1; single slide, no arrows |
| 7 | `part1/7/1..8.png` | 8 | 8 | same as 2 |

7.1- 850x540 images are exactly the Figma mask size (849.97 x 539.41 at 539.01/287.9 = frame left+13.98 / top+10),
     so they sit 1:1 inside the container and are clipped by the same SVG clip path.
7.2- Info-bar text per topic is copied verbatim from the first frame of each row (including its own spelling).
7.3- Single-slide pages (topic 6) hide both arrows; Swiper still runs so the slide is centred.
7.4- Header title for topic N = ticker position `tN`; side menu item N is `is-current`.
