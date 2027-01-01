# II Games Studio website — implementation assignment

You are the developer and designer working in my existing II Games website repository. Implement the following changes. Work through the entire brief, run the site, inspect the results in a real browser, fix defects, and deliver the edited source and regenerated site. A design proposal, a new mockup beside the site or a partial homepage implementation is insufficient. The brief is self-contained. You do not need my chat history.

## 1. Establish the scope before editing

1. Use the active checkout if it is the II Games site. On my Windows machine one matching location is E:\II Games\Programming\Html\SoftwareSS\II Games Site\II-Games-Site. Verify package.json identifies ii-games-site, tools/build-site.mjs exists and the site origin is https://iigames.github.io. If the path differs, find the matching root in the supplied workspace. If two copies exist, use the designated working checkout and never write to both. If no matching source exists, report exactly which project folder you need. Do not invent a replacement.
2. Read AGENTS.md, PRODUCT.md, DESIGN.md, DESIGN-REVIEW.md if present, package.json, the build and validation scripts, and the relevant browser checks. Inspect working-tree status and local edits first. Preserve unrelated work. If the generator might overwrite manual HTML or catalogue edits, preserve those edits and move the intended changes into the authoritative source before rebuilding. Never reset the repository, delete historical assets, push, deploy, send messages or alter external accounts.
3. **II Games means Intelligent and Immersive Games.** This is the founder's exact wording. Keep “II Games” as the short brand and “II Games Studio” as the site identity. Use “Intelligent and Immersive Games” exactly, including “and”. The initials refer to Intelligent and Immersive. Do not invent a pronunciation, Roman numeral meaning, sequel connection or origin anecdote. Preserve the existing logo artwork and proportions.
4. **Only feature already released, publicly listed games and published studio material.** Use this rule for all new copy, examples, visible media, image backgrounds, captions, alt text, menus, links, recommendations, search descriptions, social previews, structured data and screenshots. No teasers, roadmap sections, placeholders, speculative projects or announcements. Do not publish anything because a file happens to exist in assets. If a clip contains unidentifiable material, choose an identifiable public release instead. Do not add a jam, a separate brand, new products, invented testimonials or unrelated pages.
5. Use games/catalog.json as the source for the public catalogue. Exclude hidden records first, then separate releases and archived experiments. At inspection there were nine records, eight visible. The four main entries were No man's land, SCP 173 Simulator, CubeGame and Slowly Strange. The four experiments were Crystal Stealer, Neon Shooter Mayhem, Station Invasion and CubeGame Alpha. Preserve hidden flags and legacy direct routes without promoting hidden records anywhere. Do not expose hidden titles through filters, thumbnails, generated discovery links or public counts.
6. Preserve release dates, game names and slugs, accessibility, verified store links, attribution, licensing, privacy text, actual article dates, downloadable PDFs, press files, redirects and SEO. Do not guess statistics, prices, file sizes, session lengths, ratings, touch controls, staff roles or store availability. Omit an unverified detail. Preserve original downloadable documents.
7. The website must remain static HTML, CSS and JavaScript served by GitHub Pages. Maintain the local preview and direct game routes. No framework migration, runtime API, new analytics, trackers, external font dependency, paid service or build requirement for visitors.

## 2. Find the sources and record the baseline

- Trace the header, footer, homepage, game cards, catalogue, game pages, About and sitemap through tools/build-site.mjs. Trace article data and templates through news/catalog.json, news/posts, tools/news.mjs and tools/news-view.mjs. Inspect tools/legal-view.mjs before touching credit rendering. Review main.css, landing.css, news.css and javascript/site.js, theme.js and news.js. Check actual file ownership first if the repository has changed.
- Install missing local dependencies using the existing lockfile only if needed. Read npm scripts before running them. Run baseline tests and validation, then npm run preview. Verify the local URL printed by the server. Capture the current home, games, CubeGame, news, annual report and About pages at desktop and phone widths. Keep review artifacts outside the published site.
- Make edits at the generator, template, data, asset and stylesheet level. Generated HTML must survive a clean rebuild. Avoid recurring manual patches to outputs. Extend existing data fields only when a real requirement needs them.
- Work in small increments. After each section rebuild, inspect actual output, and repair problems before moving on. If one external link or asset cannot be verified, continue with the remaining work and record that specific limitation.

## 3. Apply one visual language throughout

The visitor should see something interesting happen, understand what they can do in that game and find the correct play or download destination. A returning visitor should quickly find the catalogue or latest substantive article.

- Preserve the existing charcoal base #0b0c12, raised surfaces #171820, near-white #f3f0fa, muted text #bdbbc9, fine rules #34353f and cyan #54e6ff. Retain Nevis headings and the current system body font. Maintain a deliberately designed light theme. Check actual color contrast in both themes.
- Use an approximately 1200–1280 px centered content area with aligned edges across header, hero, content and footer. Allow cinematic media to break that grid only intentionally. Use fluid gutters from 16 px on phones to 40–64 px on desktop. Start with 56–80 px desktop hero type, 34–46 px phone hero type, 30–42 px section headings, 21–26 px card headings, 16–18 px copy and 14–16 px supporting information. Use rem and clamp. Let text enlarge and wrap.
- Keep generous spacing around strong imagery. Remove stretches of blank space between a short label on the left and a remote two-line paragraph on the right. Use a single reading column or put actual artwork beside the copy. Keep article paragraphs near 65 characters per line.
- Introduce one II detail, two slim vertical strokes taken from the logo, in selected section headings or as a gallery position indicator. Use it sparingly and mark decorative elements aria-hidden. Do not repeat it on every button. Avoid generic dashboard cards, rainbow gradients behind ordinary sections, fake loading sequences, glowing borders, custom cursors, scroll hijacking and autoplay sound.
- Use motion for feedback. Keep hover transitions around 150–220 ms. Limit image zoom to roughly 1.03. Use strong keyboard focus, touch-friendly controls, and reduced-motion equivalents. Do not hide essential information behind hover. Give media real width and height or aspect ratios to prevent layout jumps.

## 4. Simplify navigation without losing destinations

1. Make the logo the Home link with an accessible name. Use Games, News, Studio and Resources as the main navigation, followed by the theme control. Studio groups About, Newsletter and Contact. Resources groups Add-Ons, Assets, Press kit and the annual report when its PDF exists. Use the site's actual existing paths. Keep direct links to every destination in accessible HTML.
2. Use genuine disclosure buttons for menus, accurate expanded state, visible active section, Escape to dismiss, outside-click dismissal and predictable keyboard focus. Ensure selecting a link navigates on the first activation. Preserve the existing mobile drawer, background inertness, focus containment, scroll lock, focus return and resize cleanup. With scripts disabled, all destinations must remain reachable. If a dropdown cannot be made reliable, use visible links and move low-frequency resources to the footer.
3. Keep theme persistence, social profiles, contact and legal links working on nested URLs. Give icon buttons meaningful labels. Avoid repeating the same four links in multiple adjacent rows.

## 5. Rebuild the homepage in this order

### A. A playable invitation

Remove the permanent annual-report strip from above the hero. Keep the report easy to find in News, About and Resources. Use an intentional frame from a verified released game. The existing dark mechanical face can suggest a game the visitor cannot find. Verify its origin. If the subject cannot be tied to a public catalogue title, replace it. Preserve recognizable subjects and place text on negative space with a localized contrast overlay. Check desktop, tablet and phone framing separately.

Use this copy as the starting point. Render the brand as a compact identifier, the headline as the one main H1, and the examples as supporting text.

> II Games Studio
>
> **Familiar games. One strange rule.**
>
> Play as the monster in SCP 173 Simulator. In CubeGame, decide where you'll come back after a fall.

Use “Play in browser” as a link to the browser-filtered catalogue, with an accurate accessible label such as “Browse games playable in a browser”. If this would add a needless intermediate step and a single browser title is explicitly selected, use “Play [title] on itch.io ↗” linking to its verified playable page. Never imply instant play if the action only opens a generic detail page. Keep “Browse all games” available. Offer “Watch gameplay” if you have a real playable video with controls. A failed video must leave a useful poster and working links. Respect reduced motion and data-saving preferences. Keep a real pause control on any moving background. Stop playback offscreen.

### B. One featured release

Feature SCP 173 Simulator by default with the line “You’re the statue. Move when they look away.” Show the sightline mechanic using a verified gameplay clip or two authentic frames. Put the title, Windows, verified price if available, store action and a smaller details link close to the visual. If the featured title is removed from the catalogue or hidden, select a valid public release with verified media and rewrite its copy accordingly. Never pair one game's screenshot with another game's description.

### C. Three playable ideas

Remove the repeating homepage screenshot carousel and redundant duplicate game grid. Build one compact row of three distinct games with a purposeful image, one player-facing line, platform and link each. Start with CubeGame, No man's land and Slowly Strange. A visitor should see more than one title quickly on desktop. On phones stack them without horizontal scrolling.

- CubeGame — “Put down a flag. Miss the jump. Come back exactly where you planned.”
- No man's land — “Climb out of the trench and into the fog.”
- Slowly Strange — “Make your bed. Check the hallway. Something is watching.”

Verify each line against existing content. Use one clear “All games” link at the end. Never repeat the same hero frame immediately below it.

### D. From the studio

Show a compact selection of two or three real News items. Prefer a substantive game article and a studio item. Preserve dates. Link the annual report here if selected. If there is no suitable image, use a typographic cover with the subject visible. Never fabricate publication history.

### E. Name, story and newsletter

Combine the sprawling About and newsletter rows into one concise section. Include the sentence “II Games stands for Intelligent and Immersive Games.” Link to About. Explain what a subscriber actually gets using the existing newsletter. If the link opens Substack, label it “Read on Substack ↗” or “Subscribe on Substack ↗” according to the real destination. Remove any redundant final generic catalogue banner. Finish with the shared footer.

## 6. Fix the catalogue and artwork

1. Derive counts from visible records. Replace the ambiguous “4 games” next to “All games” with “4 releases · 4 experiments” or an equivalent dynamic summary. Give a visible heading to each group. Platform filters must operate on both groups. If adding a release/experiment selector, make it independent from platform selection. Show matching counts, hide empty groups and provide a clear reset for a zero-result state.
2. Persist filters in the URL. Make the homepage browser link work on direct load, refresh, browser Back and Forward, and when returning from a game. Unknown parameters should fall back safely. Without scripts, show the full catalogue with platform labels.
3. With the inspected records, test these totals. All = 8, Browser = 3, Windows = 8, macOS = 2. The Mac view should find Crystal Stealer and Station Invasion under experiments. Derive expectations from updated data if the catalogue legitimately changes. Never alter catalogue flags to force a test to pass.
4. Give each card one clear destination with a native link and visible keyboard focus. A separate direct-play control must sit outside the main anchor. Avoid nested links and duplicate tab stops. Keep titles, platform labels, price when verified and the actual action visible on touchscreens. Browser support alone does not establish phone controls.
5. Inspect the full-resolution artwork, galleries, posters, local videos and assets/optimized. Make a contact sheet if helpful. Preserve originals and export separate optimized variants. Check title, subject, silhouette and cropping at thumbnail size. Use the following shot list in order of preference.
   - No man's land — visible trench, weapon and silhouette in fog. Avoid an empty gray horizon.
   - SCP 173 Simulator — a guard facing the player or a clearly readable sightline. Avoid a black silhouette covering the interaction.
   - CubeGame — flag, obstacle and player together. Check the HUD crop. Do not repeat this shot throughout the entire site.
   - Slowly Strange — look for the approaching eyes in the existing attack footage. Use a legible static frame. No surprise scare or loud sound on hover.
   - Crystal Stealer — astronaut navigating toward a crystal. Prefer gameplay over the tutorial panel.
   - Neon Shooter Mayhem — multiple opponents or an active attack. Avoid an empty corridor.
   - Station Invasion — actual shooting or enemy encounter. Avoid the start menu.
   - CubeGame Alpha — a distinct early platforming scene with a readable route.
6. If no local image suits a slot, choose the best authentic fallback and list a precise recapture request. Do not fake gameplay, combine unrelated images, stretch low-resolution assets, scrape media or run downloaded executables. Do not label a still as video. Use responsive images, descriptive alt text and intentional focal points. Defer below-fold assets. Keep thumbnail previews optional and load video only when needed.

## 7. Rework the shared game detail template

Apply improvements to every public game detail page, including local previews. Do not hardcode a CubeGame-only replacement.

- First screen. Place the title, one-sentence hook, meaningful hero media and action panel together. Put the purchase or play information before long explanations. Use one primary verified destination and a secondary storefront link when available. If the link goes to a storefront, name it. Distinguish a browser player from a download. If two stores offer the same Windows game, say “Choose a store” or omit that instruction. Use file sizes only after checking the actual offered file. Never substitute an estimate.
- For CubeGame use “You decide where you respawn.” Follow it with “Place a flag before a risky jump, or push a little farther.” Demonstrate placing the checkpoint, falling and returning. Show the limited battery charge separately if authentic footage exists. Explain the actual consequence of falling without a checkpoint accurately. Verify all values before displaying them.
- Use each existing catalogue color as a starting point for a restrained local accent. Consider magenta/violet for CubeGame, emergency red for SCP, warm ivory for Slowly Strange and muted olive for No man's land. Use a tinted rule, caption or media backdrop. Keep functional colors consistent and accessible. Never allow a game color to make text unreadable.
- Convert long control paragraphs into real keyboard keycaps and action rows inside accessible details or tabs. Include only supported devices. Preserve controller caveats and troubleshooting. If the legacy record contains HTML, use structured per-game control data or a carefully scoped renderer. Do not damage unrelated content using a global replacement.
- Use one large media viewer with selectable thumbnails or a balanced editorial grid. Avoid leaving an orphaned half-width last image. Make galleries keyboard accessible, support Escape and focus return on modal close, and provide real image links without JavaScript. Avoid gallery duplications.
- Preserve every collaborator, attribution, required license link and copyright notice. Fold long secondary lists only where allowed. Keep mandatory notices readable. Do not substitute generated credits.
- Replace the empty “More from the studio” ending with two or three real, relevant public games. Exclude the current entry, duplicates, broken destinations and hidden records. For CubeGame try its alpha and Crystal Stealer. For Slowly Strange try SCP 173 Simulator. Label experiments accurately.

## 8. Repair News and the annual report reading experience

1. Follow AGENTS.md. Retain every assigned gradient preset. Each new article must follow the repository's unique-gradient rule. No article needs to be created for this task. Keep existing gradient data and layer actual editorial artwork on top where the gradient currently reads as a blank rectangle. Preserve authentic image-based covers.
2. Trace news/catalog.json through tools/news.mjs, tools/news-view.mjs and news.css. If the schema currently permits either image or gradient, implement an optional, backward-compatible overlay field or a local presentation mapping keyed by existing slug. Validate new references. Use the same treatment for archive cards, article headers and related stories. Keep ornamental shapes hidden from screen readers. Do not double-announce the headline.
3. Use landscape covers near 16:9. For the annual report, render the real first page of the local PDF if feasible, placed legibly on its existing gradient. If unavailable, use a crisp typographic treatment using “2026” and the studio mark. Use a branded conversation illustration for the Discord article, a real website screenshot for the website announcement and actual game imagery or a typeset developer note for development articles. Do not invent messages or fake screenshots. Inspect every card in both themes.
4. Keep archive sorting, filtering, article permalinks, sharing, publication dates, authors and related articles intact. Avoid large stretches of empty color. Remove redundant explanatory copy. Make the date and category readable. Do not claim an old article is new.
5. On the annual report article put a prominent “Read the 2026 report (PDF)” anchor immediately after the introduction, before the large cover. Verify the actual relative PDF URL from the nested article. Read the document before extracting any key findings. Give the reader two or three useful facts from it with reporting period and units where verifiable. If the PDF cannot be read, use its existing verified summary and omit statistics. Preserve the download unchanged. Remove the duplicate opening paragraph and hide minute counts on very short announcements if they add no information.
6. Ensure the actual document and all story text still work without client-side scripts. Keep the copy brief and remove generic filler. Do not invent a new editorial calendar or add placeholder articles.

## 9. Make About specific to II Games

Place the name explanation prominently near the opening. This is approved wording.

> **What does II Games mean?**
>
> II Games stands for Intelligent and Immersive Games. In CubeGame, you decide where a mistake sends you back. In Slowly Strange, an ordinary walk down a hallway gives you a reason to hesitate.

Explain the two ideas with examples from the catalogue. Use “Intelligent” for a decision that changes play and “Immersive” for an environment that changes how the player behaves. Do not imply AI-powered gameplay. Align a concise press kit web description with the same spelling. Leave the downloadable press archive and source logo intact.

Credit Iliya Soleimani as founder and retain the existing 2020 founding year. Acknowledge collaborators using existing game credits. Avoid invented staff biographies, unsupported success claims and stock team photography. If a suitable approved portrait is missing, use an authenticated gameplay or development image.

Replace the anonymous “City at night” lead and vague concept gallery with two or three annotated examples from the public catalogue. Each caption should help the visitor notice a design choice. Pair the checkpoint with its consequence, the guard with sightlines and the hallway with anticipation. Attribute every visual to a title and link it to the matching page. Keep tools and contact information accessible. Preserve the real press kit download and newsletter destination.

## 10. Verify the actual result and finish

- Run npm run build, npm run validate and npm test. Read actual errors and fix regressions. Rebuild again and check that the second build does not lose changes or generate unexpected churn. Inspect diffs including games/catalog.json, which the generator may rewrite. Verify sitemap, metadata, canonical URLs, shared assets, local game.html preview and direct lowercase pages.
- Inspect tools/browser-check.js, tools/landing-catalog-check.js and tools/news-browser-check.js. These may be browser harness functions. Use their intended runner or an equivalent local browser harness. Adapt obsolete layout assertions to the new behavior and add regressions for visible counts, hidden-record exclusion, name expansion, PDF link and intended store actions. Keep functional tests meaningful. Do not suppress failures to get a green result.
- Test actual rendered pages at widths 320, 375, 768, 1024, 1440 and 1920. Inspect both themes, mobile navigation, 200% zoom, keyboard-only use, reduced motion, slow media loading and JavaScript disabled. Check tablet breakpoints specifically. If a browser tool is unavailable, complete the automated checks available and label visual inspection unverified.
- Follow the visitor paths in a real browser. Home → Browser games → one correct store. Home → featured release → correct destination. Games → macOS → experiment → Back with filter retained. Games → CubeGame → controls → screenshots → credits → another game. News → annual report → correct PDF. About → name explanation → press kit. Verify navigation from a nested article too. Inspect external link targets without signing in, acquiring products or completing downloads.
- Check for blank artwork, unintended overflow, clipped headings, unreadable overlay text, distorted logos, stale counts, focus traps, hidden links, broken social previews, missing files, console errors and repeated simultaneous media playback. If something looks unfinished, fix it and capture again. Compare final images against baseline at the same widths. Never claim a test ran without evidence.
- Update DESIGN.md and developer-facing documentation only where behavior changed. Preserve the unique-gradient instructions. Keep test screenshots, scratch files and host notes outside public pages. Leave all intended regenerated HTML, styles, scripts, authored assets and tests in the working tree.
- Hand me a concise report with changed files, actual preview command and URL, direct paths to before/after captures, exact command results, confirmation of public counts, any artwork that still needs recapture and any unverified external facts. Do not publish. Stop only when the working site and handoff are ready or a genuine blocker prevents further work.

Start with the source inspection now. Then implement, rebuild, test and correct the site.
