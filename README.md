# sakifuddin.github.io

Personal site of **Sakif Uddin Ahmed** — student researcher, developer, writer, poet, gardener, hobby debater and DIY science YouTuber from Dhaka, Bangladesh.

Live at: <https://sakifuddin.github.io/>

## Copyright & licence — please read

**© 2026 Sakif Uddin Ahmed. All rights reserved.**

This repository is public so GitHub Pages can host the site at `sakifuddin.github.io`, and so visitors can view it. It is **not** open source.

The code, design, illustrations, text and images in this repository are proprietary work. You may view and link to them, but you may **not** copy, reuse, modify or redistribute any part of them without written permission. See [LICENSE](LICENSE) for the full terms.

(If you are looking for open-source code by Sakif, see the separate [sound-recognition-prototype](https://github.com/Sakifuddin/sound-recognition-prototype) project, which is released under the MIT License.)

## What's here

- `index.html` — the single-page site
- `style.css` — light + dark themes, colour system, layout
- `app.js` — theme toggle, mobile menu, scroll reveals, animated signal waveform
- `assets/` — portrait, YouTube thumbnails, project dashboard, favicon, Open Graph image
- `LICENSE` — proprietary, all-rights-reserved licence
- `robots.txt`, `sitemap.xml` — crawler hints
- `Person` JSON-LD in `index.html` — connects this site with the GitHub, YouTube, LinkedIn and Facebook profiles

Built by hand with HTML, CSS and a little JavaScript. No build step, no dependencies beyond Google Fonts.

## Page map

| Section | Anchor | What's in it |
|---|---|---|
| Hero | `#top` | Name, intro, portrait with role ledger, four constants (Ask · Build · Write · Grow), animated waveform, scrolling roles ticker |
| About | `#about` | Short bio and quick facts |
| Skills | `#skills` | Code & AI (Python, other languages, AI tools), Visual craft (video editing, graphics), Speech & languages (debate; Bangla, English, Hindi), Leading & organising, Learning |
| What I do | `#focus` | Research & Code, Science & Electronics, Teaching & Video, Debate & Argument — plus the sourced JDC Nationals 2026 debate record |
| Off the keyboard | `#beyond` | The writer, the poet, the gardener |
| Projects | `#work` | Case study ledger 01 (Sound Recognition Prototype), numbered builds 02–04 and the 05 workbench note |
| On YouTube | `#youtube` | Four video cards and channel link |
| Contact | `#contact` | LinkedIn, GitHub, YouTube, Facebook |

Section kickers are numbered 01–07 in page order (About → Skills → What I do → Off the keyboard → Projects → On YouTube → Contact); if you add or reorder a section, update the kicker numbers to match.

## How to update the site later

The site is plain HTML, hosted from this repo's `main` branch. Any commit pushed to `main` redeploys <https://sakifuddin.github.io/> automatically in about a minute.

### Add a new project

1. Add a thumbnail to `assets/` — a 16:9 JPG around 640×360 (e.g. `assets/my-project.jpg`).
2. Open `index.html`, find the comment `HOW TO ADD A NEW PROJECT LATER` (in the `#work` section).
3. Copy one whole `<a class="mini-card reveal"> ... </a>` block inside `<div class="mini-grid">`, paste it, and change:
   - the `<img src="assets/...">` and its `alt` text,
   - the index number in `<span class="mini-idx">` (the cards currently run 02, 03, 04 — use 05 next),
   - the `<span class="vtag">` label (e.g. "Web app", "Electronics build"),
   - the `<h3>` title and the one-line `<p>` description,
   - the `href` link.
   Then update the `02 — 04` range in the `<h3 class="mini-head">` heading above the grid.
4. Commit and push. Done — no CSS or JavaScript changes are needed.

### Updating the skills section

Each card in `#skills` is an `<article class="skill-card ...">` block. Skills are
plain `<li>` rows with a name (`.sk-name`) and a short level or use tag
(`.sk-tag`). Keep levels honest — "Intermediate", "Basics" and "Moderate" are
deliberate, not placeholders. The five cards sit in a 6-column grid: the first
three span 2 columns, the last two (`wide`) span 3. If you add a sixth card,
make it `wide` so the second row stays balanced.

### Updating the debate record

The record card in `#focus` is taken from the public JDC Nationals 2026 tab on
Calico Tab (`https://josephitedebatingclub.calicotab.com/nat26/`). If you debate
in another tournament and want it listed, copy the `<aside class="record reveal">`
block (or add a second row) and update the category, team, rounds, scores and link.
Keep the facts tied to a public tab so they stay verifiable.

If a new project deserves the big spotlight card, copy the `<article class="project reveal">` block instead and swap the image, text, stats and links.

### Change text, links or social handles

Everything is written directly in `index.html` under clearly commented sections (`<!-- ============ ABOUT ============ -->` etc.). Search for the current text and replace it.

### Update the sitemap

If you add a new page (not just a card), add its URL to `sitemap.xml` and bump its `<lastmod>` date.

### Don't want the code public at all?

GitHub Pages on the free plan requires a public repository. With GitHub Pro you can keep the repo private and still publish Pages; the copyright licence here already forbids reuse either way.

## Featured project

[Sound Recognition Prototype](https://sakifuddin.github.io/sound-recognition-prototype/) — FFT + MFCC + KNN in Python, recognising 13 everyday sounds (75.3% test accuracy), with a live dashboard and an offline Vosk voice assistant.
