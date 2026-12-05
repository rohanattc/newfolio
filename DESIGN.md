---
name: rohandev
description: A sketchbook that ships. Warm paper, espresso ink, one cobalt accent, and hand-drawn doodles that share a single round line.
colors:
  paper: "hsl(38 48% 95.5%)"
  paper-card: "hsl(40 52% 98.5%)"
  espresso-ink: "hsl(26 28% 9%)"
  warm-gray: "hsl(30 7% 40%)"
  linen: "hsl(35 32% 90%)"
  hairline: "hsl(33 22% 83%)"
  pencil: "hsl(30 8% 56%)"
  cobalt: "hsl(232 91% 55%)"
  on-cobalt: "hsl(0 0% 100%)"
  espresso: "hsl(24 36% 12%)"
  espresso-cream: "hsl(40 42% 94%)"
  espresso-mute: "hsl(36 18% 70%)"
  espresso-link: "hsl(230 100% 84%)"
  doodle-sky: "hsl(208 72% 74%)"
  doodle-leaf: "hsl(96 42% 60%)"
  doodle-tomato: "hsl(9 80% 57%)"
  doodle-butter: "hsl(44 96% 68%)"
  error-red: "hsl(0 72% 42%)"
  night-ground: "hsl(24 26% 7%)"
  night-card: "hsl(24 22% 10%)"
  night-ink: "hsl(38 36% 91%)"
  night-warm-gray: "hsl(34 12% 66%)"
  night-hairline: "hsl(26 14% 19%)"
  night-cobalt: "hsl(230 100% 79%)"
typography:
  display:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: "clamp(3.4rem, 8vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: "clamp(2.1rem, 4vw, 2.8rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  greeting:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: "clamp(1.8rem, 1.15rem + 2.1vw, 2.85rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gambetta, ui-serif, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.075rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'cv11'"
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1
  meta:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1rem
    fontFeature: "'tnum'"
rounded:
  input: "12px"
  sketch: "14px"
  tile: "16px"
  sheet: "20px"
  photo: "22px"
  cover: "26px"
  pill: "999px"
spacing:
  gutter: "16px"
  gutter-sm: "24px"
  container: "72rem"
  prose: "42rem"
  section: "7rem"
  section-sm: "10rem"
components:
  button-primary:
    backgroundColor: "{colors.espresso-ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.on-cobalt}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.espresso-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.linen}"
  button-cream:
    backgroundColor: "{colors.espresso-cream}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.pill}"
    height: "44px"
  icon-button:
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.pill}"
    size: "40px"
  icon-button-hover:
    backgroundColor: "{colors.linen}"
  sheet-card:
    backgroundColor: "{colors.paper-card}"
    rounded: "{rounded.sheet}"
    padding: "40px"
  work-card-photo:
    backgroundColor: "{colors.linen}"
    rounded: "{rounded.photo}"
  case-pill:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.espresso-cream}"
    rounded: "{rounded.pill}"
    padding: "9px 15px"
  sketch-window:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.sketch}"
    padding: "9px 13px 14px"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.input}"
    padding: "0 12px"
    height: "44px"
  footer:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.espresso-cream}"
  footer-tag:
    backgroundColor: "{colors.espresso}"
    textColor: "{colors.espresso-cream}"
    rounded: "{rounded.pill}"
    padding: "7px 16px"
---

# Design System: rohandev

## Overview

**Creative North Star: "The Sketchbook That Ships"**

The site reads like Rohan's own drawing pad. A warm paper ground carries espresso ink; the greeting is set in a soft serif and ringed by small hand-drawn doodles (stars, servers, plants, a cat, a guy with a laptop on a horizon line), and the work arrives as big rounded photographs with a little paper window pinned to each, holding a drawn sketch of the system. Everything that is drawn shares one round ink line, so a doodle, a nav icon and an arrow inside a project diagram look like they came from the same pen.

Density is low and the pace is generous: large serif statements, short paragraphs of grotesk, wide gaps between sections. Colour is restrained everywhere except inside the drawings, where four soft fills (sky, leaf, tomato, butter) wash in slightly off the line like a quick brush pass. Cobalt is the only accent and it only means "you can act here": links, focus, the current page. The footer is a curved espresso field that closes every page with a large serif invitation and pills you can pick up and throw.

The world explicitly replaces the earlier candidate-record look (cobalt band, hairline panels, stage rail) and the older black bento with pixel fonts; none of those devices return.

**Key Characteristics:**
- Warm paper ground, espresso ink; the dark theme inverts to an espresso ground with paper ink.
- One round ink line for every drawn thing; four soft doodle fills live only inside drawings.
- Gambetta speaks; Hanken Grotesk works; JetBrains Mono only stamps dates, meta and sketch filenames.
- Photographs are large, rounded and warm-graded; a paper sketch window floats on them.
- Controls are pills that squash when pressed.
- Cobalt is the single accent for links, focus and the active nav state.

## Colors

A paper-and-espresso palette with one cobalt accent and four doodle fills that never leave the drawings.

### Primary
- **Cobalt Ink** (cobalt; night-cobalt in dark): links (drawn under with a faint cobalt scribble), the focus ring, text selection, the hand-drawn underline under the current nav item, and the hover state of the espresso pill. In dark it lifts to a soft periwinkle so it holds AA on the espresso ground.

### Secondary
- **Espresso Field** (espresso): the footer, the case-study pill on photos, and the cream-on-espresso pills. Its own text set is **Espresso Cream** (espresso-cream) for type, **Espresso Mute** (espresso-mute) for secondary copy and mono meta, and **Pale Cobalt** (espresso-link) for links on the field.

### Tertiary
- **Sky** (doodle-sky), **Leaf** (doodle-leaf), **Tomato** (doodle-tomato), **Butter** (doodle-butter): fills inside doodles, the footer stamp's star, the first step of a sketch window, and the key node of a project diagram. Each has a dimmer dark-theme value in `.dark`. Butter is the most used; it marks the starting point in sketches and diagrams.

### Neutral
- **Paper** (paper): the page ground in light.
- **Paper Card** (paper-card): dashed sheets, the dialog, the sketch window.
- **Espresso Ink** (espresso-ink): all body and heading type in light; also the doodle line colour and the primary pill fill.
- **Warm Gray** (warm-gray): the second line of two-tone headlines, captions, supporting copy, inactive nav.
- **Linen** (linen): image placeholders, hover fills for outline and icon buttons, the dotted backdrop behind About's sketches.
- **Hairline** (hairline): rules between accordion rows and above meta lists.
- **Pencil** (pencil): input strokes, the dashed sheet border (at 55%), outline pill borders (at 60 to 70%), the scrollbar thumb.
- **Night ground, card, ink, warm gray, hairline**: the dark-theme counterparts; the espresso field becomes the ground and paper becomes the ink.

### Named Rules
**The One Accent Rule.** Cobalt means "act here" and nothing else: links, focus, selection, the current page. It never fills a section, a card, or a decorative shape.

**The Fills Stay Inside The Lines Rule.** Sky, leaf, tomato and butter appear only inside drawn things (doodles, the stamp, sketch steps, diagram key nodes). They are never text colours, button fills, or section backgrounds.

**The Warm Grade Rule.** Every project photograph gets a warm multiply grade (hsl(32 70% 52% / 0.14) in light; a flat hsl(24 40% 6% / 0.28) wash in dark) so stock photos sit inside the paper palette.

## Typography

**Display Font:** Gambetta, roman and italic (with ui-serif, Georgia)
**Body Font:** Hanken Grotesk, variable (with the system sans stack), features ss01 and cv11 on
**Label/Mono Font:** JetBrains Mono, variable (with the system mono stack)

**Character:** A soft, slightly literary serif carries every statement and caption, always at weight 400; a clean warm grotesk does the work underneath. Mono is a rubber stamp, not a voice. Instrument Sans ships only for the visitor-card canvas and is never used in page type.

### Hierarchy
- **Display** (400, 3.4rem to 6rem, 0.95): project page titles; the footer closer and the 404 title sit in the same register (2.9rem to 4.5rem, 0.98 to 1).
- **Headline** (400, 2.1rem to 2.8rem, 1.05 to 1.1): section headings, with the drawn underline beneath; About's opening statement sits just above it (2.6rem to 3.4rem, 1.02).
- **Greeting** (400, clamp 1.8rem to 2.85rem, 1.08, -0.02em): the home greeting only; three centred lines, first in ink, the rest in warm gray.
- **Title** (400, 1.45rem to 1.65rem, 1.12): work card captions, How I build steps, Keep reading captions, the 404 link rows (1.8rem).
- **Body** (400, 1rem to 1.075rem, 1.625): supporting paragraphs in warm gray, held to 36 to 40ch beside drawings and to a 42rem column in project write-ups (prose-lg from 640px).
- **Label** (600, 0.875rem): pill text, accordion org names (1.05rem), link text such as "View the easel".
- **Meta** (400 mono, 0.75rem, tabular numerals): dates in the experience accordion, the footer copyright and link-column labels, and the sketch window filename (0.66rem).

### Named Rules
**The Two-Ink Headline Rule.** Big serif statements are split in two tones: the lead phrase in ink, the rest in warm gray (or the reverse, with the ink phrase in italic). Hierarchy happens inside the headline instead of through extra labels or size jumps.

**The Italic Turn Rule.** Italic Gambetta marks the turned phrase or the current thing: the emphasised half of a headline, the active link in the phone menu, a hovered 404 row. It is never used for body text.

**The Mono Is A Stamp Rule.** JetBrains Mono is for dates, meta and sketch filenames only. It never sets a headline, a button, or a label above a headline.

## Layout

A centred single column inside a 72rem container (16px gutters, 24px from 640px, notch-safe in landscape). The hero field widens to 76rem and fills most of the first screen (clamp 560px to 720px tall), with doodles placed by percentage and a separate arrangement on phones; the greeting sits centred at about 45% height and a horizon line spans the field near the bottom. The top edge of the first work photos peeks above the fold.

Work cards run one per row on phones and two columns from 640px, with the right column dropped 2.5rem for a loose, hand-placed stagger (row gap 3.5rem to 5rem, column gap 1.75rem to 2.75rem). Sections are separated by large vertical gaps (7rem, 10rem from 640px). The easel strip on Home breaks the container and scrolls sideways with snap, its tiles tilted by a degree or two. Project pages use a three-track grid with a 42rem prose column and the table of contents beside it. About's How I build pins its step list on wide screens beside a stage of sketches; below 1024px each step becomes a dashed sheet with its sketch inline.

Breakpoints follow Tailwind: 640px (two columns, desktop nav), 768px, 1024px (sticky story, larger doodles), 1280px (the hero greeting width relaxes).

## Elevation & Depth

Mostly flat: content sits on paper and is separated by dashed hairlines, solid rules and space. Shadow is reserved for things that float above the page: the floating call to action, the tilted easel tiles, the visitor-card dialog, and the sketch window lifted off a photograph. Shadows are warm, long and soft, tinted toward espresso, never grey and never hard-offset.

### Shadow Vocabulary
- **Paper lift** (`box-shadow: var(--card-shadow)`; light: `0 1px 2px hsl(26 30% 20% / 0.06), 0 18px 40px -24px hsl(26 40% 18% / 0.28)`): floating pills, easel tiles, the dialog. Dark uses a near-black drop with a faint top highlight.
- **Window lift** (`box-shadow: 0 1px 2px hsl(26 30% 10% / 0.12), 0 24px 48px -20px hsl(26 40% 8% / 0.55)`): the sketch window resting on a photo, deeper because it sits on imagery.

### Named Rules
**The Only Floaters Cast Shadows Rule.** A surface gets a shadow only if it sits on top of something else (a photo, the scrolling page, a backdrop). Cards in the flow are flat with a dashed hairline.

## Shapes

Soft and round throughout. Controls are full pills. Photos are generously rounded (22px work cards, 26px project covers dropping to 20px on phones, 18px Keep reading thumbnails, 16px easel tiles); dashed sheets are 20px, the sketch window 14px, inputs 12px. Inside sketches the boxes are deliberately uneven (9px 11px 8px 12px) and tilted about a degree, alternating, so they read as drawn rather than set. Small rotations of one to two degrees recur on sketch windows, easel tiles and doodles, and straighten on hover.

The footer opens with a wide elliptical arc rising out of the espresso field, so every page ends on a curve rather than a straight edge. Dashed lines mean a drawn boundary (sheets, the sketch window title bar, diagram boundaries, planned paths); dotted lines mean a secondary flow in diagrams.

### Named Rules
**The One Line Rule.** Every drawn thing uses the same ink line: round caps, round joins, 2.25px, non-scaling, in doodle-ink (which flips to paper in dark). Doodles, drawn nav icons, arrows and underlines all inherit it; nothing is drawn with a thinner, thicker or square-capped line.

## Components

### Buttons
Espresso pills that squash when pressed.
- **Shape:** full pill, 44px tall, 20px side padding; the floating call to action uses 48px.
- **Primary:** espresso-ink fill with paper text (inverts automatically in dark), label weight.
- **Hover / Focus:** primary turns cobalt with white text over 250ms; outline fills with linen and its border firms to ink. Pressing squashes the pill to scale(0.94, 0.9) in 90ms and it springs back on a 380ms overshoot curve. Focus is the global 2px cobalt ring at 3px offset.
- **Outline:** transparent with a pencil border at 70%. **Cream:** espresso-cream fill with espresso text, for use on the espresso field.
- **Icon button:** a 40px round target with no fill at rest, linen on hover, squash to 0.9 on press; the theme toggle and back-to-top add a faint pencil border.

### Chips
- **Style:** the Tools list on About and the footer tags are outlined pills (pencil at 60% on paper; cream at 75%, 1.5px, on espresso). No filled chips.
- **State:** footer tags can be picked up, dragged and thrown; they spring home with one or two overshoots and grow slightly while held.

### Cards / Containers
- **Corner Style:** 20px for sheets, 22px for photo cards.
- **Background:** paper-card for sheets; photos fill their card edge to edge over a linen placeholder.
- **Shadow Strategy:** flat (see Elevation & Depth); only floating things lift.
- **Border:** sheets use a 1px dashed pencil border at 55%. Photo cards have no border.
- **Internal Padding:** 24px on phones and 40px (56px sides from 1024px) on the Claim Yours sheet; 20 to 24px on story sheets.

### Inputs / Fields
- **Style:** 44px tall, paper fill, 1px pencil stroke, 12px corners.
- **Focus:** the global cobalt ring.
- **Error:** the border turns error-red with a short red message under the field.

### Navigation
- **Style:** the handwritten "rohan" wordmark centred, two links on each side in Hanken Grotesk (0.95rem); inactive links in warm gray, ink on hover.
- **Active:** ink text with a short hand-drawn cobalt scribble under it.
- **Mobile:** a two-stroke drawn menu icon opens a full-screen paper sheet that grows as a circle from the button; links are huge serif words that rise in with a slight tilt, the current one in italic ink, with a butter star doodle in the corner and the theme toggle at the foot.

### Work Card
A large rounded photograph (4:3.2) with the warm grade, a paper sketch window tilted -2deg in the lower left, and the caption below in serif with the project name and role in grotesk on the right. On hover the photo slowly scales to 1.06, the window straightens and lifts 4px, and an espresso "View case study" pill trails the cursor; on touch the pill rests in the top-right corner.

### Sketch Window
A small paper window with three drawn dots, a mono filename ("aegis.sketch"), and a row of hand-drawn boxes joined by drawn arrows; the first box is washed in butter. It stays light paper with espresso ink in both themes, because it is a physical object resting on a photo.

### Drawn Underlines
Headlines that open a section carry a short double-stroke cobalt scribble beneath them (up to 7.5rem wide). Inline links carry a single faint cobalt scribble that dims with the link on hover.

### Experience Accordion
Rows split by hairlines: org in label weight, role in warm gray, dates in mono on the right, and a drawn plus that rotates to a cross (135deg, spring curve) as the row opens with a height transition.

### Footer
A curved espresso field: arc top, a large two-line serif closer with draggable tags around it, a short invitation with pale-cobalt links, then the wordmark, link columns, a slowly turning ring stamp with a butter star, and the theme toggle.

## Do's and Don'ts

### Do:
- **Do** draw every new illustration, icon or arrow with the shared ink line (2.25px, round caps and joins, non-scaling, doodle-ink).
- **Do** keep doodle fills inside drawings and set them slightly off the line, like a brush pass.
- **Do** set statements in Gambetta at 400 and split them into ink and warm gray, with italic for the turned phrase.
- **Do** make every control a pill that squashes on press and springs back.
- **Do** define any new colour for both `:root` and `.dark` and check AA contrast in both.
- **Do** gate hover effects to `(hover: hover)` and give every new animation a reduced-motion path.

### Don't:
- **Don't** use cobalt for anything but links, focus, selection and the current page.
- **Don't** use JetBrains Mono for headlines, buttons, or labels set above headlines.
- **Don't** set page type in Instrument Sans; it exists for the visitor-card canvas only.
- **Don't** add shadows to cards in the flow, and never use hard-offset shadows.
- **Don't** bring back the candidate-record devices (cobalt band, hairline panels, stage rail) or the black bento and pixel fonts.
- **Don't** use emojis or em dashes anywhere (owner rule).
