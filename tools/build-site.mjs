// Optional authoring tool. GitHub Pages serves the generated HTML directly.
import fs from "node:fs";
import path from "node:path";
import { loadNews } from "./news.mjs";
import { newsIndex, newsArticle, newsCard } from "./news-view.mjs";
import {
  gameCredits,
  gameCopyright,
  legalPages,
  contactEmail,
} from "./legal-view.mjs";

const root = path.resolve(import.meta.dirname, "..");
const siteOrigin = "https://iigames.github.io";
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const write = (p, value) => fs.writeFileSync(path.join(root, p), value);
const escape = (text) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const absoluteUrl = (p) => `${siteOrigin}${p.startsWith("/") ? p : `/${p}`}`;
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const externalArrow = '<svg class="ext-arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7m-8 0h8v8"/></svg>';
const chevron = '<svg class="nav-chevron" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
const iiMark = '<span class="ii-mark" aria-hidden="true"></span>';

const catalog = JSON.parse(read("games/catalog.json"));
const visibleCatalog = catalog.filter((g) => !g.hidden);
const releases = visibleCatalog.filter((g) => !g.archive);
const experiments = visibleCatalog.filter((g) => g.archive);
const news = loadNews(root);
const annualReportPath = "reports/ii-games-2026-annual-report.pdf";
const hasAnnualReport = fs.existsSync(path.join(root, annualReportPath));
const substackUrl =
  "https://iigames.substack.com/subscribe?simple=true&next=https%3A%2F%2Fiigames.substack.com%2F%3Futm_campaign%3Dpub%26utm_medium%3Dweb";

const socialProfiles = [
  ["Discord", "discord", "https://discord.gg/ptMFbMtWSu"],
  ["Game Jolt", "gamejolt", "https://gamejolt.com/@IIGamesOfficial"],
  ["itch.io", "itchdotio", "https://iigamesofficial.itch.io/"],
  ["Instagram", "instagram", "https://www.instagram.com/iigamesstudio/"],
  ["Threads", "threads", "https://www.threads.com/@iigamesstudio"],
  ["X", "x", "https://x.com/IIGamesOfficial"],
  ["YouTube", "youtube", "https://www.youtube.com/@iigamesstudio"],
  ["TikTok", "tiktok", "https://www.tiktok.com/@iigamesstudio"],
  ["Substack", "substack", "https://substack.com/@iigames"],
];

function storeName(url) {
  if (/itch\.io/i.test(url)) return "itch.io";
  if (/gamejolt\.com/i.test(url)) return "Game Jolt";
  return "Store";
}

function socialLinks(prefix) {
  return `<nav class="footer-social" aria-label="II Games Studio social profiles">${socialProfiles.map(([name, icon, url]) => `<a href="${url}" rel="me"><span class="social-icon"><img src="${prefix}assets/icons/social/${icon}.svg" width="20" height="20" alt="" loading="lazy" decoding="async"></span><span>${name}</span></a>`).join("")}</nav>`;
}

function sectionFor(current) {
  if (["About", "Newsletter", "Contact"].includes(current)) return "Studio";
  if (["Add-Ons", "Assets", "Press kit"].includes(current)) return "Resources";
  return current;
}

function mainNav(current, prefix) {
  const active = sectionFor(current);
  const studioLinks = [
    ["About", "about"],
    ["Newsletter", "newsletter"],
    ["Contact", "contact"],
  ];
  const resourceLinks = [
    ["Add-Ons", "addons"],
    ["Assets", "assets"],
    ["Press kit", "press"],
    ...(hasAnnualReport
      ? [["2026 Annual Report (PDF)", annualReportPath]]
      : []),
  ];
  const renderGroup = (label, id, items) => {
    const isActive = active === label;
    return `<div class="nav-group${isActive ? " is-active" : ""}"><button type="button" class="nav-disclosure" aria-expanded="false" aria-controls="${id}"${isActive ? ' data-active="true"' : ""} hidden>${label}${chevron}</button><div class="nav-submenu" id="${id}" aria-label="${label} links">${items.map(([name, url]) => `<a href="${prefix}${url}"${current === name ? ' aria-current="page"' : ""}>${name}</a>`).join("")}</div></div>`;
  };
  return `<nav id="site-nav" aria-label="Main navigation"><a href="${prefix}games"${active === "Games" ? ' aria-current="page"' : ""}>Games</a><a href="${prefix}news"${active === "News" ? ' aria-current="page"' : ""}>News</a>${renderGroup("Studio", "menu-studio", studioLinks)}${renderGroup("Resources", "menu-resources", resourceLinks)}<button class="theme-toggle" type="button" data-theme-toggle hidden aria-label="Switch to light mode"><svg class="theme-sun" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg><svg class="theme-moon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/></svg></button></nav>`;
}

function shell(title, body, current, prefix = "./", seo = {}) {
  const pageTitle = seo.title || `${title} · II Games Studio`;
  const description = seo.description || `${title} from II Games Studio.`;
  const canonicalUrl = absoluteUrl(seo.canonicalPath || "/");
  const imageUrl = absoluteUrl(
    seo.image || "assets/optimized/ii-games-social.jpg",
  );
  const metadata = [
    `<meta name="description" content="${escape(description)}">`,
    seo.keywords
      ? `<meta name="keywords" content="${escape(seo.keywords)}">`
      : "",
    seo.noIndex
      ? '<meta name="robots" content="noindex,follow">'
      : '<meta name="robots" content="index,follow">',
    `<link rel="canonical" href="${canonicalUrl}">`,
    `<meta property="og:type" content="${seo.type || "website"}">`,
    `<meta property="og:site_name" content="II Games Studio">`,
    `<meta property="og:title" content="${escape(pageTitle)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${canonicalUrl}">`,
    `<meta property="og:image" content="${imageUrl}">`,
    `<meta property="og:image:alt" content="${escape(seo.imageAlt || "II Games Studio — Intelligent and Immersive Games")}">`,
    ...(imageUrl.endsWith("ii-games-social.jpg")
      ? [
          '<meta property="og:image:width" content="1200">',
          '<meta property="og:image:height" content="630">',
          '<meta property="og:image:type" content="image/jpeg">',
        ]
      : []),
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escape(pageTitle)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    `<meta name="twitter:image" content="${imageUrl}">`,
    `<meta name="twitter:image:alt" content="${escape(seo.imageAlt || "II Games Studio — Intelligent and Immersive Games")}">`,
    seo.structuredData
      ? `<script type="application/ld+json">${JSON.stringify(seo.structuredData).replaceAll("<", "\\u003c")}</script>`
      : "",
    seo.headExtra || "",
  ]
    .filter(Boolean)
    .join("");
  const needsNewsCss = current === "News" || current === "Home";
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script src="${prefix}javascript/theme.js"></script>${metadata}<title>${escape(pageTitle)}</title><link rel="icon" href="${prefix}assets/optimized/favicon.png"><link rel="stylesheet" href="${prefix}main.css"><script src="${prefix}javascript/site.js" defer></script>${current === "Home" ? `<link rel="stylesheet" href="${prefix}landing.css">` : ""}${needsNewsCss ? `<link rel="stylesheet" href="${prefix}news.css">` : ""}${current === "News" ? `<script src="${prefix}javascript/news.js" defer></script>` : ""}<link rel="stylesheet" href="${prefix}theme.css"><!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "2314680be6ba4e528932fd39c221b888"}'></script><!-- End Cloudflare Web Analytics --></head>
<body class="${current === "Home" ? "landing" : "page-" + (current || "teaser").toLowerCase().replaceAll(" ", "-")}"><a class="skip-link" href="#main">Skip to content</a><header class="site-header"><a class="brand" href="${prefix}" aria-label="II Games Studio home"><img src="${prefix}assets/optimized/ii-games-logo.png" width="230" height="70" alt="II Games Studio"></a><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel">Menu</button><div class="nav-backdrop" hidden></div><div class="nav-panel" id="nav-panel"><div class="nav-panel-top"><span>II Games Studio</span><button class="nav-close" type="button" aria-label="Close menu"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div>${mainNav(current, prefix)}<div class="nav-panel-footer"><a href="https://iigamesofficial.itch.io/">itch.io</a><a href="https://gamejolt.com/@IIGamesOfficial/games">Game Jolt</a></div></div></header>
<main id="main" tabindex="-1">${body}</main><footer class="site-footer"><div class="footer-brand"><p>© II Games Studio · 2020–${new Date().getFullYear()}</p><p class="footer-meaning">Intelligent and Immersive Games</p></div>${socialLinks(prefix)}<div class="footer-legal"><a href="${prefix}privacy">Privacy Policy</a><a href="${prefix}terms">Terms of Use / Licensing</a><a href="${prefix}contact">Contact and legal notice</a><a href="mailto:${contactEmail}">${contactEmail}</a></div></footer></body></html>`;
}

function image(src, alt, eager = false, sizes = "(max-width: 520px) 100vw, (max-width: 1050px) 50vw, 580px", imgClass = "") {
  const small = src.replace(/\.jpg$/, "-small.jpg");
  const smallPath = small.replace(/^\.\.\//, "").replace(/^\.\//, "");
  const responsive =
    small !== src && fs.existsSync(path.join(root, smallPath))
      ? ` srcset="${escape(small)} 640w, ${escape(src)} 1440w" sizes="${sizes}"`
      : "";
  const cls = imgClass ? ` class="${escape(imgClass)}"` : "";
  return `<img${cls} src="${escape(src)}"${responsive} alt="${escape(alt)}" width="1280" height="720" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function card(game, { eager = false, prefix = "./", heading = "h3", summaryOverride = "", badge = "" } = {}) {
  const primaryLink = game.links?.[0];
  const storeAction = primaryLink
    ? `<a class="card-store-link" href="${escape(primaryLink.url)}">${escape(storeName(primaryLink.url))} ${externalArrow}</a>`
    : "";
  const description = summaryOverride || game.summary.replaceAll("!", ".");
  const platformsLabel = game.platforms.length ? game.platforms.join(" / ") : "Archive";
  return `<article class="game-card" data-platforms="${escape(game.platforms.join(","))}"><a class="card-main-link" href="${prefix}games/${game.slug.toLowerCase()}">${game.cover ? image(`${prefix}${game.cover}`, game.title + " gameplay", eager) : `<div class="type-cover"><span>${escape(game.title)}</span></div>`}<div class="card-meta"><p>${escape(badge || game.genre)}</p><span>${escape(platformsLabel)}</span></div><${heading}>${escape(game.title)}</${heading}><p class="card-description">${escape(description)}</p></a><div class="card-actions"><a class="text-link" href="${prefix}games/${game.slug.toLowerCase()}">View game ${arrow}</a>${storeAction}</div></article>`;
}

const cube = catalog.find((g) => g.slug === "CubeGame");
const featured =
  visibleCatalog.find((g) => g.slug === "SCP173Simulator" && !g.archive && g.cover) ||
  releases.find((g) => g.cover);
const isScpFeatured = featured?.slug === "SCP173Simulator";
const featuredLine = isScpFeatured
  ? "You’re the statue. Move when they look away."
  : featured.hook || featured.summary;
const featuredStore = featured.links?.[0];
const featuredVisuals = isScpFeatured
  ? `<div class="featured-frames"><figure><a href="./games/scp173simulator">${image("./assets/optimized/SCP173Simulator-shot-2.jpg", "SCP 173 Simulator: overlooking a Class-D prisoner beside a containment door", false, "(max-width: 760px) 94vw, 560px")}</a><figcaption>Watching a Class-D prisoner from the upper walkway before closing the distance.</figcaption></figure><figure><a href="./games/scp173simulator">${image("./assets/optimized/SCP173Simulator-cover.jpg", "SCP 173 Simulator: behind an armed guard inside the containment room", false, "(max-width: 760px) 94vw, 560px")}</a><figcaption>Line of sight freezes you in place; wait for the guard to turn away.</figcaption></figure></div>`
  : `<div class="featured-frames single-frame"><figure><a href="./games/${featured.slug.toLowerCase()}">${image("./" + featured.cover, featured.title + " gameplay")}</a></figure></div>`;

const threePicks = [
  ["CubeGame", "Put down a flag. Miss the jump. Come back exactly where you planned."],
  ["NoMansLand", "Climb out of the trench and into the fog."],
  ["SlowlyStrange", "Make your bed. Check the hallway. Something is watching."],
]
  .map(([slug, line]) => ({ game: visibleCatalog.find((g) => g.slug === slug), line }))
  .filter((item) => item.game);

const homeNews = ["2026-annual-report", "cubegame", "1"]
  .map((slug) => news.find((post) => post.slug === slug))
  .filter(Boolean);

const studioStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteOrigin}/#organization`,
      name: "II Games Studio",
      alternateName: ["II Games", "IIGames", "II Games Official"],
      url: `${siteOrigin}/`,
      logo: absoluteUrl("assets/optimized/ii-games-logo.png"),
      foundingDate: "2020",
      description:
        "II Games Studio stands for Intelligent and Immersive Games — independent platformers, horror games, and experiments built around a single clear mechanic.",
      sameAs: socialProfiles.map(([, , url]) => url),
    },
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      name: "II Games Studio",
      alternateName: ["II Games", "IIGames", "II Games Official"],
      url: `${siteOrigin}/`,
      publisher: { "@id": `${siteOrigin}/#organization` },
      inLanguage: "en",
    },
  ],
};

// A. Homepage
write(
  "index.html",
  shell(
    "Home",
    `
<section class="studio-hero" aria-labelledby="landing-title">
  <div class="hero-copy">
    <p class="hero-brand">II Games Studio</p>
    <h1 id="landing-title"><span class="hero-line">Familiar games.</span> <span class="hero-line">One strange rule.</span></h1>
    <p class="hero-lead">Play as the monster in SCP 173 Simulator, or set your own respawn point in CubeGame.</p>
    <div class="hero-actions">
      <a class="button" href="./games?platform=Browser" aria-label="Browse web games playable in a browser">Browse web games ${arrow}</a>
      <a class="button button-secondary" href="./games">Browse all games</a>
      <button class="hero-video-btn" type="button" data-open-gameplay>Watch gameplay</button>
    </div>
  </div>
  <div class="hero-visual">
    <img class="hero-media" src="./assets/optimized/CubeGame-shot-1.jpg" alt="CubeGame neon purple forest with glowing player cube, houses, and pink hazard platforms" width="1440" height="674" fetchpriority="high" decoding="async">
  </div>
</section>
<dialog class="media-dialog" id="gameplay-dialog" aria-labelledby="gameplay-dialog-title">
  <div class="media-dialog-head">
    <h2 id="gameplay-dialog-title">CubeGame gameplay</h2>
    <button type="button" class="icon-button" data-close-dialog aria-label="Close gameplay video"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
  </div>
  <video controls playsinline preload="none" poster="./assets/optimized/CubeGame-cover.jpg" aria-label="CubeGame gameplay trailer"><source data-src="./assets/GamePage_CubeGame_Video.mp4" type="video/mp4"><a href="./assets/GamePage_CubeGame_Video.mp4">Download the CubeGame gameplay clip</a></video>
</dialog>
<section class="featured-release section" aria-labelledby="featured-title">
  <div class="featured-layout">
    <div class="featured-copy">
      <div class="featured-eyebrow-row">
        <h2 id="featured-title" class="featured-label">Featured release</h2>
        <span class="featured-platform">${escape(featured.platforms.join(" / "))}</span>
      </div>
      <p class="featured-genre">${escape(featured.genre)}</p>
      <h3>${escape(featured.title)}</h3>
      <p class="featured-line">${escape(featuredLine)}</p>
      <p class="featured-summary">${escape(featured.summary)}</p>
      <div class="actions">
        ${featuredStore ? `<a class="button" href="${escape(featuredStore.url)}">${escape(featuredStore.label)} ${externalArrow}</a>` : ""}
        <a class="text-link" href="./games/${featured.slug.toLowerCase()}">Game details ${arrow}</a>
      </div>
    </div>
    ${featuredVisuals}
  </div>
</section>
<section class="section home-picks" aria-labelledby="picks-title">
  <div class="section-heading editorial-heading">
    <h2 id="picks-title">More games</h2>
    <a class="text-link section-action" href="./games">All games ${arrow}</a>
  </div>
  <div class="game-grid three-up">
    ${threePicks.map(({ game, line }) => card(game, { heading: "h3", summaryOverride: line })).join("")}
  </div>
</section>
<section class="section home-news" aria-labelledby="home-news-title">
  <div class="section-heading editorial-heading">
    <h2 id="home-news-title">From the studio</h2>
    <a class="text-link section-action" href="./news">All news ${arrow}</a>
  </div>
  <div class="news-grid">
    ${homeNews.map((post) => newsCard(post, "./", "h3")).join("")}
  </div>
</section>
<section class="section home-studio" aria-labelledby="home-studio-title">
  <div class="home-studio-col">
    <h2 id="home-studio-title">About the name</h2>
    <p>II Games stands for Intelligent and Immersive Games. Founded in 2020 by Iliya Soleimani, the studio builds around clear player decisions and environments that change how you play.</p>
    <a class="text-link" href="./about">About II Games Studio ${arrow}</a>
  </div>
  <div class="home-studio-col">
    <h2>Studio newsletter</h2>
    <p>Read posts from II Games Studio on Substack and subscribe to get future updates by email.</p>
    <a class="text-link" href="${substackUrl}">Read and subscribe on Substack ${externalArrow}</a>
  </div>
</section>`,
    "Home",
    "./",
    {
      canonicalPath: "/",
      title: "II Games Studio | Intelligent and Immersive Games",
      description:
        "II Games Studio stands for Intelligent and Immersive Games. Play role-reversal horror, mechanics-driven platformers, and indie experiments.",
      keywords:
        "II Games Studio, II Games, Intelligent and Immersive Games, IIGames, indie game studio, SCP 173 Simulator, CubeGame, No man's land, Slowly Strange",
      image: "assets/optimized/ii-games-social.jpg",
      imageAlt: "II Games Studio — Intelligent and Immersive Games",
      structuredData: studioStructuredData,
      headExtra:
        '<meta name="google-site-verification" content="KfsYoNDCpkQhF7QEryFJC1IH0r2B3b7TfLn7jHr0Cg0">',
    },
  ),
);

// B. Catalogue (games.html) & local game.html redirect shell
const catalogSummary = `${releases.length} ${releases.length === 1 ? "release" : "releases"} · ${experiments.length} ${experiments.length === 1 ? "experiment" : "experiments"}`;
write(
  "games.html",
  shell(
    "Games",
    `<header class="page-intro catalog-intro"><h1>The games</h1><p>Browse released titles and archived experiments, or filter by platform.</p></header>
<section class="catalog-library" aria-label="Game catalog">
  <div class="catalog-toolbar" hidden>
    <div class="filter-row">
      <div class="platform-filters" role="group" aria-label="Filter games by platform">
        <button type="button" data-platform="all" aria-pressed="true">All platforms</button>
        <button type="button" data-platform="Browser" aria-pressed="false">Browser</button>
        <button type="button" data-platform="Windows" aria-pressed="false">Windows</button>
        <button type="button" data-platform="macOS" aria-pressed="false">macOS</button>
      </div>
      <div class="type-filters" role="group" aria-label="Filter games by group">
        <button type="button" data-type="all" aria-pressed="true">All</button>
        <button type="button" data-type="releases" aria-pressed="false">Releases</button>
        <button type="button" data-type="experiments" aria-pressed="false">Experiments</button>
      </div>
    </div>
    <p class="catalog-count" role="status">${catalogSummary}</p>
  </div>
  <section class="catalog-group" data-catalog-group="releases" aria-labelledby="releases-heading">
    <div class="section-heading">
      <h2 id="releases-heading">${iiMark}Releases</h2>
      <span class="group-count">${releases.length}</span>
    </div>
    <div class="game-grid catalog-grid">${releases.map((g, i) => card(g, { eager: i < 2, heading: "h3" })).join("")}</div>
  </section>
  <section class="catalog-group section" data-catalog-group="experiments" aria-labelledby="experiments-heading">
    <div class="section-heading">
      <h2 id="experiments-heading">${iiMark}Earlier experiments</h2>
      <span class="group-count">${experiments.length}</span>
    </div>
    <div class="game-grid archive-grid">${experiments.map((g) => card(g, { heading: "h3" })).join("")}</div>
  </section>
  <div class="catalog-empty notice" hidden>
    <p>No games match those filters.</p>
    <button type="button" class="button button-secondary" data-catalog-reset>Reset filters</button>
  </div>
</section>`,
    "Games",
    "./",
    {
      canonicalPath: "/games",
      title: "Games — II Games Studio",
      description:
        "Browse released games and earlier experiments from II Games Studio. Filter by Browser, Windows, or macOS.",
      image: "assets/optimized/ii-games-social.jpg",
      imageAlt: "II Games Studio — Intelligent and Immersive Games",
    },
  ),
);

write(
  "game.html",
  shell(
    "Games",
    `<header class="page-intro"><h1>The games</h1><p>Choose a game for screenshots and play links.</p></header><div class="game-grid">${releases.map((g) => card(g, { heading: "h2" })).join("")}</div>`,
    "Games",
    "./",
    {
      canonicalPath: "/games",
      title: "Games — II Games Studio",
      description:
        "Browse released games and earlier experiments from II Games Studio. Filter by Browser, Windows, or macOS.",
      image: "assets/optimized/ii-games-social.jpg",
      imageAlt: "II Games Studio — Intelligent and Immersive Games",
      noIndex: true,
    },
  ),
);

// C. Game detail pages
function renderControls(game) {
  if (!game.controls?.length) return "";
  const rows = game.controls
    .map(
      ([action, keys]) =>
        `<tr><th scope="row">${escape(action)}</th><td>${keys
          .split(/\s*\/\s*|\s+(?=[A-Z]\b)/)
          .map((k) => `<kbd>${escape(k.trim())}</kbd>`)
          .join(" ")}</td></tr>`,
    )
    .join("");
  return `<section class="controls-section section" aria-labelledby="controls-title"><details class="controls-panel" open><summary id="controls-title">${iiMark}Controls</summary><div class="controls-body"><table class="controls-table"><tbody>${rows}</tbody></table>${game.controlsNote ? `<p class="controls-note">${escape(game.controlsNote)}</p>` : ""}</div></details></section>`;
}

function cubeShowcase(game) {
  if (game.slug !== "CubeGame") return "";
  return `<section class="mechanic-showcase section" aria-labelledby="mechanic-title"><div class="section-heading"><h2 id="mechanic-title">${iiMark}Flags, charges and bosses</h2></div><div class="mechanic-grid"><figure>${image("../assets/optimized/CubeGame-cover.jpg", "Checkered respawn flag placed beside the purple house and pink hazard", false, "(max-width: 760px) 92vw, 380px")}<figcaption><strong>Respawn flag</strong> — Place a flag before a risky jump to choose where you return after hitting lava. Without one, you lose health and return to the start.</figcaption></figure><figure>${image("../assets/optimized/CubeGame-shot-3.jpg", "CubeGame battery HUD showing lightning bolt charge next to vertical laser", false, "(max-width: 760px) 92vw, 380px")}<figcaption><strong>Battery charges</strong> — Electrical platforms let you cross tough sections at the cost of one battery charge. Buy more charges at the shop.</figcaption></figure><figure>${image("../assets/optimized/CubeGame-shot-6.jpg", "CubeGame boss encounter with glowing eyes and coin shop icon", false, "(max-width: 760px) 92vw, 380px")}<figcaption><strong>Boss encounters</strong> — Save your flag and charges for boss arenas where mistakes cost the most ground.</figcaption></figure></div></section>`;
}

function pickRelated(game) {
  const chosen = [];
  const seen = new Set([game.slug]);
  for (const slug of game.related || []) {
    const match = visibleCatalog.find((g) => g.slug === slug && !seen.has(g.slug));
    if (match) {
      chosen.push(match);
      seen.add(match.slug);
    }
  }
  for (const fallback of [...releases, ...experiments]) {
    if (chosen.length >= 2) break;
    if (!seen.has(fallback.slug)) {
      chosen.push(fallback);
      seen.add(fallback.slug);
    }
  }
  return chosen.slice(0, 3);
}

for (const game of catalog) {
  const oldFile = `games/${game.slug.toLowerCase()}.html`;
  let details = game.details || "";
  if (game.controls?.length) {
    // Remove duplicate inline Controls section when structured keycaps render separately.
    details = details.replace(/<h2>Controls<\/h2>[\s\S]*?(?=<h2>|$)/i, "");
  }
  const accent = game.color || "#54e6ff";
  const hasMultipleWindowsStores =
    (game.links || []).length >= 2 &&
    !game.platforms.includes("Browser") &&
    game.platforms.includes("Windows");
  const downloadLead =
    game.downloadNote ||
    (hasMultipleWindowsStores
      ? "Choose a store below."
      : game.platforms.includes("Browser")
        ? "Play in your browser or download from a listed store."
        : "Download from the verified store page below.");

  const actions = (game.links || [])
    .map(
      (link, i) =>
        `<a class="button${i ? " button-secondary" : ""}" href="${escape(link.url)}">${escape(link.label)} ${externalArrow}</a>`,
    )
    .join("");

  const shotCount = game.screenshots?.length || 0;
  let media = shotCount
    ? `<section class="screenshots section" aria-labelledby="screenshots-title"><div class="section-heading"><h2 id="screenshots-title">${iiMark}Screenshots</h2><span class="group-count">${shotCount}</span></div><div class="screenshot-grid${shotCount % 2 === 1 ? " is-odd" : ""}" data-gallery>${game.screenshots.map((src, i) => `<a data-gallery-item href="../${src}" aria-label="Open ${escape(game.title)} screenshot ${i + 1}">${image("../" + src, `${game.title} screenshot ${i + 1}`)}</a>`).join("")}</div></section><dialog class="lightbox-dialog" id="gallery-lightbox" aria-label="${escape(game.title)} screenshot viewer"><div class="lightbox-head"><output class="lightbox-count" aria-live="polite"></output><div class="lightbox-controls"><button type="button" class="icon-button lightbox-prev" aria-label="Previous screenshot"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 12H5m6 6-6-6 6-6"/></svg></button><button type="button" class="icon-button lightbox-next" aria-label="Next screenshot"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button><button type="button" class="icon-button lightbox-close" aria-label="Close screenshot viewer"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div></div><figure><img alt=""><figcaption class="lightbox-caption"></figcaption></figure></dialog>`
    : "";

  if (game.trailer) {
    media =
      `<section class="section"><h2>${iiMark}Trailer</h2><video class="game-trailer" controls preload="none" poster="../${escape(game.cover)}" aria-label="${escape(game.title)} trailer"><source src="../${escape(game.trailer)}" type="video/mp4"><a href="../${escape(game.trailer)}">Download the trailer</a></video></section>` +
      media;
  }

  const relatedGames = pickRelated(game);
  const moreSection = !game.hidden
    ? `<section class="more-games section" aria-labelledby="more-games-title"><div class="section-heading"><h2 id="more-games-title">${iiMark}More from the studio</h2><a class="text-link" href="../games">All games ${arrow}</a></div><div class="game-grid related-games-grid">${relatedGames.map((g) => card(g, { prefix: "../", heading: "h3", badge: g.archive ? `Earlier experiment · ${g.genre}` : g.genre })).join("")}</div></section>`
    : `<section class="more-games section"><div class="section-heading"><h2>More from the studio</h2><a class="button button-secondary" href="../games">Browse all games</a></div></section>`;

  const canonicalPath = `/games/${game.slug.toLowerCase()}`;
  const gameDescription =
    game.hidden || game.archive
      ? `${game.title} is an archived project from II Games Studio. Play this earlier experiment or browse the studio’s current game selection.`
      : `${game.summary} ${game.genre} game${game.platforms.length ? ` for ${game.platforms.join(", ")}` : ""}.`;
  const gameStructuredData = !game.hidden
    ? {
        "@context": "https://schema.org",
        "@type": "VideoGame",
        name: game.title,
        description: game.summary,
        image: game.cover ? absoluteUrl(game.cover) : undefined,
        url: absoluteUrl(canonicalPath),
        genre: game.genre,
        gamePlatform: game.platforms,
        publisher: { "@id": `${siteOrigin}/#organization` },
        inLanguage: "en",
      }
    : undefined;

  const stageImage =
    game.slug === "CubeGame"
      ? "assets/optimized/CubeGame-shot-1.jpg"
      : game.cover;
  const controlsMarkup = renderControls(game);
  const infoMarkup =
    details && controlsMarkup
      ? `<div class="detail-info-grid section"><section class="game-details">${details}</section>${controlsMarkup}</div>`
      : `${details ? `<section class="game-details section">${details}</section>` : ""}${controlsMarkup}`;

  write(
    oldFile,
    shell(
      game.title,
      `<article class="game-detail" style="--game-accent: ${escape(accent)}">
  <a class="back-link" href="../games">${arrow} Back to games</a>
  <header class="game-intro">
    <div>
      <h1>${escape(game.title)}</h1>
      <p class="game-hook">${escape(game.hook || game.summary)}</p>
      ${game.hook ? `<p class="game-subhook">${escape(game.summary)}</p>` : ""}
    </div>
    <div class="game-facts"><span>${escape(game.genre)}</span><span>${escape(game.platforms.length ? game.platforms.join(" / ") : "Archive")}</span>${game.status ? `<span>${escape(game.status)}</span>` : ""}</div>
  </header>
  ${game.hidden ? '<p class="notice">This is an archived, hidden project page.</p>' : ""}
  <section class="game-stage">
    <div class="stage-media">${stageImage ? image("../" + stageImage, game.title + " gameplay", true, "(max-width: 960px) 94vw, 760px") : `<div class="type-cover"><span>${escape(game.title)}</span></div>`}</div>
    <div class="download-panel">
      <h2>Play ${escape(game.title)}</h2>
      <p>${escape(downloadLead)}</p>
      <div class="actions">${actions || "<p>No public download is available on this page.</p>"}</div>
      ${game.date ? `<p class="game-meta">Released ${escape(game.date)}</p>` : ""}
    </div>
  </section>
  ${cubeShowcase(game)}
  ${infoMarkup}
  ${media}
  ${gameCredits(game)}
  ${moreSection}
  ${gameCopyright}
</article>`,
      "Games",
      "../",
      {
        canonicalPath,
        title: `Play ${game.title} | II Games Studio`,
        description: gameDescription,
        image: game.cover,
        imageAlt: `${game.title} game cover art`,
        noIndex: Boolean(game.hidden),
        structuredData: gameStructuredData,
      },
    ),
  );
}

// D. About page
const annotatedExamples = [
  [
    "CubeGame",
    "assets/optimized/CubeGame-cover.jpg",
    "CubeGame: checkered respawn flag beside the glowing player cube and pink laser hazard",
    "A checkpoint you place yourself changes how much risk you take before every jump.",
    "",
  ],
  [
    "SCP 173 Simulator",
    "assets/optimized/SCP173Simulator-shot-2.jpg",
    "SCP 173 Simulator: overlooking a Class-D prisoner beside a containment door",
    "Sightlines invert the horror loop: being seen stops you, so every doorway becomes a trap or a timing problem.",
    "",
  ],
  [
    "Slowly Strange",
    "assets/optimized/SlowlyStrange-hallway-eyes.jpg",
    "Slowly Strange: Day 8 task checklist beside a darkening red hallway with a watching eye",
    "An ordinary chore list beside a shifting hallway turns routine movement into anticipation.",
    "focal-left",
  ],
];
const exampleSlugMap = {
  CubeGame: "cubegame",
  "SCP 173 Simulator": "scp173simulator",
  "Slowly Strange": "slowlystrange",
};

write(
  "about.html",
  shell(
    "About",
    `<header class="page-intro">
  <h1>About II Games Studio</h1>
  <p>Founded in 2020 by Iliya Soleimani, II Games Studio builds independent games around a clear rule and a memorable atmosphere.</p>
</header>
<section class="name-meaning section" aria-labelledby="name-meaning-title">
  <h2 id="name-meaning-title">${iiMark}What does II Games mean?</h2>
  <p class="meaning-lead">II Games stands for Intelligent and Immersive Games. In CubeGame, you decide where a mistake sends you back. In Slowly Strange, an ordinary walk down a hallway gives you a reason to hesitate.</p>
  <div class="meaning-pillars">
    <div>
      <h3>Intelligent</h3>
      <p>A player decision that changes how you play — like where to place a respawn flag or when to spend a battery charge in <a href="./games/cubegame">CubeGame</a>.</p>
    </div>
    <div>
      <h3>Immersive</h3>
      <p>An environment that changes how you behave — like reading guard sightlines in <a href="./games/scp173simulator">SCP 173 Simulator</a> or hesitating in the shifting hallway of <a href="./games/slowlystrange">Slowly Strange</a>.</p>
    </div>
  </div>
</section>
<section class="section art-section" aria-labelledby="examples-title">
  <div class="section-heading">
    <h2 id="examples-title">${iiMark}Design choices in the games</h2>
    <a class="text-link" href="./games">All games ${arrow}</a>
  </div>
  <div class="studio-art-grid examples-grid">
    ${annotatedExamples
      .map(
        ([title, src, alt, caption, imgClass]) =>
          `<figure><a href="./games/${exampleSlugMap[title]}">${image("./" + src, alt, false, "(max-width: 760px) 92vw, 390px", imgClass)}</a><figcaption><strong><a href="./games/${exampleSlugMap[title]}">${escape(title)}</a></strong> — ${escape(caption)}</figcaption></figure>`,
      )
      .join("")}
  </div>
</section>
<section class="studio-note">
  <h2>How we make games</h2>
  <div>
    <p>II Games Studio works primarily in Unity, with Unreal Engine for selected projects and Blender for 3D models. Earlier prototypes and course projects remain playable in the <a href="./games">game catalog</a>.</p>
    <p>Iliya Soleimani founded the studio in 2020. Collaborators and external contributors are credited on the games they worked on — including Radin Nasiri (programming and game design on <a href="./games/cubegame">CubeGame</a>), playtesters listed on CubeGame’s page, and Reddit user u/mh06941 for the <a href="./games/slowlystrange">Slowly Strange</a> idea.</p>
  </div>
</section>
<section class="studio-note">
  <h2>Press, report, and contact</h2>
  <div>
    <p>Need logos, studio facts, or original-resolution screenshots? Visit the <a href="./press">press kit</a>${hasAnnualReport ? `, or read the <a href="./${annualReportPath}">2026 Annual Report (PDF)</a>` : ""}.</p>
    <p>For updates by email, read the <a href="./newsletter">newsletter on Substack</a>. For support, licensing, or press inquiries, email <a href="mailto:${contactEmail}">${contactEmail}</a>.</p>
  </div>
</section>`,
    "About",
    "./",
    {
      canonicalPath: "/about",
      title: "About — II Games Studio",
      description:
        "II Games stands for Intelligent and Immersive Games. Founded in 2020 by Iliya Soleimani, the studio builds mechanics-driven platformers and atmospheric horror.",
    },
  ),
);

// E. Newsletter
write(
  "newsletter.html",
  shell(
    "Newsletter",
    `
<header class="page-intro"><h1>The II Games Studio newsletter</h1><p>Read posts from II Games Studio on Substack and subscribe to receive future updates by email.</p><div><a class="button" href="${substackUrl}">Read and subscribe on Substack ${externalArrow}</a></div></header>
<section class="studio-note"><h2>Stay in touch</h2><div><p>Subscriptions are handled directly on Substack under Substack’s privacy terms. This site does not collect email addresses.</p><p>For release notes and studio updates on this site, visit <a href="./news">studio news</a>. Ready to play? <a href="./games">Browse the games</a>.</p></div></section>`,
    "Newsletter",
    "./",
    {
      canonicalPath: "/newsletter",
      title: "Newsletter — II Games Studio",
      description:
        "Read the II Games Studio newsletter on Substack. Subscribe to receive future posts by email, or browse studio news and games on the website.",
    },
  ),
);

// F. Press kit (downloadable ZIP archive & logos untouched)
const pressKitBytes = fs.statSync(
  path.join(root, "assets/press-kit/ii-games-studio-press-kit.zip"),
).size;
write(
  "press.html",
  shell(
    "Press kit",
    `
<header class="page-intro"><h1>II Games Studio Press kit</h1><p>Studio facts and original-resolution game media for journalists and content creators.</p><div><a class="button" href="./assets/press-kit/ii-games-studio-press-kit.zip" download>Download press kit · ${Math.ceil(pressKitBytes / 1048576)} MB</a><p class="press-download-note">ZIP · Transparent logos, fact sheet, screenshots, and video.</p></div></header>
<section class="studio-note"><h2>Studio facts</h2><div><dl class="press-facts"><div><dt>Name</dt><dd>II Games Studio (II Games)</dd></div><div><dt>Meaning</dt><dd>Intelligent and Immersive Games</dd></div><div><dt>Founded</dt><dd>2020</dd></div><div><dt>Founder</dt><dd>Iliya Soleimani</dd></div><div><dt>Focus</dt><dd>Mechanics-driven platformers and atmospheric horror</dd></div><div><dt>Website</dt><dd><a href="https://iigames.github.io/">iigames.github.io</a></dd></div><div><dt>Location</dt><dd>Iran</dd></div><div><dt>Contact</dt><dd><a href="mailto:${contactEmail}">${contactEmail}</a></dd></div></dl><p>II Games stands for Intelligent and Immersive Games. Founded in 2020, the studio builds around clear player decisions and atmospheric worlds.</p><a class="text-link" href="./assets/press-kit/studio-fact-sheet.txt" download>Download the fact sheet</a></div></section>
<section class="section"><div class="section-heading"><h2>${iiMark}Studio logos</h2><p>Transparent PNGs for light and dark backgrounds.</p></div><div class="press-logos"><a href="./assets/press-kit/logos/ii-games-wordmark-white-transparent.png" download><div class="logo-preview"><img src="./assets/press-kit/logos/ii-games-wordmark-white-transparent.png" alt="II Games white wordmark" width="1920" height="1080" loading="lazy"></div><span>White wordmark · PNG</span></a><a href="./assets/press-kit/logos/ii-games-wordmark-black-transparent.png" download><div class="logo-preview logo-preview-light"><img src="./assets/press-kit/logos/ii-games-wordmark-black-transparent.png" alt="II Games black wordmark" width="1920" height="1080" loading="lazy"></div><span>Black wordmark · PNG</span></a></div><p>The ZIP also includes transparent symbol logos and the supplied studio logo variants.</p></section>
<section class="studio-note"><h2>Game media</h2><div><p>The ZIP contains original-resolution screenshots for ${visibleCatalog.map((g) => escape(g.title)).join(", ")}.</p><p>Video includes the CubeGame and CubeGame Alpha trailers, plus a Slowly Strange gameplay clip. Screenshots retain their source resolution; no images have been upscaled.</p><p>For platform links and individual game credits, visit the <a href="./games">game catalog</a>. Please credit II Games Studio when using these materials in coverage.</p></div></section>`,
    "Press kit",
    "./",
    {
      canonicalPath: "/press",
      title: "Press kit — II Games Studio",
      description:
        "Download the II Games Studio press kit: transparent logos, fact sheet, screenshots, and trailers. II Games stands for Intelligent and Immersive Games.",
    },
  ),
);

// G. Add-Ons & Assets
for (const [file, title, word] of [
  ["addons.html", "Add-Ons", "add-ons"],
  ["assets.html", "Assets", "assets"],
]) {
  const seo =
    title === "Add-Ons"
      ? {
          canonicalPath: "/addons",
          title: "Game add-ons — II Games Studio",
          description:
            "Find add-ons and extras for II Games Studio projects. This page will list published add-ons; playable games are available in the catalog.",
        }
      : {
          canonicalPath: "/assets",
          title: "Game assets — II Games Studio",
          description:
            "Find game assets from II Games Studio. This page will list published resources; the game catalog has playable releases and prototypes.",
        };
  write(
    file,
    shell(
      title,
      `<header class="page-intro"><h1>${title}</h1><p>Resources from II Games Studio.</p></header><section class="empty-state"><div><h2>No published ${word} yet</h2><p>Published ${word} will appear here. Visit the game catalog for playable releases and earlier experiments.</p><a class="button" href="./games">Browse games ${arrow}</a></div><a class="empty-art" href="./games/cubegame" aria-label="Explore CubeGame">${image("./" + cube.cover, "CubeGame gameplay")}</a></section>`,
      title,
      "./",
      seo,
    ),
  );
}

// H. News archive & article pages
for (const post of news) {
  const canonicalPath = "/news/" + post.slug;
  write(
    "news/" + post.slug + ".html",
    shell(post.title, newsArticle(post, news), "News", "../", {
      canonicalPath,
      title: post.title + " — II Games Studio",
      description: post.summary,
      type: "article",
      image: post.cover.image,
      imageAlt: post.cover.alt,
      headExtra:
        '<meta property="article:published_time" content="' +
        post.date +
        'T00:00:00Z">',
      structuredData: {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: post.title,
        description: post.summary,
        datePublished: post.date,
        author: { "@type": "Organization", name: post.author },
        publisher: {
          "@type": "Organization",
          name: "II Games Studio",
          url: siteOrigin,
        },
        mainEntityOfPage: absoluteUrl(canonicalPath),
        articleSection: post.categoryLabel,
        image: absoluteUrl(
          post.cover.image || "assets/optimized/ii-games-logo.png",
        ),
      },
    }),
  );
}

write(
  "news.html",
  shell("News", newsIndex(news), "News", "./", {
    canonicalPath: "/news",
    title: "News — II Games Studio",
    description:
      "Release news and development notes from II Games Studio. Read about the mechanics behind the games and browse the studio archive.",
  }),
);

// I. Legacy teaser route & legal pages
write(
  "teaser.html",
  shell(
    "Teaser",
    `<header class="page-intro"><h1>Play SCP 173 Simulator</h1><p>Control SCP-173 inside a containment facility. The game page has downloads and gameplay details.</p><a class="button" href="./games/scp173simulator">View SCP 173 Simulator</a></header>`,
    undefined,
    "./",
    {
      canonicalPath: "/teaser",
      title: "SCP 173 Simulator teaser — II Games Studio",
      description:
        "See the SCP 173 Simulator teaser and visit its game page for details and downloads.",
      image: catalog.find((g) => g.slug === "SCP173Simulator").cover,
      imageAlt: "SCP 173 Simulator cover art",
      noIndex: true,
    },
  ),
);

for (const page of legalPages) {
  write(
    page.route + ".html",
    shell(page.title, page.body, "Legal", "./", {
      canonicalPath: "/" + page.route,
      title: page.title + " — II Games Studio",
      description: page.description,
    }),
  );
}

// J. Sitemap & robots.txt (hidden records excluded!)
const sitemapPaths = [
  "/",
  "/games",
  "/about",
  "/press",
  "/addons",
  "/assets",
  "/news",
  "/newsletter",
  ...legalPages.map((page) => "/" + page.route),
  ...news.map((post) => `/news/${post.slug}`),
  ...visibleCatalog.map((game) => `/games/${game.slug.toLowerCase()}`),
];
const xmlEscape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
const sitemapDate = "2027-01-01";
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map((route) => `  <url>\n    <loc>${xmlEscape(absoluteUrl(route))}</loc>\n    <lastmod>${sitemapDate}</lastmod>\n  </url>`).join("\n")}\n</urlset>\n`,
);
write(
  "robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`,
);
console.log(
  `Built home, catalog (${releases.length} releases, ${experiments.length} experiments), ${catalog.length} game pages, ${news.length} news pages, and studio pages.`,
);
