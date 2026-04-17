/* =============================================================
   LILIKA MAGAZINE — PREMIUM LANDING PAGE
   script.js — Interactions, Animations & UX Enhancements
   ============================================================= */

'use strict';

/* ------------------------------------------------
   1. NAVBAR — Scroll Effect & Mobile Menu
------------------------------------------------ */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Sticky navbar on scroll
  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Mobile hamburger toggle
  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
})();


/* ------------------------------------------------
   2. REVEAL ON SCROLL — Intersection Observer
------------------------------------------------ */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-right');

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Respect data-delay attribute
          const delay = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(function () {
            entry.target.classList.add('visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();


/* ------------------------------------------------
   3. COUNTER ANIMATION — Hero Stats
------------------------------------------------ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  let animated = false;

  function animateCounter(el) {
    const target  = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start   = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString('pt-BR');
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString('pt-BR');
      }
    }
    requestAnimationFrame(update);
  }

  // Trigger when hero stats come into view
  const statsEl = document.querySelector('.hero-stats');
  if (!statsEl) return;

  const observer = new IntersectionObserver(
    function (entries) {
      if (entries[0].isIntersecting && !animated) {
        animated = true;
        counters.forEach(function (el) {
          setTimeout(function () {
            animateCounter(el);
          }, parseInt(el.closest('.stat-item')?.style?.transitionDelay || '0') * 1000);
        });
      }
    },
    { threshold: 0.5 }
  );
  observer.observe(statsEl);
})();


/* ------------------------------------------------
   4. HERO PARTICLES
------------------------------------------------ */
(function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const COUNT = window.innerWidth < 768 ? 8 : 16;

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');

    const size    = Math.random() * 3 + 1;
    const left    = Math.random() * 100;
    const delay   = Math.random() * 12;
    const duration = Math.random() * 20 + 14;
    const opacity  = Math.random() * 0.15 + 0.03;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -20px;
      opacity: ${opacity};
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
    `;
    container.appendChild(p);
  }
})();





/* ------------------------------------------------
   6. FLOATING WHATSAPP BUTTON — Show on Scroll
------------------------------------------------ */
(function initFloatBtn() {
  const btn = document.getElementById('whatsappFloat');
  if (!btn) return;

  let shown = false;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400 && !shown) {
      shown = true;
      btn.classList.add('visible');
    } else if (window.scrollY <= 400 && shown) {
      shown = false;
      btn.classList.remove('visible');
    }
  }, { passive: true });
})();


/* ------------------------------------------------
   7. SMOOTH SCROLL FOR ANCHOR LINKS
------------------------------------------------ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
})();


/* ------------------------------------------------
   8. CATEGORY CARDS — Hover Tilt Effect (Desktop)
------------------------------------------------ */
(function initTiltEffect() {
  if (window.innerWidth < 1024) return;

  const cards = document.querySelectorAll('.cat-card');

  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect  = card.getBoundingClientRect();
      const x     = (e.clientX - rect.left) / rect.width  - 0.5;
      const y     = (e.clientY - rect.top)  / rect.height - 0.5;
      const tiltX = y * 6;
      const tiltY = -x * 6;
      card.style.transform = `translateY(-8px) perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)';
    });
  });
})();


/* ------------------------------------------------
   9. ACTIVE NAV LINK — Highlight on Scroll
------------------------------------------------ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');

  function setActiveLink() {
    let current = '';
    sections.forEach(function (section) {
      const sTop = section.offsetTop - 120;
      if (window.scrollY >= sTop) {
        current = '#' + section.id;
      }
    });

    links.forEach(function (link) {
      link.style.color = link.getAttribute('href') === current
        ? 'var(--clr-gold)'
        : '';
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
})();


/* ------------------------------------------------
   10. PERFORMANCE — Lazy-load images polyfill
------------------------------------------------ */
(function initLazyLoad() {
  const images = document.querySelectorAll('img[src]');
  if ('loading' in HTMLImageElement.prototype) {
    images.forEach(function (img) {
      img.loading = 'lazy';
    });
  } else {
    // Fallback observer for older browsers
    const lazyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          lazyObserver.unobserve(img);
        }
      });
    });
    images.forEach(function (img) { lazyObserver.observe(img); });
  }
})();


/* ------------------------------------------------
   11. PAGE LOAD — Entry animation trigger
------------------------------------------------ */
(function initPageLoad() {
  document.addEventListener('DOMContentLoaded', function () {
    // Trigger first-visible reveal-up elements immediately
    document.querySelectorAll('.hero .reveal-up').forEach(function (el) {
      const delay = parseInt(el.dataset.delay || '0', 10);
      setTimeout(function () {
        el.classList.add('visible');
      }, delay + 200);
    });
    document.querySelectorAll('.hero .reveal-right').forEach(function (el) {
      const delay = parseInt(el.dataset.delay || '0', 10);
      setTimeout(function () {
        el.classList.add('visible');
      }, delay + 400);
    });
  });
})();
