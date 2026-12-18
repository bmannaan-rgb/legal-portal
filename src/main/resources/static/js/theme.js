/**
 * theme.js - Light/Dark mode toggle with localStorage persistence.
 * Also handles font-size (A+/A-) controls.
 * Loaded early behavior is also inlined? No - we keep it simple: apply on DOMContentLoaded.
 */
(function () {
  const THEME_KEY = 'lap-theme';
  const FONT_KEY = 'lap-font-size';
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    const icon = document.getElementById('themeIcon');
    const btn = document.getElementById('themeToggle');
    if (icon) {
      icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    if (btn) {
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    // Default to light (professional/government look)
    return 'light';
  }

  function setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
    applyTheme(theme);
  }

  // Font size handling (percentage on root)
  function applyFontSize(size) {
    root.style.fontSize = size + '%';
    localStorage.setItem(FONT_KEY, String(size));
  }

  function getFontSize() {
    const saved = parseInt(localStorage.getItem(FONT_KEY), 10);
    if (!isNaN(saved) && saved >= 85 && saved <= 130) return saved;
    return 100;
  }

  // Apply saved preferences ASAP (before DOMContentLoaded for theme to reduce flash)
  applyTheme(getPreferredTheme());
  const initialFont = getFontSize();
  if (initialFont !== 100) root.style.fontSize = initialFont + '%';

  document.addEventListener('DOMContentLoaded', function () {
    // Re-apply to sync icon state
    applyTheme(getPreferredTheme());

    const toggle = document.getElementById('themeToggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        setTheme(next);
        if (window.showToast) window.showToast(next === 'dark' ? 'Dark mode enabled.' : 'Light mode enabled.', 'success');
      });
    }

    // Font size buttons
    const dec = document.getElementById('fontDecrease');
    const inc = document.getElementById('fontIncrease');
    const reset = document.getElementById('fontReset');

    if (dec) dec.addEventListener('click', function () {
      const current = getFontSize();
      const next = Math.max(85, current - 5);
      applyFontSize(next);
      if (window.showToast) window.showToast('Text size: ' + next + '%');
    });
    if (inc) inc.addEventListener('click', function () {
      const current = getFontSize();
      const next = Math.min(130, current + 5);
      applyFontSize(next);
      if (window.showToast) window.showToast('Text size: ' + next + '%');
    });
    if (reset) reset.addEventListener('click', function () {
      applyFontSize(100);
      if (window.showToast) window.showToast('Text size reset to default.');
    });
  });
})();
