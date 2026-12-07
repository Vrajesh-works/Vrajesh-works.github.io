---
name: Vrajesh Nasit
description: Software engineer with design in mind - a portfolio built as a working product, with every project shown as a live artifact.
colors:
  signal-lime: "#c8f23a"
  ink: "#0b1410"
  ground: "#f4f6ef"
  forest: "#0e2a1f"
  white: "#ffffff"
  muted: "#46524b"
  rule: "rgb(11 20 16 / 0.18)"
typography:
  display:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 9.2vw, 6rem)"
    fontWeight: 650
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 5.2vw, 4rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  tagline:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  button:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  none: "0px"
  dot: "50%"
spacing:
  header: "64px"
  page-inline: "clamp(20px, 4vw, 56px)"
  gutter: "clamp(16px, 2vw, 28px)"
  section-block: "clamp(72px, 10vw, 144px)"
  container-max: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal-lime}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "15px 22px"
  button-primary-hover:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.signal-lime}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "15px 22px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal-lime}"
  button-lime:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "15px 22px"
  button-lime-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.ground}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "15px 22px"
  button-outline-light-hover:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
  nav-cta:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal-lime}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
  nav-cta-hover:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.signal-lime}"
  stack-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "5px 10px"
  live-tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "4px 9px"
  live-tag-link-hover:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.signal-lime}"
  frame-bar:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    padding: "9px 14px"
  index-row-hover:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.ink}"
---

# Design System: Vrajesh Nasit

## Overview

**Creative North Star: "The Passing Build"**

The site reads like a product whose checks have all gone green. Signal lime is the colour of a passing build and a running service: it floods the first viewport, it lights the browser bar of every live project frame, and it is the dot inside every "Live" tag. Everything else is quiet engineering paper - an ink-on-cool-off-white sheet ruled with hairlines, square at every corner, set in a tight grotesk display face with tabular numerals throughout.

Density is editorial rather than dashboard: large display statements, a 12-column grid with generous section padding, and dense information only where it is data (the README-style project definitions, the project index, the role list, the toolkit). Proof is carried by real artifacts, not decoration: the owner's own product screenshots in framed browser chrome and one portrait, each raster carrying its provenance. There are no illustrations, no gradients-as-mood, no shadows. The system explicitly rejects the category default of a dark terminal with a neon accent and a grid of identical project cards; this world replaces the previous monsoon and peacock world entirely, and nothing from it carries forward.

Pages move through three tones only - lime field, ground sheet, forest close - and the sticky header retints itself to whichever tone is beneath it. Motion is choreographed but never required: Lenis is the only smooth-scroll engine, GSAP ScrollTrigger drives word-split heading reveals and the stacking project panels, and under reduced motion everything renders in its final state with native scrolling.

**Key Characteristics:**
- Drenched signal-lime first viewport; lime elsewhere means "live / running / passing".
- Ink on cool off-white, closed by a deep forest section and footer.
- Square corners and 1px hairline rules everywhere; the only circles are status dots.
- Funnel Display headings, Hanken Grotesk text, JetBrains Mono strictly for data.
- Projects shown as working artifacts: framed screenshot with a URL bar and Live tag, beside Problem / Build / Scope.
- Choreographed scroll (Lenis + GSAP) that degrades to final states under reduced motion.

## Colors

A three-tone world - signal lime, cool paper, deep forest - with ink as the single text colour and lime doubling as the status language.

### Primary
- **Signal Lime** (signal-lime): The full-bleed field of the home hero, the About closing band and the 404 page; the browser bar of every project frame; the hover fill of project index rows; text selection; the dot in Live tags; and the text colour of ink buttons and the forest contact address. It is also the reserved "running" colour for the future agents feed (docs/AGENTS-FEED.md): a running agent will use the same ink Live chip with a lime dot.

### Secondary
- **Deep Forest** (forest): The closing contact section and the site footer, the hover state of ink buttons and the nav CTA, and the hover fill of linked Live tags. It is the dark counterweight to the lime opening.

### Neutral
- **Ink** (ink): All body and heading text on lime and ground, button and CTA fills, 1px structural borders (projects, frames, chips, portrait), focus outlines on light tones, and the Live tag chip.
- **Cool Paper** (ground): The page background for content sections; text colour on forest; the outline-light button's hover fill.
- **Field Grey-Green** (muted): Secondary copy - section-head notes, taglines, README labels, org and location lines, step numbers, shelf captions. Swaps to ink when its row is lime-filled.
- **Hairline** (rule): Translucent ink for row dividers inside lists (README definitions, index rows, roles, toolkit, steps, About meta).
- **White** (white): Only the backing of screenshot frames and preview, and the hover fill of lime-on-forest controls (lime button, nav CTA on forest).

### Named Rules
**The Running Signal Rule.** On ground sections lime appears only as live-artifact chrome or state: the frame bar, the Live dot, row hover, selection. As a field it is used full-bleed (hero, band, 404), never as a tinted panel or card fill.

**The Three Tones Rule.** Every section declares one tone - lime, ground or forest - and the header takes that tone as it scrolls under it. No fourth surface colour exists.

**The Lime-Never-On-Paper Rule.** Lime is never text on ground or white; it is text only on ink or forest.

## Typography

**Display Font:** Funnel Display Variable (with Helvetica Neue, Arial)
**Body Font:** Hanken Grotesk Variable (with Helvetica Neue, Arial)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, Menlo, Consolas)

**Character:** A tightly tracked, slightly squared display grotesk speaks in confident one-line statements; a warm, legible text grotesk carries first-person dry copy; mono appears only where the content is literally data. All three are self-hosted through @fontsource-variable. Body text uses tabular numerals site-wide.

### Hierarchy
- **Display** (650, clamp(3rem, 9.2vw, 6rem), 0.96): The hero statement on Home; About's h1 (clamp(2.75rem, 7vw, 5.25rem), 0.98), the contact heading (clamp(2.5rem, 7vw, 6rem)) and the 404 heading share this register. Max width about 11.5 to 13em, balanced wrapping.
- **Headline** (600, clamp(2.25rem, 5.2vw, 4rem), 1): Section heads spanning 7 of 12 columns, with a muted note in columns 9 to 12. Project names step down to clamp(2rem, 4vw, 3.25rem); the About band to clamp(2rem, 4.6vw, 3.5rem); facts heads to clamp(1.75rem, 3vw, 2.5rem).
- **Title** (600, 1.5rem, -0.03em): Project index names and role titles. Toolkit terms and step titles use 1.25rem at -0.02em.
- **Tagline** (Funnel Display 500, 1.25rem, muted): One-line project subtitle under the project name; also the bold lead of shelf captions.
- **Lede** (Hanken 500, clamp(1.125rem, 1.6vw, 1.375rem), 1.4): Hero supporting sentence (max 34em); About's lede runs clamp(1.25rem, 2vw, 1.625rem).
- **Body** (Hanken 400, 1.0625rem, 1.55): Running copy, 54 to 62ch measure in definitions and steps, pretty wrapping.
- **Label** (Hanken 700, 0.875rem, muted, sentence case): README definition terms (Problem, Build, Scope) and About meta labels. Never uppercase, never above a heading.
- **Mono** (JetBrains Mono 400, 0.8125rem): Stack chips, index stack lines, role dates, toolkit lists (0.875rem, 1.6) and frame-bar URLs (0.75rem).

### Named Rules
**The Mono Is Data Rule.** JetBrains Mono is used only for technology stacks, toolkit lists, dates and URLs. Never for headings, labels, buttons or prose.

**The Tight Display Rule.** Every display and heading role is Funnel Display at 600 or heavier, tracked -0.02em to -0.035em, line-height at or under 1, with balanced wrapping. Headings sit directly on the page with no eyebrow or kicker above them.

## Layout

A centred container (container-max) with fluid inline padding (page-inline) holding a 12-column grid with a fluid gutter. Sections breathe with section-block padding; the header is a sticky 64px bar (58px under 560px) and anchor scrolling offsets by it.

- **Hero:** full viewport height minus the header, lime, a two-row grid: the display statement top-left, then a foot row with the lede and two actions in columns 1 to 6 and a right-aligned availability line in columns 9 to 12.
- **Section head:** headline in columns 1 to 7, muted note in 9 to 12, aligned to the baseline end.
- **Project panels:** copy in columns 1 to 5, framed screenshot in 6 to 12. At 1000px wide and 760px tall and above, each panel is sticky under the header at full viewport height and the panel beneath recedes as the next one arrives. Below 1000px the frame moves above the copy.
- **Lists as tables:** the project index (name / description / stack / links), roles (title and org / location / dates) and toolkit and steps (term / detail) are ruled rows with a 28px column gap that collapse to two columns, then one, on narrow screens.
- **About:** copy in columns 1 to 7, portrait in 9 to 12; facts sections place a heading in columns 1 to 4 and the list in 5 to 12.
- **Shelf:** a full-bleed horizontal scroller whose track insets align with the container edge; items are min(80vw, 620px) with scroll snapping.

Breakpoints observed: 560px (compact nav, single-column definition rows), 700px (role rows restack), 720px (hero drops its full-height minimum), 999/1000px (grid columns collapse, panels stop pinning), and the 1000px by 760px pinning threshold.

## Elevation & Depth

Flat. There are no box shadows anywhere. Depth comes from three things only: tone changes between lime, ground and forest; 1px ink rules that frame projects, screenshots, chips and the portrait; and motion, where stacked sticky project panels physically cover the previous one while it scales to 0.965 and fades to 0.35 opacity. The cursor-following index preview floats on z-index with an ink hairline, not a shadow.

### Named Rules
**The Hairline Rule.** Structure is drawn with 1px lines - solid ink for object edges and section tops, translucent rule for row dividers. Never a shadow, glow or blur.

## Shapes

Square corners throughout (rounded.none): buttons, nav CTA, chips, Live tags, frames, the preview and the portrait. The only curves are the circular status dots (rounded.dot) - 9px in the hero availability line, 7px inside Live tags. Images are clipped to fixed ratios: project screenshots at 16:9 cropped from the top left, the portrait at 3:4 centred at 30% from the top. Icons are thin 1.5px-stroke inline SVG arrows and a copy glyph at 1.15em.

### Named Rules
**The Square Corner Rule.** Nothing is rounded except a status dot. A rounded rectangle anywhere is a defect.

## Components

### Buttons
Solid, square and direct; the arrow icon nudges up and right on hover.
- **Shape:** square corners (rounded.none), 1px border matching the fill, 15px by 22px padding, 10px icon gap.
- **Primary:** ink fill with lime text; hover shifts to forest.
- **Ghost:** transparent with ink border and text; hover fills ink with lime text.
- **Lime:** lime fill with ink text, used on forest (Copy email); hover fills white.
- **Outline light:** transparent with a 45% ground border and ground text on forest (LinkedIn, GitHub); hover fills ground with ink text.
- **Hover / Focus / Active:** colour transitions at 0.2s; icon translates (2px, -2px) on the expo-out ease; active presses down 1px. Focus is a 3px ink outline at 3px offset (lime on forest tones). Disabled sits at 50% opacity.

### Text Links
- **Style:** semibold, underlined at 1.5px with a 0.28em offset.
- **Hover:** the underline drops and the link becomes an ink chip with lime text. On forest, the contact address is large display type in lime that inverts to a lime block with forest text.

### Chips
- **Stack chip:** transparent with a 1px ink border, mono 0.8125rem, 5px by 10px. Static, never interactive.
- **Live tag:** ink chip with ground text (Hanken 600, 0.8125rem) and a 7px lime dot, reading "Live". When it is a link (in the project index) it hovers to forest with lime text. This is the status component the future agents feed reuses for "running".

### Cards / Containers
There are no cards. Projects are full-width ruled panels on ground, separated by 1px ink rules.
- **Project frame (signature):** a screenshot inside square browser chrome - 1px ink border, white backing, a lime bar carrying the mono URL on the left and a Live tag on the right, then the 16:9 screenshot. The whole frame links to the live app; the image scales to 1.015 on hover over 0.6s.
- **README definitions:** Problem, Build and Scope as a definition list, each term a muted label over a hairline rule, body at a 62ch measure.

### Navigation
- **Header:** sticky, 64px, inheriting the tone beneath it (lime, ground or forest) with a 0.35s colour transition and a 16%-of-current-colour hairline bottom border. Name on the left in Funnel Display 700 at 1.125rem.
- **Links:** Hanken 500 at 0.9375rem; hover and the current page draw a 1.5px underline that grows from the left over 0.3s.
- **CTA:** "Contact" as an ink block with lime text (lime with ink text on forest); hover goes to forest (white on forest).
- **Mobile:** under 560px the gap tightens to 14px, text drops to 0.875rem and the Experience link hides.

### Project Index Row
A ruled four-column row: title, muted description, mono stack, right-aligned links. On hover or focus-within the whole row fills lime and muted text turns ink. On fine pointers a 320px 16:9 screenshot preview with an ink hairline follows the cursor with a 0.45s power3-out lag.

### Shipped Shelf
About's drag and scroll signature: a horizontal row of project frames with captions. Mouse drag scrolls it with a short expo-out momentum glide (disabled under reduced motion); touch, trackpad and arrow keys use native scrolling, and the shelf is a focusable region. It opts out of Lenis.

## Do's and Don'ts

### Do:
- **Do** open with a full-bleed signal-lime field and close with forest; keep content sections on ground.
- **Do** show work as a project frame: real owner-made screenshot, lime URL bar in mono, ink Live tag, 16:9 crop from the top left, with provenance kept beside the raster.
- **Do** use the ink Live chip with a lime dot for anything that is running or live, including future agent status.
- **Do** draw structure with 1px ink rules and rgb(11 20 16 / 0.18) row hairlines, at square corners.
- **Do** set headings in Funnel Display at 600 to 650 with -0.02em to -0.035em tracking and balanced wrapping.
- **Do** reveal headings word by word with expo-out from 115% below, once, and render every final state immediately under reduced motion.
- **Do** keep Lenis as the only smooth-scroll engine and route in-page anchors through it with the header offset.

### Don't:
- **Don't** use box shadows, glows or blurs; depth is tone, hairlines and stacking.
- **Don't** round any corner other than a status dot.
- **Don't** use JetBrains Mono outside stacks, toolkit lists, dates and URLs.
- **Don't** set lime text on ground or white, or use lime as a tinted card or panel fill.
- **Don't** put eyebrows, kickers or uppercase labels above headings.
- **Don't** build a dark terminal theme with a neon accent, or a grid of identical project cards.
- **Don't** bring back any monsoon, peacock, Krishna or devotional imagery from the previous world.
- **Don't** use stock, generated or illustrative imagery; rasters are the owner's own screenshots and portrait.
