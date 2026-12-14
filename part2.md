# part2 — Part 2 slider pages (`essential-1..6.html`, `exceptions.html`)

Sources: `figma-links.md` → "Part 2 additions" and "[essential-N].html and [exceptions].html".
Built by one generator from one template; the page differs only in slides, messages, header title
and whether the side menu is shown.

## 1. Flow

```
index.html  state-home
  └─ Part 2 ─────────────► state-part2   (6 Avashyak | Few Exceptions)       Figma 28:200
        ├─ 6 Avashyak ───► state-six      six pointer buttons rise in          Figma 28:313
        │     └─ pointer k ─► (exit: pointers drop, character slides down) ─► essential-k.html
        └─ Few Exceptions ─► (exit: buttons collapse) ──────────────────────► exceptions.html
```

Back button: `essential-k` → `index.html#six`; `exceptions` → `index.html#part2`; on index
`state-six` → `state-part2` → `state-home`. Deep links `#part1`, `#part2`, `#six` skip the intro.

## 2. index.html — state-six (28:313)

- Character: width 664.482px, left `calc(50% - 14.33px)`, top 286.82px (same as `state-part1`).
- Header ticker item `six`: "6 Avashyak" + sub-line "Pratikraman involves practicing 6 essentials rituals (Avashyak) daily".
- Part 1 / Part 2 buttons and the 6 Avashyak / Few Exceptions buttons parked (opacity 0).
- Six pointers, each 570 x 181 box, pill inset `5.08% 11.74% 11.71% 11.74%` (margin 9.2 / 66.9 / 21.2px),
  border 6px `--btn-border`, gradient `--btn-top → --btn-bottom`, shadow `0 11 15.4 -1`, Berkshire Swash 48px white,
  text-shadow `0 2 2`. The list number hangs left of the text like Figma's `list-decimal` marker.
  Pointer text is "Chaturvinshati" (the header and side menu use "Chaturvinshati - Stav").
  Hover = violet (same as the Part 1 topic buttons).

| # | Label | left | top |
| - | ----- | ---- | --- |
| 1 | Samayik | 11.73 | 382.73 |
| 2 | Chaturvinshati | 152.61 | 606.65 |
| 3 | Vandan | 440.67 | 830.78 |
| 4 | Pratikraman | 895.47 | 830.78 |
| 5 | Kaussagg | 1196.31 | 606.86 |
| 6 | Pachchhakkhan | 1331.31 | 382.73 |

Parked position for all six: top 1530.78px (below the frame). Rising in and dropping out is a `top` transition (0.8s).

## 3. Header (shared ticker, scene.css)

Order of slots (`--o`): exceptions −2, six −1, part2 0, title 1, part1 2, topics 3–9, essentials 11–16.
Page states: `exc` −2, `six` −1, `e1..e6` 11..16. Sizes are the reduced Berkshire sizes used for
the rest of the header: main line 54px (Few Exceptions 50px, "2. Chaturvinshati - Stav" 42px),
sub-lines 20px (Few Exceptions 18px).

## 4. Slider (reuses define.css + part2.css)

- Frame art `visualcontainer.svg`, slides clipped with the inline `#sliderClip` clipPath (offline-safe).
- All Part 2 slides are 850 x 540 → `.slider-window-fit`.
- Position (frame left / top, content = frame + 13.98 / 10px):
  - essentials: left 510.71px, top 277.9px (shifted left to leave room for the side menu)
  - exceptions: left 525.38px, top 255.34px
- Arrows: Part 1 arrows (left 322.94 / 1497.5, top 505.4), only when more than one slide.
- Info bar and `info-window[data-current]` follow the Swiper active index.

## 5. Side menu (essentials only)

Same component as `define-N.html` with six items: pill 342 wide, orange rim `#ffb966`, violet number
circle, Baloo 2 bold 18px label, strip collapsed to the right edge, hover slides 63% left.
Items at top `335.9 + 73.6 * i` (Figma starts at 324.9 with a 78px pitch; the 73.6px pitch is the user-approved
gap from the define pages, re-centred on the same stack centre).

## 6. Info-bar messages (slide order = ascending Figma `top`)

| Page | Slide → message |
| ---- | --------------- |
| essential-1 | 1 Samayik is the practice of equanimity (meditation) for 48 minutes · 2 Equanimity is to remain calm and undisturbed… Lobh (greed) · 3 Time spent in Samayik is time spent as a Sadhu Bhagwant |
| essential-2 | 1 Praying and appreciating the qualities of the 24 Tirthankars through Logassa Sutra is Chaturvinshati Stav · 2 Praising the qualities of Tirthankars subdues our passions |
| essential-3 | 1 Respecting and saluting our Guru Bhagwant (doing Vandan) · 2 In absence of Tirthankar… · 3 By paying respect to Jain Sadhu… |
| essential-4 | 1 Pratikraman is to wash the sins of our soul through repentance · 2 It means to confess and repent… · 3 It means going back to the path of Non - Violence… |
| essential-5 | 1 The process of Kaussagg involves… · 2 It gives the experience that our true self is our soul |
| essential-6 | 1 Renouncing certain things by a vow is called Pachchhakkhan. · 2 The mind can also attain discipline… · 3 The Pachchhakkhan can be taken in accordance with an individual's capability… |
| exceptions | 1 Manglik Pratikramana is also performed by Sadhu - Sadhviji… · 2 Manglik Pratikaman Vidhi Slightly differs… · 3 On Aatham, Sansar - Davanal Sutra… · 4 Note Females recite Navkar Mantra… · 5 Females recite Kamaldal stuti… |

Full text is in `gen_part2.py`'s data (scratchpad) and in the generated HTML. Messages over 150 characters use the 32px size.
Text baked into slide images ("48 min", "Sansar Davanal", "Kamaldal stuti") is not re-drawn in HTML.

## 7. Open points

1. Hindi / Gujarati text for every new label (6 Avashyak sub-line, Few Exceptions sub-line, the 6 essential names,
   all 19 info-bar messages) — Figma carries English only; the Hindi and Gujarati spans hold the English text.
2. The slide image `sub2/3.png` has "Sansar Davanal" wrapped as "Sansa / r / Dava / nal" inside the bubble — that is in the
   supplied asset itself, not the HTML.
