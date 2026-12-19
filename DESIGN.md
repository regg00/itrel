---
name: itrel
description: A one-person IT consultancy presented as a dark software launch page.
colors:
  graphite: "#0E0F12"
  panel: "#15171B"
  well: "#1B1D22"
  hairline: "#26282E"
  ink: "#F4F4F5"
  muted: "#9A9CA6"
  signal-orange: "#FF5A1F"
  signal-orange-hover: "#FF7442"
  on-orange: "#140802"
  done-green: "#22C55E"
  removed-red: "#F87171"
  ink-hover: "#FFFFFF"
  glow-ember: "#FF6A3D"
  glow-gold: "#FFC861"
  glow-coral: "#FF9E7A"
  light-paper: "#F6F6F7"
  light-panel: "#FFFFFF"
  light-well: "#EEEEF0"
  light-hairline: "#E0E0E5"
  light-ink: "#0E0F12"
  light-ink-hover: "#26282E"
  light-muted: "#5B5D68"
  light-orange: "#E8490E"
  light-orange-hover: "#F2622A"
  light-on-orange: "#140802"
  light-green: "#15803D"
  light-red: "#DC2626"
typography:
  display:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(44px, 6.6vw, 92px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  display-contact:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(40px, 6.4vw, 88px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(32px, 4.2vw, 54px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  sub:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.5
  ui:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.35
  label-lg:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.3
  caption:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.3
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "\"tnum\""
rounded:
  focus: "4px"
  tag: "6px"
  chip: "8px"
  toggle: "10px"
  control: "12px"
  node: "16px"
  panel: "20px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 64px)"
  container: "1240px"
  section: "clamp(96px, 12vw, 152px)"
  row: "28px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.on-orange}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-orange-hover}"
  button-contact:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.on-orange}"
    rounded: "{rounded.pill}"
    width: "280px"
    height: "64px"
  button-nav:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "7px 10px"
  link-tile:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
  link-tile-hover:
    backgroundColor: "{colors.panel}"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
---

# Design System: itrel

## Overview

**Creative North Star: "The Launch Page"**

itrel is one senior IT consultant, presented the way a software company presents a product: the practice is the product, the career is its changelog, and a week of client work is shown as a running activity log. The ground is graphite, content sits on raised product-UI panels edged with hairlines, and a single signal orange marks the one thing to do. Everything else is ink, muted grey and the green of finished work.

The page refuses the consultant-brochure default: no headshot hero, no service-card grid, no testimonials, no invented metrics. Proof is concrete and named (mandates in the changelog, certifications, open-source repositories). The hero log is a synthetic example and says so with an `exemple` / `example` tag in its header.

Motion is product-UI motion: one exponential ease-out for everything, rows that arrive and resolve into checks, a word that rolls in the headline, a flow diagram that runs when it scrolls into view. All of it degrades to static under reduced motion.

**Key Characteristics:**
- Dark graphite ground with tonal panels and 1px hairlines, never cards with heavy borders.
- One orange, used as a fill only on the primary action and as text only on the rolling hero word.
- Geist for all prose; Geist Mono only for versions, durations, counts and tags.
- Centered, tight-tracked display type; left-aligned section bodies on a two-column grid.
- Product artefacts (activity log, flow canvas, changelog) carry the story instead of marketing blocks.

## Colors

A near-monochrome graphite palette with one hot signal colour and one status colour.

### Primary
- **Signal Orange** (#FF5A1F): the primary action fill ("Ouvrir un billet" in the log header, the contact glyph button) and the rolling word in the hero headline. Hover lifts to **Signal Orange Hover** (#FF7442); text on orange is **On Orange** (#140802). Also allowed as a thin stroke for in-progress state (log spinner arc, flow-canvas wires, beads and lit ports), the focus ring, text selection tint, and the dot on the "i" of the itrel wordmark.

### Tertiary
- **Done Green** (#22C55E): completed work only. Log check discs and badges, the availability dot, the `+` before changelog notes, added lines in log output.
- **Removed Red** (#F87171): removed lines in log output only (struck-through `-` rows).
- **Contact glow** (Ember #FF6A3D, Gold #FFC861, Coral #FF9E7A): the blurred, drifting glow under the contact glyph button on hover, and nowhere else. Same in both themes.

### Neutral
- **Graphite** (#0E0F12): page ground, nav backdrop (88% with blur), theme colour.
- **Panel** (#15171B): raised surfaces: the activity log, flow nodes, chips, link-tile hover.
- **Well** (#1B1D22): sunk surfaces inside panels: log output blocks, the flow-card frame, node detail wells.
- **Hairline** (#26282E): every rule and border: nav bottom, list dividers, panel edges, chip and tag outlines.
- **Ink** (#F4F4F5): primary text, the secondary (nav) pill fill, the current-language toggle.
- **Muted** (#9A9CA6): supporting copy, nav links, durations, labels.

### Named Rules
**The One Orange Rule.** Orange fills exactly one control per view (the primary action) and colours exactly one word of text (the rolling hero word). Secondary actions use ink (nav pill, flow-canvas Run) or hairline outlines, never orange.

**The Earned Green Rule.** Green means finished. It never decorates; if nothing completed, nothing is green.

### Light theme
The page follows the device setting (`prefers-color-scheme`); there is no manual toggle. Graphite is the default; light overrides the same tokens in one `@media (prefers-color-scheme: light)` block in `Home.astro`, so components never branch on theme.

| Token | Dark | Light | Note |
|---|---|---|---|
| `--bg` | #0E0F12 | #F6F6F7 | Paper, not pure white |
| `--raise` | #15171B | #FFFFFF | Log panel, flow nodes, chips |
| `--sunk` | #1B1D22 | #EEEEF0 | Wells, flow-card frame |
| `--line` | #26282E | #E0E0E5 | Hairlines |
| `--ink` | #F4F4F5 | #0E0F12 | Text, ink pills |
| `--ink-hi` | #FFFFFF | #26282E | Ink pill hover |
| `--mut` | #9A9CA6 | #5B5D68 | ≥ 6:1 on paper |
| `--acc` | #FF5A1F | #E8490E | Deepened so the rolling word clears 3:1 on paper |
| `--acc-hi` | #FF7442 | #F2622A | Hover lifts in both themes, so dark text stays ≥ 4.5:1 |
| `--on-acc` | #140802 | #140802 | Dark text on orange in both themes: 5.06:1 on #E8490E (white was 3.9:1) |
| `--ok` | #22C55E | #15803D | Green-700 for small mono status text |
| `--del` | #F87171 | #DC2626 | Removed log lines |
| `--shadow-lg` / `--shadow-lift` | black, heavy | graphite at 8–22% | Only the hero log and a dragged node |

The One Orange and Earned Green rules hold unchanged in light. The wordmark takes the text colour and its "i" dot takes `--acc`; the favicon keeps its own graphite tile in both themes.

## Typography

**Display / Body Font:** Geist (fallback system-ui, sans-serif), weights 400, 500, 600, 700. A deliberate, recorded choice for the product-software register (detector ignore in `.impeccable/config.json`).
**Label-Mono Font:** Geist Mono (fallback ui-monospace, monospace), weights 400 and 500, with tabular numerals.

### Hierarchy
- **Display** (700, clamp(44px, 6.6vw, 92px), line-height 1, -0.04em): the three-line centred hero headline only. The contact heading reuses this voice at clamp(40px, 6.4vw, 88px).
- **Headline** (700, clamp(32px, 4.2vw, 54px), 1.04, -0.04em, balanced wrap): section titles.
- **Title** (600, 22 to 23px, 1.2, -0.02em): service names, changelog organisations. Client names in the trust row use 600 19px at 78% ink.
- **Lede** (400, clamp(17px, 1.5vw, 20px), 1.5, max 52ch, muted): the single line under the hero headline. Section subs are 18px, max 44ch.
- **Body** (400, 17px, 1.55): running copy; descriptions cap at 56ch.
- **Title-sm** (600, 19px, -0.02em): client names in the trust row (at 78% ink) and the contact button label.
- **Sub** (400, 18px, 1.55, muted, max 44ch): the line under each section title.
- **UI** (600, 16px): panel and log-row titles, the older-versions disclosure.
- **Label-lg** (500, 15px): nav links, hero and contact text links, link tiles, flow panel name, mobile step details.
- **Caption** (400 to 600, 14px): the trust-row label, footer, flow node titles, the Run pill.
- **Label** (400 to 600, 13px): chips and small headings in proof.
- **Mono** (400 to 500, 12 to 15px, tabular): versions (`v2025.06`), durations (`27 min`), counts and badges (`3/3`, `+2 −1`), and tags (`aperçu`, `contrat`, FR/EN toggle).

### Named Rules
**The Mono Means Data Rule.** Geist Mono appears only where the content is machine-like: a version, a duration, a count or a tag. Never for headings, prose or buttons.

## Layout

Single column of sections inside a 1240px container with fluid gutters (clamp(20px, 5vw, 64px)). Sections are separated by large vertical air (clamp(96px, 12vw, 152px) top padding) rather than rules or bands; the contact section takes more (clamp(120px, 14vw, 184px)).

- **Hero:** centred, headline, lede, one text link, then the activity log stage at max 1120px, left-aligned inside.
- **Services:** two columns (0.85fr / 1.15fr, 72px gap) with a sticky heading (top 108px) and a hairline-divided list on the right (28px row padding).
- **Method:** two columns (0.7fr / 1.3fr) with the flow canvas in a well frame; below 720px the same canvas turns portrait (see Flow canvas).
- **Changelog:** three-column release rows (150px / 1fr / 1.3fr, 40px gap, 32px row padding), five recent rows then a disclosure for older ones.
- **Proof:** two columns of link tiles.

Breakpoints: 960px (nav links hide, grids collapse to one column), 720px (log header reflows, flow canvas turns portrait), 420px (nav pill hides).

## Elevation & Depth

Depth is tonal first: graphite ground, panel above it, well inside panels, each edged by a 1px hairline. Only two things cast shadows.

**Shadow Vocabulary:**
- **Stage lift** (`0 32px 64px -32px rgba(0,0,0,.7), 0 2px 6px rgba(0,0,0,.3)`): the hero activity log panel only, so it reads as the product window.
- **Held node** (`0 0 0 1px` 30% ink, `0 16px 32px -16px rgba(0,0,0,.8)`): a flow-canvas node while dragged.

The nav uses a translucent graphite backdrop with `saturate(1.4) blur(12px)`.

### Named Rules
**The Tonal Step Rule.** Raise a surface by stepping graphite to panel to well and adding a hairline; reach for a shadow only for the one hero window or a held, dragged object.

## Shapes

Soft product-UI corners on a fixed ladder: focus rings on inline links 4px, tags 6px, chips 8px, the language toggle and node detail wells 10px, controls and log rows 12px, flow nodes 16px, major panels 20px, and full pills (999px) for the nav action, the flow Run button, the contact button and the "current" badge. Borders are always 1px hairline; status dots are 8px circles with a 3px tinted halo.

## Components

### Buttons
- **Primary** (log header): solid Signal Orange, On Orange text, 600 16px, 44px tall, 12px radius, 20px horizontal padding, trailing arrow that nudges 3px on hover. Hover to #FF7442, press scales to 0.97, focus ring 2px orange offset 2px.
- **Contact glyph button** (signature): 280 by 64px orange pill whose surface is a canvas glyph field that reacts to the pointer, label 600 19px; a soft warm glow rises under it on hover. Press scales 0.97; focus ring is 2px ink offset 4px.
- **Nav pill:** ink fill, graphite text, 600 15px, 40px tall, pill radius; hover to pure white.
- **Run (flow canvas):** ink pill, 36px tall, 600 14px, scales 0.96 on press.
- **Icon control** (log replay): 40px square, 12px radius, hairline border, transparent; hover 8% ink.

### Chips and Tags
- **Chip:** technology labels under services and releases. Panel fill, hairline border, 8px radius, 13px Geist at 82% ink, 7px by 10px padding.
- **Tag:** mono 12px, hairline border, 6px radius (`exemple`, `contrat`).
- **Current badge:** 600 12px pill on panel with hairline.

### Link tiles
Certifications and repositories: 44px min height, hairline border, 12px radius, 15px text with a 14px muted external-arrow icon; hover brightens the border to 40% ink and fills with panel.

### Navigation
Sticky 68px bar, translucent graphite with blur and a hairline bottom. Wordmark "itrel" (700 26px, -0.04em) with no separate mark: the "i" is set dotless (ı) and an orange disc (0.16em) sits where Geist Bold draws its own dot. The favicon is that orange-dotted "i" alone on a graphite tile. Muted 15px links brightening to ink, a mono FR | EN segmented toggle (current = ink fill), and the ink nav pill.

### Activity log (signature)
The hero window. Panel, 20px radius, stage-lift shadow. Header: title, `exemple` tag, availability status with green dot, replay control, primary action. Rows (52px, 12px radius) arrive with a short rise and blur-in, show a spinner arc in orange while running, then resolve to a green disc with a drawn tick, a mono badge and a mono duration. Rows open (chevron rotates 90 degrees) to a well containing mono output lines marked ok, `+` (green) or `-` (red, struck through). Content is labelled as an example.

### Rolling word (SlotText)
The middle line of the hero headline cycles through roles letter by letter, in Signal Orange, inheriting the display type. The full sentence is exposed to assistive tech through the heading's `aria-label`.

### Flow canvas
The method diagram: draggable 176px nodes (panel, 16px radius, 1px hairline ring) joined by wires at 22% ink. Running inks the wires in orange with a travelling bead, lights the ports, and ticks each node green. Runs once when scrolled into view. Below 720px it turns portrait (304px wide): 256px nodes stack in a zigzag, ports move to the top and bottom edges, wires run downward, and the Plan-to-Support wire bows into the left gutter past Project. Dragging is off there, so a swipe on a node scrolls the page.

### Changelog row
Mono version column (with the "current" badge on every role still running), organisation title (linked to the company site) and muted role with optional `contrat` tag, then notes prefixed by a green mono `+` and a chip row. Older releases sit behind a disclosure with a rotating chevron; current roles never fold away.

### Contact ticket
"Contacter Régis" (the glyph button) no longer opens an email: it opens a short brief in its place, a raised 20px panel headed "Nouveau billet" with a close button. "Billet" is the one noun from the hero ("Ouvrir un billet", which links to `#billet` and opens the same ticket) to the receipt.

- **Fields:** four plain-language needs (multi-select: "Quelque chose est brisé", "Un projet", "Du soutien régulier", "Un mandat ou contrat") and urgency (single) as pill checkboxes and radios that fill with ink when picked; then the situation (required), email (required, checked), and name and organisation, both marked "(facultatif)".
- **Edges:** fields and chips use `--ctl` (`color-mix(in srgb, var(--ink) 45%, var(--line))`), at least 3:1 against the panel in both themes. A focused field gets a 2px `--acc` ring; an invalid one stays `--del`, border and ring, even while focused.
- **Sending:** Bencho's Slide to confirm (MIT), a 300px sunk track labelled "Glisser pour envoyer" with an orange handle; its accessible name is "Envoyer le billet". A drag commits once the handle is within half its width of the end (a thumb hides the handle and lifts early); the grab offset is taken at the press, and the track holds touch moves so the page never steals the swipe. The fields are checked before the handle commits: if one is missing it plays Hush and goes home, with no unfurl. Otherwise the handle unfurls over the track as "Envoi en cours…" with the flow canvas's spinning ring, and folds back if the send fails. A click on the track or handle, Enter or Space on the handle, a screen reader's activation, or Enter in a one-line field all run the same commit.
- **Errors** sit under their field in `--del` and take focus. A failed send keeps the brief and offers the email address, pre-filled with the message.
- **Delivery:** Web3Forms (`FORM_KEY` in `Home.astro`, a public key); with no key, or if JS is off, the visitor gets a pre-filled email instead. Each send gets a four-character ref (e.g. #K7Q2) in the subject.
- **Receipt:** the title becomes "Billet #K7Q2 reçu" and takes focus. Below it, one resolved row in the hero log's idiom (green disc and drawn tick, the ref in mono, the needs and urgency in `--mut`, "ouvert" as an `--ok` mono badge), then the promise: "Je vous réponds d'ici un jour ouvrable à {courriel}."

### Contact card (blueprint)
A 340px profile card above the contact button: initials disc, availability pill, name, role, one-line bio, counts drawn from the certifications and open-source lists, and the city. Adapted from Bencho's Blueprint loader: the card's plan (dot grid, dashed frame with guides past the corners, a bar per line of text with an orange caret, dashed boxes in each piece's own shape, the measured size in mono) draws in about 0.9s once 60% of the card is on screen, then the real card wipes in over it in about 0.4s (about 1.4s in all). SSR renders the finished card; a tap redraws it. Reduced motion shows the finished card and never draws.

## Sound

Bencho's synthesised UI sounds (`src/components/bencho/sounds.ts`, Web Audio, no files). **The Visitor Starts It Rule:** a sound only answers something the visitor did. Autoplay (rolling word, the hero log and flow canvas on scroll, the card's first draw) is always silent.

| Moment | Sound |
|---|---|
| Flow card picked up / set down | Pick / Tick |
| Flow Run pill, hero log replay | Tap |
| Each flow step finishing during a pressed Run | Crinkle |
| All flow steps done after a pressed Run | Major (a swelling C major chord) |
| Each log task closing during a pressed replay | Check |
| "Ouvrir un billet" in the hero (pointer down) | Boing |
| "Contacter Régis" (pointer down) | Plunge |
| Ticket topic or urgency chip picked | Glint |
| Slide handle grabbed / committed / sent back to the start | Tick / Bloom / Hush (as in the Bencho demo) |
| Slid or clicked with a field missing | Hush only, no Bloom |
| Ticket delivered | Paid |
| Contact card arriving after a tap | Settle |

No toggle: every sound is a direct answer to the visitor's own action. Never add sound to hover, scroll or page load.

## Do's and Don'ts

### Do:
- **Do** keep orange to the one primary action fill and the rolling hero word; thin orange strokes are for in-progress state and focus only.
- **Do** use the house ease cubic-bezier(.22,1,.36,1) for every transform and reveal; colour changes use 160ms ease.
- **Do** raise surfaces tonally (#0E0F12 to #15171B to #1B1D22) with a 1px #26282E hairline.
- **Do** set versions, durations, counts and tags in Geist Mono with tabular numerals, and everything else in Geist.
- **Do** label any synthetic or illustrative content as an example, as the hero log does.
- **Do** give every animated block a reduced-motion state that shows its finished content.

### Don't:
- **Don't** put an eyebrow or kicker line above a heading; headings stand alone.
- **Don't** use gradient text.
- **Don't** invent testimonials, pricing, client counts or other metrics; proof is named mandates, certifications and repositories.
- **Don't** add a second orange button or orange decorative fills; secondary actions are ink pills or hairline tiles.
- **Don't** use green for anything that is not completed work.
- **Don't** redistribute the Bencho block source (`src/components/bencho/`): AgentRun, SlotText, FlowCanvas and GlyphButton are adapted from Pro-licensed blocks. Reuse them in this project; do not copy them into other projects, packages or public examples.
