---
name: Silician Labs
description: A studio's offer drawn as an engineering pad sheet, in blue technical pen on quadrille paper.
colors:
  pen: "#007fff"
  pen-ink: "#0055b3"
  pen-wash: "#e3efff"
  paper: "#fbfdff"
  grid-minor: "#e2edfb"
  grid-major: "#aecdf4"
  ink: "#0b1d3a"
  ink-soft: "#3d4f6b"
  error: "#b42318"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(56px, 7.2vw, 96px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(40px, 5vw, 64px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1
  body:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    letterSpacing: "0.04em"
  annotation:
    fontFamily: "Architects Daughter, Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    letterSpacing: "0"
rounded:
  none: "0px"
  full: "50%"
spacing:
  u: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  sheet-y: "72px"
  sheet-x: "56px"
components:
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.pen-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "14px 22px"
  button-hover:
    backgroundColor: "{colors.pen-wash}"
    textColor: "{colors.ink}"
  button-primary:
    backgroundColor: "{colors.pen}"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "14px 22px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
  field:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  parts-header:
    backgroundColor: "{colors.pen-wash}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    padding: "10px 24px"
  parts-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body}"
    padding: "20px 24px"
---

# Design System: Silician Labs

## Overview

**Creative North Star: "The Engineering Pad"**

The studio's offer is shown as a sheet of quadrille paper: the client's app is drawn, measured and checked off in blue technical pen, set in navy ink. Nothing floats and nothing glows. The page is a flat sheet with a ruled frame, a header block and sections separated by 1.5px navy rules. It refuses the category default of headline, phone mockup and three service cards.

The mood is precise, calm and hand-checked. The blue `#007fff` is the brand's pinned color and does the pen's work: linework, fills and the primary action. Navy carries all set text and the frame. A single-stroke handwritten face is reserved for short annotations, as if a person had marked up the drawing.

**Key Characteristics:**
- Quadrille paper ground: 8px minor grid, 40px major grid, always visible behind content.
- Blue pen linework (2px) for emphasis and action; navy rules (1.5px) for structure.
- Condensed grotesque display over a plain humanist body, with a handwritten annotation voice.
- Square corners everywhere; the only round shape is the circular tick-box.
- Depth comes from sheets overlapping and ruled frames, never from shadows.

## Colors

A near-white sheet, one saturated blue pen, and navy ink. The blue is a single voice; nothing else is saturated except the error red.

### Primary
- **Blue Pen** (#007fff): linework, filled primary buttons, tick marks, focus rings, selection. Pinned brand color; never retuned.
- **Pen Ink** (#0055b3): the blue for small text and links on paper (passes AA where the pen blue does not).
- **Pen Wash** (#e3efff): light fill for table headers and hovered controls.

### Neutral
- **Paper** (#fbfdff): the sheet ground and the fill of boxed content.
- **Grid Minor** (#e2edfb): the 8px quadrille.
- **Grid Major** (#aecdf4): the 40px major grid and fine cell dividers.
- **Navy Ink** (#0b1d3a): all set text and the sheet frame rules.
- **Soft Ink** (#3d4f6b): secondary text and table labels.
- **Error Red** (#b42318): invalid and failed form states only.

### Named Rules
**The One Pen Rule.** Blue appears as linework, fill or action, never as decoration; text in blue on paper uses Pen Ink, not Blue Pen.
**The Ground Rule.** Content sits on the visible grid or on Paper-filled boxes with a ruled border; no tinted gradients, no glass.

## Typography

**Display Font:** Barlow Semi Condensed (700, 800), fallback Arial Narrow. A condensed engineering grotesque, set tight.
**Body Font:** Barlow (400, 500, 600), fallback Helvetica Neue, Arial. Plain and legible.
**Annotation Font:** Architects Daughter (400): single-stroke hand lettering, blue (Pen Ink), used only for short notes and success confirmation.

### Hierarchy
- **Display** (800, clamp 56-96px, 0.95, -0.03em): the hero headline only.
- **Headline** (800, clamp 40-64px, 0.95, -0.02em): section titles, set like sheet titles.
- **Title** (800, 30px, 1): parts-list row names; buttons use Barlow Semi Condensed 700 at 20px.
- **Body** (400, 18px, 1.5): running text, wrapped with `text-wrap: pretty`; hero lede 21px, max 34em.
- **Label** (600, 14px, 0.04em): table headers and small captions.
- **Annotation** (400, 18-22px): handwritten notes beside the drawing and the form success line.

### Named Rules
**The Hand Is Quiet Rule.** The handwritten face labels and annotates; it never sets headings or paragraphs.

## Layout

A single-column sheet framed by navy rules. Sections are full-width bands with `72px 56px` padding (`48px 20px` on phones), divided by 1.5px navy bottom rules. All spacing is a multiple of the 8px unit (`--u`), with occasional 2px, 6px, 10px and 14px optical adjustments in small controls. The hero is a two-column composition (headline and action left, drawing right) collapsing at 1100px; navigation collapses at 1100px and 720px. Tables and lists reflow into ruled blocks under 720px.

## Elevation & Depth

No shadows. Depth is conveyed by overlapping sheets and ruled borders: boxed content is Paper-filled with a 1.5px navy outline over the visible grid. Hover and focus change fill or outline, not elevation.

**Shadow Vocabulary:** none.

### Named Rules
**The Flat Sheet Rule.** If a surface needs to feel raised, add a rule or a fill step; never a `box-shadow`.

## Shapes

Square corners (0 radius) on buttons, inputs, tables and frames. The one exception is the circular tick-box (50%, 24px) in the project picker. Lines are the form language: 1.5px navy for structure (`--line`), 2px blue for pen emphasis (`--pen-line`), 1px Grid Major for cell dividers, 2px blue bottom edge on inputs.

## Components

### Buttons
Ruled boxes. Default: Paper fill, 2px Pen border, Pen Ink text, Barlow Semi Condensed 700 at 20px, `14px 22px` padding; hover fills Pen Wash with navy text. Primary: Blue Pen fill, white text; hover inverts to Navy Ink fill and border. Disabled: 60% opacity, progress cursor. Transition 160ms on color and background only.

### Inputs
White fill, 1.5px Grid Major border with a 2px Blue Pen bottom edge, square, `12px 14px` padding, 18px body text. Hover turns the border blue; focus shows a 3px Blue Pen outline offset 1px; `:user-invalid` turns the border Error Red. Labels sit above at 16px weight 600; the textarea is vertically resizable, 140px minimum.

### Tick-box picker (signature)
The primary hero action: working choices (App, Web app, Website) as 24px circular boxes with a 2px Pen border; selecting scales in a 12px Blue Pen dot over 180ms. It preselects the contact form and jumps to it.

### Parts list (signature)
The services as a ruled table: Pen Wash header row in Soft Ink labels, a numbered column in Barlow Semi Condensed 800 Pen Ink, a 30px title column, Soft Ink descriptions, Pen Ink stack column. 1.5px navy row rules, 1px Grid Major column dividers. Becomes ruled stacked blocks below 720px.

### Navigation
A sheet header block: studio name (24px, 800) with a 14px Soft Ink subline, link cells separated by ruled edges at 17px, and the language switch. Links are navy; hover and the current item use Pen. Focus is a 3px Blue Pen outline.

### Annotations
Handwritten Pen Ink notes tied to the drawing by blue leader lines with dimension ticks.

## Do's and Don'ts

### Do:
- **Do** keep `#007fff` as the pinned brand blue and use `#0055b3` for any blue text under 24px.
- **Do** build every spacing from the 8px unit and keep corners at 0 radius.
- **Do** separate sections with the 1.5px navy rule and emphasize with the 2px blue pen line.
- **Do** keep the quadrille visible behind content; box dense content on Paper with a ruled border.
- **Do** set headings in Barlow Semi Condensed 800 and keep the handwritten face to short annotations.
- **Do** honor `prefers-reduced-motion`: transitions stay at or under 180ms and drop to none.

### Don't:
- **Don't** add `box-shadow`, gradients, blur or glass; depth is rules and overlap.
- **Don't** round corners, except the circular tick-box.
- **Don't** use blue as text on paper below AA; use Pen Ink.
- **Don't** set body copy or headings in the handwritten face.
- **Don't** return to the default headline-phone-three-cards layout.
