/**
 * main.js - Core UI behavior for the Legal Aid & Rights Awareness Portal.
 * Handles: mobile nav, search overlay, accordions, scroll reveal, back-to-top,
 * counters, tips carousel, hero search redirect, smooth anchor helpers, toasts.
 */
(function () {
  'use strict';

  // -------------------- Toast --------------------
  window.showToast = function (message, type) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.textContent = message;
    container.appendChild(t);
    setTimeout(() => { t.remove(); }, 3400);
  };

  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initSearchOverlay();
    initAccordions();
    initReveal();
    initBackToTop();
    initCounters();
    initTipsCarousel();
    initHeroSearch();
    initLanguageDemo();
    initGlobalSmoothScroll();
  });

  // -------------------- Mobile Nav --------------------
  function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      const isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close menu when clicking a nav link (mobile)
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.innerWidth <= 980) {
          menu.classList.remove('open');
          toggle.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Reset on resize
    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.innerWidth > 980) {
          menu.classList.remove('open');
          toggle.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      }, 100);
    });
  }

  // -------------------- Search Overlay --------------------
  function initSearchOverlay() {
    const overlay = document.getElementById('searchOverlay');
    const openBtn = document.getElementById('searchOpenBtn');
    const closeBtn = document.getElementById('searchCloseBtn');
    const input = document.getElementById('globalSearchInput');
    const goBtn = document.getElementById('globalSearchBtn');
    if (!overlay) return;

    function openOverlay(prefill) {
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (input) {
        if (typeof prefill === 'string') input.value = prefill;
        setTimeout(() => input.focus(), 50);
      }
      if (prefill && window.performSiteSearch) {
        window.performSiteSearch(prefill);
      }
    }

    function closeOverlay() {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (openBtn) openBtn.addEventListener('click', function () { openOverlay(); });
    if (closeBtn) closeBtn.addEventListener('click', closeOverlay);

    // Click outside inner panel closes
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeOverlay();
    });

    // Escape closes
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeOverlay();
    });

    // Search action
    function runSearch() {
      const q = input ? input.value.trim() : '';
      if (window.performSiteSearch) window.performSiteSearch(q);
    }
    if (goBtn) goBtn.addEventListener('click', runSearch);
    if (input) {
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); runSearch(); }
      });
    }

    // Suggestion chips
    overlay.querySelectorAll('.suggestion-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const q = chip.getAttribute('data-query') || chip.textContent.trim();
        if (input) input.value = q;
        runSearch();
      });
    });

    // Expose for hero search
    window.openSiteSearch = openOverlay;
  }

  // -------------------- Accordions --------------------
  function initAccordions() {
    document.querySelectorAll('.accordion').forEach(function (acc) {
      acc.querySelectorAll('.accordion-trigger').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const expanded = btn.getAttribute('aria-expanded') === 'true';
          const panel = document.getElementById(btn.getAttribute('aria-controls'));

          // Close others in same accordion (single-open behavior)
          acc.querySelectorAll('.accordion-trigger').forEach(function (other) {
            if (other === btn) return;
            other.setAttribute('aria-expanded', 'false');
            const p = document.getElementById(other.getAttribute('aria-controls'));
            if (p) p.classList.remove('open');
          });

          btn.setAttribute('aria-expanded', String(!expanded));
          if (panel) panel.classList.toggle('open', !expanded);
        });
      });
    });
  }

  // -------------------- Scroll Reveal --------------------
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    // If IntersectionObserver not supported, just show everything
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('visible'));
      return;
    }
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(el => obs.observe(el));
  }

  // -------------------- Back to top --------------------
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    function toggle() {
      if (window.scrollY > 400) btn.classList.add('show');
      else btn.classList.remove('show');
    }
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // -------------------- Animated counters --------------------
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length) return;

    function animate(counter) {
      const target = parseFloat(counter.getAttribute('data-target')) || 0;
      const suffix = counter.getAttribute('data-suffix') || '+';
      const duration = 1400;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        // ease out
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        counter.textContent = value + (progress >= 1 ? suffix : '');
        if (progress < 1) requestAnimationFrame(step);
        else counter.textContent = target + suffix;
      }
      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => obs.observe(c));
  }

  // -------------------- Tips carousel --------------------
  function initTipsCarousel() {
    const carousel = document.getElementById('tipsCarousel');
    if (!carousel) return;
    const slides = Array.from(carousel.querySelectorAll('.tip-slide'));
    const dots = Array.from(document.querySelectorAll('#tipsDots .dot'));
    const prev = document.getElementById('tipsPrev');
    const next = document.getElementById('tipsNext');
    if (!slides.length) return;

    let current = 0;
    let timer = null;

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === current));
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    function nextSlide() { show(current + 1); }
    function prevSlide() { show(current - 1); }

    function startAuto() {
      stopAuto();
      timer = setInterval(nextSlide, 5000);
    }
    function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

    if (next) next.addEventListener('click', function () { nextSlide(); startAuto(); });
    if (prev) prev.addEventListener('click', function () { prevSlide(); startAuto(); });
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        const idx = parseInt(dot.getAttribute('data-slide'), 10) || 0;
        show(idx);
        startAuto();
      });
    });

    // Pause on hover
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);

    show(0);
    startAuto();
  }

  // -------------------- Hero search (home) --------------------
  function initHeroSearch() {
    const form = document.getElementById('heroSearchForm');
    const input = document.getElementById('heroSearchInput');
    const select = document.getElementById('heroCategorySelect');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const q = input ? input.value.trim() : '';
      const cat = select ? select.value : 'All';

      // If a specific category is chosen and no query, go to rights page filtered
      if (!q && cat && cat !== 'All') {
        window.location.href = '/rights?category=' + encodeURIComponent(cat);
        return;
      }
      // Otherwise open the on-site search overlay with the query
      if (window.openSiteSearch) {
        window.openSiteSearch(q);
        // If category is selected, we also run search but the overlay search is text-based.
        // We can also nudge to rights page for category-only browsing.
      } else {
        // Fallback: go to rights page with query
        window.location.href = '/rights?q=' + encodeURIComponent(q) + (cat && cat !== 'All' ? '&category=' + encodeURIComponent(cat) : '');
      }
    });
  }

  // -------------------- Language toggle (demo) --------------------
  function initLanguageDemo() {
    const sel = document.getElementById('langSelect');
    if (!sel) return;
    // Restore preference (UI only)
    const saved = localStorage.getItem('lap-lang');
    if (saved) sel.value = saved;

    sel.addEventListener('change', function () {
      const val = sel.value;
      localStorage.setItem('lap-lang', val);
      const names = { en: 'English', kn: 'Kannada (ಕನ್ನಡ)', hi: 'Hindi (हिन्दी)' };
      window.showToast('Language preference set to ' + (names[val] || val) + '. (Demo only — content remains in English.)', 'warn');
    });
  }

  // -------------------- Smooth scroll for in-page anchors --------------------
  function initGlobalSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const headerOffset = 90;
          const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: top, behavior: 'smooth' });
          // Update hash without jump
          history.pushState(null, '', id);
        }
      });
    });
  }
})();
