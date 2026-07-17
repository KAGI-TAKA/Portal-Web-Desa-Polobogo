/**
 * hero.js — Intro Screen Sequence & Hero Parallax
 * Portal Ekonomi Map — Desa Polobogo
 * Diadaptasi dari Website Jejak KKN
 */

'use strict';

/* ── INTRO SCREEN ────────────────────────────────────────── */
(function initIntroScreen() {
  const screen = document.getElementById('intro-screen');
  if (!screen) return;

  const hasSeen = sessionStorage.getItem('pem-intro-seen');

  if (hasSeen) {
    screen.classList.add('is-done');
    screen.style.display = 'none';
    triggerHeroAnimations();
    return;
  }

  const logo       = screen.querySelector('.intro__logo');
  const tagline    = screen.querySelector('.intro__tagline');
  const loaderBar  = screen.querySelector('.intro__loader-bar');

  const wait = ms => new Promise(r => setTimeout(r, ms));

  async function runIntro() {
    await wait(300);
    logo?.classList.add('is-visible');

    await wait(850);
    tagline?.classList.add('is-visible');

    await wait(400);
    loaderBar?.classList.add('is-loading');

    await wait(2100);
    screen.classList.add('is-done');

    await wait(650);
    screen.style.display = 'none';
    sessionStorage.setItem('pem-intro-seen', '1');

    triggerHeroAnimations();
  }

  runIntro();
})();


/* ── HERO ANIMATIONS ─────────────────────────────────────── */
function triggerHeroAnimations() {
  const show = (el, delay = 0) => {
    if (!el) return;
    setTimeout(() => el.classList.add('is-visible'), delay);
  };

  show(document.querySelector('.hero__eyebrow'),  100);
  show(document.querySelector('.hero__title'),    280);
  show(document.querySelector('.hero__subtitle'), 450);
  show(document.querySelector('.hero__meta'),     620);
  show(document.querySelector('.hero__cta'),      750);
  show(document.querySelector('.hero__scroll'),   950);

  // Zoom-out hero image
  requestAnimationFrame(() => {
    document.querySelector('.hero__bg-img')?.classList.add('is-loaded');
  });
}


/* ── HERO PARALLAX ───────────────────────────────────────── */
(function initHeroParallax() {
  const bg      = document.querySelector('.hero__bg-parallax');
  const content = document.querySelector('.hero__content');

  if (!bg) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;

  function update() {
    const y = window.scrollY;
    bg.style.transform           = `translateY(${y * 0.38}px)`;
    if (content) {
      content.style.transform    = `translateY(${y * 0.22}px)`;
      content.style.opacity      = `${Math.max(1 - y / (window.innerHeight * 0.75), 0)}`;
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
})();


/* ── SCROLL INDICATOR ────────────────────────────────────── */
(function initScrollIndicator() {
  const el = document.querySelector('.hero__scroll');
  if (!el) return;

  let hidden = false;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80 && !hidden)  { el.classList.add('is-scrolled'); hidden = true; }
    if (window.scrollY <= 80 && hidden)  { el.classList.remove('is-scrolled'); hidden = false; }
  }, { passive: true });
})();
