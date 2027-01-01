import fs from 'node:fs';
import {categories,escapeHtml as e} from './news.mjs';
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const dateLabel=date=>new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
export const articleDate=post=>`<time datetime="${post.date}">${dateLabel(post.date)}</time>`;

const annualReportPdf='reports/ii-games-2026-annual-report.pdf';
const coverArtOverlay=(slug,prefix)=>{
  if(slug==='2026-annual-report') {
    return `<div class="cover-editorial cover-report" aria-hidden="true"><img class="cover-mark" src="${prefix}assets/optimized/ii-games-logo.png" alt="" width="230" height="70" loading="lazy" decoding="async"><span class="cover-year">2026</span><span class="cover-sub">Annual Report · 2020–2026</span></div>`;
  }
  if(slug==='join-our-discord-server') {
    return `<div class="cover-editorial cover-discord" aria-hidden="true"><svg class="cover-glyph" viewBox="0 0 120 72" fill="none"><rect x="10" y="10" width="58" height="36" rx="6" stroke="currentColor" stroke-width="2.5"/><path d="M24 46v12l14-12" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><rect x="52" y="24" width="58" height="34" rx="6" fill="rgba(255,255,255,0.12)" stroke="currentColor" stroke-width="2.5"/><path d="M22 24h34M22 34h22M66 37h30M66 47h18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg><span># community</span></div>`;
  }
  if(slug==='a-new-home-for-news') {
    return `<div class="cover-editorial cover-dispatch" aria-hidden="true"><svg class="cover-glyph" viewBox="0 0 120 72" fill="none"><rect x="14" y="8" width="92" height="56" rx="4" stroke="currentColor" stroke-width="2.5"/><path d="M26 22h32M26 32h68M26 42h44M26 52h52" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><rect x="68" y="18" width="26" height="10" rx="2" fill="rgba(255,255,255,0.22)"/></svg><span>iigames.github.io/news</span></div>`;
  }
  if(slug==='1') {
    return `<div class="cover-editorial cover-notes" aria-hidden="true"><span class="cover-ii-bars"><i></i><i></i></span><svg class="cover-glyph" viewBox="0 0 120 72" fill="none"><path d="M22 52h26v-18h24v-16h26" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="34" r="4" fill="currentColor"/><path d="M72 18V6l11 5-11 5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Field notes</span></div>`;
  }
  return '';
};

export function newsCover(post,prefix,{eager=false,article=false}={}) {
  const cover=post.cover;
  if(cover.gradient) {
    return `<div class="news-cover gradient-cover gradient-${cover.gradient}${article?' article-cover':''}" aria-hidden="true">${coverArtOverlay(post.slug,prefix)}</div>`;
  }
  const small=cover.image.replace(/\.jpg$/,'-small.jpg');
  const responsive=small!==cover.image && fs.existsSync(new URL('../'+small,import.meta.url))
    ? ' srcset="'+prefix+e(small)+' 640w, '+prefix+e(cover.image)+' 1440w" sizes="'+(article?'(max-width: 1050px) 92vw, 960px':'(max-width: 760px) 92vw, (max-width: 1050px) 46vw, 31vw')+'"' : '';
  return `<div class="news-cover${article?' article-cover':''}"><img src="${prefix}${e(cover.image)}" alt="${e(cover.alt)}"${responsive} width="1280" height="720" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async"></div>`;
}
export function newsCard(post,prefix,heading='h2',eager=false) {
  return `<article class="news-card" data-category="${post.category}" data-date="${post.date}"><a href="${prefix}news/${post.slug}">${newsCover(post,prefix,{eager})}<${heading}>${e(post.title)}</${heading}><div class="news-card-meta"><span>${e(post.categoryLabel)}</span>${articleDate(post)}</div></a></article>`;
}
export function newsIndex(posts) {
  return `<header class="news-intro"><h1>News</h1><p>Game releases, development notes, and updates from II Games Studio.</p></header><section class="news-library" aria-label="News archive"><div class="news-toolbar" hidden><div class="news-categories" role="group" aria-label="Filter news by category"><button type="button" data-news-category="all" aria-pressed="true">All</button>${categories.map(c=>`<button type="button" data-news-category="${c.id}" aria-pressed="false">${c.label}</button>`).join('')}</div><label class="news-sort">Sort <select id="news-sort"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label></div><p class="news-result-count" role="status" aria-live="polite" hidden>${posts.length} articles</p><div class="news-grid">${posts.map((p,i)=>newsCard(p,'./','h2',i<3)).join('')}</div><p class="news-empty" hidden>No articles in this category yet. <button type="button" class="text-button" data-news-reset>Show all news</button></p></section>`;
}
export function newsArticle(post,posts) {
  const related=posts.filter(p=>p.slug!==post.slug).sort((a,b)=>Number(b.category===post.category)-Number(a.category===post.category)||b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug)).slice(0,3);
  const isAnnualReport=post.slug==='2026-annual-report' && fs.existsSync(new URL('../'+annualReportPdf,import.meta.url));
  const showReadTime=(post.wordCount ?? 200) >= 120;
  const pdfCta=isAnnualReport
    ? `<div class="article-pdf-cta"><a class="button" href="../${annualReportPdf}">Read the 2026 report (PDF) ${arrow}</a></div>`
    : '';
  return `<article class="news-article"><a class="back-link" href="../news">${arrow} All news</a><header class="article-heading"><div class="article-meta">${articleDate(post)}<a href="../news?category=${post.category}">${e(post.categoryLabel)}</a></div><h1>${e(post.title)}</h1><p class="article-summary">${e(post.summary)}</p></header>${pdfCta}<div class="article-tools">${showReadTime?`<span>${post.readingMinutes} min read</span>`:`<span class="article-tools-label">${e(post.categoryLabel)}</span>`}<div class="share-tools" hidden><button type="button" class="copy-link"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m10 13 4-4m-6 6-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 2 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/></svg>Copy link</button><span class="share-status" role="status" aria-live="polite"></span></div><label class="share-fallback" hidden>Article link <input type="text" readonly aria-label="Article link"></label></div>${newsCover(post,'../',{eager:true,article:true})}<div class="article-body">${post.html}</div><footer class="article-author"><div><span>Written by</span><p>${e(post.author)}</p></div><a href="../news?category=${post.category}">${e(post.categoryLabel)} ${arrow}</a></footer></article>${related.length?`<section class="related-news" aria-labelledby="related-title"><div class="section-heading"><h2 id="related-title"><span class="ii-mark" aria-hidden="true"></span>Keep reading</h2><a class="text-link" href="../news">All news ${arrow}</a></div><div class="news-grid">${related.map(p=>newsCard(p,'../','h3')).join('')}</div></section>`:''}`;
}
