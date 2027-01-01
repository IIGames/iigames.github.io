async page => {
  const failures = [], errors = [];
  const context = await page.context().browser().newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference' });
  const p = await context.newPage();
  p.on('pageerror', e => errors.push(e.message));
  const check = (cond, msg) => { if (!cond) failures.push(msg); };
  const ready = () => p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
  });

  // Homepage checks
  await p.goto('http://127.0.0.1:4173/');
  await ready();
  const hero = await p.locator('.studio-hero').boundingBox();
  check(hero && hero.y < 200, 'Hero must appear in the first screen');
  check(await p.locator('.report-banner').count() === 0, 'Permanent report banner must be removed');
  check(await p.locator('video[data-hero-video]').count() === 0, 'Old hidden-clip hero video must be removed');
  check((await p.textContent('body')).includes('Intelligent and Immersive Games'), 'Exact name expansion missing on homepage');
  check(await p.locator('.featured-release a[href="https://iigamesofficial.itch.io/scp-173-simulator"]').count() >= 1, 'Featured SCP 173 verified store link missing');
  check(await p.locator('.home-picks .game-card').count() === 3, 'Three playable ideas row must show 3 games');
  check(await p.locator('.home-news .news-card').count() === 3, 'From the studio must show 3 news items');

  // Desktop disclosure menu checks
  const studioBtn = p.getByRole('button', { name: 'Studio', exact: true });
  await studioBtn.click();
  check(await studioBtn.getAttribute('aria-expanded') === 'true', 'Studio menu did not expand');
  await p.keyboard.press('Escape');
  check(await studioBtn.getAttribute('aria-expanded') === 'false', 'Escape did not close Studio menu');

  // Watch gameplay dialog check
  await p.getByRole('button', { name: 'Watch gameplay' }).click();
  check(await p.locator('#gameplay-dialog').evaluate(d => d.open), 'Gameplay dialog did not open');
  await p.keyboard.press('Escape');
  check(!await p.locator('#gameplay-dialog').evaluate(d => d.open), 'Escape did not close gameplay dialog');

  // Light theme toggle check
  await p.locator('[data-theme-toggle]').click();
  check(await p.evaluate(() => document.documentElement.dataset.theme === 'light'), 'Light theme toggle failed');
  await p.locator('[data-theme-toggle]').click();
  check(await p.evaluate(() => document.documentElement.dataset.theme === 'dark'), 'Dark theme toggle failed');

  // Responsive & 200% text checks across key routes
  const routes = ['/', '/games', '/about', '/press', '/newsletter', '/news', '/assets', '/addons', '/games/cubegame', '/games/scp173simulator', '/games/nomansland', '/news/2026-annual-report', '/news/1'];
  for (const route of routes) {
    await p.goto('http://127.0.0.1:4173' + route);
    await ready();
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await p.setViewportSize({ width, height: 900 });
      await p.waitForTimeout(80);
      const s = await p.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        broken: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src),
      }));
      if (s.overflow || s.broken.length) failures.push({ route, width, ...s });
    }
    await p.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [320, 768, 1440]) {
      await p.setViewportSize({ width, height: 900 });
      await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)) failures.push({ route, width, text: '200%', overflow: true });
      await p.evaluate(() => { document.documentElement.style.fontSize = ''; });
    }
    await p.emulateMedia({ reducedMotion: 'no-preference' });
  }

  // Catalogue counts & URL persistence (All = 8, Browser = 3, Windows = 8, macOS = 2)
  await p.setViewportSize({ width: 1440, height: 1000 });
  await p.goto('http://127.0.0.1:4173/games');
  const counts = {};
  for (const [label, expectedTotal] of [['All platforms', 8], ['Browser', 3], ['Windows', 8], ['macOS', 2]]) {
    await p.getByRole('button', { name: label, exact: true }).click();
    counts[label] = await p.locator('.catalog-count').textContent();
    const visible = await p.locator('.catalog-library .game-card:not([hidden])').count();
    check(visible === expectedTotal, `${label} expected ${expectedTotal} visible cards, got ${visible}`);
  }
  check(p.url().includes('platform=macOS'), 'URL did not persist macOS filter');
  check(await p.locator('[data-catalog-group="releases"]').isHidden(), 'Releases group must hide when macOS filter matches only experiments');
  await p.reload();
  check(await p.locator('.catalog-library .game-card:not([hidden])').count() === 2, 'Reload did not preserve macOS filter');
  await p.getByRole('button', { name: 'Releases', exact: true }).click();
  check(await p.locator('.catalog-empty').isVisible(), 'Empty state missing for macOS + Releases');
  await p.locator('[data-catalog-reset]').click();
  check(await p.locator('.catalog-library .game-card:not([hidden])').count() === 8, 'Reset did not restore all 8 visible games');

  // CubeGame detail & lightbox
  await p.goto('http://127.0.0.1:4173/games/cubegame');
  await ready();
  check(await p.locator('.controls-table kbd').count() >= 5, 'Structured keyboard keycaps missing on CubeGame');
  check(await p.locator('.related-games-grid .game-card').count() >= 2, 'Related games missing on CubeGame');
  await p.locator('[data-gallery-item]').first().click();
  check(await p.locator('#gallery-lightbox').evaluate(d => d.open), 'Lightbox did not open');
  await p.keyboard.press('ArrowRight');
  check((await p.locator('.lightbox-count').textContent()).startsWith('2 /'), 'Lightbox ArrowRight failed');
  await p.keyboard.press('Escape');
  check(!await p.locator('#gallery-lightbox').evaluate(d => d.open), 'Lightbox Escape failed');

  // Mobile drawer
  await p.setViewportSize({ width: 375, height: 812 });
  await p.locator('.nav-toggle').click();
  check(await p.locator('.nav-toggle').getAttribute('aria-expanded') === 'true', 'Menu open failed');
  await p.keyboard.press('Escape');
  check(await p.locator('.nav-toggle').getAttribute('aria-expanded') === 'false', 'Menu Escape failed');

  // JavaScript-free fallback
  const fallback = await context.browser().newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  const f = await fallback.newPage();
  await f.goto('http://127.0.0.1:4173/');
  check(await f.locator('#site-nav').isVisible(), 'No-JS navigation hidden');
  await f.goto('http://127.0.0.1:4173/games');
  check(await f.locator('.catalog-library .game-card:visible').count() === 8, 'No-JS catalog must show all 8 public games');
  await fallback.close();
  await context.close();
  return { failures, errors, counts };
}
