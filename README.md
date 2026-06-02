# Wakey Jakey — landing page

A drop-anywhere static coming-soon page: **email waitlist + founding-member preorder**, built around the live build-in-public bet ticker. Vanilla HTML/CSS/JS, no build step.

Built by `design-architect`. Brand kit is **Wakey Jakey-specific** (warm bone paper + sunrise gradient + Space Grotesk / Shantell Sans / GT Cinetype), with a thread back to By Better Human. Full spec in `DESIGN.md`.

## Preview locally

```bash
cd wakey-jakey-landing
python3 -m http.server 8000
# open http://localhost:8000
```

## Configure (the only file you edit day-to-day)

All live values are constants at the top of `script.js` → `CONFIG`:

| Key | What it does | Default |
|---|---|---|
| `bet.day` / `bet.subscribers` / `bet.goal` | The bet ticker + scoreboard + progress bar. **Update `day` and `subscribers` each morning.** | `1 / 0 / 1000` |
| `foundingPrice` | Founding-member yearly price shown on the card. | `29` |
| `waitlistEndpoint` | POST `{email, source}` target (Formspree / Resend / your API). Empty = demo mode (shows success, logs to console, does **not** store). | `''` |
| `preorderUrl` | Stripe Payment Link / checkout URL for founding access. Empty = the reserve button routes to the waitlist. | `''` |
| `streamUrl` / `igUrl` | Build-in-public links in the footer/follow section. Empty = route to waitlist. | `''` |
| `jakeySampleUrl` | `assets/jakey-sample.mp3` once Jakey has a voice. Empty = "hear Jakey" animates the waveform + shows an honest "voice in the works" note. | `''` |

**Nothing is faked to the user**, but two things are stubbed until you wire them: the waitlist isn't stored and the preorder isn't charged until you set `waitlistEndpoint` / `preorderUrl`. Demo mode logs a `console.warn` so you don't forget.

## Where things live

- **Design tokens** — CSS custom properties at the top of `styles.css` (`:root`), 1:1 with `DESIGN.md`. Want the dark variant? Swap `--bg`/`--fg` (see `DESIGN.md` §2 rationale).
- **Copy + structure** — `index.html`, section by section (hero → the bet → why → how → pain → founding → build-in-public → footer).
- **Behavior** — `script.js` (count-up ticker, scroll reveals, "hear Jakey", forms).
- **Fonts** — GT Cinetype self-hosted in `assets/fonts/` (BBH-licensed). Space Grotesk + Shantell Sans load from Google Fonts (both OFL — self-host them in `assets/fonts/` later for zero network deps).
- **Logo** — `assets/img/bbh-logo.png` (currently unused; the wordmark is typographic. Drop it into the footer/header if you want the BBH lockup).

## Deploy (any static host, zero config)

- **Netlify / Vercel / Cloudflare Pages** — drag the folder, or point at it; no settings.
- **GitHub Pages** — push the folder; serve from root.
- **Hostinger (J's setup)** — `rsync` the folder into `~/domains/<domain>/public_html/`. See the Hostinger deploy notes in workspace memory.

## Compliance notes baked in

- Honest pre-launch disclaimer in the footer (not yet on the App Store; iOS 26+; reliability describes architecture, not a shipped guarantee).
- "Original Jakey voice. Your data stays yours — we name every AI provider and ask first" — nods to App Store Guideline 5.1.2(i). Keep this honest as the product firms up.
- No celebrity names, no "call" language, no faked social proof — per the Avo teardown / ASO guidance.

## Accessibility

Semantic HTML, visible focus rings (`--focus-ring`), AA+ contrast (ink/bone ≈ 13:1; button text on the amber floor ≈ 7:1), and full `prefers-reduced-motion` support (ticker snaps, waveform/marks static, audio still plays).
