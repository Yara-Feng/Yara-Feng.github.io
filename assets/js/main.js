/**
 * Yara · Personal Brand Website
 * Vanilla JS — navbar scroll spy, reveal animations, smooth interactions
 */

(function () {
  'use strict';

  // ── Elements ────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = [];
  const revealEls = document.querySelectorAll(
    '.stat-card, .timeline-card, .skill-category, .project-card, .ai-card, .contact-card'
  );

  // Collect section IDs and their elements for scroll spy
  navItems.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const section = document.querySelector(href);
      if (section) {
        sections.push({ el: section, link: link });
      }
    }
  });

  // ── Scroll spy for navbar active state ──────────────────
  function updateActiveNav() {
    const scrollY = window.scrollY;
    const navH = navbar.offsetHeight;

    // Navbar shadow on scroll
    if (scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Find which section is in view
    let current = null;
    sections.forEach(function (s) {
      const top = s.el.offsetTop - navH - 60;
      if (scrollY >= top) {
        current = s.link;
      }
    });

    navItems.forEach(function (link) {
      link.classList.remove('active');
    });
    if (current) {
      current.classList.add('active');
    }
  }

  // ── Reveal on scroll (IntersectionObserver) ─────────────
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    revealEls.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  // ── Smooth scroll for anchor links (for older browsers) ─
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var navH = navbar.offsetHeight;
        var top = target.offsetTop - navH - 20;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // ── Throttled scroll listener ───────────────────────────
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initial call
  updateActiveNav();
})();
