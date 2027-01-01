---
name: II Games
description: Dark, artwork-led studio website for Intelligent and Immersive Games, with editorial news pages and a deliberate light theme.
colors:
  surface: "#0b0c12"
  raised: "#171820"
  text: "#f3f0fa"
  muted: "#bdbbc9"
  line: "#34353f"
  accent: "#54e6ff"
  signal: "#ffd75e"
typography:
  display:
    fontFamily: "Nevis, system-ui, sans-serif"
    fontWeight: 700
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.65
  article-body:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.0625rem, 1.3vw, 1.1875rem)"
    lineHeight: 1.75
rounded:
  news-cover: "4px"
  button: "4px"
  panel: "6px"
spacing:
  gutter: "clamp(1rem, 4vw, 3rem)"
  section: "clamp(3rem, 6vw, 5.25rem)"
---
# II Games design

II Games Studio stands for **Intelligent and Immersive Games**. Keep the short brand “II Games”, the studio identity “II Games Studio”, the self-hosted Nevis display font, system sans-serif body text, charcoal base `#0b0c12`, raised `#171820`, near-white `#f3f0fa`, muted `#bdbbc9`, hairline `#34353f`, cyan `#54e6ff`, focus `#ffd75e`, and the deliberate light theme (`theme.css`).

## Visual language and signature

Centered `1240px` container (`--page: 1240px`) aligned across header, content, and footer. Gutters scale from `16px` on phones to `48px` on desktop. The signature `.ii-mark` detail — two slim vertical bars drawn from the studio logo — appears sparingly on section headings (`aria-hidden="true"`). Hover transitions run `160–200ms`; image hover zooms stay subtle (`1.025–1.03`).

## Navigation

The logo links Home. Main navigation groups destinations into `Games`, `News`, `Studio` (`About`, `Newsletter`, `Contact`), and `Resources` (`Add-Ons`, `Assets`, `Press kit`, and `2026 Annual Report (PDF)` when present), followed by the theme toggle. Desktop disclosures use `aria-expanded`, Escape dismissal, outside-click dismissal, and focus restoration. Without JavaScript, grouped links stay directly visible. On viewports `760px` and below, navigation enhances into a right-side modal drawer with inert background, focus trap, scroll lock, and resize cleanup.

## Homepage

1. Playable invitation hero using verified `CubeGame-shot-1.jpg` framing with localized dark-left scrim (no hidden-project video clips or permanent report banner). Includes `Play in browser`, `Browse all games`, and `Watch gameplay` opening an accessible `<dialog>` player running `assets/GamePage_CubeGame_Video.mp4` on demand (`preload="none"`).
2. Featured release (`SCP 173 Simulator` by default) pairing two authentic sightline frames beside the store action and details link.
3. Three playable ideas row (`CubeGame`, `No man's land`, `Slowly Strange`) with distinct verified covers and player-facing lines.
4. From the studio: three real news items using the shared `newsCard` component.
5. Unified name, story, and newsletter section stating “II Games stands for Intelligent and Immersive Games.” with links to About and Substack.

## Catalogue and game details

`games.html` derives counts dynamically from visible records (`!g.hidden`), grouping `Releases` and `Earlier experiments` with independent platform (`All platforms`, `Browser`, `Windows`, `macOS`) and group (`All`, `Releases`, `Experiments`) filters persisted in the URL (`pushState` / `popstate`). Cards expose a single main link plus a separate external storefront link outside the anchor.

Game detail pages put title, hook, unclipped hero media, and verified store actions on the first screen, use restrained per-game accents (`--game-accent`) for rules/highlights, present structured `<kbd>` controls inside `<details open>`, render balanced screenshot grids with an accessible `<dialog>` lightbox, preserve all credits and licensing verbatim, and end with 2–3 real related public games.

## News and annual report

Gradient presets (`sky`, `iris`, `ember`, `aurora`, `twilight`) remain assigned per `AGENTS.md` unique-gradient rules, with editorial artwork overlays (`cover-editorial`) layered cleanly on top (`aria-hidden="true"`). Covers use a `16:9` landscape ratio across archive cards, related stories, and homepage items. The 2026 Annual Report article places a prominent “Read the 2026 report (PDF)” CTA immediately after the introduction before the cover, and hides reading-time labels on very short announcements.

## Verification

`npm run validate` validates all 30 generated pages, metadata, canonical sitemap, robots policy, case-sensitive local links, repeatable builds, exact “Intelligent and Immersive Games” wording, dynamic counts, hidden-record exclusion, report PDF link placement, and preserved credits. `tools/landing-catalog-check.js` and `tools/news-browser-check.js` cover interactive browser regressions.
