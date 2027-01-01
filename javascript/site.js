document.documentElement.classList.add('js');

const local = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || location.port !== '';
if (local) {
  document.querySelectorAll('a[href]').forEach(link => {
    const raw = link.getAttribute('href') || '';
    if (/^(https?:|mailto:|#)/.test(raw) || raw.endsWith('.pdf')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.hash) return;
    if (!url.pathname.endsWith('/') && !/\.[^/]+$/.test(url.pathname)) {
      url.pathname += '.html';
      link.href = url.href;
    }
  });
}
if (/\/game\.html$/i.test(location.pathname)) {
  const slug = new URLSearchParams(location.search).get('game');
  const known = ['CubeGame', 'SlowlyStrange', 'CubeGame-Alpha', 'NightAtSchool', 'NoMansLand', 'SCP173Simulator', 'CrystalStealer', 'NeonShooterMayhem', 'StationInvasion'];
  if (slug && known.includes(slug)) location.replace(new URL(`games/${slug.toLowerCase()}${local ? '.html' : ''}`, location.href));
}

// Mobile drawer navigation with focus trap, inert background, and resize cleanup.
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');
const panel = document.querySelector('.nav-panel');
const backdrop = document.querySelector('.nav-backdrop');
const closeButton = document.querySelector('.nav-close');
const mobileMenu = matchMedia('(max-width: 760px)');
let menuOpen = false;
const backgroundState = new Map();

// Desktop disclosure dropdown menus (Studio, Resources).
const navGroups = [...document.querySelectorAll('.nav-group')];
const closeDropdowns = ({except = null, restoreFocus = false} = {}) => {
  navGroups.forEach(group => {
    if (group === except) return;
    const btn = group.querySelector('.nav-disclosure');
    const sub = group.querySelector('.nav-submenu');
    if (!btn || !sub) return;
    const wasOpen = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', 'false');
    sub.hidden = true;
    group.classList.remove('is-open');
    if (wasOpen && restoreFocus) btn.focus();
  });
};

navGroups.forEach(group => {
  const btn = group.querySelector('.nav-disclosure');
  const sub = group.querySelector('.nav-submenu');
  if (!btn || !sub) return;
  btn.hidden = false;
  btn.addEventListener('click', () => {
    if (mobileMenu.matches) return;
    const open = btn.getAttribute('aria-expanded') === 'true';
    closeDropdowns({except: group});
    btn.setAttribute('aria-expanded', String(!open));
    sub.hidden = open;
    group.classList.toggle('is-open', !open);
  });
  group.addEventListener('keydown', event => {
    if (mobileMenu.matches) return;
    if (event.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      closeDropdowns({restoreFocus: true});
    }
  });
  group.addEventListener('focusout', event => {
    if (mobileMenu.matches) return;
    if (!group.contains(event.relatedTarget)) {
      btn.setAttribute('aria-expanded', 'false');
      sub.hidden = true;
      group.classList.remove('is-open');
    }
  });
});

document.addEventListener('click', event => {
  if (mobileMenu.matches) return;
  if (!event.target.closest('.nav-group')) closeDropdowns();
});

function closeMenu({restoreFocus = true} = {}) {
  if (!panel) return;
  const wasOpen = menuOpen;
  menuOpen = false;
  document.documentElement.classList.remove('menu-open');
  panel.classList.remove('is-open');
  nav.classList.remove('is-open');
  panel.removeAttribute('role');
  panel.removeAttribute('aria-modal');
  panel.removeAttribute('aria-label');
  panel.inert = mobileMenu.matches;
  backdrop.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  backgroundState.forEach((inert, element) => { element.inert = inert; });
  backgroundState.clear();
  if (wasOpen && restoreFocus && mobileMenu.matches) toggle.focus();
}

function openMenu() {
  if (!mobileMenu.matches || !panel) return;
  menuOpen = true;
  panel.inert = false;
  panel.classList.add('is-open');
  nav.classList.add('is-open');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', 'Site menu');
  toggle.setAttribute('aria-expanded', 'true');
  backdrop.hidden = false;
  document.documentElement.classList.add('menu-open');
  document.querySelectorAll('main, .site-footer, .brand, .nav-toggle, .skip-link').forEach(element => {
    backgroundState.set(element, element.inert);
    element.inert = true;
  });
  closeButton.focus();
}

toggle?.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());
closeButton?.addEventListener('click', () => closeMenu());
backdrop?.addEventListener('click', () => closeMenu());
panel?.addEventListener('click', event => {
  if (event.target.closest('a')) {
    closeDropdowns();
    closeMenu({restoreFocus: false});
  }
});

document.addEventListener('keydown', event => {
  if (!menuOpen) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu();
  }
  if (event.key === 'Tab') {
    const items = [...panel.querySelectorAll('a[href], button:not([disabled]):not([hidden])')].filter(el => el.offsetParent !== null);
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

function syncMenu() {
  const focusWasClose = document.activeElement === closeButton;
  closeMenu({restoreFocus: false});
  closeDropdowns();
  navGroups.forEach(group => {
    const btn = group.querySelector('.nav-disclosure');
    const sub = group.querySelector('.nav-submenu');
    if (!btn || !sub) return;
    if (mobileMenu.matches) {
      btn.hidden = true;
      sub.hidden = false;
    } else {
      btn.hidden = false;
      btn.setAttribute('aria-expanded', 'false');
      sub.hidden = true;
    }
  });
  toggle?.setAttribute('aria-haspopup', mobileMenu.matches ? 'dialog' : 'false');
  if (focusWasClose && !mobileMenu.matches) nav.querySelector('a')?.focus();
}
mobileMenu.addEventListener('change', syncMenu);
syncMenu();
requestAnimationFrame(() => panel?.classList.add('is-ready'));

// Optional homepage gameplay video dialog (never autoplays, zero hidden clips).
const videoTrigger = document.querySelector('[data-open-gameplay]');
const videoDialog = document.querySelector('#gameplay-dialog');
if (videoTrigger && videoDialog && typeof videoDialog.showModal === 'function') {
  const player = videoDialog.querySelector('video');
  const closeBtn = videoDialog.querySelector('[data-close-dialog]');
  const stopVideo = () => { if (player) { player.pause(); player.currentTime = 0; } };
  videoTrigger.addEventListener('click', () => {
    const source = player?.querySelector('source');
    if (source && !source.hasAttribute('src')) { source.src = source.dataset.src; player.load(); }
    videoDialog.showModal();
    closeBtn?.focus();
  });
  closeBtn?.addEventListener('click', () => videoDialog.close());
  videoDialog.addEventListener('click', event => { if (event.target === videoDialog) videoDialog.close(); });
  videoDialog.addEventListener('close', () => { stopVideo(); videoTrigger.focus(); });
}

// Catalogue platform & group filters with URL persistence (Back/Forward safe).
const library = document.querySelector('.catalog-library');
if (library) {
  const platformButtons = [...library.querySelectorAll('[data-platform]')];
  const typeButtons = [...library.querySelectorAll('[data-type]')];
  const groups = [...library.querySelectorAll('[data-catalog-group]')];
  const countEl = library.querySelector('.catalog-count');
  const emptyEl = library.querySelector('.catalog-empty');
  const resetBtn = library.querySelector('[data-catalog-reset]');
  const validPlatforms = new Set(platformButtons.map(b => b.dataset.platform.toLowerCase()));
  const validTypes = new Set(typeButtons.map(b => b.dataset.type.toLowerCase()));

  let activePlatform = 'all';
  let activeType = 'all';

  const formatSummary = (releases, experiments) => {
    const parts = [];
    if (releases > 0) parts.push(`${releases} ${releases === 1 ? 'release' : 'releases'}`);
    if (experiments > 0) parts.push(`${experiments} ${experiments === 1 ? 'experiment' : 'experiments'}`);
    return parts.length ? parts.join(' · ') : '0 games';
  };

  const apply = () => {
    let releasesCount = 0;
    let experimentsCount = 0;
    groups.forEach(group => {
      const groupType = group.dataset.catalogGroup;
      const cards = [...group.querySelectorAll('.game-card')];
      let visibleInGroup = 0;
      cards.forEach(card => {
        const typeMatch = activeType === 'all' || activeType === groupType;
        const platforms = (card.dataset.platforms || '').split(',').map(p => p.trim().toLowerCase());
        const platformMatch = activePlatform === 'all' || platforms.includes(activePlatform);
        const matches = typeMatch && platformMatch;
        card.hidden = !matches;
        if (matches) visibleInGroup++;
      });
      group.hidden = visibleInGroup === 0;
      const groupCount = group.querySelector('.group-count');
      if (groupCount) groupCount.textContent = String(visibleInGroup);
      if (groupType === 'releases') releasesCount = visibleInGroup;
      else experimentsCount = visibleInGroup;
    });
    platformButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.platform.toLowerCase() === activePlatform)));
    typeButtons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.type.toLowerCase() === activeType)));
    if (countEl) countEl.textContent = formatSummary(releasesCount, experimentsCount);
    if (emptyEl) emptyEl.hidden = (releasesCount + experimentsCount) > 0;
  };

  const readState = () => {
    const params = new URLSearchParams(location.search);
    const p = (params.get('platform') || '').toLowerCase();
    const t = (params.get('type') || '').toLowerCase();
    activePlatform = validPlatforms.has(p) ? p : 'all';
    activeType = validTypes.has(t) ? t : 'all';
    apply();
  };

  const saveState = (push = true) => {
    const url = new URL(location.href);
    if (activePlatform === 'all') url.searchParams.delete('platform');
    else {
      const matched = platformButtons.find(b => b.dataset.platform.toLowerCase() === activePlatform);
      url.searchParams.set('platform', matched ? matched.dataset.platform : activePlatform);
    }
    if (activeType === 'all') url.searchParams.delete('type');
    else url.searchParams.set('type', activeType);
    if (url.href !== location.href) {
      if (push) history.pushState(null, '', url);
      else history.replaceState(null, '', url);
    }
    apply();
  };

  platformButtons.forEach(btn => btn.addEventListener('click', () => {
    activePlatform = btn.dataset.platform.toLowerCase();
    saveState(true);
  }));
  typeButtons.forEach(btn => btn.addEventListener('click', () => {
    activeType = btn.dataset.type.toLowerCase();
    saveState(true);
  }));
  resetBtn?.addEventListener('click', () => {
    activePlatform = 'all';
    activeType = 'all';
    saveState(true);
    platformButtons[0]?.focus();
  });
  window.addEventListener('popstate', readState);
  readState();
  library.querySelector('.catalog-toolbar').hidden = false;
}

// Accessible keyboard screenshot lightbox on game detail pages.
const gallery = document.querySelector('[data-gallery]');
const lightbox = document.querySelector('#gallery-lightbox');
if (gallery && lightbox && typeof lightbox.showModal === 'function') {
  const links = [...gallery.querySelectorAll('a[data-gallery-item]')];
  const img = lightbox.querySelector('img');
  const caption = lightbox.querySelector('.lightbox-caption');
  const counter = lightbox.querySelector('.lightbox-count');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  let index = 0;
  let lastTrigger = null;

  const show = i => {
    index = (i + links.length) % links.length;
    const link = links[index];
    const thumb = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = thumb?.alt || '';
    caption.textContent = thumb?.alt || '';
    counter.textContent = `${index + 1} / ${links.length}`;
  };

  links.forEach((link, i) => link.addEventListener('click', event => {
    event.preventDefault();
    lastTrigger = link;
    show(i);
    lightbox.showModal();
    closeBtn.focus();
  }));
  prevBtn?.addEventListener('click', () => show(index - 1));
  nextBtn?.addEventListener('click', () => show(index + 1));
  closeBtn?.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
    else if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  });
  lightbox.addEventListener('close', () => lastTrigger?.focus());
}
