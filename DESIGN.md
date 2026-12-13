---
name: Achraf Rejouan Portfolio
description: An engineering register — hairline rules, mono labels and measured facts set on a warm paper ground.
colors:
  paper: "#f7f6f3"
  paper-sunk: "#efede8"
  ink: "#161616"
  ink-muted: "#57534e"
  ink-faint: "#6b645f"
  rule: "rgb(22 22 22 / 0.14)"
  rule-strong: "#86817b"
  accent: "#2340d6"
  accent-contrast: "#ffffff"
  paper-dark: "#101010"
  paper-sunk-dark: "#171717"
  ink-dark: "#edebe7"
  ink-muted-dark: "#a8a29e"
  ink-faint-dark: "#8c857e"
  rule-dark: "rgb(237 235 231 / 0.16)"
  rule-strong-dark: "#6e6862"
  accent-dark: "#8098ff"
  accent-contrast-dark: "#101010"
typography:
  display:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 8.5vw, 5.9605rem)"
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  heading:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.9531rem, 4.5vw, 3.0518rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  title-sm:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5625rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.9531rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title-lg:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.4414rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
  label-mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.12em"
    textTransform: "uppercase"
    color: "{colors.ink-faint}"
rounded:
  none: "0px"
  sm: "2px"
  md: "4px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 5rem)"
  section: "clamp(6rem, 13vw, 11rem)"
  measure: "34rem"
  page: "90rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-contrast}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  input:
    backgroundColor: "{colors.paper-sunk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  nav-item:
    typography: "{typography.label-mono}"
    textColor: "{colors.ink-muted}"
    padding: "4px 0px"
  nav-item-active:
    typography: "{typography.label-mono}"
    textColor: "{colors.ink}"
---
# Design System: Achraf Rejouan Portfolio

## Overview

**Creative North Star: "The Engineering Register"**

The page is set like a technical register: a hairline rule opens every section, a mono label names it, and the content that follows is measured rather than asserted. Nothing floats, nothing glows, nothing is contained in a rounded card — structure comes from rules, alignment and the 12-column grid, exactly the way a well-kept engineering log or a datasheet carries its information. The portrait in the hero is the one photographic element, and it is allowed to bleed past the section edge because a profile needs a face.

The palette is deliberately narrow: a warm off-white ground, near-black ink, and one electric blue that appears only where the system needs a signal — links, focus rings, the primary button's hover. Everything else is a step on the ink or paper ramp. Hierarchy is built from scale, weight and whitespace; effects are not part of the vocabulary.

Restraint is the point. The visitor is a recruiter with limited time, so the design's job is to make evidence scannable: a number in the prose, a tag list in mono, a spec sheet in a plate. The craft shows in the rhythm — the measure held at 34rem, the section gap, the way a register row collapses to a stack on a phone.

**Key Characteristics:**

- Hairline rules as the only structural device — no cards, no shadows, no side bars
- Mono uppercase labels carry dates, categories, indices and field names
- A single accent used as a signal, never as decoration
- 12-column grid with content deliberately indented to column 4 for prose
- Near-zero radius (2px) so controls read as set type, not as chips
- Dark mode is a token swap, not a second design

## Colors

A warm paper ground with one electric blue: the blue is the only saturated value on the page and it is spent entirely on interaction.

### Neutral

- **Paper** (`#f7f6f3`): the page ground in light mode; every section sits on it.
- **Paper Sunk** (`#efede8`): one step down — project plates, form fields, the hero spotlight. Never used for the page itself.
- **Ink** (`#161616`): headings, body copy, the primary button fill.
- **Ink Muted** (`#57534e`): secondary prose, descriptions, nav at rest.
- **Ink Faint** (`#6b645f`): mono eyebrows and meta only. Contrast-checked at 5.4:1 on paper — lighter values fail AA.
- **Rule** (`rgb(22 22 22 / 0.14)`): decorative separators — section and row hairlines.
- **Rule Strong** (`#86817b`): boundaries of real controls — inputs and outlined buttons; clears 3:1 on both grounds.

### Primary

- **Accent** (`#2340d6`): link underlines, focus rings, primary-button hover, selection background. 7.0:1 on paper.
- **Accent Contrast** (`#ffffff`): text on the accent fill.

### Dark Theme

The same roles, re-mapped: paper `#101010`, paper-sunk `#171717`, ink `#edebe7`, ink-muted `#a8a29e`, ink-faint `#8c857e`, rule `rgb(237 235 231 / 0.16)`, rule-strong `#6e6862`, accent `#8098ff`, accent-contrast `#101010`.

### Named Rules

**The Two-Rule Rule.** Rules are split by role, never by weight: `rule` is for decoration only (a section opener, a row divider) and is allowed to sit far below 3:1; `rule-strong` bounds a control the user can act on and must clear 3:1 in both themes. Never substitute one for the other.

**The Single Accent Rule.** One saturated color exists. It marks interaction and nothing else — no accent headings, no accent rules, no accent panels. If a screen reads blue, something there is clickable.

## Typography

**Display / Title Fonts:** Familjen Grotesk — a tight grotesque with character at large sizes; it carries every heading and the hero statement. **Body Font:** Instrument Sans — clean and legible at prose sizes, with a pinned system fallback stack. **Label-Mono Font:** JetBrains Mono — eyebrows, dates, tags, field labels and stack lists; mono is the vernacular of the work itself, so it is used for data and measurement, never as a "technical" costume.

### Hierarchy

- **Display** (weight 500, `clamp(2.25rem, 8.5vw, 5.9605rem)`, line-height 0.92, tracking −0.035em): the hero statement only. Balanced, never letter-spaced positive.
- **Heading** (weight 500, `clamp(1.9531rem, 4.5vw, 3.0518rem)`, line-height 1.02, tracking −0.025em): section headings (`About me`, `Selected work`, `Stack`, `Background`, `Get in touch`).
- **Title LG** (weight 500, `2.4414rem`, line-height 1.1, tracking −0.025em): the largest sub-headline, used for emphasis inside the hero and About lead.
- **Title** (weight 500, `1.9531rem`, line-height 1.15, tracking −0.02em): sub-section headings inside a section.
- **Title SM** (weight 500, `1.5625rem`, line-height 1.25, tracking −0.015em): project names and background-entry headings.
- **Lead** (`1.25rem`, line-height 1.5): the opening paragraph of a section, capped at the prose measure.
- **Body** (`1rem`, line-height 1.6): descriptions, form values, register-row content.
- **Meta** (`0.8rem`, mono, line-height 1.4, tracking 0.02em): tag lists, dates, small inline labels — the non-decorative data voice.
- **Label-Mono / Eyebrow** (`0.8rem`, mono, line-height 1.2, tracking 0.12em, uppercase, `ink-faint`): section eyebrows, register-row field names, plate labels. This is the loudest mono voice and is used sparingly.

### Named Rules

**The Two Mono Voices Rule.** Mono speaks in two volumes only: `meta` (0.02em tracking) for data at rest — tags, dates, inline values — and `eyebrow` (0.12em, uppercase, ink-faint) for labels that name a thing. Never a third, and never body copy.

## Layout

A 12-column grid (`--col-gap` between columns) inside a page wrapper capped at 90rem with a fluid outer gutter. Sections open with a hairline rule and their own top padding, and are separated by a fluid section gap — generous enough that each section reads as a new page of the register.

Prose is held to a 34rem measure and, in About, deliberately indented to column 4 so it aligns with the content column of the register rows below — that alignment is the section's rhythm. Content blocks alternate which half of the grid they occupy (project image left, then right) while DOM order stays stable.

Density is low and intentional: a register row carries a mono meta column (3 of 12) and a content column (9 of 12), collapsing to a single stacked column below the `sm` breakpoint. Breakpoints follow the default scale: `sm` 640px, `md` 768px (nav collapses to a hamburger, the hero portrait changes treatment), `lg` 1024px.

Spacing rhythm: gutter `clamp(1.25rem, 5vw, 5rem)`, section gap `clamp(6rem, 13vw, 11rem)`, row padding 1.5rem mobile / 2rem desktop.

## Elevation & Depth

Flat. There are no `box-shadow` values anywhere in the site's own CSS — depth is expressed entirely by tonal layering (paper vs. paper-sunk) and hairlines. The only raised element in the system is the focus ring.

**Shadow Vocabulary:** none. If a future element needs separation, step its surface to `paper-sunk` or bound it with `rule-strong`; do not introduce a shadow.

### Named Rules

**The Shadow Veto.** There is no `box-shadow` in this system. Depth is tonal (paper → paper-sunk) or a hairline; if an element needs to read as raised, it is being designed wrong.

The one light-on-dark lift is `.hero-glow`, a radial gradient behind the cut-out portrait — a background, not an effect, and it exists only to keep a black suit readable against a near-black ground.

## Shapes

Radius is near-zero throughout: `0px` for sections and plates, `2px` for buttons, inputs and toasts, `4px` for the largest surfaces. Corners are cut, not rounded — a pill or a soft card would break the register.

Borders are always hairlines (1px) in either `rule` or `rule-strong`. There is no one-sided border, no inset bar, no gradient edge. Clipping is used in exactly one place: the hero portrait's section crops its shoulders at the section edge, and a mask fades the source file's hard left edge into the page.

## Components

**Buttons.** Two shapes. Primary: solid `ink` fill with `paper` label, `2px` radius, `12px 24px` padding, minimum 44px tall; hover swaps to the accent fill with accent-contrast label. Secondary: transparent with a `rule-strong` border and `ink` label; hover moves border and label to the accent. Labels stay on one line at every breakpoint. Focus comes from the global focus-visible ring.

**Register Row** — the signature primitive. A hairline top border, a narrow mono meta column (dates, categories, tiers) optionally led by an icon, and a wide content column. Skills, Background and the credentials block are all built from it, which is what makes those sections read as one system. On mobile it stacks: meta first, content beneath.

**Section Heading.** Hairline rule, mono eyebrow (`02 / SELECTED WORK`), display-scale headline, optional lead paragraph at the prose measure. Left-aligned throughout.

**Project Plate.** A fixed 16:10 well on the sunk surface for screenshots — contained, never cropped, so four different source ratios read as one specimen. With no screenshot the plate instead hugs its own copy: a mono `REPOSITORY`/`LIVE` label over a two-row spec sheet (mono label, measured value) divided by hairlines. It never repeats the tag list, which lives in the text column.

**Form Fields.** Hairline inputs on the sunk surface using `rule-strong` for the boundary; label above in mono; focus shifts the border to the accent and also picks up the global focus ring. Textarea resizes vertically.

**Navigation.** Fixed header that gains a translucent paper background and a hairline base once scrolled. Desktop nav items are mono, muted at rest, `ink` with an accent underline when active. Below `md` a bordered hamburger opens a full-width panel; the theme switch sits beside it in both cases.

**Theme Switch.** A bordered square control that swaps a sun/moon glyph; it is a button with an accessible name and the same hover treatment as the secondary button.

**Toasts.** Inverse of the page (ink ground, paper label, `2px` radius) so success and error read as system messages rather than page content.

## Do's and Don'ts

### Do:

- **Do** open every section with a hairline `rule` and let alignment, not boxes, group content.
- **Do** keep prose at the 34rem measure and indent it to column 4 where register rows sit beside it.
- **Do** use mono uppercase for dates, categories, indices, tags and field labels — data only.
- **Do** spend the accent on interaction only: links, focus, primary hover, selection.
- **Do** keep radius at 2px for controls and 0px for surfaces.
- **Do** swap tokens for dark mode rather than authoring a second set of styles.
- **Do** give every interactive control a visible focus ring built from the accent.
- **Do** keep tap targets at or above 44px on touch.

### Don't:

- **Don't** add a `box-shadow` — step the surface to `paper-sunk` or use a hairline instead.
- **Don't** put content in rounded cards, or add a one-sided border / inset bar to a panel.
- **Don't** use the accent for headings, rules, backgrounds or decoration.
- **Don't** widen prose past the 34rem measure or center long-form text.
- **Don't** set body copy in mono, or use mono as a "technical" flourish.
- **Don't** introduce a second display face or letter-space headings positive.
- **Don't** crop screenshots — contain them in the fixed well.
- **Don't** let a label wrap onto two lines in a button.
