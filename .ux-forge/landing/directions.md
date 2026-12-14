# Directions: Zamane landing

Two directions, both inside the binding brand (tokens.css hues only, Young Serif + Figtree, partner A majorelle, partner B
terracotta, saffron = time and the shared middle, zellige = done). They differ in kind. **A** stays in the wall from Sign in
and shows the product through its doorway. **B** drops the wall and draws the tiles mark (two interlaced khatam stars) as a
picture of the couple, in an editorial layout.

Specimens are full pages: hero, §2 One space two of you, §3 What you keep, §4 How it starts, §5 Private, §6 Closing, footer,
then a dashed "Specimen notes" strip (type scale, swatches, button and input states), which is not part of the page.
Tokens are linked live from `src/client/styles/tokens.css`. Logos are linked from `assets/` (not copied).

## Preview blocks

```
A · THE DOORWAY (grounded)
Fonts      Young Serif 60/64 display + Figtree 16-19 text · classic lockup (today's default)
Swatches   surface oklch(96.6% 0.013 82) · majorelle oklch(42.3% 0.111 255) · terracotta oklch(55.9% 0.137 40)
           saffron oklch(76.6% 0.145 80) · zellige oklch(52.0% 0.094 169) · ink oklch(25.4% 0.028 269)
Signature  the Sign-in wall, its keel-arch doorway open, the couple's Home seen through it
  ┌────────────────────────┬──────────────┐
  │ One space for          │✶✶✶ ╱‾‾╲ ✶✶✶│
  │ the two of you.        │✶✶ │Hi, two│ ✶✶│
  │ lede                   │✶✶ │48,250 │ ✶✶│
  │ [Create your space]    │✶✶ │12 days│ ✶✶│
  │ I have a code >        │✶✶ │sofa ▬ │ ✶✶│
  └────────────────────────┴──────────────┘
Files      directions/a.html · screenshots/directions/a/{390,768,1440}-{light,dark}.png (+ full/)
```

```
B · INTERLACE (bold / unexpected)
Fonts      Young Serif 96/92 display + Figtree 16-20 text, editorial · tiles lockup
Swatches   surface oklch(96.6% 0.013 82) (80%) · majorelle oklch(42.3% 0.111 255) her star
           terracotta oklch(55.9% 0.137 40) his star · saffron oklch(76.6% 0.145 80) the shared middle
Signature  two woven khatam stars, S and Y, a saffron star where they overlap: "your space"
  ┌───────────────────────────────────────┐
  │ Two of you.        ◇‾‾◇   ◇‾‾◇        │
  │ One space.        ◁ (S)  ✶  (Y) ▷     │
  │ lede               ◇__◇ | ◇__◇        │
  │ [Create your space]   your space      │
  │ I have a code >                       │
  └───────────────────────────────────────┘
Files      directions/b.html · screenshots/directions/b/{390,768,1440}-{light,dark}.png (+ full/)
```

---

## A · The Doorway

**Concept.** The landing page is the wall you meet at Sign in, seen from one step back. The doorway is open, and through it
you see the couple's Home. Stepping through it is "Create your space".

**Subject's world (references).** (1) Fassi zellige: khatam stars, cut by hand, laid in courses with cream grout; the wall
already exists in `AuthTiles.tsx`. (2) The keel arch of a riad entrance (bab), cut through a tiled wall onto a plain lime
interior. (3) The threshold: in a Moroccan house the street door opens onto a bent passage, so the room is only glimpsed.
(4) A tiled frieze (one course of stars) running along a wall at eye height. (5) Painted ceramic house-number plates (used in B).

**Style family.** Architectural / heritage-modern: one ornamental surface against a lot of plain cream. Taken: the real
pattern, used once and full-bleed. Left out: arabesque borders, gold, lanterns, "oriental" display fonts, pattern behind text.

**Type.** Young Serif (display, h1/h2, glimpse titles, its only weight is 400) + Figtree 400/600 (everything else), loaded
with `https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Young+Serif&display=swap`. Ratio about
1.25: display 60/64 (38/42 on phones), section 40/46 (28/34), heading 18/24 Figtree 600, lede 19/30 (17/26), body 16/26,
label 13/18 600, caption 12/16. Blend check: a soft, ink-trap serif with a calm humanist sans. The serif carries warmth and
the sans carries the UI, which is the app's own pairing, so the page and the app read as one product.

**Colour (tokens only).**

| Role | Token | Light | Dark |
|---|---|---|---|
| bg (about 70%) | surface | `#f8f3ea` oklch(96.6% 0.013 82) | `#12161d` oklch(19.9% 0.015 262) |
| cards, tile gap | surface-raised | `#fffdf8` oklch(99.4% 0.007 89) | `#1b2029` oklch(24.3% 0.019 262) |
| text | ink | `#1d2230` oklch(25.4% 0.028 269) | `#f1ebdf` oklch(94.1% 0.017 85) |
| muted | ink-muted | `#5a5f6d` oklch(48.6% 0.023 270) | `#a8adb9` oklch(74.7% 0.018 268) |
| action, partner A | majorelle | `#1d4e89` oklch(42.3% 0.111 255) | `#8fb4ea` oklch(76.3% 0.088 258) |
| partner B | terracotta | `#b5532f` oklch(55.9% 0.137 40) | `#e98f6c` oklch(73.6% 0.120 42) |
| time, countdown | saffron | `#e3a72f` oklch(76.6% 0.145 80) | `#f2bb4e` oklch(82.3% 0.139 82) |
| done, ticked | zellige | `#1e7a5f` oklch(52.0% 0.094 169) | `#63c9a3` oklch(76.4% 0.111 167) |

Proportion: the wall is the only saturated area (hero right half, plus one frieze course before the closing). Everything
else is cream with ink. Dark mode is the app's dark tokens: the wall becomes glazes on night grout, exactly like dark Sign in.

**Contrast** (`node .ux-forge/landing/directions/contrast.mjs`, light / dark): ink/surface 14.35 / 15.27 · ink-muted/surface
5.77 / 8.07 · ink-muted/surface-sunken 5.15 / 8.48 · on-majorelle/majorelle 8.39 / 8.23 · majorelle link/surface 7.59 / 8.53
· saffron-ink/surface-raised (trip kicker) 6.81 / 10.82 · on-saffron/saffron (countdown) 7.71 / 9.40 · majorelle-ink on
majorelle-soft (avatar S) 8.88 / 9.07 · terracotta-ink on terracotta-soft (avatar Y) 6.12 / 8.16 · zellige-ink on zellige-soft
6.76 / 8.62 · line-strong/surface (button and doorway borders) 3.28 / 3.90. **Saffron on cream is 1.93:1**, so saffron is
never text or a meaningful stroke in light mode. It's only a fill under on-saffron text, or decoration (tiles, step node).

**Shape & space.** Radii from tokens: 12 (buttons, rows), 20 (cards), pill (avatars); the doorway is the only big shape.
Hairline `line` borders on cards, `line-strong` on controls and the doorway. 12-column grid, 72 rem max. Hero 50/50 from
64 rem, with the wall bleeding to the top and right edges (the header floats over it, and Sign in sits on the tiles as a solid
plaque). Section rhythm is 120 px on wide screens and 72 px on phones.

**Imagery & icons.** No photography, no illustration other than the tile wall. Product glimpses are the app's own components
rebuilt in HTML (Home masthead, TripCountdown, GoalCard, shopping rows, S/Y PartnerAvatars), each tagged "Example: Sara and
Youssef". Icons are the app's Lucide set at 1.75 stroke.

**Motion.** One orchestrated moment, the same as Sign in: the wall lays itself ring by ring from the doorway (520 ms per ring,
45 ms stagger, done in about 1.1 s), then the room beyond fades up 12 px (480 ms, starts at 640 ms). Nothing else moves:
no scroll reveals, no parallax. All of it is off under `prefers-reduced-motion`.

**Signature element.** The Sign-in wall with its keel-arch doorway open, and the couple's Home standing in it, cut by the
floor like a room glimpsed through a door. Below, the same doorway logic recurs only twice: the "How it starts" course
(the hairline-with-a-tile rule from Sign in, carried into three tiles: majorelle, saffron, terracotta) and a single frieze
course above the closing CTA.

**Key screen (1440).**
```
┌──────────────────────────────────────────────┬───────────────────────────────┐
│ زمان|Zamane                                   │✶✶✶✶✶✶✶✶✶✶✶✶✶✶✶  [Sign in] ✶✶│
│                                              │✶✶✶✶✶✶✶✶ ╱‾‾‾╲ ✶✶✶✶✶✶✶✶✶✶✶✶│
│ One space for                                │✶✶✶✶✶✶ ╱ Example ╲ ✶✶✶✶✶✶✶✶✶│
│ the two of you.                              │✶✶✶✶✶ │ Hi, you two SY│ ✶✶✶✶✶✶✶│
│ Save toward the same goals, plan your        │✶✶✶✶✶ │ 48,250 MAD    │ ✶✶✶✶✶✶✶│
│ trips, keep one shopping list…               │✶✶✶✶✶ │[12]Essaouira  │ ✶✶✶✶✶✶✶│
│ [Create your space]  I have a code… >        │✶✶✶✶✶ │ Shopping  6   │ ✶✶✶✶✶✶✶│
│ Free, no ads. Installs like an app.          │✶✶✶✶✶ │ New sofa ▬▬▬  │ ✶✶✶✶✶✶✶│
└──────────────────────────────────────────────┴───────┴───────────────┴───────┘
Phone: header → h1 → lede → full-width CTA → code link (all above the fold at 375×667) → the wall band with the doorway and Home.
```

**Risks.** A11y: the wall is aria-hidden, the glimpse is `role="img"` with a full text summary, and in forced colours the
tiles drop out. Performance: the wall is about 825 `<use>` elements in one SVG (the same as Sign in, already shipped). Brand
fit: very high, since it's literally the Sign-in world. The risk is the opposite: it may read as "the sign-in page with
more text" and not as a new room. Build cost: low, since TileWall can be reused with a doorway slot.

---

## B · Interlace

**Concept.** Zamane's tiles mark is two khatam stars that share a middle. The page draws it as what it means: Sara's star,
Youssef's star, and the saffron middle they share, labelled "your space". Everything the app holds lives in that middle.

**Subject's world.** (1) The tiles mark itself (`assets/New logo/`): two outlined stars interlaced over/under, with a saffron
star at the crossing. (2) Girih and khatam line drawings: the geometer's construction lines before the tile is cut.
(3) Painted ceramic house-number plates on medina doors: a white tile, a blue frame, one painted character. This is the
source of the invite code drawn as eight tiles. (4) The over/under weave of a sabra (cactus-silk) braid and of strapwork.
(5) Editorial print: a single big serif headline on cream, like a printed invitation.

**Style family.** Editorial / Swiss-structured with heritage geometry. Taken: big type, generous cream, hairline rules,
colour carried by line and not by fills. Left out: decorative pattern fields, gradient backgrounds, and any filled
"Venn" circles. The overlap is a real interlace (B over A in the top half, A over B in the bottom half, as in the logo).

**Type.** Same faces and link as A, pushed harder. Ratio about 1.41 on wide screens: display 96/92 (48/50 on phones,
-0.02em), section 52/56 (32/38), row titles Young Serif 36/40 (28/34), heading 18/24 Figtree 600, lede 20/31 (18/28),
body 16/26, step numerals spelled out in Young Serif ("One", "Two", "Three"), and code characters in Young Serif on tile
plates. Blend check: the serif does the talking at poster size, and Figtree stays quiet underneath. The serif's soft
terminals keep the big size friendly and not fashion-magazine cold.

**Colour.** Same tokens as A, used differently: cream is about 80%, `surface-sunken` bands alternate sections
(§2, §4), and colour appears almost only as 6 px strokes (stars), the 3 px partner rules framing the Home plate (majorelle
left, terracotta right), and small star bullets. Saffron is the one filled shape in the hero (the shared heart) and the
countdown. Dark mode: same strokes on night. The light partner tints (`#8fb4ea`, `#e98f6c`) read very well as line on dark.
Contrast is the same set of pairs as A (all pass). Additions: code-tile character majorelle on surface-raised 8.25 / 7.69;
star strokes as UI-like graphics majorelle 7.59 / 8.53, terracotta 4.48 / 7.43 on surface. Saffron 1.93:1 on cream again
means the saffron heart is decorative: the meaning is carried by the "your space" label and the image's `aria-label`.

**Shape & space.** Square-ish: radius 12 on controls, 20 on app cards, and 28 on the Home plate, whose inline borders
in the two partner colours make it read as "held between the two of you". Rows replace cards in §3 (hairline rules, a
tiny star in the row's colour). 12-column grid, hero 6/6, section heads split 6/5 (heading left, sentence right).

**Imagery & icons.** The interlace drawing (generated SVG, three states: solo with the partner's star unfired/dashed,
full, and small). Product glimpses are the app's real components, as in A. App Lucide icons.

**Motion.** One moment: the hero mark draws itself. Sara's star strokes in (900 ms), Youssef's follows 380 ms later,
then the weave, the saffron heart, the avatars and the labels appear together (360 ms fade at 1150 ms). Total about 1.5 s.
Nothing on scroll. Off under reduced motion, where the mark is shown finished.

**Signature element.** The interlace: two large outlined khatam stars whose tips reach each other's centres, woven over
and under, S in one and Y in the other, and a filled saffron star in the shared middle with a hairline leader to
"your space". It repeats as the story of §4: step 1 is one star with the other dashed ("a place kept for your partner",
echoing the unfired tiles on Create account), step 2 is the code `K7QM-4XPA` set on eight painted tile plates, and step 3
is the stars interlaced.

**Key screen (1440).**
```
┌────────────────────────────────────────────────────────────────────────────┐
│ ◇◇ Zamane                                                        [Sign in] │
│                                                                            │
│ Two of you.                                ╱╲          ╱╲                  │
│ One space.                              ┌─╱  ╲──┐  ┌──╱  ╲─┐               │
│                                        ◁  (S)   ◁✶▷   (Y)  ▷              │
│ Zamane is a private place for a couple: └─╲  ╱──┘ │└──╲  ╱─┘               │
│ the goals… Nobody else gets in.            ╲╱     │    ╲╱                  │
│ [Create your space]  I have a code… >       Sara  │  Youssef               │
│                                               your space                   │
├──────────────── sunken band ───────────────────────────────────────────────┤
│ One space, two of you          Open it and you both see the same Home…     │
│ ║ Hi, you two SY   Saved together 48,250 MAD                             ║ │
│ ║ [12] Essaouira        Closest to done: New sofa ▬▬▬ / Rainy-day ▬▬     ║ │
└────────────────────────────────────────────────────────────────────────────┘
(║ = majorelle rule on the left, terracotta on the right)
Phone: h1 on two lines → lede → full-width CTA → code link (above the fold) → the interlace → the Home plate.
```

**Risks.** A11y: the mark is `role="img"` with a sentence. The step-1 dashed star is aria-hidden, and its meaning is in the
text. Brand fit: it leans on the **tiles** logo. Today the default lockup (and Sign in) is **classic**, so a stranger would see
the tiles lockup here and the calligraphy one a tap later. Either the landing uses the classic lockup in the header and keeps
the interlace as illustration (it still works), or this is the moment to make tiles the public face. That's the user's call.
B also leaves the Sign-in wall behind, so the doorway continuity is weaker (the first time they meet is at Create account).
Could read as a Venn diagram at a glance: mitigated by real khatam geometry, the weave and the avatars, but it's the tell to
watch. Performance: trivial (a few paths). Build cost: low to medium (an `Interlace` component with 3 states).

---

## Tells audit

Checked on the plan and on every screenshot (390, 768, 1440, light and dark, viewport and full page).

| Tell | A | B |
|---|---|---|
| Gradient blobs / mesh backgrounds | none | none |
| Three identical icon cards with matching shadows | none. §3 uses three *different* real glimpses (goal card, trip countdown, list) with no wrapper card; widths 5/4/3 | none. §3 is ruled editorial rows |
| Fake logos, testimonials, stats, "trusted by" | none. All numbers sit inside glimpses tagged "Example: Sara and Youssef" | same |
| Promises the product can't keep | no "real-time" or "sync instantly" (Phase 5). "Offline" is phrased as *readable* offline | same |
| Generic hero (headline left, phone mockup right) | partly: the split is conventional. Justified: the picture isn't a phone mockup but the brand's own doorway, and the split mirrors Sign in's layout | avoided: no product in the hero, only the mark |
| Tiny uppercase eyebrow kicker over the h1 | none | none |
| Pill "New!" badge, sparkle emoji, ✨ | none | none |
| Pattern used as wallpaper behind text | none. Text never sits on tiles (Sign in is a solid button) | none |
| Centred everything | only the closing CTA is centred | only the closing CTA |
| Numbered "01 02 03" steps | no. Steps are a course of three tiles | no. Spelled-out serif numerals plus drawings |
| Two primaries in one region | one primary per region. "I have a code" is a quiet underlined link | same |
| "Free" stated as fact | present in a small line ("Free, no ads"). **Assumption to confirm**: there's no billing today | not stated in B (only "nothing to sell you") |
| Venn-diagram cliché | n/a | the risk named above. Kept because the overlap *is* the logo, and it's woven, not two tinted circles |

Fixed during review: the full-page phone shots were 404 px wide (the specimen-notes state grid overflowed), so the grid now
fits 320 px. In A, removed stray colour-legend bars that floated to the far edge, swapped the bare Shopping row in §3 for a
real three-item list, and ran the wall to the top edge so it doesn't look like a pasted panel. In B, thickened the star
strokes (5 to 6) and trimmed the hero's empty height.

## Recommendation

**A · The Doorway**, with one idea borrowed from B.

- **The joiner.** Youssef arrives from Sara's link. A puts him in the same world he'll see one tap later (classic lockup,
  the same wall, the same doorway), so "Create your space / I have a code" and then Sign in or Create account feel like one
  continuous place. The brief asks for "the room before that doorway", and A is literally that.
- **The starter.** Sara gets "what is it" from the h1 and the real Home in the doorway within the first screen on desktop,
  and directly under the CTA on a phone. That covers "show, don't tell" without a fake device frame.
- **Lowest brand risk.** A uses the default classic lockup and shipped components (TileWall), and needs no decision about
  which logo is the public one.
- **What to borrow from B:** the invite code on eight painted tile plates in "How it starts" step 2, and the dashed
  "place kept for your partner" star for step 1. Both explain the code better than a plain chip, and both live in the
  same zellige world.

Choose **B** instead if the user wants the landing page to *introduce* the tiles identity (and is ready to make tiles the
default logo). B is the more memorable page and tells "two of you, one space" in a single picture. It just doesn't hand off
to Sign in as seamlessly.

## Files

- `directions/a.html`, `directions/b.html`, shared layer `directions/shared.css`
- `directions/contrast.mjs` (ratios + oklch from the live tokens), `directions/overflow.mjs` (finds elements wider than 390 px)
- Shots: `screenshots/directions/a/` and `screenshots/directions/b/`, each `{390,768,1440}-{light,dark}.png` (viewport) plus
  `full/` (full page)
