---
name: Vrajesh Nasit
description: Software engineer building AI products with the user in mind - a white-ground portfolio of outlined pills, two-tone headlines and work shown being built.
colors:
  ground: "#ffffff"
  ink: "#0b1410"
  soft: "#4f5852"
  mute: "#656e68"
  faint: "#cfd5cf"
  line: "rgb(11 20 16 / 0.12)"
  panel: "#f5f6f2"
  stage: "#f1f5e3"
  lime: "#c8f23a"
  violet: "#7c5cff"
  violet-ink: "#5a3ee0"
  orange: "#ff7a1a"
  ok: "#2e6f1c"
  code-ink: "#e6ebe7"
  code-mute: "#8d9a92"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.4rem, 5.6vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  statement:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.75rem, 4.2vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  subtitle:
    fontFamily: "Funnel Display Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  label:
    fontFamily: "Hanken Grotesk Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.2
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  hand:
    fontFamily: "Kalam, Segoe Print, cursive"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.15
rounded:
  pill: "999px"
  card: "22px"
  window: "16px"
  frame: "14px"
  code: "12px"
  row: "8px"
spacing:
  pad: "clamp(18px, 4vw, 48px)"
  max: "1240px"
  grid-gap: "18px"
  section: "clamp(88px, 11vw, 150px)"
  statement: "clamp(96px, 14vw, 180px)"
components:
  pill:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  pill-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lime}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  pill-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  pill-lg:
    padding: "12px 22px"
  word-pill-violet:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 0.32em 0.04em"
  word-pill-orange:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 0.32em 0.04em"
  word-pill-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 0.32em 0.04em"
  word-pill-plain:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 0.32em 0.04em"
  copy-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lime}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  copy-button-hover:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.white}"
  nav-link-active:
    backgroundColor: "{colors.stage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.card}"
  card-shot:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.frame}"
  tile-demo:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.frame}"
    padding: "44px 16px 20px"
  tag:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  live-badge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  demo-window:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.window}"
  play-box:
    backgroundColor: "{colors.stage}"
    rounded: "{rounded.card}"
    padding: "clamp(24px, 4vw, 48px)"
---

# Design System: Vrajesh Nasit

## Overview

**Creative North Star: "The Workbench in Daylight"**

A white, airy page where the work is shown being built rather than claimed. Ink type sits on a pure white ground; every headline speaks twice, a confident ink first line and a muted second line that answers it. Controls are outlined pills that feel like physical tokens: a 1.5px ink outline sitting on a 2px ink ledge, so they read as pressable objects without heavy shadow. Color is spent sparingly and with meaning: lime means shipped, live or primary; violet and orange are reserved for word pills inside statements and for focus.

The page has a story order: meet the person (a halftone portrait drawn live in ink dots from the real headshot), read one statement, watch one real project assemble in a pinned process stage, scan live work in browser-framed screenshots, then the toolkit, roles and contact. Density is low and generous, with dense information only inside framed illustrations and data rows. Pale-lime stage panels mark the places where something is demonstrated or played with.

Motion is the second layer, never the first. GSAP with ScrollTrigger and Draggable choreographs, Lenis is the single smooth-scroll engine, and under reduced motion or without JavaScript every surface renders its finished state. Honesty is part of the look: illustrative UI is labeled as sample data, and nothing about the agents feed is simulated. The world refuses the dark-terminal developer default.

**Key Characteristics:**
- White ground, ink text, two-tone Funnel Display headlines with a muted second line.
- Outlined pills on a 2px ink drop as the one control and label shape.
- Lime as the ship and live signal; violet and orange only in word pills and focus.
- Pale-lime stage panels for demonstration and play; pale panel cards for work.
- Real assets only: halftone of the real headshot, real product screenshots in browser frames.
- Motion that reveals and scrubs, with a complete static fallback.

## Colors

A white and ink palette with one signal green and two playful word-pill accents, used on a small fraction of any screen.

### Primary
- **Signal Lime** (lime): the "ship / live" color. Ink-pill label text, lime pill fill, the dot in Live badges, the Deployed toast, the "complete" chip, checklist boxes, code keywords, text selection, and the one lime word pill in the statement.

### Secondary
- **Pill Violet** (violet): word pill fill with white text, the focus ring, progress bar fills, the running job state, and the Copy button hover.
- **Ink Violet** (violet-ink): the darker violet for violet text: Kalam handwritten asides and the "Running" job state, so small violet text holds AA contrast on white and stage.

### Tertiary
- **Ember Orange** (orange): word pill fill with ink text, and the dot on the "In progress" badge.

### Neutral
- **Ground** (ground): the page.
- **Ink** (ink): all primary text, pill outlines and drops, the ink pill fill, code blocks, chat questions, the roles rule.
- **Soft Ink** (soft): ledes, card copy, captions, footer text.
- **Mute Ink** (mute): the second line of every two-tone headline, table heads, tile tags, step numbers, floating code tokens.
- **Faint** (faint): window dots and skeleton strokes in placeholder states.
- **Hairline** (line): every 1px border on cards, tiles, frames, tables and the footer.
- **Panel** (panel): card and tile surfaces, active sidebar rows, bar tracks, chat answers.
- **Stage** (stage): the pale-lime field behind the process stage and the toolkit play box, and the active nav link.
- **White** (white): pill fill, browser frames, demo windows, tags.
- **Done Green** (ok): the "Done" job state text in the process demo.
- **Code Ink** (code-ink) and **Code Mute** (code-mute): text and comments inside ink code blocks.

### Named Rules
**The Lime Means Live Rule.** Lime marks shipped, live, primary or complete. It never decorates a surface that is not one of those.

**The Word Pill Rule.** Violet and orange fills appear only as word pills inside display statements (and violet as focus and progress). They are never section backgrounds or card fills.

## Typography

**Display Font:** Funnel Display Variable (with Helvetica Neue, Arial)
**Body Font:** Hanken Grotesk Variable (with Helvetica Neue, Arial)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, Menlo, Consolas)
**Handwriting:** Kalam (with Segoe Print, cursive)

**Character:** A tight, friendly grotesk display at weight 700 with -0.03em tracking, over a warm, legible grotesk body with tabular numerals. Mono marks anything that is code or data; Kalam is a person's margin note.

### Hierarchy
- **Display** (700, clamp(2.5rem, 6vw, 4.6rem), 1.02): page h1 on Home, About and 404, always two-tone.
- **Headline** (700, clamp(2.4rem, 5.6vw, 4.75rem), 1.02): section heads, two-tone; contact heading steps up to clamp(2.5rem, 6.5vw, 5.25rem).
- **Statement** (700, clamp(1.75rem, 4.2vw, 3.4rem), 1.3): the centered statement paragraphs that carry word pills.
- **Title** (700, clamp(1.6rem, 2.6vw, 2.25rem)): project card names; role titles and process head sit between title and subtitle.
- **Subtitle** (700, 1.25rem, -0.02em): tile names, step names on About, toolkit group heads at 1.125rem.
- **Lede** (400, 1.0625rem, 1.55, 44 to 46ch): supporting copy under headings, in soft ink.
- **Body** (400, 1rem, 1.55, tabular numerals): running copy.
- **Label** (600, 0.875rem, 1.2): pills, nav links, stepper names. Sentence case.
- **Mono** (500, 0.8125rem, smaller steps 0.75rem and 0.6875rem): tech tags, frame-bar URLs, dates, tile tags, code tokens, numeric table cells.
- **Hand** (400, 1.3rem, 1.15, rotated -6deg): the hero aside and the toolkit drag hint only.

### Named Rules
**The Two-Tone Rule.** Every page and section heading is two lines of thought: ink first, muted second (mute). The muted line answers or qualifies the first.

**The Margin Note Rule.** Kalam is used for at most one aside per section, in ink violet, and never for body copy or anything a reader must read.

**The Mono Is Data Rule.** JetBrains Mono marks code, URLs, tech names in tags, dates and numbers. Never prose.

## Layout

A single centered column capped at 1240px with fluid side padding (pad). Hero, statement, process head and contact are centered; work, smaller builds, toolkit and roles use a section head split 1.7fr / 1fr with the heading left and the lede bottom-aligned right. Sections breathe with fluid vertical padding (section, statement). Work uses a two-column grid with one full-width wide card on top (copy 1fr, shot 1.5fr); smaller builds use a six-column grid of three tiles; the toolkit is four groups; roles are a three-column list (title and org, place, dates right-aligned).

The process stage is a full-viewport pinned section (min-height 100svh) on the stage color, pinned only at min-height 640px with motion on; otherwise it is a static grid of step captions above the finished product.

Breakpoints: at 1000px cards and tiles go single-width, toolkit and About steps go two-up; at 760px the header wraps the nav to a second row, the email collapses to "Email", the section head stacks, the work grid goes one-up, the demo window goes 8:9 and drops its sidebar, floating code tokens are hidden; at 520px toolkit and steps go one-up.

## Elevation & Depth

Mostly flat with tonal layering (white, panel, stage) and hairlines. Depth comes from two deliberate devices: the hard ink ledge under pills, which makes them read as pressable tokens, and one soft ambient shadow under the demo window that floats it above the stage.

### Shadow Vocabulary
- **Pill drop** (`box-shadow: 0 2px 0 #0b1410`): every pill, the active stepper pill and the Deployed toast. Hover lifts to `0 3px 0` with translateY(-1px); active presses to `0 0 0` with translateY(2px).
- **Word pill drop** (`box-shadow: 0 3px 0 #0b1410`): word pills, with a 2px outline.
- **Photo drop** (`box-shadow: 0 4px 0 #0b1410`): the About portrait, with a 1.5px ink outline.
- **Window float** (`box-shadow: 0 30px 60px -30px rgb(11 20 16 / 0.35)`): the process demo window only.

### Named Rules
**The Ledge Rule.** Hard ink offsets are straight down only (0 Npx 0), never diagonal, and only under outlined ink-bordered objects: pills, word pills, the toast, the portrait.

## Shapes

Round and soft. Every control, tag, badge and chip is a full pill (999px). Containers are generously rounded: cards, tiles and the play box at 22px, the demo window at 16px, browser frames and tile demos at 14px, code blocks at 12px, rows at 8px. Avatars are circles. Outlines are either 1.5px ink (objects you can press or that speak) or 1px hairline (containers).

## Components

### Pills (buttons and labels)
Tactile tokens, the system's single control shape.
- **Shape:** full pill (999px), 1.5px ink outline, pill drop.
- **Default:** white fill, ink label, 7px 14px; large 12px 22px at 1rem.
- **Ink:** ink fill with lime label; the primary action ("See the work", "Open live app").
- **Lime:** lime fill, ink label.
- **Hover / Active:** lift 1px onto a 3px ledge; press 2px down onto no ledge; 0.2s on the house ease.
- **Focus:** 2.5px violet outline, 3px offset.
- Non-interactive pills (toolkit items, "Hi, I'm Vrajesh", "Away from the keyboard") share the shape and drop but have no hover.

### Word Pills
Single words or names inside a statement, set in a pill with a 2px ink outline and 3px drop at 0.9em. Variants: violet (white text), orange (ink), lime (ink), plain (white, ink). At most one per name or idea.

### Two-Tone Heading
Display or headline with the second line in mute ink, displayed as its own block. Split word by word for the reveal; the unsplit text stays the accessible name.

### Header Pills
Three floating pills on a fixed, pointer-transparent bar 14px from the top: the mark (28px circular photo of the real headshot plus the name in display 800), the centered nav pill (links pill-shaped inside, stage fill on hover and current page), and the mail pill (address link plus an ink Copy button with lime text that turns violet on hover and announces through a polite live region). The header slides out while scrolling down past 160px and returns on scroll up, and stays while it holds focus.

### Halftone Portrait Stage
A 1:1 stage up to 540px. The real headshot cutout is redrawn on canvas as ink dots sized by darkness, with the bottom rows fading into the page. With motion, dots grow in bottom-up over 1.8s; with a fine pointer, a 110px lens swells and bows the dots under the cursor. The grayscale image stays in the DOM as the no-JS and accessible fallback. Around it: drifting mono code tokens (desktop only, paused offscreen), a Kalam aside with a hand-drawn arrow, and a rotated speech pill.

### Process Stage
A pinned stage on the stage color: a headshot circle beside a two-tone heading, a five-step stepper (Problem, Data, Model, Interface, Ship) whose active step becomes an outlined pill with the drop, a live caption line, and a white demo window (browser dots, title, ink "Sample data" badge, sidebar, scenes of tables, jobs and checklist rows, a lime Deployed toast). Scroll scrubs four scenes across three viewport heights; step names become buttons that jump to their point. Static fallback: the finished final scene plus every step caption as a grid. Always followed by "Illustration with sample data" and a link to the real app.

### Project Cards
- **Corner Style:** 22px. **Background:** panel. **Border:** 1px hairline. **Shadow:** none.
- **Copy:** padding clamp(22px, 3vw, 34px), title, soft body, mono tech tags (white pills with hairline), action pills pushed to the bottom (ink "Open live app", plain "Source").
- **Browser-frame shot:** white frame at 14px radius, a mono URL bar with an ink Live badge (lime dot; orange dot for "In progress"), a 16:9 real screenshot that scales to 1.02 on hover.
- **Wide variant:** spans both columns, copy left and shot right. About reuses the card in a horizontally dragged, snap-scrolling shelf.

### Tiles
Panel cards at 22px with an inset white demo area (14px radius, min-height 240px) carrying a mono tag in the top-left that states what the demo is ("Illustration", "Flow sketch, not the source", "Empty state, no feed yet"), then a title and soft copy. Demos are chat bubbles with a lime citation, an ink code block with lime keywords, or a dashed skeleton empty state.

### Toolkit Play Area
A stage-colored box (22px, hairline) of four groups of non-interactive pills. On scroll, pills arrive scattered and rotated and are scrubbed home; with a fine pointer each pill can be dragged and springs back elastically, with a Kalam hint revealed only when dragging is possible.

### Roles List
An ordered list under a 1.5px ink top rule, rows divided by hairlines: title (display) with org in soft ink, place, and mono dates right-aligned.

### Contact
Centered headline-size two-tone heading, a lede, and a row of pills: a large mail pill in display type with its Copy button, plus large LinkedIn and GitHub pills with an up-right arrow.

### Footer
A hairline top rule, soft 0.875rem text, copyright left and a small text-link nav right.

## Do's and Don'ts

### Do:
- **Do** write every heading as two tones: ink first line, mute second line.
- **Do** use the outlined pill (1.5px ink, 0 2px 0 ink drop) for every button, link-button and tag-like label that speaks.
- **Do** keep lime for shipped, live, primary and complete states.
- **Do** label any illustrative UI as sample data or illustration, and link to the real thing.
- **Do** show real projects through their real screenshots inside the white browser frame with a mono URL bar.
- **Do** render the final state of every animated surface without JavaScript and under reduced motion; Lenis is the only smooth scroll, GSAP the only animation engine.
- **Do** use JetBrains Mono for code, data, URLs and dates, and Kalam only for one margin note per section.

### Don't:
- **Don't** fabricate agent activity, metrics, logos or testimonials; an empty state that says it is empty is the honest version.
- **Don't** use violet or orange as surface fills outside word pills.
- **Don't** use diagonal or blurred offset shadows on pills; the ledge is straight down and hard.
- **Don't** set body copy in Kalam or in mono.
- **Don't** add a second smooth-scroll library or CSS scroll-behavior smoothing alongside Lenis.
- **Don't** use the em dash character anywhere in copy; use a plain hyphen.
- **Don't** drift into the dark-terminal developer look.
