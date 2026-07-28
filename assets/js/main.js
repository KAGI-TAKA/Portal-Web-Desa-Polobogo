/**
 * main.js — Navigation, Scroll Reveal, Section Transitions
 * Portal Ekonomi Map — Desa Polobogo
 * Teknik animasi diadaptasi dari Website Jejak KKN
 */

"use strict";

/* ── NAV BEHAVIOR ────────────────────────────────────────── */
(function initNav() {
  const nav = document.getElementById("main-nav");
  const hamburger = document.getElementById("nav-hamburger");
  const drawer = document.getElementById("nav-drawer");
  const drawerClose = document.getElementById("nav-drawer-close");
  const bottomNav = document.getElementById("bottom-nav");
  const backTopBtn = document.getElementById("back-to-top");

  if (!nav) return;

  let lastY = 0;
  let menuOpen = false;

  // Pages without a dark hero always need the solid nav from the start
  const heroEl = document.getElementById("hero") || document.querySelector(".hero");
  const hasHero = !!heroEl;

  const solidAfter = () => {
    return hasHero ? heroEl.offsetHeight * 0.65 : 0;
  };

  const DARK_SELECTORS = ".section-dark, .section-deep";

  function updateNav() {
    // peta-body always solid
    if (document.body.classList.contains("peta-body")) {
      nav.classList.add("is-scrolled");
      nav.classList.remove("is-dark");
      return;
    }

    const y = window.scrollY;
    const threshold = solidAfter();

    // Pages without hero: always solid (is-scrolled) from the start
    const shouldBeSolid = !hasHero || y > threshold;
    nav.classList.toggle("is-scrolled", shouldBeSolid);

    // Remove dark when above threshold
    if (!shouldBeSolid) nav.classList.remove("is-dark");

    // Auto-hide on fast scroll down (only after a bit of scroll)
    if (y > lastY + 8 && y > 200) nav.classList.add("is-hidden");
    else if (y < lastY - 4) nav.classList.remove("is-hidden");

    // Dark mode when nav is over a dark section
    if (shouldBeSolid) {
      let overDark = false;
      document.querySelectorAll(DARK_SELECTORS).forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= 60 && r.bottom >= 0) overDark = true;
      });
      nav.classList.toggle("is-dark", overDark);
    }

    // Bottom nav + back-to-top — show after 50vh scroll
    const show = y > window.innerHeight * 0.5;
    if (bottomNav) bottomNav.classList.toggle("is-visible", show);
    if (backTopBtn) backTopBtn.classList.toggle("is-visible", show);

    lastY = y;
  }

  window.addEventListener("scroll", updateNav, { passive: true });
  // Run immediately so non-hero pages get solid nav right away
  updateNav();

  // Hamburger
  function openDrawer() {
    menuOpen = true;
    hamburger?.classList.add("is-open");
    hamburger?.setAttribute("aria-expanded", "true");
    drawer?.classList.add("is-open");
    drawer?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    menuOpen = false;
    hamburger?.classList.remove("is-open");
    hamburger?.setAttribute("aria-expanded", "false");
    drawer?.classList.remove("is-open");
    drawer?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  hamburger?.addEventListener("click", () =>
    menuOpen ? closeDrawer() : openDrawer(),
  );
  drawerClose?.addEventListener("click", closeDrawer);
  drawer
    ?.querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeDrawer));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOpen) closeDrawer();
  });

  // Back to top
  backTopBtn?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

  // Active nav link
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__link[data-section]");
  const bottomBtns = document.querySelectorAll(
    ".bottom-nav__btn[data-section]",
  );

  if (sections.length && (navLinks.length || bottomBtns.length)) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const id = e.target.id;
          navLinks.forEach((l) =>
            l.classList.toggle("is-active", l.dataset.section === id),
          );
          bottomBtns.forEach((b) =>
            b.classList.toggle("is-active", b.dataset.section === id),
          );
        });
      },
      { threshold: 0.35, rootMargin: "-60px 0px 0px 0px" },
    );
    sections.forEach((s) => obs.observe(s));
  }
})();

/* ── SCROLL REVEAL ───────────────────────────────────────── */
(function initScrollReveal() {
  const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-scale");
  if (!els.length) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
  );

  els.forEach((el) => obs.observe(el));
})();

/* ── SMOOTH ANCHOR SCROLL ───────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (href === "#") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById("main-nav")?.offsetHeight || 60;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - navH,
        behavior: "smooth",
      });
    });
  });
})();

/* ── READING PROGRESS VINE ───────────────────────────────── */
(function initProgressVine() {
  const fill = document.querySelector(".progress-vine__fill");
  if (!fill) return;

  function update() {
    const pct = Math.min(
      (window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight)) *
        100,
      100,
    );
    fill.style.height = pct + "%";
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
})();

/* ── SECTION TRANSITION AUTO-CLASSES ─────────────────────── */
(function initSectionTransitions() {
  const all = Array.from(document.querySelectorAll("section[id]"));
  const darkTest = (s) =>
    s.classList.contains("section-dark") ||
    s.classList.contains("section-deep");

  all.forEach((sec, i) => {
    const isDark = darkTest(sec);
    const prev = all[i - 1];
    const next = all[i + 1];

    if (prev) {
      const prevDark = darkTest(prev);
      if (isDark && !prevDark) sec.classList.add("transition-from-light");
      if (!isDark && prevDark) sec.classList.add("transition-from-dark");
    }
    if (next) {
      const nextDark = darkTest(next);
      if (!isDark && nextDark) sec.classList.add("transition-to-dark");
    }
  });
})();
