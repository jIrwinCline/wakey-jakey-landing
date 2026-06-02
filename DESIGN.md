# DESIGN.md — Wakey Jakey landing (coming-soon / waitlist + founding preorder)

> Spec-first. Every value below maps 1:1 to a CSS custom property in `styles.css`.
> Built by the design-architect agent from the wakey-jakey corpus + a per-project Brand Kit Wizard.

**Project variables**
- `{{PROJECT_NAME}}` — Wakey Jakey
- `{{FOUNDATION_FAMILY}}` — indie (Granola lineage: handmade, off-grid, human typography, personality)
- `{{REMIX_INGREDIENTS}}` — editorial (ruthless hierarchy for the long page) + a thread of BBH brand DNA (GT Cinetype, stoic voice)
- `{{ANTI_REFERENCE}}` — Avo (the competitor: unreliable, celebrity clones) **and** the generic AI-app landing page (purple gradient hero, three feature cards, Inter everywhere)
- `{{VOICE_ADJECTIVES}}` — warm, honest, quietly confident (not hype)
- `{{WEIRD_THING}}` — the live build-in-public **bet ticker** (Day X / 30 · counting to 1000)
- `{{CONTENT_DENSITY}}` — medium (sparse hero, denser proof + how-it-works below)
- `{{BRAND_COLOR}}` — sunrise gradient amber→coral (WJ-specific), GT Cinetype + footer credit carry the By Better Human tie
- `{{TYPEFACE_PRIMARY}}` — Space Grotesk (display), GT Cinetype (body/mono, self-hosted, BBH-licensed)
- `{{TYPEFACE_HAND}}` — Shantell Sans (handwritten accent)
- `{{MOTION_POSTURE}}` — restrained, with two intentional moments: the ticker count-up and the waveform on "hear Jakey"

---

## 1. Philosophy

This is a **coming-soon page that tells the truth**: the app doesn't exist yet, and that honesty *is* the pitch. The active product is the bet — "1000 subscribers in 30 days for an app that's currently zero lines of code" — so the page is built around a live scoreboard, not a fake "trusted by" wall. It feels handmade and warm, like a builder's morning desk, not a VC-funded SaaS. Jakey is a **voice**, never a face — the ownable asset is how he sounds, so the page foregrounds a waveform and a "hear Jakey" moment, never a mascot illustration.

It is **not** Avo (unreliable, celebrity clones) and **not** the generic AI-app template (purple-to-blue hero, three rounded-2xl cards, Inter). Where a template would centre three feature cards, this annotates real claims by hand. Where a template would auto-play hype, this stays calm — the By Better Human "stoic, steady, better human" register.

## 2. Color tokens

Warm bone paper canvas (indie warmth) with a single sunrise accent (the "morning" hue). The one **conscious override** vs. the parent BBH brand: BBH's house theme is near-black/brutalist/red; we go light + warm because the indie/handmade foundation was the chosen direction. BBH continuity is preserved through GT Cinetype, the stoic voice, and the footer credit. A dark variant is a one-token swap (`--ink` ↔ `--paper`) if ever wanted.

**Primitives**
```
--bone-paper   #F4EFE6   warm off-white — the canvas
--bone-card    #EAE3D6   slightly deeper paper for raised blocks
--bone-line    #DED5C4   hairline dividers on paper
--ink          #1A1714   warm near-black — primary text
--ink-soft     #4A4239   secondary text
--ink-muted    #8A8070   captions, meta, disabled
--amber        #FFB347   sunrise start
--coral        #FF6B5C   sunrise end
--coral-deep   #E8523F   pressed/hover floor of the gradient
--ok-green     #3C9A6E   "fires offline" / positive proof checks
```

**Semantic**
```
--bg            var(--bone-paper)
--bg-raised     var(--bone-card)
--fg            var(--ink)
--fg-soft       var(--ink-soft)
--muted         var(--ink-muted)
--border        var(--bone-line)
--accent        var(--coral)                              /* single solid accent */
--accent-grad   linear-gradient(100deg,#FFB347,#FF6B5C)   /* the sunrise — CTAs, mark, ticker fill */
--focus-ring    var(--coral-deep)
```

**Component**
```
--btn-primary-bg     var(--accent-grad)
--btn-primary-fg     #2A1206            /* dark warm brown for AA contrast on amber */
--btn-secondary-bg   transparent
--btn-secondary-fg   var(--ink)
--btn-secondary-bd   var(--ink)         /* 2px hand-ish border */
--ticker-fill        var(--accent-grad)
--ticker-track       var(--bone-card)
--mark-stroke        var(--coral)       /* hand-drawn underlines/circles/arrows */
```

Contrast: ink on bone ≈ 13:1 (AAA). `--btn-primary-fg` (#2A1206) on amber #FFB347 ≈ 7.0:1 (AAA) — gradient buttons use the amber end for the contrast floor, so text passes across the whole gradient.

## 3. Type scale

Three roles. Display sets personality, hand adds warmth, GT Cinetype keeps the BBH thread and owns all numerals (the ticker).

- **Display** — `"Space Grotesk", "Segoe UI", system-ui, sans-serif` — 500/700. Headlines, section titles.
- **Hand** — `"Shantell Sans", "Comic Sans MS", cursive` — 400/600. Eyebrows, Jakey's lines, scribbled labels. Never body copy.
- **Body/UI/Mono** — `"GT Cinetype", "SF Mono", ui-monospace, monospace` — Regular (proportional) for body, **Mono** for the ticker, counts, kbd-style meta. Self-hosted woff in `assets/fonts/`.

Space Grotesk + Shantell Sans load from Google Fonts (both OFL — self-hostable later; see README). GT Cinetype is self-hosted and BBH-licensed.

Scale — **1.25 (major third)**, base 1rem/16px:
```
--fs-xs   0.78rem   meta, legal, ticker labels
--fs-sm   0.875rem  captions, microcopy
--fs-base 1rem      body
--fs-md   1.25rem   lead paragraph
--fs-lg   1.6rem    section titles (Space Grotesk 500)
--fs-xl   2.5rem    sub-hero
--fs-2xl  clamp(2.8rem, 7vw, 5.5rem)   hero H1 (Space Grotesk 700, line-height .98)
```
Line-height: 1.6 body, 1.15 headings, .98 hero. Letter-spacing: hero `-0.02em`; GT Cinetype labels `+0.14em` uppercase (the BBH `.text-label` move); Shantell at natural spacing.

## 4. Spacing scale

Base **8px** (editorial). `--s1 8 / --s2 16 / --s3 24 / --s4 40 / --s5 64 / --s6 96 / --s7 144`. Section vertical rhythm = `--s6`; intra-block = `--s3`.

## 5. Layout grid

- Max content width **1080px**, reading column **640px** for prose.
- Gutter 24px (≥16px on mobile). Single column, off-grid — blocks intentionally shift left/right of centre (indie, not centred-template).
- Breakpoints: 1080 (container), 760 (stack hero form, fold nav into a sticky ticker bar), 460 (single-column everything).

## 6. Components

- **Button / primary** — sunrise-gradient fill, `--btn-primary-fg` text, GT Cinetype-ish weight via Space Grotesk 500, radius 10px (soft, not 2xl), no drop-shadow (paper has no floating cards). Hover: gradient shifts toward `--coral-deep` + 1px translateY-up. Active: translateY 0, slightly inset. Focus-visible: 2.5px `--focus-ring` offset ring. Disabled: muted, 60% opacity.
- **Button / secondary** — 2px ink border with a *hand-drawn* feel (slightly irregular via SVG stroke on the key CTA), ink text, transparent. Hover: ink fill, paper text.
- **Input (email)** — paper, 1.5px ink border bottom-weighted, GT Cinetype mono placeholder, 12px radius. Focus: border → coral, focus ring. Inline with the submit button on desktop, stacked on mobile.
- **Link** — ink, coral hand-underline on hover (SVG squiggle, not text-decoration). Visited not differentiated (marketing page).
- **Ticker chip** — GT Cinetype Mono, `Day 1/30 · 0/1000`, a sunrise-gradient progress sliver; lives in the header and as a full scoreboard section.
- **Nav** — minimal: wordmark + 3 anchors (the bet / how it works / waitlist). Collapses to a sticky ticker bar under 760px (no hamburger — the page is short enough to scroll).
- **Footer** — ink-on-paper, GT Cinetype, "A By Better Human project" + the small BBH lockup, trust line ("Original Jakey voice. Your data stays yours."), pre-launch disclaimer.

## 7. Motion

Duration `--t-fast 140ms / --t 240ms / --t-slow 600ms`; easing `cubic-bezier(.16,1,.3,1)` (the BBH ease). Default: little motion. Two intentional moments only:
1. **Ticker count-up** — on first scroll into view, the day and subscriber numbers animate up from 0 (GT Cinetype Mono, ~900ms). Respects `prefers-reduced-motion` (snaps to final).
2. **Waveform** — idle waveform is static bars; pressing **"hear Jakey"** animates the bars (and plays the audio sample if present). Reduced-motion → bars stay, audio still plays.
Hand-drawn marks (underline/circle/arrow) draw themselves once on scroll-in via SVG `stroke-dashoffset` (~600ms); reduced-motion shows them already drawn. No parallax, no auto-carousels.

## 8. The "weird thing" — the live bet ticker

A build-in-public **scoreboard**, honest and central. Header chip + a full section: `DAY 01 / 30` and a progress bar `000 / 1000 subscribers`, hand-circled, with Jakey-voice caption ("watch me build it live every morning"). Numbers are config constants (`CONFIG.bet`) the builder edits daily — no backend, no fakery. Counts animate up on reveal. This is what makes the page feel alive and unmistakably *this* project, not a template.

## 9. Rationale

- **Light/warm over BBH-dark** — conscious override; the indie foundation was chosen and warmth serves the "morning ritual / better human" register. BBH continuity via GT Cinetype + voice + credit. Flagged so it stays deliberate.
- **Voice waveform, no mascot** — the differentiator (per the Avo teardown) is *hearing the voice*; a cartoon face would cheapen the ownable asset and date fast.
- **Bet ticker as hero of trust** — there are no users or testimonials yet; the honest scoreboard is the only credible proof, and it's on-narrative.
- **Sunrise accent, used once** — one gradient, applied only to action + the mark + the ticker fill, so it reads as intent, not decoration. Everything else is ink on paper.
- **No three-card hero, no logo bar** — refused per anti-patterns; proof is hand-annotated claims + the live bet.
- **Single page** — it's a waitlist, not a product site; one stylesheet, vanilla, drop-anywhere.

Anti-patterns explicitly avoided: purple/blue gradient hero, Inter primary, rounded-2xl card soup, centred-hero-three-cards, lucide-in-a-circle, "trusted by" bar, undraw hero.
