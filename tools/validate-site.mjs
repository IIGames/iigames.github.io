import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {loadNews} from './news.mjs';
import {legalPages} from './legal-view.mjs';
const legalFiles=legalPages.map(page=>page.route+'.html');
const root=path.resolve(import.meta.dirname,'..');
const siteOrigin='https://iigames.github.io';
const news=loadNews(root);
const newsPages=news.map(p=>'news/'+p.slug+'.html');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'games/catalog.json'),'utf8').replace(/^\uFEFF/,''));
const pages=['index.html','games.html','game.html','about.html','press.html','newsletter.html','news.html',...newsPages,'addons.html','assets.html','teaser.html',...legalFiles,...catalog.map(g=>'games/'+g.slug.toLowerCase()+'.html')];
const outputs=[...pages,'robots.txt','sitemap.xml'];
const before=new Map(outputs.map(p=>[p,fs.readFileSync(path.join(root,p),'utf8')]));
execFileSync(process.execPath,['tools/build-site.mjs'],{cwd:root});
const publicGames=catalog.filter(g=>!g.hidden);
const expectedRoutes=['/','/games','/about','/press','/addons','/assets','/news','/newsletter',...legalPages.map(page=>'/'+page.route),...news.map(p=>'/news/'+p.slug),...publicGames.map(g=>`/games/${g.slug.toLowerCase()}`)];
const routeForPage=p=>{
 if(p==='index.html')return '/';
 if(p==='game.html')return '/games';
 if(p==='teaser.html')return '/teaser';
 return `/${p.replace(/\.html$/,'')}`;
};
const indexablePages=new Set(['index.html','games.html','about.html','press.html','newsletter.html','news.html',...newsPages,'addons.html','assets.html',...legalFiles,...publicGames.map(g=>`games/${g.slug.toLowerCase()}.html`)]);
const shouldNoIndex=p=>p==='game.html'||p==='teaser.html'||catalog.some(g=>g.hidden&&`games/${g.slug.toLowerCase()}.html`===p);
const metaContent=(html,regex)=>html.match(regex)?.[1];
for(const p of pages) {
 assert.equal(path.basename(p),path.basename(p).toLowerCase(),'Page filename must be lowercase: '+p);
 const html=fs.readFileSync(path.join(root,p),'utf8');
 assert.equal((html.match(/id="nav-panel"/g)||[]).length,1,'One shared drawer required: '+p);
 assert.ok(html.includes('class="nav-close"'),'Drawer close control missing: '+p);
 assert.ok(html.includes("<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{\"token\": \"2314680be6ba4e528932fd39c221b888\"}'></script><!-- End Cloudflare Web Analytics --></head>"),'Cloudflare analytics snippet missing in head: '+p);
 if(p==='privacy.html') {
  assert.ok(html.includes('Cloudflare Web Analytics') && html.includes('track the number of page visits'),'Privacy policy must state Cloudflare analytics tracking page visits');
 }
 for(const route of ['privacy','terms','contact']) {
  assert.ok(html.includes(`href="${p.includes('/')?'../':'./'}${route}"`),'Footer legal link missing: '+p+' -> '+route);
 }
 assert.ok(html.includes('href="mailto:iigamesofficial@gmail.com"'),'Public contact email missing: '+p);
 assert.equal(html,before.get(p),'Build is not repeatable: '+p);
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,'One primary heading required: '+p);
 const pageTitle=html.match(/<title>([^<]+)<\/title>/)?.[1];
 assert.ok(pageTitle&&pageTitle.length>=10,'Descriptive page title required: '+p);
 const description=metaContent(html,/<meta name="description" content="([^"]*)">/);
 assert.ok(description&&description.length>=50,'Descriptive meta description required: '+p);
 const canonical=metaContent(html,/<link rel="canonical" href="([^"]+)">/);
 assert.equal(canonical,siteOrigin+routeForPage(p),'Incorrect canonical URL: '+p);
 assert.equal(metaContent(html,/<meta property="og:url" content="([^"]+)">/),canonical,'Open Graph URL must match canonical URL: '+p);
 for(const [label,regex] of [
  ['Open Graph title',/<meta property="og:title" content="([^"]+)">/],
  ['Open Graph description',/<meta property="og:description" content="([^"]+)">/],
  ['Open Graph image',/<meta property="og:image" content="([^"]+)">/],
  ['Twitter title',/<meta name="twitter:title" content="([^"]+)">/],
  ['Twitter description',/<meta name="twitter:description" content="([^"]+)">/],
  ['Twitter image',/<meta name="twitter:image" content="([^"]+)">/]
 ])assert.ok(metaContent(html,regex),`${label} required: ${p}`);
 assert.equal(metaContent(html,/<meta property="og:title" content="([^"]+)">/),pageTitle,'Open Graph title must match page title: '+p);
 assert.equal(metaContent(html,/<meta name="twitter:title" content="([^"]+)">/),pageTitle,'Twitter title must match page title: '+p);
 assert.match(metaContent(html,/<meta property="og:image" content="([^"]+)">/),/^https:\/\/iigames\.github\.io\//,'Open Graph image must be absolute: '+p);
 assert.equal(metaContent(html,/<meta property="og:description" content="([^"]+)">/),description,'Open Graph description must match meta description: '+p);
 assert.equal(metaContent(html,/<meta name="twitter:description" content="([^"]+)">/),description,'Twitter description must match meta description: '+p);
 const robots=metaContent(html,/<meta name="robots" content="([^"]+)">/);
 assert.equal(robots,shouldNoIndex(p)?'noindex,follow':'index,follow','Incorrect robots indexing policy: '+p);
 const jsonLd=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
 if(p==='index.html') {
  assert.ok(jsonLd,'Organization and website structured data required on homepage');
  const data=JSON.parse(jsonLd[1]);
  assert.ok(data['@graph'].some(item=>item['@type']==='Organization'),'Organization structured data missing');
  assert.ok(data['@graph'].some(item=>item['@type']==='WebSite'),'Website structured data missing');
 }
 if(newsPages.includes(p)) {
  assert.ok(jsonLd,'Article structured data required: '+p);
  const data=JSON.parse(jsonLd[1]);
  const post=news.find(post=>'news/'+post.slug+'.html'===p);
  assert.equal(data['@type'],'NewsArticle');
  assert.equal(data.datePublished,post.date);
  assert.ok(html.includes('datetime="'+post.date+'"'),'Article date missing: '+p);
  assert.ok(html.includes('class="article-body"'),'Article body missing: '+p);
  assert.ok(html.includes('id="nav-panel"'),'Shared drawer missing: '+p);
 }
 if(p.startsWith('games/')&&!shouldNoIndex(p)) {
  assert.ok(jsonLd,'VideoGame structured data required: '+p);
  assert.equal(JSON.parse(jsonLd[1])['@type'],'VideoGame','Invalid game structured data: '+p);
 }
 if(p.startsWith('games/')) {
  assert.ok(html.includes('class="game-credits section"'),'Game credits missing: '+p);
  assert.ok(html.includes("open <strong>Credits</strong> from the game's main menu."), 'Main-menu credit direction missing: '+p);
  assert.equal((html.match(/<h2[^>]*>Credits and licensing<\/h2>/g)||[]).length,1,'Credits must be consolidated: '+p);
  assert.ok(!/<h2[^>]*>Credits<\/h2>/i.test(html),'Legacy Credits heading remains: '+p);
  assert.ok(html.includes('Copyright and contributor credits are provided in the game itself.'),'In-game copyright note missing: '+p);
 }
 for(const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if(/^(https?:|mailto:|#)/.test(url))continue;
  let target=path.resolve(root,path.dirname(p),decodeURIComponent(url.split(/[?#]/)[0]));
  if(!path.extname(target)&&fs.existsSync(target+'.html')) target+='.html';
  assert.ok(fs.existsSync(target),'Missing local target: '+p+' -> '+url);
  let cursor=root;
  for(const part of path.relative(root,target).split(path.sep).filter(Boolean)) {
    assert.ok(fs.readdirSync(cursor).includes(part),'Case mismatch: '+p+' -> '+url);
    cursor=path.join(cursor,part);
  }
 }
}
const indexedDescriptions=[...indexablePages].map(p=>metaContent(fs.readFileSync(path.join(root,p),'utf8'),/<meta name="description" content="([^"]*)">/));
assert.equal(new Set(indexedDescriptions).size,indexedDescriptions.length,'Indexable pages must have unique descriptions');
const indexableTitles=[...indexablePages].map(p=>metaContent(fs.readFileSync(path.join(root,p),'utf8'),/<title>([^<]+)<\/title>/));
assert.equal(new Set(indexableTitles).size,indexableTitles.length,'Indexable pages must have unique titles');
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const sitemapUrls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>url);
assert.deepEqual(sitemapUrls,expectedRoutes.map(route=>siteOrigin+route),'Sitemap must list exactly the canonical, discoverable routes');
const sitemapDates=[...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(([,date])=>date);
assert.equal(sitemapDates.length,sitemapUrls.length,'Every sitemap URL must have a lastmod date');
const robotsTxt=fs.readFileSync(path.join(root,'robots.txt'),'utf8');
assert.match(robotsTxt,/^User-agent: \*\nAllow: \/\nSitemap: https:\/\/iigames\.github\.io\/sitemap\.xml\n$/,'robots.txt must allow crawling and reference the sitemap');
for(const p of outputs)assert.equal(fs.readFileSync(path.join(root,p),'utf8'),before.get(p),'Build is not repeatable: '+p);
const article=fs.readFileSync(path.join(root,'news/article.html'),'utf8');
assert.ok(article.length>500,'Article content lost during build');
assert.ok(catalog.find(g=>g.slug==='CubeGame').credits.includes('Radin Nasiri'),'Original game credits lost');
assert.ok(catalog.find(g=>g.slug==='CubeGame-Alpha').trailer,'Alpha trailer missing');
assert.match(fs.readFileSync(path.join(root,'index.html'),'utf8'),/google-site-verification" content="KfsYoNDCpkQhF7QEryFJC1IH0r2B3b7TfLn7jHr0Cg0"/,'Google site verification token lost during build');
assert.match(fs.readFileSync(path.join(root,'about.html'),'utf8'),/How we make games/,'Existing about-page content lost during build');
// Regression checks for II Games wording, public counts, hidden exclusion, report PDF CTA, and store actions.
const visibleReleases=publicGames.filter(g=>!g.archive);
const visibleExperiments=publicGames.filter(g=>g.archive);
const homeHtml=fs.readFileSync(path.join(root,'index.html'),'utf8');
const gamesHtml=fs.readFileSync(path.join(root,'games.html'),'utf8');
const aboutHtml=fs.readFileSync(path.join(root,'about.html'),'utf8');
const pressHtml=fs.readFileSync(path.join(root,'press.html'),'utf8');
const reportHtml=fs.readFileSync(path.join(root,'news/2026-annual-report.html'),'utf8');
for(const [label,html] of [['index.html',homeHtml],['about.html',aboutHtml],['press.html',pressHtml]]) {
 assert.ok(html.includes('Intelligent and Immersive Games'),`Exact meaning missing on ${label}`);
}
assert.ok(gamesHtml.includes(`${visibleReleases.length} releases · ${visibleExperiments.length} experiments`),'Dynamic catalog count summary missing');
assert.ok(homeHtml.includes('https://iigamesofficial.itch.io/scp-173-simulator'),'Featured release verified store link missing on homepage');
assert.ok(reportHtml.includes('href="../reports/ii-games-2026-annual-report.pdf"'),'Annual report PDF link missing on nested article');
assert.ok(reportHtml.indexOf('Read the 2026 report (PDF)') < reportHtml.indexOf('article-cover'),'Annual report PDF CTA must appear before the article cover');
assert.ok(!homeHtml.includes('ii-games-hero.mp4'),'Hidden-clip hero video must not appear on homepage');
assert.ok(!homeHtml.includes('report-banner'),'Permanent annual-report strip must be removed from above hero');
const hiddenTitles=catalog.filter(g=>g.hidden).map(g=>g.title);
for(const title of hiddenTitles) {
 for(const [label,html] of [['index.html',homeHtml],['games.html',gamesHtml],['about.html',aboutHtml],['press.html',pressHtml],['news.html',fs.readFileSync(path.join(root,'news.html'),'utf8')]]) {
  assert.ok(!html.includes(title),`Hidden project "${title}" leaked onto ${label}`);
 }
}
assert.ok(fs.readFileSync(path.join(root,'games/cubegame.html'),'utf8').includes('You decide where you respawn.'),'CubeGame hook missing');
assert.ok(fs.readFileSync(path.join(root,'games/cubegame.html'),'utf8').includes('<kbd>F</kbd>'),'CubeGame structured keycap missing');
console.log(`PASS: ${pages.length} pages (${visibleReleases.length} releases, ${visibleExperiments.length} experiments), SEO metadata, canonical sitemap, robots policy, local link and case checks, hidden-record exclusion, repeatable build, and preserved content.`);
