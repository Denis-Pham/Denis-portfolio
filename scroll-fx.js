// ===========================================
// SCROLL CHOREOGRAPHY — GSAP + ScrollTrigger (CDN)
// Techniques studied from a reference scroll-portfolio:
// progress bar, word-reveal headings, one-time staggered
// reveals. Progressive: bails out entirely on
// prefers-reduced-motion or if the GSAP CDN failed to load —
// content is never hidden without JS, so nothing breaks.
// ===========================================

(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ?print=1 (used by the headless-Chrome CV export) bails out of ALL animation so the
  // PDF captures the authored values — e.g. the count-up stat stays "300+" instead of a
  // mid-tween number. Content is rendered by script.js, so skipping fx breaks nothing.
  const printMode = new URLSearchParams(location.search).has('print');
  if (reduced || printMode || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // To measure, ScrollTrigger turns CSS smooth scrolling off and jumps to the top. Chrome only
  // applies the first part after a layout read; without it a refresh mid-page (show more, window
  // resize) shifts every trigger by the scrolled distance. ScrollTrigger restores "smooth" itself.
  const root = document.documentElement;
  ScrollTrigger.addEventListener('refreshInit', () => { root.style.scrollBehavior = 'auto'; void root.offsetHeight; });

  // ---------- reading progress bar ----------
  gsap.to('#progress', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 }
  });

  // hero intro lives in style.css: CSS starts with the first paint, while GSAP arrives
  // later and used to hide text the reader had already seen.

  // ---------- reveal once, just before the reader gets there ----------
  // Scrolling past quickly = not watching: show the finished state right away.
  const FAST = 1800; // px per second
  function reveal(trigger, start, tween) {
    ScrollTrigger.create({
      trigger, start, once: true,
      onEnter: self => Math.abs(self.getVelocity()) > FAST ? tween.progress(1) : tween.play()
    });
  }

  // ---------- word-reveal for section headings (skip hero h1 — gradient text) ----------
  document.querySelectorAll('section:not(.hero) h2').forEach(el => {
    const text = el.textContent;
    el.innerHTML = '';
    text.split(/(\s+)/).forEach(part => {
      if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(' ')); return; }
      const w = document.createElement('span'); w.className = 'w';
      const inner = document.createElement('span'); inner.textContent = part;
      w.appendChild(inner); el.appendChild(w);
    });
    reveal(el, 'top 100%', gsap.fromTo(el.querySelectorAll('.w > span'),
      { yPercent: 110 },
      { yPercent: 0, duration: 0.35, ease: 'power3.out', stagger: { amount: 0.1 }, paused: true }));
  });

  // ---------- generic reveals (per-element trigger = natural stagger) ----------
  const REVEAL = [
    '.section-kicker', '.section-lede', '.about-grid',
    '#skills-grid .skill-card', '.timeline-item',
    '.featured-project-card', '#projects-grid .project-card',
    '.education-item', '.contact p', '.contact-buttons', '.email-plain'
  ].join(', ');
  document.querySelectorAll(REVEAL).forEach(el => {
    reveal(el, 'top 100%', gsap.fromTo(el, { y: 32, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', paused: true }));
  });

  // ---------- nav scrollspy: THE blue pill travels with the reader ----------
  // Rest position (hero) = Contact, so it keeps reading as the CTA;
  // scrolling moves it across About → Skills → … → Education → Contact.
  const nav = document.querySelector('nav.links');
  const forceSpy = new URLSearchParams(location.search).has('force3d'); // shared debug flag for narrow previews
  if (nav && (window.matchMedia('(min-width: 601px)').matches || forceSpy)) {
    const pill = document.createElement('span');
    pill.className = 'nav-pill';
    pill.style.transition = 'none'; // sits still while the page loads; slides only once loaded
    nav.prepend(pill);
    document.body.classList.add('spy-on'); // hands the CTA paint over to the pill

    const linkFor = href => document.querySelector(`nav.links a[href="${href}"]`);
    const restLink = linkFor('#contact');
    // section id -> nav link (featured rolls into Projects)
    const SPY = [
      ['#about', linkFor('#about')],
      ['#skills', linkFor('#skills')],
      ['#experience', linkFor('#experience')],
      ['#featured-project', linkFor('#projects')],
      ['#projects', linkFor('#projects')],
      ['#education', linkFor('#education')],
      ['#contact', restLink]
    ];
    let activeLink = null;

    function placePill(link) {
      pill.style.left = (link.offsetLeft - 14) + 'px';
      pill.style.width = (link.offsetWidth + 28) + 'px';
      pill.style.opacity = '1';
    }
    function setActive(link, atHero) {
      activeLink = link;
      nav.querySelectorAll('a').forEach(a => a.classList.toggle('active-link', a === link));
      // mirror to the left dot rail (visible ≥1100px)
      const hash = link.getAttribute('href');
      document.querySelectorAll('.dot-nav a').forEach(a =>
        a.classList.toggle('active', !atHero && a.getAttribute('href') === hash)); // hero has no dot of its own
      placePill(link);
    }

    SPY.forEach(([sel, link]) => {
      const el = document.querySelector(sel);
      if (!el || !link) return;
      ScrollTrigger.create({
        trigger: el, start: 'top 45%', end: 'bottom 45%',
        onToggle: self => { if (self.isActive) setActive(link); },
        onLeaveBack: sel === '#about' ? () => setActive(restLink, true) : undefined // back at hero: pill rests on Contact
      });
    });
    window.addEventListener('resize', () => { if (activeLink) placePill(activeLink); });
    // rest position immediately, then re-measure once fonts/layout settle
    setActive(restLink, true);
    window.addEventListener('load', () => {
      if (activeLink) placePill(activeLink);
      void pill.offsetWidth; // commit the position before the slide is switched back on
      pill.style.transition = '';
    });
  }

  // re-measure triggers once data-driven sections (script.js) have laid out
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
