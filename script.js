/* ============================================================
   CHARLES DO BRONX — Frontend Effects
   ============================================================ */

/* ===== LOADER ===== */
(function initLoader() {
  const loader = document.getElementById('loader');
  const hide = () => loader.classList.add('hidden');

  if (document.readyState === 'complete') {
    setTimeout(hide, 2300);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 2300));
  }
})();

/* ===== CUSTOM CURSOR ===== */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  if (!dot || !ring) return;

  // Only on non-touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let raf;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.10;
    ringY += (mouseY - ringY) * 0.10;

    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';

    raf = requestAnimationFrame(animateRing);
  }
  raf = requestAnimationFrame(animateRing);

  // Hover states
  const interactiveEls = document.querySelectorAll(
    'a, button, .fight-card, .stat-card, .social-btn'
  );

  interactiveEls.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.querySelectorAll('.story-quote, blockquote').forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-text'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-text'));
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
})();

/* ===== NAV SCROLL ===== */
(function initNav() {
  const nav     = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const menu    = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('nav-scrolled', window.scrollY > 60);
  }, { passive: true });

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      menuBtn.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        menuBtn.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
})();

/* ===== HERO: CURSOR GLOW EFFECT ===== */
(function initHeroCursorGlow() {
  const hero = document.getElementById('hero');
  const glow = document.getElementById('heroCursorGlow');

  if (!hero || !glow) return;
  if (window.matchMedia('(hover: none)').matches) return;

  let targetX = 0, targetY = 0;
  let curX = 0, curY = 0;
  let isInHero = false;

  hero.addEventListener('mouseenter', () => { isInHero = true; });
  hero.addEventListener('mouseleave', () => { isInHero = false; });

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;
  });

  function animateGlow() {
    if (isInHero) {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      glow.style.left = curX + 'px';
      glow.style.top  = curY + 'px';
    }
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
})();

/* ===== HERO PARALLAX ===== */
(function initHeroParallax() {
  const heroImg = document.getElementById('heroImg');
  if (!heroImg) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        heroImg.style.transform = `translateY(${scrolled * 0.28}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ===== SCROLL REVEAL (IntersectionObserver) ===== */
(function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  els.forEach((el) => observer.observe(el));
})();

/* ===== COUNTER ANIMATION ===== */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1400; // ms
    const start    = performance.now();

    function step(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value    = Math.round(easeOutCubic(progress) * target);
      el.textContent = value;

      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => observer.observe(el));
})();

/* ===== MAGNETIC EFFECT ===== */
(function initMagnetic() {
  if (window.matchMedia('(hover: none)').matches) return;

  const magneticEls = document.querySelectorAll('.magnetic');

  magneticEls.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect    = el.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      const dx = (e.clientX - centerX) * 0.35;
      const dy = (e.clientY - centerY) * 0.35;

      el.style.transform = `translate(${dx}px, ${dy}px)`;
      el.style.transition = 'transform 0.15s ease';
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform  = 'translate(0, 0)';
      el.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });
})();

/* ===== MARQUEE: Pause on hover ===== */
(function initMarquee() {
  const content = document.getElementById('marqueeContent');
  if (!content) return;

  const section = content.closest('.marquee-section');
  if (!section) return;

  section.addEventListener('mouseenter', () => {
    content.style.animationPlayState = 'paused';
  });
  section.addEventListener('mouseleave', () => {
    content.style.animationPlayState = 'running';
  });
})();

/* ===== SMOOTH SCROLL ===== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* ===== FIGHT CARDS: stagger on scroll ===== */
(function initFightStagger() {
  const cards = document.querySelectorAll('.fight-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // cards already handled by .reveal, this adds tilt on hover
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach((card) => observer.observe(card));
})();

/* ===== SCROLL PROGRESS INDICATOR ===== */
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    width: 0%;
    height: 2px;
    background: linear-gradient(90deg, #009c3b, #ffdf00);
    z-index: 9999;
    pointer-events: none;
    transition: width 0.1s linear;
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const docHeight   = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled    = window.scrollY;
    const pct         = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    bar.style.width   = pct + '%';
  }, { passive: true });
})();

/* ===== HERO TEXT GLITCH ON HOVER (subtle) ===== */
(function initHeroGlitch() {
  const title = document.querySelector('.hero-title');
  if (!title) return;

  let glitchTimeout;

  title.addEventListener('mouseenter', () => {
    title.style.filter = 'drop-shadow(2px 0 0 rgba(0,156,59,0.7)) drop-shadow(-2px 0 0 rgba(255,223,0,0.5))';
    clearTimeout(glitchTimeout);
    glitchTimeout = setTimeout(() => {
      title.style.filter = '';
    }, 180);
  });
})();
